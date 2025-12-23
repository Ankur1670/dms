import React from 'react';

function RegisterStep2({ onBack, onRegisterComplete }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate register success (add axios later)
    onRegisterComplete();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">GST Number</label>
        <input type="text" className="form-control" placeholder="Enter GST number" required />
      </div>
      <div className="mb-3">
        <label className="form-label">Address</label>
        <input type="text" className="form-control" placeholder="Enter address" required />
      </div>
      <div className="row mb-3">
        <div className="col">
          <label className="form-label">Country</label>
          <input type="text" className="form-control" placeholder="Enter country" required />
        </div>
        <div className="col">
          <label className="form-label">State</label>
          <input type="text" className="form-control" placeholder="Enter state" required />
        </div>
      </div>
      <div className="row mb-3">
        <div className="col">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" placeholder="Enter password" required />
        </div>
        <div className="col">
          <label className="form-label">Confirm Password</label>
          <input type="password" className="form-control" placeholder="Confirm password" required />
        </div>
      </div>
      <div className="form-check mb-3">
        <input type="checkbox" className="form-check-input" id="terms" required />
        <label className="form-check-label" htmlFor="terms">I agree to Terms and Conditions</label>
      </div>
      <button type="submit" className="btn btn-primary w-100 mb-2">Register</button>
      <button type="button" className="btn btn-outline-primary w-100" onClick={onBack}>Back</button>
    </form>
  );
}

export default RegisterStep2;