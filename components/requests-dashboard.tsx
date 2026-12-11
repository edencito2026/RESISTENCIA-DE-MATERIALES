import { lazy, Suspense, useState, useEffect, useRef } from 'react';
import { auth, db } from '@/lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { loadCourseCatalog } from '@/lib/course-structure-store';
import { shortSectionSlug } from '@/lib/course-structure';
import { findSubtopicNumber, findSubtopicTitle, withSubtopicTitle } from '@/lib/course-titles';
import { publishReviewedContent } from '@/lib/content-publication';
import { contentReviewRevision, REVIEW_CONFLICT_MESSAGE, sameReviewBaseline, type ContentReviewBaseline } from '@/lib/content-review';
import { backupPublishedContent, loadContentReview } from '@/lib/content-review-client';
import { validateCourseDocument, type CourseDocument } from '@/lib/content-schema';
import { migrateEquationLinks } from '@/lib/migrate-equation-links';
import { workspaceButtonClass } from '@/lib/workspace-controls';
import { Loader2, FileText, ChevronRight, MessageSquare, CheckCircle2, Pencil, RefreshCw } from 'lucide-react';

const ContentReview = lazy(() => import('@/components/content-review'));

interface DraftRequest {
  id: string;
  chapterId: string;
  slug: string;
  title: string;
  sectionId?: string;
  authorEmail: string;
  updatedAt: string;
  status: string;
  contentMarkdown: string;
  revision: string;
}

function editorLink(request: DraftRequest) {
  const slug = encodeURIComponent(request.slug.split('/').pop() || request.slug);
  return `/workspace-mc361/content/chapters/${encodeURIComponent(request.chapterId)}/edit?slug=${slug}`;
}

