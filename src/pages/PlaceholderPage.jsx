import { Layers, LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { Card } from '../components/common/Card'
import { PageHeader } from '../components/layout/PageHeader'
import { useAuth } from '../hooks/useAuth'

/**
 * Lightweight placeholder screen for top-level modules built in later phases.
 */
export function PlaceholderPage({ title, description, showSignOut = false }) {
  const navigate = useNavigate()
  const { logout } = useAuth()

  return (
    <div className="min-h-full">
      <PageHeader
        title={title}
        rightAction={
          showSignOut && (
            <button
              type="button"
              aria-label="Sign out"
              onClick={() => {
                logout()
                navigate('/welcome', { replace: true })
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-secondary transition-colors hover:bg-surface-muted hover:text-main cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          )
        }
      />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <Card className="mx-auto max-w-md space-y-4 py-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-light-blue text-primary">
            <Layers className="h-6 w-6" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-lg font-bold text-main">{title}</h2>
            <p className="text-sm text-secondary">{description}</p>
          </div>
          <Button variant="primary" size="md" onClick={() => navigate('/home')}>
            Back to Dashboard
          </Button>
        </Card>
      </main>
    </div>
  )
}
