import React from 'react'
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import { Header } from './components/Header'
import { Landing } from './pages/Landing'
import { Dashboard } from './pages/Dashboard'

// Layout principal con header
const Layout: React.FC = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <footer style={{
        borderTop: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-card)',
        padding: 'var(--spacing-lg) 0',
        marginTop: 'var(--spacing-3xl)'
      }}>
        <div className="container">
          <div className="flex-between">
            <div>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
                © 2024 Blofin Autopilot. Todos los derechos reservados.
              </p>
            </div>
            <div className="flex" style={{ gap: 'var(--spacing-lg)' }}>
              <a href="#" style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
                Términos de Servicio
              </a>
              <a href="#" style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
                Política de Privacidad
              </a>
              <a href="#" style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
                Soporte
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Configuración del router
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Landing />
      },
      {
        path: 'dashboard',
        element: <Dashboard />
      }
    ]
  }
])

export const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />
}
