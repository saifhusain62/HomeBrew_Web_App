import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import CustomCursor from './components/CustomCursor'
import { SmoothScroll } from './lib/smooth'
import { Login, Signup } from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Schedule from './pages/Schedule'
import Jobs from './pages/Jobs'
import Customers from './pages/Customers'
import Invoices from './pages/Invoices'
import Team from './pages/Team'
import Reports from './pages/Reports'
import Settings from './pages/Settings'

const titles = {
  '/login': 'Sign in', '/signup': 'Create your workspace', '/dashboard': 'Dashboard', '/schedule': 'Schedule', '/jobs': 'Jobs',
  '/customers': 'Customers', '/invoices': 'Invoices', '/team': 'Team', '/reports': 'Reports', '/settings': 'Settings',
}

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = `${titles[pathname] || 'HomeBrew'} · HomeBrew`
  }, [pathname])

  return (
    <SmoothScroll>
      <CustomCursor />
      <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/invoices" element={<Invoices />} />
        <Route path="/team" element={<Team />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </SmoothScroll>
  )
}
