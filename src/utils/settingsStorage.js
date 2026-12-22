const SETTINGS_KEY = 'trigenics_user_settings'

const DEFAULT_SETTINGS = {
  notifications: {
    studyReminders: true,
    academyAnnouncements: true,
    certificationUpdates: true,
  },
  privacy: {
    directoryVisibility: true,
    localProgressSync: true,
  },
}

export function getUserSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return DEFAULT_SETTINGS
    const parsed = JSON.parse(raw)
    return {
      notifications: {
        ...DEFAULT_SETTINGS.notifications,
        ...(parsed.notifications || {}),
      },
      privacy: {
        ...DEFAULT_SETTINGS.privacy,
        ...(parsed.privacy || {}),
      },
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function saveUserSettings(nextSettings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(nextSettings))
  return nextSettings
}
