import { useEffect } from 'react'

// Sets the document title for a route and restores the default when the route unmounts.
export function useTitle(title: string) {
  useEffect(() => {
    const previous = document.title
    document.title = title
    return () => {
      document.title = previous
    }
  }, [title])
}
