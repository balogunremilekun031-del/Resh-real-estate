import { onMounted, onUnmounted, nextTick } from 'vue'

const SELECTORS = '.reveal, .reveal-left, .reveal-right, .reveal-up, .stagger-children, .stagger-left'

export function useScrollAnimation() {
  let scrollObserver = null
  let mutationObserver = null

  function observeElements() {
    if (!scrollObserver) return
    document.querySelectorAll(SELECTORS).forEach((el) => {
      // Only observe elements not already animated
      if (!el.classList.contains('animate-in')) {
        scrollObserver.observe(el)
      }
    })
  }

  onMounted(async () => {
    // Wait for child components to render
    await nextTick()

    scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
            scrollObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    )

    // Initial observation
    observeElements()

    // Watch for new elements added by RouterView navigation
    mutationObserver = new MutationObserver(() => {
      nextTick().then(observeElements)
    })

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    })
  })

  onUnmounted(() => {
    if (scrollObserver) scrollObserver.disconnect()
    if (mutationObserver) mutationObserver.disconnect()
  })
}
