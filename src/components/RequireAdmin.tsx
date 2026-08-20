import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAdminAuth } from '../context/useAdminAuth'

function RequireAdmin({ children }: { children: ReactNode }) {
  const { isAdmin, loading } = useAdminAuth()

  if (loading) return null
  if (!isAdmin) return <Navigate to="/admin" replace />

  return children
}

export default RequireAdmin
