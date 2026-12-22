
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'

import Login from './pages/login'
import SetupManagement from './pages/SetupManagement'
import Dashboard from './pages/Dashboard'
import Patients from './pages/Patients'
import Doctors from './pages/Doctors'
import Appointments from './pages/Appointments'

import Sidebar from './components/sidebar'
import Navbar from './components/Navbar'

import './App.css'

function ProtectedRoute() {
  const token = localStorage.getItem('token')

  return token ? <Outlet /> : <Navigate to="/" replace />
}

function MainLayout() {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/setup-management"
          element={<SetupManagement />}
        />

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/appointments" element={<Appointments />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
