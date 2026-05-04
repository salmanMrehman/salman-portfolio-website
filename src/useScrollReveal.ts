import { useEffect } from 'react'

/**
 * Adds class `revealed` to `[data-reveal]` elements when they enter the viewport.
 */
export function useScrollReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (nodes.length === 0) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
    )

    nodes.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
