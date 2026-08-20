import { useEffect, useState, type ReactNode } from 'react'
import { AuthContext } from './auth-context'
import * as authApi from '../api/auth'
import type { User } from '../api/auth'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    authApi
      .fetchMe()
      .then(({ user }) => setUser(user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  const login = async (email: string, password: string) => {
    const { user } = await authApi.login({ email, password })
    setUser(user)
  }

  const register = async (email: string, password: string, name: string) => {
    const { user } = await authApi.register({ email, password, name })
    setUser(user)
  }

  const logout = async () => {
    await authApi.logout()
    setUser(null)
  }

  const updateAvatar = async (file: File) => {
    const { user } = await authApi.uploadAvatar(file)
    setUser(user)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateAvatar }}>
      {children}
    </AuthContext.Provider>
  )
}
