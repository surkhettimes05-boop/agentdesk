import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/theme-provider'
import { Header } from '@/components/dashboard/header'
import './globals.css'

export const metadata: Metadata = {
  title: 'AgentDesk - AI Workforce Operating System',
  description: 'Manage AI-powered content generation for your business',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className="bg-background text-foreground">
        <ThemeProvider>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <footer className="border-t border-border mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-sm text-muted-foreground">
              <p>&copy; 2024 AgentDesk. AI Workforce Operating System.</p>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  )
}
