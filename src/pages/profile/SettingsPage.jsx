import { useState } from 'react'
import {
  Bell,
  CheckCircle2,
  ChevronRight,
  Eye,
  EyeOff,
  HelpCircle,
  Lock,
  LogOut,
  Shield,
  User,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { Input } from '../../components/common/Input'
import { PageHeader } from '../../components/layout/PageHeader'
import { useAuth } from '../../hooks/useAuth'
import { cn } from '../../utils/cn'
import { getUserSettings, saveUserSettings } from '../../utils/settingsStorage'

function ToggleSwitch({ id, label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-1">
      <div className="min-w-0">
        <label htmlFor={id} className="block text-sm font-semibold text-main cursor-pointer">
          {label}
        </label>
        {description && (
          <p className="text-xs text-secondary">{description}</p>
        )}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer',
          checked ? 'bg-primary' : 'bg-[#CBD5E1]',
        )}
      >
        <span
          className={cn(
            'inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs transition-transform',
            checked ? 'translate-x-5.5' : 'translate-x-1',
          )}
        />
      </button>
    </div>
  )
}

/**
 * Settings screen covering personal info, password, notifications, privacy, help, and logout.
 */
export function SettingsPage() {
  const navigate = useNavigate()
  const { user, changePassword, logout } = useAuth()

  const [settings, setSettings] = useState(() => getUserSettings())

  // Change password state
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPasswords, setShowPasswords] = useState(false)
  const [pwError, setPwError] = useState('')
  const [pwSuccess, setPwSuccess] = useState('')

  const [showHelpDetails, setShowHelpDetails] = useState(false)

  const updateNotification = (key, value) => {
    const next = {
      ...settings,
      notifications: { ...settings.notifications, [key]: value },
    }
    setSettings(saveUserSettings(next))
  }

  const updatePrivacy = (key, value) => {
    const next = {
      ...settings,
      privacy: { ...settings.privacy, [key]: value },
    }
    setSettings(saveUserSettings(next))
  }

  const handlePasswordSubmit = (e) => {
    e.preventDefault()
    setPwError('')
    setPwSuccess('')

    if (!currentPassword) {
      setPwError('Please enter your current password.')
      return
    }
    if (newPassword.length < 8) {
      setPwError('New password must be at least 8 characters.')
      return
    }
    if (newPassword !== confirmPassword) {
      setPwError('New passwords do not match.')
      return
    }

    const res = changePassword({ currentPassword, newPassword })
    if (!res.ok) {
      setPwError(res.error)
      return
    }

    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
    setPwSuccess('Password updated successfully.')
  }

  const handleLogout = () => {
    logout()
    navigate('/welcome', { replace: true })
  }

  return (
    <div className="min-h-full">
      <PageHeader title="Settings" subtitle="Account & preferences" showBack />

      <main className="mx-auto max-w-3xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        {/* 1. Personal Information */}
        <Card
          hoverable
          onClick={() => navigate('/profile/edit')}
          className="flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-light-blue text-primary">
              <User className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-main">
                Personal Information
              </h2>
              <p className="truncate text-xs text-secondary">
                {user?.profile?.fullName || user?.fullName} · {user?.email}
              </p>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-secondary" />
        </Card>

        {/* 2. Change Password */}
        <Card className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-navy">
              <Lock className="h-4.5 w-4.5 text-primary" />
              <h2 className="text-sm font-bold">Change Password</h2>
            </div>
            <button
              type="button"
              onClick={() => setShowPasswords((p) => !p)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-navy cursor-pointer"
            >
              {showPasswords ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>Hide</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  <span>Show</span>
                </>
              )}
            </button>
          </div>

          {pwError && (
            <div
              role="alert"
              className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#B91C1C]"
            >
              {pwError}
            </div>
          )}

          {pwSuccess && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-2.5 text-xs font-medium text-[#0F766E]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{pwSuccess}</span>
            </div>
          )}

          <form onSubmit={handlePasswordSubmit} noValidate className="space-y-3">
            <Input
              label="Current Password"
              type={showPasswords ? 'text' : 'password'}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
            />
            <Input
              label="New Password"
              type={showPasswords ? 'text' : 'password'}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimum 8 characters"
            />
            <Input
              label="Confirm New Password"
              type={showPasswords ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
            />
            <Button type="submit" variant="primary" size="md" fullWidth>
              Update Password
            </Button>
          </form>
        </Card>

        {/* 3. Notification Preferences */}
        <Card className="space-y-3">
          <div className="flex items-center gap-2 text-navy">
            <Bell className="h-4.5 w-4.5 text-primary" />
            <h2 className="text-sm font-bold">Notification Preferences</h2>
          </div>
          <div className="divide-y divide-[#EDF2F7] space-y-2">
            <ToggleSwitch
              id="notif-study"
              label="Self-Paced Study Reminders"
              description="Optional gentle reminders to resume your materials"
              checked={settings.notifications.studyReminders}
              onChange={(v) => updateNotification('studyReminders', v)}
            />
            <ToggleSwitch
              id="notif-announcements"
              label="Academy Announcements"
              description="Updates from Trigenics® Academy"
              checked={settings.notifications.academyAnnouncements}
              onChange={(v) => updateNotification('academyAnnouncements', v)}
            />
            <ToggleSwitch
              id="notif-cert"
              label="Certification & Upgrade Updates"
              description="RTP® designation and in-person course notices"
              checked={settings.notifications.certificationUpdates}
              onChange={(v) => updateNotification('certificationUpdates', v)}
            />
          </div>
        </Card>

        {/* 4. Privacy Settings */}
        <Card className="space-y-3">
          <div className="flex items-center gap-2 text-navy">
            <Shield className="h-4.5 w-4.5 text-teal" />
            <h2 className="text-sm font-bold">Privacy Settings</h2>
          </div>
          <div className="divide-y divide-[#EDF2F7] space-y-2">
            <ToggleSwitch
              id="priv-directory"
              label="Directory Listing Visibility (Demo)"
              description="Control practitioner visibility in Centers of Excellence"
              checked={settings.privacy.directoryVisibility}
              onChange={(v) => updatePrivacy('directoryVisibility', v)}
            />
            <ToggleSwitch
              id="priv-local"
              label="Local Progress Persistence"
              description="Save study progress and cart state on this device"
              checked={settings.privacy.localProgressSync}
              onChange={(v) => updatePrivacy('localProgressSync', v)}
            />
          </div>
        </Card>

        {/* 5. Help and Support */}
        <Card className="space-y-3">
          <button
            type="button"
            onClick={() => setShowHelpDetails((p) => !p)}
            className="flex w-full items-center justify-between gap-3 text-left cursor-pointer"
          >
            <div className="flex items-center gap-2 text-navy">
              <HelpCircle className="h-4.5 w-4.5 text-primary" />
              <h2 className="text-sm font-bold">Help &amp; Support</h2>
            </div>
            <ChevronRight
              className={cn(
                'h-4 w-4 text-secondary transition-transform',
                showHelpDetails && 'rotate-90',
              )}
            />
          </button>

          {showHelpDetails && (
            <div className="space-y-2 border-t border-[#EDF2F7] pt-3 text-xs leading-relaxed text-secondary">
              <p>
                <strong className="text-main">Distance Learning:</strong> Course
                materials are studied at your own pace with no fixed deadlines.
                Take the online examination whenever you feel prepared.
              </p>
              <p>
                <strong className="text-main">Demo Mode:</strong> Account,
                progress, exam, certification, and store data are stored locally
                in your browser until backend integration is connected.
              </p>
            </div>
          )}
        </Card>

        {/* 6. Logout */}
        <Button
          variant="outline"
          size="lg"
          fullWidth
          leftIcon={<LogOut className="h-4 w-4 text-[#DC2626]" />}
          onClick={handleLogout}
          className="text-[#DC2626] border-[#FECACA] hover:bg-[#FEF2F2]"
        >
          Logout
        </Button>
      </main>
    </div>
  )
}