export default function RequestsDashboard() {
  const [requests, setRequests] = useState<DraftRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [opening, setOpening] = useState<string | null>(null);
  const [review, setReview] = useState<{ request: DraftRequest; baseline: ContentReviewBaseline } | null>(null);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [notice, setNotice] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const scrollPosition = useRef(0);
  const performingBatch = useRef(false);
  const selectedRequests = requests.filter(request => selected.includes(request.id));
  const locked = loading || progress !== null || opening !== null;

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setLoadError('');
      await auth.authStateReady();
      if (!auth.currentUser) throw new Error('Inicia sesión nuevamente para cargar las solicitudes.');
      const q = query(collection(db, 'drafts'), where("status", "==", "pending_approval"));
      const [snap, currentChapters] = await Promise.all([
        getDocs(q),
        loadCourseCatalog(),
      ]);
      const reqs = await Promise.all(snap.docs.map(async d => {
        const data = d.data() as Omit<DraftRequest, 'id' | 'revision'>;
        const ch = currentChapters.find(c => c.number === data.chapterId);
        const sec = ch?.sections.find(s => {
          if (!s.slug) return s.id === data.slug;
          return s.slug === data.slug || shortSectionSlug(s) === data.slug || s.id === data.slug;
        });
        return {
          ...data,
          id: d.id,
          revision: await contentReviewRevision(data),
          title: sec?.title || findSubtopicTitle(currentChapters, data.chapterId, data.slug) || data.title || data.slug,
          sectionId: sec?.id
        };
      }));
      // Sort by newest first
      reqs.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
      setRequests(reqs);
      setSelected(current => current.filter(id => reqs.some(item => item.id === id)));
    } catch (e) {
      console.error(e);
      setLoadError(e instanceof Error ? e.message : 'No se pudieron cargar las solicitudes. Comprueba la conexión y reintenta.');
    } finally {
      setLoading(false);
    }
  };

  function removePublished(id: string) {
    setRequests(current => current.filter(request => request.id !== id));
    setSelected(current => current.filter(value => value !== id));
  }

  function closeReview() {
    setReview(null);
    requestAnimationFrame(() => {
      window.scrollTo({ top: scrollPosition.current, behavior: 'instant' });
      heading.current?.focus({ preventScroll: true });
    });
  }

  async function openReview(request: DraftRequest) {
    setOpening(request.id);
    setErrors([]);
    setNotice('');
    try {
      const baseline = await loadContentReview(request.chapterId, request.slug);
      if (!baseline.draft) throw new Error('El borrador ya no está disponible. Actualiza las solicitudes.');
      scrollPosition.current = window.scrollY;
      setReview({ request, baseline });
    } catch (error) {
      setErrors([error instanceof Error ? error.message : 'No se pudo abrir la comparación.']);
    } finally {
      setOpening(null);
    }
  }

  function publicationSession() {
    const email = auth.currentUser?.email;
    if (!email) throw new Error('Inicia sesión nuevamente para publicar.');
    return { email, role: 'admin' };
  }

  async function publishReview(candidate: CourseDocument, baseline: ContentReviewBaseline) {
    if (!review || !sameReviewBaseline(review.baseline, baseline)) throw new Error(REVIEW_CONFLICT_MESSAGE);
    const current = await loadContentReview(candidate.chapterId, candidate.slug);
    if (!sameReviewBaseline(baseline, current)) throw new Error(REVIEW_CONFLICT_MESSAGE);
    await publishReviewedContent(candidate, current.revision, publicationSession(), true);
    removePublished(review.request.id);
    setNotice(`Se publicó «${candidate.title}».`);
    closeReview();
    void backupPublishedContent(candidate).catch(() => setErrors(current => [...current, `«${candidate.title}» se publicó, pero falló el respaldo en el repositorio.`]));
  }

  async function publishSelected() {
    if (performingBatch.current || !selectedRequests.length) return;
    const lot = selectedRequests;
    performingBatch.current = true;
    dialog.current?.close();
    setNotice('');
    setErrors([]);
    setProgress({ done: 0, total: lot.length });
    const published: CourseDocument[] = [];
    const failures: string[] = [];
    try {
      const session = publicationSession();
      const chapters = await loadCourseCatalog(true);
      for (const [index, request] of lot.entries()) {
        try {
          const chapter = chapters.find(item => item.number === request.chapterId && !item.archived);
          const section = chapter?.sections.find(item => item.slug === request.slug || shortSectionSlug(item) === request.slug);
          if (!section?.slug) throw new Error('La sección dejó de estar disponible.');
          const slug = shortSectionSlug(section);
          if (`${request.chapterId}_${slug}` !== request.id) throw new Error('La dirección de la solicitud cambió. Actualiza la lista.');
          const source = withSubtopicTitle({ schemaVersion: 2, chapterId: request.chapterId, slug, title: section.title, contentMarkdown: request.contentMarkdown }, section.title);
          if (!validateCourseDocument(source).success) throw new Error('El borrador no tiene contenido válido.');
          const { markdown } = migrateEquationLinks(source.contentMarkdown, chapters, findSubtopicNumber(chapters, source.chapterId, slug));
          const candidate = { ...source, contentMarkdown: markdown };
          await publishReviewedContent(candidate, request.revision, session, true);
          published.push(candidate);
          removePublished(request.id);
        } catch (error) {
          failures.push(`${request.title}: ${error instanceof Error ? error.message : 'No se pudo publicar.'}`);
        } finally {
          setProgress({ done: index + 1, total: lot.length });
        }
      }
      setNotice(`Publicadas: ${published.length} de ${lot.length}.`);
      setErrors(failures);
      for (const candidate of published) {
        try { await backupPublishedContent(candidate); }
        catch { setErrors(current => [...current, `«${candidate.title}» se publicó, pero falló el respaldo en el repositorio.`]); }
      }
    } catch (error) {
      setErrors([error instanceof Error ? error.message : 'No se pudo iniciar la publicación.']);
    } finally {
      performingBatch.current = false;
      setProgress(null);
    }
  }

  const formatName = (email: string) => {
    if (!email) return 'Desconocido';
    const parts = email.split('@')[0].split('.');
    if (parts.length >= 3) {
      const nombre = parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
      const apellido = parts[1].charAt(0).toUpperCase() + parts[1].slice(1);
      return `${nombre} ${apellido}`;
    }
    return email.split('@')[0];
  };

  const timeAgo = (dateStr: string) => {
    const date = new Date(dateStr);
    const seconds = Math.round((new Date().getTime() - date.getTime()) / 1000);
    const minutes = Math.round(seconds / 60);
    const hours = Math.round(minutes / 60);
    const days = Math.round(hours / 24);

    if (seconds < 60) return "hace un momento";
    if (minutes < 60) return `hace ${minutes} min`;
    if (hours < 24) return `hace ${hours} horas`;
    if (days === 1) return `hace 1 día`;
    if (days < 30) return `hace ${days} días`;
    return date.toLocaleDateString('es-PE');
  };

  if (loading && requests.length === 0) {
    return (
      <div className="flex h-full items-center justify-center p-12">
        <Loader2 className="w-8 h-8 animate-spin text-[#8B0000]" />
      </div>
    );
  }

  return <>
    {review?.baseline.draft && <div className="content-editor">
      <Suspense fallback={<p role="status" className="p-6 text-sm">Abriendo comparación…</p>}>
        <ContentReview fromQueue initialBaseline={review.baseline} candidate={review.baseline.draft} onClose={closeReview} onPublish={publishReview}
          onReloadDraft={(_, baseline) => setReview(current => current ? { ...current, baseline } : null)} />
      </Suspense>
    </div>}
    <div hidden={Boolean(review)} data-workspace-module className="max-w-6xl mx-auto p-6 text-[#3b2022]">
      {loadError && <div role="alert" className="mb-5 rounded-lg border border-[#d5baba] bg-[#f8eaea] p-4 text-sm"><p>{loadError}</p><button type="button" onClick={() => void fetchRequests()} className={`${workspaceButtonClass()} mt-3`}>Reintentar carga</button></div>}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 ref={heading} tabIndex={-1} className="text-3xl font-sans font-bold text-[#4b1719]">Solicitudes de Revisión</h1>
          <p className="text-sm text-[#8b6d6d] mt-1">Revisa y aprueba el contenido editado por los colaboradores.</p>
        </div>
      </div>
      {(notice || progress) && <div role="status" className="mb-3 rounded-lg border border-[#d5baba] bg-white p-3 text-sm">
        {notice || `Procesando ${progress?.done} de ${progress?.total} solicitudes…`}
        {notice && progress && ' Guardando las copias en el repositorio…'}
      </div>}
      {errors.length > 0 && <div role="alert" className="mb-3 rounded-lg border border-[#d5baba] bg-[#f8eaea] p-3 text-sm">
        <ul className="list-disc space-y-1 pl-5">{errors.map((error, index) => <li key={index}>{error}</li>)}</ul>
      </div>}

      <div className="bg-white rounded-xl border border-[#E5D7D4] shadow-sm overflow-hidden">
        <div className="px-4 py-4 border-b border-[#E5D7D4] bg-[#fbf7f4] flex flex-wrap items-center gap-2 sm:px-6">
          <MessageSquare className="w-4 h-4 text-[#8b6d6d]" aria-hidden="true" />
          <h3 className="font-semibold text-[#3E3030]">Pendientes de Aprobación</h3>
          <span className="ml-2 bg-[#f8eaea] text-[#8B0000] px-2 py-0.5 rounded-full text-xs font-bold">
            {requests.length}
          </span>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <button type="button" disabled={locked} onClick={() => void fetchRequests()} className={workspaceButtonClass('quiet', true)} aria-label="Actualizar solicitudes" title="Actualizar solicitudes"><RefreshCw className="size-4" aria-hidden="true" /></button>
            {requests.length > 0 && <>
              <button type="button" disabled={locked} onClick={() => setSelected(selectedRequests.length === requests.length ? [] : requests.map(item => item.id))} className={workspaceButtonClass()}>
                {selectedRequests.length === requests.length ? 'Quitar selección' : 'Seleccionar todas'}
              </button>
              <button type="button" disabled={locked || selectedRequests.length === 0} onClick={() => dialog.current?.showModal()} className={workspaceButtonClass('success')}>
                <CheckCircle2 className="size-4" aria-hidden="true" />Aprobar seleccionadas{selectedRequests.length > 0 && ` (${selectedRequests.length})`}
              </button>
            </>}
          </div>
        </div>
        
        <div className="divide-y divide-[#E5D7D4]">
          {requests.length === 0 && loadError ? <p className="px-6 py-12 text-sm text-[#756565]">La lista estará disponible cuando se complete la carga.</p> : requests.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <CheckCircle2 className="w-12 h-12 text-[#d1e8da] mx-auto mb-3" />
              <p className="text-[#5A4A4A] font-semibold">¡Todo al día!</p>
              <p className="text-sm text-[#756565] mt-1">No hay ninguna solicitud pendiente de revisión.</p>
            </div>
          ) : (
            requests.map(req => (
              <div
                key={req.id}
                className="group flex flex-col gap-3 px-4 py-3 hover:bg-[#FCF9F7] transition-colors sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <input type="checkbox" className="mt-3 size-4 shrink-0 accent-[#8B0000]" aria-label={`Seleccionar ${req.title}`} disabled={locked}
                    checked={selected.includes(req.id)} onChange={event => {
                      const checked = event.currentTarget.checked;
                      setSelected(current => checked ? [...current, req.id] : current.filter(id => id !== req.id));
                    }} />
                  <div className="w-10 h-10 rounded-lg bg-[#f5ecec] flex items-center justify-center text-[#7d6060] shrink-0 group-hover:bg-[#8B0000] group-hover:text-white transition-colors">
                    <FileText className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="flex flex-wrap items-center gap-2 font-semibold text-[#3E3030] group-hover:text-[#8B0000] transition-colors">
                      {req.sectionId && (
                        <span className="inline-flex shrink-0 items-center justify-center rounded bg-[#8B0000]/10 px-1.5 py-0.5 font-mono text-xs font-bold text-[#8B0000] border border-[#8B0000]/20">
                          {req.sectionId}
                        </span>
                      )}
                      <span className="min-w-0 break-words">Capítulo {req.chapterId} · {req.title}</span>
                    </h4>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-xs font-medium text-[#756565]">
                        Editado por <strong className="text-[#5A4A4A]">{formatName(req.authorEmail)}</strong>
                      </span>
                      <span className="w-1 h-1 rounded-full bg-[#d8c2c2]" />
                      <span className="text-xs text-[#967070]">
                        {timeAgo(req.updatedAt)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2 pl-7 sm:pl-0">
                  {!locked && <a href={editorLink(req)} data-astro-reload className={workspaceButtonClass('quiet', true)} aria-label={`Editar ${req.title}`} title="Editar y ver notas"><Pencil className="size-4" aria-hidden="true" /></a>}
                  <button type="button" disabled={locked} onClick={() => void openReview(req)} className={workspaceButtonClass()}>
                    {opening === req.id ? 'Abriendo…' : 'Revisar cambios'} <ChevronRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <dialog ref={dialog} aria-labelledby="confirmar-lote-titulo" className="m-auto w-[min(32rem,calc(100%-2rem))] max-h-[90dvh] overflow-auto rounded-xl border border-[#d5baba] bg-white p-5 text-[#3b2022] shadow-xl backdrop:bg-[#271719]/55">
        <h2 id="confirmar-lote-titulo" className="font-sans text-lg font-bold">Aprobar {selectedRequests.length} solicitudes</h2>
        <p className="mt-2 text-sm">Los estudiantes verán la versión enviada de cada tema seleccionado.</p>
        <ul className="my-4 max-h-48 list-disc space-y-1 overflow-auto pl-5 text-sm">
          {selectedRequests.map(request => <li key={request.id}>{request.sectionId && `${request.sectionId} · `}{request.title}</li>)}
        </ul>
        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" autoFocus onClick={() => dialog.current?.close()} className={workspaceButtonClass()}>Cancelar</button>
          <button type="button" onClick={() => void publishSelected()} className={workspaceButtonClass('success')}><CheckCircle2 className="size-4" aria-hidden="true" />Aprobar y publicar</button>
        </div>
      </dialog>
    </div>
  </>;
}
