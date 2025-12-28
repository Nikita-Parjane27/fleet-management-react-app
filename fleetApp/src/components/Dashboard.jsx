import React, { useState, useCallback } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import MainContent from './Maincontent';

const Dashboard = ({ setIsAuthenticated }) => {
  const [fleets, setFleets] = useState([]);

  const handleAddFleet = useCallback((fleetData) => {
    const newFleet = {
      id: Date.now(),
      ...fleetData
    };
    setFleets(prevFleets => [...prevFleets, newFleet]);
  }, []);

  const handleUpdateDriver = useCallback((id, newDriverName) => {
    setFleets(prevFleets =>
      prevFleets.map(fleet =>
        fleet.id === id ? { ...fleet, driverName: newDriverName } : fleet
      )
    );
  }, []);

  const handleToggleAvailability = useCallback((id) => {
    setFleets(prevFleets =>
      prevFleets.map(fleet =>
        fleet.id === id
          ? {
              ...fleet,
              availabilityStatus: fleet.availabilityStatus === 'Available' ? 'Unavailable' : 'Available'
            }
          : fleet
      )
    );
  }, []);

  const handleDeleteFleet = useCallback((id) => {
    setFleets(prevFleets => prevFleets.filter(fleet => fleet.id !== id));
  }, []);

  return (
    <>
      <Navbar setIsAuthenticated={setIsAuthenticated} />
      <div style={{ display: 'flex', height: 'calc(100vh - 60px)' }}>
        <Sidebar onAddFleet={handleAddFleet} />
        <MainContent
          fleets={fleets}
          onUpdateDriver={handleUpdateDriver}
          onToggleAvailability={handleToggleAvailability}
          onDeleteFleet={handleDeleteFleet}
        />
      </div>
    </>
  );
};

export default Dashboard;