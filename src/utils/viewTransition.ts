// View Transitions API wrapper
export function navigateWithTransition(callback: () => void) {
  if ('startViewTransition' in document) {
    // @ts-expect-error - startViewTransition is not yet in TS types
    document.startViewTransition(callback)
  } else {
    callback()
  }
}
