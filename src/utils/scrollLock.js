let lockCount = 0
let savedRootStyles = null

/**
 * Lock scrolling on the root element so document.body never becomes an
 * independent scroll container beneath html { overflow-x: clip }, which would
 * detach position: sticky headers to the top of the document.
 */
export function lockPageScroll() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {}
  }

  const root = document.documentElement

  if (lockCount === 0) {
    const scrollbarWidth = Math.max(0, window.innerWidth - root.clientWidth)
    const scrollY = window.scrollY

    savedRootStyles = {
      overflow: root.style.overflow,
      paddingRight: root.style.paddingRight,
      scrollbarGap: root.style.getPropertyValue('--scrollbar-gap'),
    }

    root.style.overflow = 'hidden'

    if (scrollbarWidth > 0) {
      const computedPaddingRight =
        parseFloat(window.getComputedStyle(root).paddingRight) || 0
      root.style.paddingRight = `${computedPaddingRight + scrollbarWidth}px`
      root.style.setProperty('--scrollbar-gap', `${scrollbarWidth}px`)
    }

    if (window.scrollY !== scrollY) {
      window.scrollTo({ top: scrollY, behavior: 'instant' })
    }
  }

  lockCount += 1
  let released = false

  return () => {
    if (released) return
    released = true
    lockCount = Math.max(0, lockCount - 1)

    if (lockCount === 0 && savedRootStyles) {
      root.style.overflow = savedRootStyles.overflow
      root.style.paddingRight = savedRootStyles.paddingRight
      if (savedRootStyles.scrollbarGap) {
        root.style.setProperty('--scrollbar-gap', savedRootStyles.scrollbarGap)
      } else {
        root.style.removeProperty('--scrollbar-gap')
      }
      savedRootStyles = null
    }
  }
}
