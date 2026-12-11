import { workspaceFetch } from './workspace-api'
import { isContentReviewBaseline, type ContentReviewBaseline } from './content-review'
import type { CourseDocument } from './content-schema'

export async function loadContentReview(chapter: string, slug: string, signal?: AbortSignal): Promise<ContentReviewBaseline> {
  const parameters = new URLSearchParams({ chapter, slug })
  const response = await workspaceFetch(`/api/content-review?${parameters}`, { cache: 'no-store', signal })
  const data = await response.json()
  if (!response.ok) throw new Error(data.error || 'No se pudo cargar la versión publicada. Reintenta antes de aprobar.')
  if (!isContentReviewBaseline(data) || data.chapterId !== chapter) throw new Error('La respuesta de comparación no es válida. Reintenta antes de aprobar.')
  return data
}

export async function backupPublishedContent({ chapterId, slug, title, contentMarkdown }: CourseDocument) {
  const response = await workspaceFetch('/api/publish', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chapterId, slug, title, contentMarkdown }),
  })
  if (!response.ok) throw new Error('No se pudo guardar la copia en el repositorio.')
}
