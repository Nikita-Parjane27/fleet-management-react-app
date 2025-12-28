import React, { useState } from 'react';

const Sidebar = ({ onAddFleet }) => {
  const [formData, setFormData] = useState({
    registrationNumber: '',
    category: 'Car',
    driverName: '',
    availabilityStatus: 'Available'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.registrationNumber.trim() || !formData.driverName.trim()) {
      alert('Required fields must not be empty');
      return;
    }

    onAddFleet(formData);
    
    setFormData({
      registrationNumber: '',
      category: 'Car',
      driverName: '',
      availabilityStatus: 'Available'
    });
  };

  return (
    <div className="sidebar">
      <h2>Add Fleet</h2>
      <form className="add-fleet-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Vehicle Registration Number"
          value={formData.registrationNumber}
          onChange={(e) => setFormData({...formData, registrationNumber: e.target.value})}
          required
        />
        <select
          value={formData.category}
          onChange={(e) => setFormData({...formData, category: e.target.value})}
        >
          <option value="Auto">Auto</option>
          <option value="Car">Car</option>
          <option value="Truck">Truck</option>
          <option value="Bus">Bus</option>
        </select>
        <input
          type="text"
          placeholder="Driver Name"
          value={formData.driverName}
          onChange={(e) => setFormData({...formData, driverName: e.target.value})}
          required
        />
        <select
          value={formData.availabilityStatus}
          onChange={(e) => setFormData({...formData, availabilityStatus: e.target.value})}
        >
          <option value="Available">Available</option>
          <option value="Unavailable">Unavailable</option>
        </select>
        <button type="submit" className="add-fleet-button">
          Add Fleet
        </button>
      </form>
    </div>
  );
};

export default Sidebar;