import React, { useState } from "react";
import axios from "axios";

function BookingForm() {

  const [formData, setFormData] = useState({
  name: "",
  age: "",
  phone: "",
  email: ""
});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/api/bookings", formData);
      alert("Booking Successful!");
    } catch (error) {
      console.error(error);
      alert("Error submitting form");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
  <input 
    type="text" 
    name="name" 
    placeholder="Name" 
    onChange={handleChange} 
  />

  <input 
    type="number" 
    name="age" 
    placeholder="Age" 
    onChange={handleChange} 
  />

  <input 
    type="text" 
    name="phone" 
    placeholder="Phone" 
    onChange={handleChange} 
  />

  <input type="email" name="email" placeholder="Email" onChange={handleChange} />

  <button type="submit">Book Trek</button>
</form>
  );
}

export default BookingForm;