import { useSyncExternalStore } from 'react'

const q = matchMedia('(min-width: 820px)')
const subscribe = (f: () => void) => { q.addEventListener('change', f); return () => q.removeEventListener('change', f) }

/** Illustrations are recomposed, not shrunk, below this width. */
export const useWide = () => useSyncExternalStore(subscribe, () => q.matches)
