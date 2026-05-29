// This is the main App component that defines the routing for the application.
// It uses React Router to set up different routes for the login, registration,
// dashboard, analysis, history, and results pages. The dashboard, analysis,
// history, and results routes are protected using the ProtectedRoute component,
// which checks if the user is authenticated before allowing access.
// If a user tries to access a protected route without being authenticated,
// they will be redirected to the login page. The app also includes a default
// route that redirects to the login page if no specific route is matched.


import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Analyze from './pages/Analyze'
import History from './pages/History'
import Results from './pages/Results'
import ProtectedRoute from './Components/ProtectedRoute'
import PersonaModal from './Components/personaModal'
import ResultsPanel from './Components/ResultsPanel'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/analyze" element={<ProtectedRoute><Analyze /></ProtectedRoute>} />
      <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
      <Route path="/results/:analysisId" element={<ProtectedRoute><Results /></ProtectedRoute>} />
    </Routes>
  )
}

export default App
