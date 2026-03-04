import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import type { AuthSession, AuthUser } from '../types/auth'
import { getSession, setSession, clearSession } from '../services/sessionStorage'

const session = ref<AuthSession | null>(getSession())

export function useAuth() {
  const router = useRouter()

  const isAuthenticated = computed(() => session.value !== null)

  async function login(email: string, _password: string) {
    const user: AuthUser = {
      id: 'some-user-id',
      email,
      name: 'Demo User',
    }
    const newSession: AuthSession = { user, token: 'abc' }
    session.value = newSession
    setSession(newSession)
    await router.replace('/')
  }

  async function logout() {
    session.value = null
    clearSession()
    await router.replace('/auth/login')
  }

  function restoreSession() {
    session.value = getSession()
  }

  return {
    session,
    isAuthenticated,
    login,
    logout,
    restoreSession,
  }
}
