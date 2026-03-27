import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Sidebar from './components/Sidebar'
import Login       from './pages/Login'
import Register    from './pages/Register'
import Dashboard   from './pages/Dashboard'
import UsersPage   from './pages/UsersPage'
import TeachersPage from './pages/TeachersPage'
import AddTeacher  from './pages/AddTeacher'

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token')
  return token ? children : <Navigate to="/login" replace />
}

function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="page-content">
        {children}
      </div>
    </div>
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/"        element={<Navigate to="/dashboard" replace />} />
      <Route path="/login"   element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={
        <ProtectedRoute><AppLayout><Dashboard /></AppLayout></ProtectedRoute>
      } />
      <Route path="/users" element={
        <ProtectedRoute><AppLayout><UsersPage /></AppLayout></ProtectedRoute>
      } />
      <Route path="/teachers" element={
        <ProtectedRoute><AppLayout><TeachersPage /></AppLayout></ProtectedRoute>
      } />
      <Route path="/teachers/add" element={
        <ProtectedRoute><AppLayout><AddTeacher /></AppLayout></ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}
