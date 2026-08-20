import { createContext } from 'react'
import type { User } from '../api/auth'

export interface AuthContextValue {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => Promise<void>
  updateAvatar: (file: File) => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
