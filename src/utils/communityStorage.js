const FAVORITES_KEY = 'trigenics_favorite_practitioners'
const READ_ANNOUNCEMENTS_KEY = 'trigenics_read_announcements'

function readList(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function getFavoritePractitionerIds() {
  return new Set(readList(FAVORITES_KEY))
}

export function toggleFavoritePractitioner(practitionerId) {
  const set = getFavoritePractitionerIds()
  if (set.has(practitionerId)) {
    set.delete(practitionerId)
  } else {
    set.add(practitionerId)
  }
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(set)))
  return set
}

export function getReadAnnouncementIds() {
  return new Set(readList(READ_ANNOUNCEMENTS_KEY))
}

export function markAnnouncementAsRead(announcementId) {
  const set = getReadAnnouncementIds()
  set.add(announcementId)
  localStorage.setItem(READ_ANNOUNCEMENTS_KEY, JSON.stringify(Array.from(set)))
  return set
}

export function toggleAnnouncementRead(announcementId) {
  const set = getReadAnnouncementIds()
  if (set.has(announcementId)) {
    set.delete(announcementId)
  } else {
    set.add(announcementId)
  }
  localStorage.setItem(READ_ANNOUNCEMENTS_KEY, JSON.stringify(Array.from(set)))
  return set
}
