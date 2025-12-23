import React from 'react';

function RegisterStep1({ onNext, onLogin }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Agency Name</label>
        <input type="text" className="form-control" placeholder="Enter agency name" required />
      </div>
      <div className="mb-3">
        <label className="form-label">Owner Name</label>
        <input type="text" className="form-control" placeholder="Enter owner name" required />
      </div>
      <div className="mb-3">
        <label className="form-label">Email</label>
        <input type="email" className="form-control" placeholder="Enter email" required />
      </div>
      <div className="mb-3">
        <label className="form-label">Mobile</label>
        <input type="tel" className="form-control" placeholder="Enter mobile" required />
      </div>
      <button type="submit" className="btn btn-primary w-100 mb-2">Next</button>
      <div className="text-center small">
        Already have an account? <a href="#" className="text-secondary-link" onClick={onLogin}>Login</a>
      </div>
    </form>
  );
}

export default RegisterStep1;