import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { useAuth } from '../hooks/useAuth'
import { LoginScreen } from '../pages/auth/LoginScreen'
import { RegisterScreen } from '../pages/auth/RegisterScreen'
import { RegistrationSuccessScreen } from '../pages/auth/RegistrationSuccessScreen'
import { SplashScreen } from '../pages/auth/SplashScreen'
import { TrainerProfileSetupScreen } from '../pages/auth/TrainerProfileSetupScreen'
import { WelcomeScreen } from '../pages/auth/WelcomeScreen'
import { DashboardPage } from '../pages/home/DashboardPage'
import { CheckoutPage } from '../pages/store/CheckoutPage'
import { OrderSuccessPage } from '../pages/store/OrderSuccessPage'
import { ProductDetailPage } from '../pages/store/ProductDetailPage'
import { ProductListingPage } from '../pages/store/ProductListingPage'
import { ShoppingCartPage } from '../pages/store/ShoppingCartPage'
import { StoreHomePage } from '../pages/store/StoreHomePage'
import { AnnouncementDetailPage } from '../pages/community/AnnouncementDetailPage'
import { AnnouncementsPage } from '../pages/community/AnnouncementsPage'
import { CentersOfExcellencePage } from '../pages/community/CentersOfExcellencePage'
import { CommunityHomePage } from '../pages/community/CommunityHomePage'
import { PractitionerDetailPage } from '../pages/community/PractitionerDetailPage'
import { TrigenistLocatorPage } from '../pages/community/TrigenistLocatorPage'
import { CertificateDetailsPage } from '../pages/certifications/CertificateDetailsPage'
import { CertificationSuccessPage } from '../pages/certifications/CertificationSuccessPage'
import { MyCertificationsPage } from '../pages/certifications/MyCertificationsPage'
import { UpgradeDesignationPage } from '../pages/certifications/UpgradeDesignationPage'
import { CourseDetailPage } from '../pages/learning/CourseDetailPage'
import { CourseStudyOverviewPage } from '../pages/learning/CourseStudyOverviewPage'
import { DocumentReaderPage } from '../pages/learning/DocumentReaderPage'
import { ExamConfirmPage } from '../pages/learning/ExamConfirmPage'
import { ExamIntroPage } from '../pages/learning/ExamIntroPage'
import { ExamResultPage } from '../pages/learning/ExamResultPage'
import { ExamSessionPage } from '../pages/learning/ExamSessionPage'
import { ExploreCoursesPage } from '../pages/learning/ExploreCoursesPage'
import { LearningProgressPage } from '../pages/learning/LearningProgressPage'
import { ResourceDetailPage } from '../pages/learning/ResourceDetailPage'
import { StudyMaterialsLibraryPage } from '../pages/learning/StudyMaterialsLibraryPage'
import { EditProfilePage } from '../pages/profile/EditProfilePage'
import { ProfilePage } from '../pages/profile/ProfilePage'
import { SettingsPage } from '../pages/profile/SettingsPage'

function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) {
    return <Navigate to="/welcome" replace />
  }
  return children
}

/**
 * Application router managing onboarding/auth flows and main app tabs.
 */
export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Onboarding & Authentication */}
        <Route path="/" element={<SplashScreen />} />
        <Route path="/welcome" element={<WelcomeScreen />} />
        <Route path="/register" element={<RegisterScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route
          path="/onboarding/profile-setup"
          element={<TrainerProfileSetupScreen />}
        />
        <Route
          path="/onboarding/success"
          element={<RegistrationSuccessScreen />}
        />

        {/* Authenticated App Shell */}
        <Route
          element={
            <RequireAuth>
              <AppLayout />
            </RequireAuth>
          }
        >
          <Route path="/home" element={<DashboardPage />} />
          <Route path="/learning" element={<ExploreCoursesPage />} />
          <Route path="/learning/:courseId" element={<CourseDetailPage />} />
          <Route
            path="/learning/:courseId/study"
            element={<CourseStudyOverviewPage />}
          />
          <Route
            path="/learning/:courseId/materials"
            element={<StudyMaterialsLibraryPage />}
          />
          <Route
            path="/learning/:courseId/reader/:resourceId"
            element={<DocumentReaderPage />}
          />
          <Route
            path="/learning/:courseId/resources/:resourceId"
            element={<ResourceDetailPage />}
          />
          <Route
            path="/learning/:courseId/progress"
            element={<LearningProgressPage />}
          />
          <Route
            path="/learning/:courseId/exam"
            element={<ExamIntroPage />}
          />
          <Route
            path="/learning/:courseId/exam/result"
            element={<ExamResultPage />}
          />
          <Route path="/certifications" element={<MyCertificationsPage />} />
          <Route
            path="/certifications/upgrade"
            element={<UpgradeDesignationPage />}
          />
          <Route
            path="/certifications/:courseId"
            element={<CertificateDetailsPage />}
          />
          <Route
            path="/certifications/:courseId/success"
            element={<CertificationSuccessPage />}
          />
          <Route path="/community" element={<CommunityHomePage />} />
          <Route
            path="/community/centers"
            element={<CentersOfExcellencePage />}
          />
          <Route
            path="/community/practitioners/:practitionerId"
            element={<PractitionerDetailPage />}
          />
          <Route path="/community/locator" element={<TrigenistLocatorPage />} />
          <Route
            path="/community/announcements"
            element={<AnnouncementsPage />}
          />
          <Route
            path="/community/announcements/:announcementId"
            element={<AnnouncementDetailPage />}
          />
          <Route path="/store" element={<StoreHomePage />} />
          <Route path="/store/products" element={<ProductListingPage />} />
          <Route
            path="/store/products/:productId"
            element={<ProductDetailPage />}
          />
          <Route path="/store/cart" element={<ShoppingCartPage />} />
          <Route path="/store/checkout" element={<CheckoutPage />} />
          <Route path="/store/order-success" element={<OrderSuccessPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/profile/edit" element={<EditProfilePage />} />
          <Route path="/profile/settings" element={<SettingsPage />} />
        </Route>

        {/* Distraction-Free Examination Flow */}
        <Route
          path="/learning/:courseId/exam/session"
          element={
            <RequireAuth>
              <ExamSessionPage />
            </RequireAuth>
          }
        />
        <Route
          path="/learning/:courseId/exam/confirm"
          element={
            <RequireAuth>
              <ExamConfirmPage />
            </RequireAuth>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
