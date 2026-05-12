import * as React from 'react'

interface ThemeProviderProps {
  children: React.ReactNode
  attribute?: string
  defaultTheme?: string
  enableSystem?: boolean
}

export function ThemeProvider({
  children,
  attribute = 'class',
  defaultTheme = 'dark',
}: ThemeProviderProps) {
  React.useEffect(() => {
    const root = document.documentElement
    root.classList.add('dark')
  }, [])

  return <>{children}</>
}
