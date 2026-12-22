
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet
} from 'react-router-dom'

import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Patients from './pages/Patients'
import Doctors from './pages/Doctors'
import Appointments from './pages/Appointments'
import Management from './pages/Management'
import DoctorDashboard from './pages/DoctorDashboard'
import PatientDashboard from './pages/PatientDashboard'
import ManagementSetup from './pages/ManagementSetup'
import './App.css'

function getHomePath(role) {
  if (role === 'doctor') return '/doctor-dashboard'
  if (role === 'patient') return '/patient-dashboard'
  if (role === 'admin') return '/'
  return '/login'
}

function ProtectedRoute() {
  const token = localStorage.getItem('token')

  return token ? <Outlet /> : <Navigate to="/login" replace />
}

function RoleRoute({ roles }) {
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  if (user && roles.includes(user.role)) {
    return <Outlet />
  }

  return <Navigate to={getHomePath(user?.role)} replace />
}

function MainLayout() {
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('admin')
    window.location.href = '/login'
  }

  return (
    <div className="app-layout">
      <Sidebar onLogout={handleLogout} />

      <div className="main-layout">
        <Navbar />

        <main className="main-content">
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
  <Route path="/login" element={<Login />} />
  <Route path="/setup-management" element={<ManagementSetup />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>

            {/* MANAGEMENT ROUTES */}
            <Route element={<RoleRoute roles={['admin']} />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/patients" element={<Patients />} />
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/management" element={<Management />} />
            </Route>

            {/* DOCTOR ROUTE */}
            <Route element={<RoleRoute roles={['doctor']} />}>
              <Route
                path="/doctor-dashboard"
                element={<DoctorDashboard />}
              />
            </Route>

            {/* PATIENT ROUTE */}
            <Route element={<RoleRoute roles={['patient']} />}>
              <Route
                path="/patient-dashboard"
                element={<PatientDashboard />}
              />
            </Route>

          </Route>
        </Route>

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
