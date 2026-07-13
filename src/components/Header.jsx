import React from 'react';

const Header = ({ currentView, onViewChange }) => {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">Garage Pro</p>
        <h1>Control de vehículos</h1>
      </div>
      <nav className="tab-list">
        <button className={currentView === 'dashboard' ? 'tab active' : 'tab'} onClick={() => onViewChange('dashboard')}>
          Dashboard
        </button>
        <button className={currentView === 'vehicles' ? 'tab active' : 'tab'} onClick={() => onViewChange('vehicles')}>
          Vehículos
        </button>
        <button className={currentView === 'reminders' ? 'tab active' : 'tab'} onClick={() => onViewChange('reminders')}>
          Recordatorios
        </button>
      </nav>
    </header>
  );
};

export default Header;
