import { useCallback, useMemo, useState } from 'react'
import { AuthContext } from './AuthContextValue'
import {
  clearRegistrationDraft,
  clearSession,
  getRegistrationDraft,
  getStoredSession,
  getStoredUsers,
  saveRegistrationDraft,
  saveSession,
  saveStoredUser,
} from '../utils/authStorage'

/**
 * Provides local mock authentication and onboarding state backed by localStorage.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const session = getStoredSession()
    if (!session?.email) return null
    const users = getStoredUsers()
    return (
      users.find((u) => u.email.toLowerCase() === session.email.toLowerCase()) ||
      null
    )
  })

  const [registrationDraft, setRegistrationDraft] = useState(() =>
    getRegistrationDraft(),
  )

  const login = useCallback(({ email, password, rememberMe = true }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const users = getStoredUsers()
    const found = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password,
    )

    if (!found) {
      return {
        ok: false,
        error: 'Invalid email or password. Try demo@trigenics.org / Trigenics123!',
      }
    }

    saveSession(
      { email: found.email, loggedInAt: new Date().toISOString() },
      rememberMe,
    )
    setUser(found)
    return { ok: true, user: found }
  }, [])

  const startRegistration = useCallback((formData) => {
    const normalizedEmail = formData.email.trim().toLowerCase()
    const users = getStoredUsers()
    const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail)

    if (exists) {
      return {
        ok: false,
        error: 'An account with this email already exists. Please sign in.',
      }
    }

    const draft = {
      id: `user-${Date.now()}`,
      fullName: formData.fullName.trim(),
      email: normalizedEmail,
      phone: formData.phone.trim(),
      password: formData.password,
      termsAccepted: Boolean(formData.termsAccepted),
      profileCompleted: false,
    }

    saveRegistrationDraft(draft)
    setRegistrationDraft(draft)
    return { ok: true, draft }
  }, [])

  const completeProfileSetup = useCallback(
    (profileData) => {
      const baseUser = registrationDraft || user
      if (!baseUser) {
        return {
          ok: false,
          error: 'No active registration found. Please register first.',
        }
      }

      const completedUser = {
        ...baseUser,
        fullName: profileData.fullName.trim(),
        profileCompleted: true,
        profile: {
          avatarUrl: profileData.avatarUrl || '',
          fullName: profileData.fullName.trim(),
          professionalTitle: profileData.professionalTitle.trim(),
          specialization: profileData.specialization,
          experience: profileData.experience,
          country: profileData.country,
          qualifications: profileData.qualifications,
        },
      }

      saveStoredUser(completedUser)
      saveSession(
        { email: completedUser.email, loggedInAt: new Date().toISOString() },
        true,
      )
      clearRegistrationDraft()
      setRegistrationDraft(null)
      setUser(completedUser)

      return { ok: true, user: completedUser }
    },
    [registrationDraft, user],
  )

  const updateProfile = useCallback(
    (profileData) => {
      if (!user) return { ok: false, error: 'No active user session.' }
      const updatedUser = {
        ...user,
        fullName: profileData.fullName.trim(),
        profile: {
          ...(user.profile || {}),
          avatarUrl: profileData.avatarUrl ?? user.profile?.avatarUrl ?? '',
          fullName: profileData.fullName.trim(),
          professionalTitle: profileData.professionalTitle.trim(),
          specialization: profileData.specialization,
          experience: profileData.experience ?? user.profile?.experience ?? '',
          country: profileData.country,
          qualifications:
            profileData.qualifications ?? user.profile?.qualifications ?? [],
        },
      }
      saveStoredUser(updatedUser)
      setUser(updatedUser)
      return { ok: true, user: updatedUser }
    },
    [user],
  )

  const changePassword = useCallback(
    ({ currentPassword, newPassword }) => {
      if (!user) return { ok: false, error: 'No active user session.' }
      if (user.password !== currentPassword) {
        return { ok: false, error: 'Current password is incorrect.' }
      }
      const updatedUser = {
        ...user,
        password: newPassword,
      }
      saveStoredUser(updatedUser)
      setUser(updatedUser)
      return { ok: true }
    },
    [user],
  )

  const logout = useCallback(() => {
    clearSession()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      registrationDraft,
      login,
      startRegistration,
      completeProfileSetup,
      updateProfile,
      changePassword,
      logout,
    }),
    [
      user,
      registrationDraft,
      login,
      startRegistration,
      completeProfileSetup,
      updateProfile,
      changePassword,
      logout,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
