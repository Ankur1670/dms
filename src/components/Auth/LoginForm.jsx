import React from 'react';

function LoginForm({ onRegister, onLoginSuccess }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login success (add axios later for API)
    onLoginSuccess();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Email / Username</label>
        <input type="text" className="form-control" placeholder="Enter email or username" required />
      </div>
      <div className="mb-3">
        <label className="form-label">Password</label>
        <input type="password" className="form-control" placeholder="Enter password" required />
      </div>
      <div className="d-flex justify-content-between mb-3 small">
        <div className="form-check">
          <input type="checkbox" className="form-check-input" id="remember" />
          <label className="form-check-label" htmlFor="remember">Remember</label>
        </div>
        <a href="#" className="text-secondary-link">Forgot Password?</a>
      </div>
      <button type="submit" className="btn btn-primary w-100 mb-2">Login</button>
      <button type="button" className="btn btn-outline-primary w-100" onClick={onRegister}>Register</button>
    </form>
  );
}

export default LoginForm;