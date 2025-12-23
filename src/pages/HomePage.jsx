import React from 'react';
import Navbar from '../components/Navbar';         // Adjust path based on your folder structure
import HeroSection from '../components/HeroSection'; // Adjust path based on your folder structure
import DashboardSummary from '../components/DashboardSummary'

function HomePage() {
  return (
    <div>
      {/* 1. Component Calls */}
      <Navbar />
      <HeroSection />

      {/* 2. Page Specific Content */}
      <div className="container mt-5">
        <div className="row">
          <div className="col-md-6">
            <h3 className="section-title">Recent Bookings Summary</h3>
            <p>No bookings yet</p>
          </div>
          <div className="col-md-6">
            <h3 className="section-title">Notifications</h3>
            {/* Add list or empty state */}
          </div>
        </div>
      </div>

<div className="container">
<DashboardSummary/>
</div>
      
    </div>
  );
}

export default HomePage;