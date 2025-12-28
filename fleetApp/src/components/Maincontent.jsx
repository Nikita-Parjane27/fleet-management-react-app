import React from 'react';
import FleetCard from './fleetcard';

const MainContent = ({ fleets, onUpdateDriver, onToggleAvailability, onDeleteFleet }) => {
  return (
    <div className="main-content">
      <h2>Fleet Cards</h2>
        <div className="fleet-grid">
          {fleets.map((fleet) => (
            <FleetCard
              key={fleet.id}
              fleet={fleet}
              onUpdateDriver={onUpdateDriver}
              onToggleAvailability={onToggleAvailability}
              onDeleteFleet={onDeleteFleet}
            />
          ))}
        </div>
    </div>
  );
};

export default MainContent;