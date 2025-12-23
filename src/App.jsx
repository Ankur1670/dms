import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import HomePage from './pages/HomePage';
import RestaurantPage from './pages/RestaurantPage'; // Import new page

function App() {
  // 1. Initialize state based on LocalStorage to fix refresh issue
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('auth') === 'true';
  });

  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    // 2. Save login state to storage
    localStorage.setItem('auth', 'true');
    setIsAuthenticated(true);
    navigate('/'); // Redirect to Home
  };

  const handleLogout = () => {
    localStorage.removeItem('auth');
    setIsAuthenticated(false);
    navigate('/login');
  };

  // 3. Protected Route Wrapper (Optional but recommended)
  const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <div className="app-container">
      <Routes>
        {/* Login Route */}
        <Route 
          path="/login" 
          element={
            isAuthenticated ? 
            <Navigate to="/" /> : 
            <AuthPage onLoginSuccess={handleLoginSuccess} />
          } 
        />

        {/* Home Route (Protected) */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          } 
        />

        {/* Restaurant Route (Protected) */}
        <Route 
          path="/restaurants" 
          element={
            <ProtectedRoute>
              <RestaurantPage />
            </ProtectedRoute>
          } 
        />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} />} />
      </Routes>
    </div>
  );
}

export default App;