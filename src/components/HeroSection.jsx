import React from 'react';
import heroBgImage from '../assets/hero-bg.png';
import { BsGeoAltFill, BsCalendarEvent, BsBuildingsFill, BsGlobe } from "react-icons/bs";

const HeroSection = () => {
  return (
    <div 
      className="banner d-flex align-items-center" 
      style={{ backgroundImage: `url(${heroBgImage})` }}
    >
      <div className="container banner-content-container">
        
        {/* 1. Main Headings */}
        <div className="banner-text-content text-white mb-5">
          <h1 className="banner-title">Avventure Bellissime</h1>
          <h2 className="banner-subtitle">Special Offers on Tours in Italy</h2>
          <p className="banner-desc">Small group tours, private day tours, etc. with discounted pricing.</p>
        </div>

        {/* 2. "Search Restaurant" Title (OUTSIDE the white box) */}
        <h5 className="text-white fw-bold mb-3 ps-1">Search Restaurant</h5>

        {/* 3. The White Form Bar */}
        <div className="search-bar-container bg-white rounded shadow-sm p-2">
          <form className="d-flex align-items-center flex-wrap h-100">
            
            {/* Field 1: City/Location */}
            <div className="input-group-custom border-end px-3 flex-grow-1">
              <BsGeoAltFill className="input-icon" />
              <input 
                type="text" 
                className="form-control shadow-none" 
                placeholder="City/Hotel/Location" 
              />
            </div>

            {/* Field 2: Check In */}
            <div className="input-group-custom border-end px-3">
               <BsCalendarEvent className="input-icon" />
               <input 
                 type="text" 
                 className="form-control shadow-none" 
                 placeholder="Check in" 
                 onFocus={(e) => (e.target.type = "date")} 
                 onBlur={(e) => (e.target.value === "" ? (e.target.type = "text") : null)}
               />
            </div>

            {/* Field 3: Check Out */}
            <div className="input-group-custom border-end px-3">
              <BsCalendarEvent className="input-icon" />
              <input 
                 type="text" 
                 className="form-control shadow-none" 
                 placeholder="Check Out" 
                 onFocus={(e) => (e.target.type = "date")} 
                 onBlur={(e) => (e.target.value === "" ? (e.target.type = "text") : null)}
              />
            </div>

            {/* Field 4: Room & Guest (Building Icon) */}
            <div className="input-group-custom border-end px-3">
              <BsBuildingsFill className="input-icon" />
              <input 
                type="text" 
                className="form-control shadow-none" 
                placeholder="Room & Guest" 
              />
            </div>

             {/* Field 5: Guest Country (No Border) */}
             <div className="input-group-custom px-3 flex-grow-1">
              <BsGlobe className="input-icon" />
              <input 
                type="text" 
                className="form-control shadow-none" 
                placeholder="Guest Country" 
              />
            </div>

            {/* Search Button */}
            <div className="p-1">
              <button type="submit" className="btn btn-primary btn-search px-4">Search</button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
};

export default HeroSection;