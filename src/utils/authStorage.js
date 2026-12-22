const STORAGE_KEYS = {
  USERS: 'trigenics_mock_users',
  SESSION: 'trigenics_auth_session',
  DRAFT: 'trigenics_registration_draft',
}

const DEMO_USER = {
  id: 'user-demo-1',
  fullName: 'Dr. Sarah Johnson',
  email: 'demo@trigenics.org',
  phone: '+1 (415) 555-0192',
  password: 'Trigenics123!',
  profileCompleted: true,
  profile: {
    avatarUrl: '',
    fullName: 'Dr. Sarah Johnson',
    professionalTitle: 'Certified Trigenics Practitioner',
    specialization: 'Sports Neurology & Shoulder Rehab',
    experience: '8+ years',
    country: 'United States',
    qualifications: ['DC', 'RTP®', 'CSCS'],
  },
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function getStoredUsers() {
  const users = readJson(STORAGE_KEYS.USERS, [])
  const hasDemo = users.some(
    (u) => u.email.toLowerCase() === DEMO_USER.email.toLowerCase(),
  )
  if (!hasDemo) {
    const seeded = [DEMO_USER, ...users]
    writeJson(STORAGE_KEYS.USERS, seeded)
    return seeded
  }
  return users
}

export function saveStoredUser(user) {
  const users = getStoredUsers()
  const idx = users.findIndex(
    (u) => u.email.toLowerCase() === user.email.toLowerCase(),
  )
  if (idx >= 0) {
    users[idx] = user
  } else {
    users.push(user)
  }
  writeJson(STORAGE_KEYS.USERS, users)
  return user
}

export function getStoredSession() {
  const localSession = readJson(STORAGE_KEYS.SESSION, null)
  if (localSession) return localSession
  try {
    const sessionRaw = sessionStorage.getItem(STORAGE_KEYS.SESSION)
    return sessionRaw ? JSON.parse(sessionRaw) : null
  } catch {
    return null
  }
}

export function saveSession(session, rememberMe = true) {
  if (rememberMe) {
    writeJson(STORAGE_KEYS.SESSION, session)
    sessionStorage.removeItem(STORAGE_KEYS.SESSION)
  } else {
    sessionStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session))
    localStorage.removeItem(STORAGE_KEYS.SESSION)
  }
}

export function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.SESSION)
  sessionStorage.removeItem(STORAGE_KEYS.SESSION)
}

export function getRegistrationDraft() {
  return readJson(STORAGE_KEYS.DRAFT, null)
}

export function saveRegistrationDraft(draft) {
  writeJson(STORAGE_KEYS.DRAFT, draft)
}

export function clearRegistrationDraft() {
  localStorage.removeItem(STORAGE_KEYS.DRAFT)
}

export { DEMO_USER }
