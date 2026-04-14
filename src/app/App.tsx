import { lazy, Suspense, type ReactNode } from 'react'
import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom'

import { DeviceShell, StaffLayout, StudentLayout } from '../components/layout/AppLayout'
import { PrototypeProvider } from './PrototypeContext'

const SplashScreen = lazy(async () => ({
  default: (await import('../screens/SplashAndOnboarding')).SplashScreen,
}))
const OnboardingScreen = lazy(async () => ({
  default: (await import('../screens/SplashAndOnboarding')).OnboardingScreen,
}))
const AuthScreen = lazy(async () => ({
  default: (await import('../screens/auth/AuthScreens')).AuthScreen,
}))
const ForgotPasswordScreen = lazy(async () => ({
  default: (await import('../screens/auth/AuthScreens')).ForgotPasswordScreen,
}))
const RoleSelectScreen = lazy(async () => ({
  default: (await import('../screens/auth/AuthScreens')).RoleSelectScreen,
}))
const ProfileSetupScreen = lazy(async () => ({
  default: (await import('../screens/student/StudentScreens')).ProfileSetupScreen,
}))
const StudentHomeScreen = lazy(async () => ({
  default: (await import('../screens/student/StudentScreens')).StudentHomeScreen,
}))
const AiChatScreen = lazy(async () => ({
  default: (await import('../screens/student/StudentScreens')).AiChatScreen,
}))
const RecommendationsScreen = lazy(async () => ({
  default: (await import('../screens/student/StudentScreens')).RecommendationsScreen,
}))
const UniversityDetailScreen = lazy(async () => ({
  default: (await import('../screens/student/StudentScreens')).UniversityDetailScreen,
}))
const ChecklistScreen = lazy(async () => ({
  default: (await import('../screens/student/StudentScreens')).ChecklistScreen,
}))
const DocumentsScreen = lazy(async () => ({
  default: (await import('../screens/student/StudentScreens')).DocumentsScreen,
}))
const StudentProgressScreen = lazy(async () => ({
  default: (await import('../screens/student/StudentScreens')).StudentProgressScreen,
}))
const SavedScreen = lazy(async () => ({
  default: (await import('../screens/student/StudentScreens')).SavedScreen,
}))
const NotificationsScreen = lazy(async () => ({
  default: (await import('../screens/student/StudentScreens')).NotificationsScreen,
}))
const StaffDashboardScreen = lazy(async () => ({
  default: (await import('../screens/staff/StaffScreens')).StaffDashboardScreen,
}))
const StaffApplicationsScreen = lazy(async () => ({
  default: (await import('../screens/staff/StaffScreens')).StaffApplicationsScreen,
}))
const StaffApplicationDetailScreen = lazy(async () => ({
  default: (await import('../screens/staff/StaffScreens')).StaffApplicationDetailScreen,
}))
const StaffDocumentsScreen = lazy(async () => ({
  default: (await import('../screens/staff/StaffScreens')).StaffDocumentsScreen,
}))
const StaffStudentsScreen = lazy(async () => ({
  default: (await import('../screens/staff/StaffScreens')).StaffStudentsScreen,
}))
const StaffStudentDetailScreen = lazy(async () => ({
  default: (await import('../screens/staff/StaffScreens')).StaffStudentDetailScreen,
}))

function RouteFrame({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex h-full items-center justify-center bg-[linear-gradient(180deg,#eef4ff_0%,#f7f3ed_52%,#ffffff_100%)] px-8 text-center">
          <div className="space-y-4">
            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-[24px] bg-[linear-gradient(180deg,rgba(239,244,255,0.96),rgba(255,255,255,0.96))] shadow-[0_18px_34px_rgba(69,107,232,0.12)]">
              <div className="absolute inset-1 rounded-[20px] border border-white/90" />
              <div className="h-6 w-6 animate-pulse rounded-full bg-[linear-gradient(135deg,#456be8,#10b981)]" />
            </div>
            <p className="font-display text-xl font-semibold tracking-[-0.04em] text-slate-950">
              Loading Meridian
            </p>
            <p className="text-sm text-slate-500">Preparing the next polished screen...</p>
          </div>
        </div>
      }
    >
      {children}
    </Suspense>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <DeviceShell />,
    children: [
      { index: true, element: <RouteFrame><SplashScreen /></RouteFrame> },
      { path: 'onboarding', element: <RouteFrame><OnboardingScreen /></RouteFrame> },
      { path: 'auth', element: <Navigate replace to="/auth/login" /> },
      { path: 'auth/login', element: <RouteFrame><AuthScreen mode="login" /></RouteFrame> },
      { path: 'auth/signup', element: <RouteFrame><AuthScreen mode="signup" /></RouteFrame> },
      { path: 'auth/recovery', element: <RouteFrame><ForgotPasswordScreen /></RouteFrame> },
      { path: 'role-select', element: <RouteFrame><RoleSelectScreen /></RouteFrame> },
      { path: 'student/profile-setup', element: <RouteFrame><ProfileSetupScreen /></RouteFrame> },
      {
        path: 'student',
        element: <StudentLayout />,
        children: [
          { index: true, element: <Navigate replace to="/student/home" /> },
          { path: 'home', element: <RouteFrame><StudentHomeScreen /></RouteFrame> },
          { path: 'ai-chat', element: <RouteFrame><AiChatScreen /></RouteFrame> },
          { path: 'recommendations', element: <RouteFrame><RecommendationsScreen /></RouteFrame> },
          { path: 'university/:id', element: <RouteFrame><UniversityDetailScreen /></RouteFrame> },
          { path: 'checklist/:id', element: <RouteFrame><ChecklistScreen /></RouteFrame> },
          { path: 'documents', element: <RouteFrame><DocumentsScreen /></RouteFrame> },
          { path: 'progress', element: <RouteFrame><StudentProgressScreen /></RouteFrame> },
          { path: 'saved', element: <RouteFrame><SavedScreen /></RouteFrame> },
          { path: 'notifications', element: <RouteFrame><NotificationsScreen /></RouteFrame> },
        ],
      },
      {
        path: 'staff',
        element: <StaffLayout />,
        children: [
          { index: true, element: <Navigate replace to="/staff/dashboard" /> },
          { path: 'dashboard', element: <RouteFrame><StaffDashboardScreen /></RouteFrame> },
          { path: 'applications', element: <RouteFrame><StaffApplicationsScreen /></RouteFrame> },
          { path: 'applications/:id', element: <RouteFrame><StaffApplicationDetailScreen /></RouteFrame> },
          { path: 'documents', element: <RouteFrame><StaffDocumentsScreen /></RouteFrame> },
          { path: 'students', element: <RouteFrame><StaffStudentsScreen /></RouteFrame> },
          { path: 'students/:id', element: <RouteFrame><StaffStudentDetailScreen /></RouteFrame> },
        ],
      },
      { path: '*', element: <Navigate replace to="/" /> },
    ],
  },
])

export function App() {
  return (
    <PrototypeProvider>
      <RouterProvider router={router} />
    </PrototypeProvider>
  )
}
