export type Theme = 'light' | 'dark'

export const getInitialTheme = (): Theme => {
  if (typeof window !== 'undefined') {
    // Check for saved preference
    const savedTheme = localStorage.getItem('theme') as Theme
    if (savedTheme) return savedTheme

    // Check for system preference
    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches
    return prefersDark ? 'dark' : 'light'
  }
  return 'light' // Default for SSR
}

export const setTheme = (theme: Theme): void => {
  if (typeof window !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }
}

export const toggleTheme = (): Theme => {
  if (typeof window !== 'undefined') {
    const currentTheme =
      (document.documentElement.getAttribute('data-theme') as Theme) || 'light'
    const newTheme = currentTheme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    return newTheme
  }
  return 'light'
}
