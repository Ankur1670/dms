import React, { useState } from 'react';
import Navbar from '../components/Navbar'; 
import SearchForm from '../components/SearchForm'; // 1. Import the new component
import { BsGeoAltFill, BsCalendarEvent, BsBuildingsFill, BsGlobe, BsHeart, BsStarFill } from "react-icons/bs";

function RestaurantPage() {
  // --- 1. STATE ---
  const [priceRange, setPriceRange] = useState(3000); 
  const [showBarOnly, setShowBarOnly] = useState(false);
  const [showBuffetOnly, setShowBuffetOnly] = useState(false);
  const [selectedStars, setSelectedStars] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);

  // --- 2. DATA ---
  const restaurants = [
    {
      id: 1,
      name: "Estrela Do Mar Beach Resort - A Beach Property",
      desc: "Elegant Indian buffet with lakeside view and live tandoor counter.",
      rating: 4,
      location: "Pilatusstrasse 4, Lucerne",
      price: "$1,800",
      rawPrice: 1800, 
      capacity: 120,
      buffet: true,
      bar: true,
      type: "Hotel",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 2,
      name: "Taj Tandoor & Grill",
      desc: "Authentic Punjabi meals, veg/non-veg buffet options, Indian sweets included.",
      rating: 5,
      location: "Zentralstrasse 12, Lucerne",
      price: "$2,000",
      rawPrice: 2000,
      capacity: 80,
      buffet: true,
      bar: true,
      type: "Villa",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 3,
      name: "Mountain View Villa Escape",
      desc: "Exclusive villa with private dining and panoramic mountain views.",
      rating: 5,
      location: "Alps Road, Lucerne",
      price: "$2,800",
      rawPrice: 2800,
      capacity: 15,
      buffet: false,
      bar: true,
      type: "Villa",
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: 4,
      name: "City Center Luxury Apartment",
      desc: "Modern apartment right in the heart of the city, perfect for small groups.",
      rating: 3,
      location: "Main Square, Lucerne",
      price: "$900",
      rawPrice: 900,
      capacity: 6,
      buffet: false,
      bar: false,
      type: "Apartment",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    }
  ];

  // --- 3. HANDLERS ---
  const handleCheckboxChange = (e, list, setList) => {
    const value = e.target.value; 
    const finalValue = !isNaN(value) ? parseInt(value) : value;

    if (e.target.checked) {
        setList([...list, finalValue]);
    } else {
        setList(list.filter((item) => item !== finalValue));
    }
  };

  // --- 4. FILTER LOGIC ---
  const filteredRestaurants = restaurants.filter((item) => {
    const matchPrice = item.rawPrice <= priceRange;
    const matchBar = showBarOnly ? item.bar === true : true;
    const matchBuffet = showBuffetOnly ? item.buffet === true : true;
    const matchStars = selectedStars.length === 0 || selectedStars.includes(item.rating);
    const matchType = selectedTypes.length === 0 || selectedTypes.includes(item.type);

    return matchPrice && matchBar && matchBuffet && matchStars && matchType;
  });

  return (
    <div className="bg-light min-vh-100 font-poppins">
      <Navbar />
      
      {/* --- TOP SEARCH SECTION --- */}
      <div className="search-section container-fluid mt-4">
        <div className="bg-dark-blue py-4 px-2">
            <div className="container-fluid">
                <h5 className="text-white fw-bold mb-0">Search Restaurant</h5>
            </div>
        </div>
        
        {/* 2. Use the Reusable Component Here */}
        <SearchForm />
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="container-fluid px-4 mt-5">
        <div className="row">
          
          {/* --- LEFT SIDEBAR --- */}
          <div className="col-lg-3 mb-4 pe-lg-5">
             <div className="sticky-sidebar" style={{ top: '20px', zIndex: '10' }}>
                <h5 className="fw-bold mb-4">Filters</h5>
                
                {/* Price Slider */}
                <div className="mb-5">
                    <label className="fw-bold mb-3">Price</label>
                    <div className="position-relative mb-2" style={{height: '20px', display: 'flex', alignItems: 'center'}}>
                         <div className="w-100 position-absolute bg-secondary opacity-25 rounded" style={{height: '3px'}}></div>
                         <div className="position-absolute bg-dark-blue rounded" style={{height: '3px', width: `${(priceRange / 3000) * 100}%`, left: '0'}}></div>
                         <div className="position-absolute rounded-circle bg-dark-blue" style={{width: '12px', height: '12px', left: '0', marginTop: '-1px'}}></div>
                         <div className="position-absolute rounded-circle bg-dark-blue" style={{width: '16px', height: '16px', left: `calc(${(priceRange / 3000) * 100}% - 8px)`, marginTop: '-1px', border: '2px solid white', boxShadow: '0 0 2px rgba(0,0,0,0.5)'}}></div>
                         <input 
                            type="range" 
                            className="form-range position-absolute opacity-0" 
                            style={{zIndex: 5, cursor: 'pointer'}}
                            min="50" max="3000" step="50"
                            value={priceRange}
                            onChange={(e) => setPriceRange(Number(e.target.value))}
                         />
                    </div>
                    <div className="d-flex justify-content-between small fw-bold mt-2">
                        <span>$50</span>
                        <span>${priceRange}</span>
                    </div>
                </div>

                {/* Toggles */}
                <div className="mb-5">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="fw-bold">Bar</span>
                        <div className="form-check form-switch">
                            <input className="form-check-input" type="checkbox" checked={showBarOnly} onChange={(e) => setShowBarOnly(e.target.checked)} />
                        </div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="fw-bold">Buffet</span>
                        <div className="form-check form-switch">
                            <input className="form-check-input" type="checkbox" checked={showBuffetOnly} onChange={(e) => setShowBuffetOnly(e.target.checked)} />
                        </div>
                    </div>
                </div>

                {/* Star Category */}
                <div className="mb-5">
                    <label className="fw-bold mb-3">Star Category</label>
                    {[3, 4, 5].map((star) => (
                        <div className="form-check mb-2" key={star}>
                            <input className="form-check-input rounded-0 border-secondary" type="checkbox" value={star} onChange={(e) => handleCheckboxChange(e, selectedStars, setSelectedStars)} />
                            <label className="form-check-label text-muted ms-2 fw-medium small">{star} Star</label>
                        </div>
                    ))}
                </div>

                {/* Property Type */}
                <div className="mb-4">
                    <label className="fw-bold mb-3">Property Type</label>
                    {['Villa', 'Hotel', 'Apartment'].map((type) => (
                        <div className="form-check mb-2" key={type}>
                            <input className="form-check-input rounded-0 border-secondary" type="checkbox" value={type} onChange={(e) => handleCheckboxChange(e, selectedTypes, setSelectedTypes)} />
                            <label className="form-check-label text-muted ms-2 fw-medium small">{type}</label>
                        </div>
                    ))}
                </div>
             </div>
          </div>

          {/* --- RIGHT CONTENT --- */}
          <div className="col-lg-9">
             {filteredRestaurants.length > 0 ? (
                 filteredRestaurants.map((item) => (
                    <div className="card border-0 shadow-sm mb-4 result-card overflow-hidden" key={item.id}>
                        <div className="row g-0">
                            <div className="col-md-4 position-relative">
                                <img src={item.image} className="img-fluid h-100 w-100 object-fit-cover" alt={item.name} style={{minHeight: '220px'}} />
                                <button className="btn btn-light rounded-circle position-absolute top-0 start-0 m-3 p-0 shadow-sm d-flex align-items-center justify-content-center" style={{width:'35px', height:'35px'}}>
                                    <BsHeart size="0.9rem" />
                                </button>
                            </div>
                            <div className="col-md-8">
                                <div className="card-body p-4 d-flex flex-column h-100">
                                    <h5 className="card-title fw-bold mb-1 text-dark" style={{fontSize: '1.1rem'}}>{item.name}</h5>
                                    <p className="text-muted small mb-2" style={{fontSize: '0.85rem'}}>{item.desc}</p>
                                    <div className="mb-3 text-warning">
                                        {[...Array(5)].map((_, i) => (
                                            <BsStarFill key={i} size="0.8rem" className={`me-1 ${i < item.rating ? '' : 'text-muted opacity-25'}`} />
                                        ))}
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center mb-3 mt-auto">
                                        <div className="text-muted small fw-medium">
                                            <BsGeoAltFill className="me-2" /> {item.location}
                                        </div>
                                        <h4 className="fw-bold text-muted mb-0" style={{color: '#6c757d'}}>{item.price}</h4>
                                    </div>
                                    <hr className="my-0 text-muted opacity-25" />
                                    <div className="d-flex justify-content-between align-items-center mt-3 pt-1">
                                        <div className="d-flex gap-3 small fw-medium text-muted">
                                            <span className="d-flex align-items-center">Capacity <span className="text-dark-blue fw-bold ms-1">{item.capacity}</span></span>
                                            <span className="d-flex align-items-center border-start ps-3">Buffet <span className="text-dark-blue fw-bold ms-1">{item.buffet ? 'Yes' : 'No'}</span></span>
                                            <span className="d-flex align-items-center border-start ps-3">Bar <span className="text-dark-blue fw-bold ms-1">{item.bar ? 'Yes' : 'No'}</span></span>
                                        </div>
                                        <button className="btn btn-dark-blue text-white px-4 py-2 rounded-1 fw-bold shadow-sm" style={{fontSize: '0.9rem'}}>Book Now</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                 ))
             ) : (
                <div className="text-center py-5">
                    <h4 className="text-muted">No results found.</h4>
                    <p>Try adjusting your filters.</p>
                </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RestaurantPage;