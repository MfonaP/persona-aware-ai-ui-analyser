// This is the entry point of the React application.
// It sets up the root component and wraps it with necessary providers
// for routing and context. The BrowserRouter is used for client-side routing,
// while the AuthProvider and CanvasProvider provide context for authentication 
// and canvas state management across the app. The StrictMode is used to
// highlight potential problems in the application during development.
// Finally, it renders the App component, which contains the main application
// logic and routing.


import { BrowserRouter } from 'react-router-dom'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext'
import { CanvasProvider } from './context/CanvasContext'

import './styles/global.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CanvasProvider>
          <App />
        </CanvasProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
