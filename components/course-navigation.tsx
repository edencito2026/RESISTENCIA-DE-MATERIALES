import { useEffect, useState } from 'react'
import { Sidebar, type TextbookLayoutProps } from './textbook-layout'

export type CourseNavigationProps = Pick<TextbookLayoutProps, 'activeSlug' | 'customChapters'>

export default function CourseNavigation({ activeSlug, customChapters }: CourseNavigationProps) {
  const [open, setOpen] = useState(false)
  const [focusMode, setFocusMode] = useState(false)

  useEffect(() => {
    const show = () => setOpen(true)
    const reset = () => { setOpen(false); setFocusMode(false) }
    const focus = (event: Event) => {
      setFocusMode((event as CustomEvent<boolean>).detail)
      setOpen(false)
    }
    const search = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') setOpen(false)
    }
    document.addEventListener('course:open-menu', show)
    document.addEventListener('course:focus-mode', focus)
    document.addEventListener('astro:before-swap', reset)
    document.addEventListener('keydown', search)
    return () => {
      document.removeEventListener('course:open-menu', show)
      document.removeEventListener('course:focus-mode', focus)
      document.removeEventListener('astro:before-swap', reset)
      document.removeEventListener('keydown', search)
    }
  }, [])
  useEffect(() => {
    document.dispatchEvent(new CustomEvent('course:menu-state', { detail: open }))
  }, [open])

  return <div className="persistent-course-navigation" hidden={focusMode}>
    <Sidebar open={open} onClose={() => setOpen(false)} activeSlug={activeSlug}
      customChapters={customChapters} />
  </div>
}
