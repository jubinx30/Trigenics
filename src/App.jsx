import { MobileFrame } from './components/layout/MobileFrame'
import { AuthProvider } from './context/AuthContext'
import { AppRouter } from './routes/AppRouter'

export default function App() {
  return (
    <AuthProvider>
      <MobileFrame>
        <AppRouter />
      </MobileFrame>
    </AuthProvider>
  )
}
