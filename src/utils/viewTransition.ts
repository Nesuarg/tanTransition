// View Transitions API wrapper
export function navigateWithTransition(callback: () => void) {
  if ('startViewTransition' in document) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(document as any).startViewTransition(callback)
  } else {
    callback()
  }
}
