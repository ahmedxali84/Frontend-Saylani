import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './hooks/useAuth';
import Header from './components/Layout/Header';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import UploadReport from './pages/UploadReport';
import ViewReport from './pages/ViewReport';
import AddVitals from './pages/AddVitals';
import Timeline from './pages/Timeline';
import Settings from './pages/Settings';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="soul-loading">
            <div className="loading-logo">
              <div className="logo-core">
                <span className="logo-icon">💚</span>
              </div>
              <div className="loading-orbits">
                <div className="orbit"></div>
                <div className="orbit"></div>
                <div className="orbit"></div>
              </div>
            </div>
            <h2>HealthMate</h2>
            <p>Preparing your healing space...</p>
          </div>
        </div>
        
        <style jsx>{`
          .loading-screen {
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
          }

          .loading-content {
            text-align: center;
          }

          .soul-loading {
            animation: fadeIn 1s ease-in;
          }

          .loading-logo {
            position: relative;
            width: 100px;
            height: 100px;
            margin: 0 auto 2rem;
          }

          .logo-core {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, #10b981, #3b82f6);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 3;
            animation: logoPulse 2s ease-in-out infinite;
          }

          .logo-icon {
            font-size: 2rem;
            animation: iconFloat 2s ease-in-out infinite;
          }

          .loading-orbits .orbit {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            border: 1px solid rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            animation: orbitSpin 3s linear infinite;
          }

          .loading-orbits .orbit:nth-child(1) {
            width: 80px;
            height: 80px;
            animation-delay: 0s;
          }

          .loading-orbits .orbit:nth-child(2) {
            width: 100px;
            height: 100px;
            animation-delay: -1s;
          }

          .loading-orbits .orbit:nth-child(3) {
            width: 120px;
            height: 120px;
            animation-delay: -2s;
          }

          .soul-loading h2 {
            font-size: 2.5rem;
            margin-bottom: 0.5rem;
            font-weight: 700;
          }

          .soul-loading p {
            font-size: 1.1rem;
            opacity: 0.8;
          }

          @keyframes logoPulse {
            0%, 100% { transform: translate(-50%, -50%) scale(1); }
            50% { transform: translate(-50%, -50%) scale(1.1); }
          }

          @keyframes iconFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-3px); }
          }

          @keyframes orbitSpin {
            0% { transform: translate(-50%, -50%) rotate(0deg); }
            100% { transform: translate(-50%, -50%) rotate(360deg); }
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/auth" replace />;
};

// Public Route Component
const PublicRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="soul-loading">
            <div className="loading-logo">
              <div className="logo-core">
                <span className="logo-icon">💚</span>
              </div>
            </div>
            <h2>HealthMate</h2>
            <p>Welcome to healing...</p>
          </div>
        </div>
      </div>
    );
  }

  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />;
};

function AppContent() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="app-container">
      {isAuthenticated && <Header />}
      
      <main className={isAuthenticated ? 'authenticated-main' : 'public-main'}>
        <Routes>
          {/* Public Route - Auth Page */}
          <Route 
            path="/auth" 
            element={
              <PublicRoute>
                <Auth />
              </PublicRoute>
            } 
          />
          
          {/* Protected Routes */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/upload" 
            element={
              <ProtectedRoute>
                <UploadReport />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/report/:id" 
            element={
              <ProtectedRoute>
                <ViewReport />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/vitals" 
            element={
              <ProtectedRoute>
                <AddVitals />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/timeline" 
            element={
              <ProtectedRoute>
                <Timeline />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/settings" 
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            } 
          />
          
          {/* Redirect root to auth page */}
          <Route path="/" element={<Navigate to="/auth" replace />} />
          
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/auth" replace />} />
        </Routes>
      </main>

      <style jsx>{`
        .app-container {
          min-height: 100vh;
          background: var(--color-background);
        }

        .authenticated-main {
          padding-top: 80px;
          min-height: calc(100vh - 80px);
        }

        .public-main {
          min-height: 100vh;
        }
      `}</style>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;