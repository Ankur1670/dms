import React from 'react';
import { BsGeoAltFill, BsCalendarEvent, BsBuildingsFill, BsGlobe } from "react-icons/bs";

const SearchForm = () => {
  return (
    <div className="bg-white border-bottom shadow-sm py-4 px-2 container-fluid">
      <div className="">
        <form className="d-flex flex-wrap align-items-center gap-3">
            
            {/* Location */}
            <div className="input-group-custom border rounded px-3 py-2 d-flex align-items-center flex-grow-1 bg-white">
                <BsGeoAltFill className="text-dark me-3" />
                <input type="text" className="form-control border-0 shadow-none p-0" placeholder="City/Hotel/Location" />
            </div>

            {/* Check In */}
            <div className="input-group-custom border rounded px-3 py-2 d-flex align-items-center bg-white" style={{minWidth: '180px'}}>
                <BsCalendarEvent className="text-dark me-3" />
                <input type="text" className="form-control border-0 shadow-none p-0" placeholder="Check In" onFocus={(e)=>e.target.type='date'} />
            </div>

            {/* Check Out */}
            <div className="input-group-custom border rounded px-3 py-2 d-flex align-items-center bg-white" style={{minWidth: '180px'}}>
                <BsCalendarEvent className="text-dark me-3" />
                <input type="text" className="form-control border-0 shadow-none p-0" placeholder="Check Out" onFocus={(e)=>e.target.type='date'} />
            </div>

            {/* Room & Guest */}
            <div className="input-group-custom border rounded px-3 py-2 d-flex align-items-center flex-grow-1 bg-white">
                <BsBuildingsFill className="text-dark me-3" />
                <input type="text" className="form-control border-0 shadow-none p-0" placeholder="Room & Guest" />
            </div>

             {/* Country */}
             <div className="input-group-custom border rounded px-3 py-2 d-flex align-items-center flex-grow-1 bg-white">
                <BsGlobe className="text-dark me-3" />
                <input type="text" className="form-control border-0 shadow-none p-0" placeholder="Guest Country" />
            </div>

            {/* Search Button */}
            <button type="submit" className="btn btn-outline-dark-blue px-4 py-2 fw-bold" style={{minWidth: '100px'}}>Search</button>
        </form>
      </div>
    </div>
  );
};

export default SearchForm;