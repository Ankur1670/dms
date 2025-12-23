import React from 'react';
import { Link, NavLink } from 'react-router-dom'; // Import Link
import profile from '../assets/profile-picture.png';

const Navbar = () => {
  return (
    <>
      {/* Top Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">
        <div className="container-fluid px-4">
          {/* Use Link for logo */}
          <Link className="navbar-brand dmc-logo" to="/">DMC</Link>
          
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
              <li className="nav-item"><Link className="nav-link" to="/">Dashboard</Link></li>
              <li className="nav-item"><Link className="nav-link" to="#">Bookings</Link></li>
              <li className="nav-item"><Link className="nav-link" to="#">Services</Link></li>
              <li className="nav-item"><Link className="nav-link" to="#">Reports</Link></li>
              <li className="nav-item"><Link className="nav-link" to="#">Support</Link></li>
            </ul>

            {/* Wallet & Profile Section */}
            <div className="d-flex align-items-center ms-lg-4">
              <div className="wallet-widget d-flex align-items-center me-4">
                <span className="wallet-label">Wallet</span>
                <span className="wallet-value">$200</span>
              </div>
              <div className="nav-divider"></div>
              <div className="user-profile d-flex align-items-center ms-3">
                <img src={profile} alt="User" className="rounded-circle me-2 profile-img" />
                <span className="user-name">Parikshit Saini</span>
                <span className="dropdown-arrow ms-2">▼</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Sub Navbar (Gray Background) - UPDATED LINKS */}
      <nav className="sub-nav navbar navbar-expand-lg">
        <div className="container-fluid px-4">
          <ul className="navbar-nav me-auto">
            
            {/* THIS IS THE RESTAURANT TAB LINK */}
            <li className="nav-item">
                <NavLink 
                    to="/restaurants" 
                    className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
                >
                    Restaurants
                </NavLink>
            </li>

            <li className="nav-item"><Link className="nav-link" to="#">Guides</Link></li>
            <li className="nav-item"><Link className="nav-link" to="#">Sightseeing</Link></li>
            <li className="nav-item"><Link className="nav-link" to="#">Transport</Link></li>
            <li className="nav-item"><Link className="nav-link" to="#">Souvenirs</Link></li>
            <li className="nav-item"><Link className="nav-link" to="#">Private Venues</Link></li>
            <li className="nav-item"><Link className="nav-link" to="#">Catering</Link></li>
            <li className="nav-item"><Link className="nav-link" to="#">Trains</Link></li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navbar;