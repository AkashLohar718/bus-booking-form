import { useState } from "react";
import "./BusForm.css";

function BusForm() {
  const savedData = JSON.parse(localStorage.getItem("busBooking"));

  const [formData, setFormData] = useState(
    savedData || {
      name: "",
      from: "",
      destination: "",
      date: "",
      seats: 1,
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem("busBooking", JSON.stringify(formData));

    alert("Bus booking saved successfully!");
  };

  return (
    <div className="booking-card">
      <h1>Bus Booking Form</h1>

      <form onSubmit={handleSubmit}>
        <label>Passenger Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>From</label>
        <input
          type="text"
          name="from"
          placeholder="location"
          value={formData.from}
          onChange={handleChange}
          required
        />

        <label>Destination</label>
        <input
          type="text"
          name="destination"
          placeholder="Enter destination"
          value={formData.destination}
          onChange={handleChange}
          required
        />

        <label>Travel Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label>Number of Seats</label>
        <input
          type="number"
          name="seats"
          min="1"
          max="10"
          value={formData.seats}
          onChange={handleChange}
          required
        />

        <button type="submit">Book Bus</button>
      </form>
    </div>
  );
}

export default BusForm;