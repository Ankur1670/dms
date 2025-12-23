import React, { useState } from "react";
import axiosClient from "../../api/axiosClient";


function RegisterForm({ onRegisterComplete, onLogin }) {
  const [step, setStep] = useState(1);
  const [image, setImage] = useState(null);

  const [formData, setFormData] = useState({
    agencyName: "",
    ownerName: "",
    email: "",
    mobile: "",
    alternate_phone: "",
    gst_number: "",
    address: "",
    country: "",
    state: "",
    city: "",
    pincode: "",
    password: "",
    confirmPassword: "",
  });

  // Input Change
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Step 1 Submit
  const handleStep1Submit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  // Final Submit
  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Build FormData for API
    const payload = new FormData();
    payload.append("name", formData.ownerName);
    payload.append("agency_name", formData.agencyName);
    payload.append("email", formData.email);
    payload.append("mobile", formData.mobile);
    payload.append("alternate_phone", formData.alternate_phone);
    payload.append("gst_number", formData.gst_number);
    payload.append("address", formData.address);
    payload.append("country", formData.country);
    payload.append("state", formData.state);
    payload.append("city", formData.city);
    payload.append("pincode", formData.pincode);

    // Image File
    if (image) {
      payload.append("image", image);
    }

    try {
      const res = await axiosClient.post("/api/profile", payload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Registration Success:", res.data);
      onRegisterComplete();
    } catch (error) {
      console.log("Error:", error);
      alert("Registration failed. Try again!");
    }
  };

  return (
    <>
      {step === 1 && (
        <form onSubmit={handleStep1Submit}>
          <div className="mb-3">
            <label className="form-label">Agency Name</label>
            <input
              type="text"
              name="agencyName"
              className="form-control"
              value={formData.agencyName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Owner Name</label>
            <input
              type="text"
              name="ownerName"
              className="form-control"
              value={formData.ownerName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Mobile</label>
            <input
              type="tel"
              name="mobile"
              className="form-control"
              value={formData.mobile}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Next
          </button>

          <div className="text-center small mt-2">
            Already have an account?{" "}
            <a href="#" onClick={onLogin}>Login</a>
          </div>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleRegister}>

          {/* IMAGE UPLOAD */}
          <div className="mb-3">
            <label className="form-label">Profile Image</label>
            <input
              type="file"
              className="form-control"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Alternate Phone</label>
            <input
              type="text"
              name="alternate_phone"
              className="form-control"
              value={formData.alternate_phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">GST Number</label>
            <input
              type="text"
              name="gst_number"
              className="form-control"
              value={formData.gst_number}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Address</label>
            <input
              type="text"
              name="address"
              className="form-control"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Country</label>
            <input
              type="text"
              name="country"
              className="form-control"
              value={formData.country}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">State</label>
            <input
              type="text"
              name="state"
              className="form-control"
              value={formData.state}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">City</label>
            <input
              type="text"
              name="city"
              className="form-control"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Pincode</label>
            <input
              type="text"
              name="pincode"
              className="form-control"
              value={formData.pincode}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 mb-2">
            Register
          </button>

          <button type="button" className="btn btn-outline-primary w-100" onClick={() => setStep(1)}>
            Back
          </button>
        </form>
      )}
    </>
  );
}

export default RegisterForm;
