import { useEffect, useState, type ReactNode } from 'react'
import { AdminAuthContext } from './admin-auth-context'
import * as adminApi from '../api/admin'

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    adminApi
      .adminMe()
      .then(() => setIsAdmin(true))
      .catch(() => setIsAdmin(false))
      .finally(() => setLoading(false))
  }, [])

  const login = async (email: string, password: string) => {
    await adminApi.adminLogin(email, password)
    setIsAdmin(true)
  }

  const logout = async () => {
    await adminApi.adminLogout()
    setIsAdmin(false)
  }

  return <AdminAuthContext.Provider value={{ isAdmin, loading, login, logout }}>{children}</AdminAuthContext.Provider>
}
