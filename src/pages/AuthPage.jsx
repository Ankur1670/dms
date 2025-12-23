import React, { useState } from 'react';
import loginImagePath from '../assets/form-image.png';
import LoginForm from '../components/Auth/LoginForm';
import RegisterStep1 from '../components/Auth/RegisterStep1';
import RegisterStep2 from '../components/Auth/RegisterStep2';
import RegisterForm from '../components/Auth/RegisterForm';
function AuthPage({ onLoginSuccess }) {
  const [view, setView] = useState('login');

  const showLogin = () => setView('login');
  const showRegisterStep1 = () => setView('register1');
  const showRegisterStep2 = () => setView('register2');

  const handleRegisterComplete = () => {
    // Simulate register success; switch to login (or directly to home if desired)
    showLogin();
  };

  return (
    <div className="container login-page-container d-flex align-items-center justify-content-center">
      <div className="login-card shadow-lg d-flex flex-md-row">
        {/* Left Panel - Image (Static for all views) */}
        <div className="image-panel col-md-6" style={{ backgroundImage: `url(${loginImagePath})` }}></div>
        
        {/* Right Panel - Dynamic Forms */}
        <div className="form-panel col-md-6">
          {/* Logo */}
          <h1 className="dms-logo">DMC</h1>
          
          {view === 'login' && (
            <LoginForm 
             onRegister={() => setView("register")}
              onLoginSuccess={onLoginSuccess} // Pass to simulate login
            />
          )}
         {view === "register" && (
  <RegisterForm
    onRegisterComplete={showLogin}
    onLogin={showLogin}
  />
)}

        </div>
      </div>
    </div>
  );
}

export default AuthPage;