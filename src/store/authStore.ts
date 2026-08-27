import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthState, User, Tenant, Branch } from '@/types'

interface AuthStore extends AuthState {
  setAuth: (user: User, tenant: Tenant, branch: Branch, token: string) => void
  setBranch: (branch: Branch) => void
  logout: () => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      tenant: null,
      branch: null,
      token: null,
      setAuth: (user, tenant, branch, token) =>
        set({ user, tenant, branch, token }),
      setBranch: (branch) => set({ branch }),
      logout: () => set({ user: null, tenant: null, branch: null, token: null }),
    }),
    {
      name: 'ks-pos-auth',
    }
  )
)
