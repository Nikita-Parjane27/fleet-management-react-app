import React from 'react';

const FleetCard = React.memo(({ fleet, onUpdateDriver, onToggleAvailability, onDeleteFleet }) => {
  const handleUpdateDriver = () => {
    const newName = prompt('Enter new driver name:');
    if (newName && newName.trim()) {
      onUpdateDriver(fleet.id, newName.trim());
    } else if (newName !== null) {
      alert('Driver name cannot be empty or whitespace-only');
    }
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete vehicle ${fleet.registrationNumber}?`)) {
      onDeleteFleet(fleet.id);
    }
  };

  return (
    <div className="fleet-card">
      <img 
        src="https://tse1.mm.bing.net/th/id/OIP.jmrYqdqWlw7Tk3OKtnX3iAHaE8?pid=Api"
        alt="Vehicle" 
        className="vehicle-image"
      />
      <h3>{fleet.registrationNumber}</h3>
      <div className="fleet-info">
        <span>Category:</span>
        <span>{fleet.category}</span>
      </div>
      <div className="fleet-info">
        <span>Driver:</span>
        <span>{fleet.driverName}</span>
      </div>
      <div className="fleet-info">
        <span>Status:</span>
        <span className={`status-badge ${fleet.availabilityStatus === 'Available' ? 'status-available' : 'status-unavailable'}`}>
          {fleet.availabilityStatus}
        </span>
      </div>
      <div className="fleet-actions">
        <button 
          onClick={handleUpdateDriver}
          className="action-button update-button"
        >
          Update Driver
        </button>
        <button 
          onClick={() => onToggleAvailability(fleet.id)}
          className="action-button toggle-button"
        >
          Toggle Status
        </button>
        <button 
          onClick={handleDelete}
          className="action-button delete-button"
        >
          Delete
        </button>
      </div>
    </div>
  );
});

export default FleetCard;