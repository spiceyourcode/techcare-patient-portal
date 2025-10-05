import React from 'react';

const TopNav = () => {
  const menuItems = [
    { icon: '🏠', label: 'Dashboard', active: true },
    { icon: '👥', label: 'Patients', active: false },
    { icon: '📅', label: 'Schedule', active: false },
    { icon: '💊', label: 'Medications', active: false },
    { icon: '📊', label: 'Analytics', active: false },
    { icon: '⚙️', label: 'Settings', active: false }
  ];

  return (
    <nav className="top-nav">
      <div className="top-nav-container">
        <ul className="top-nav-menu">
          {menuItems.map((item, index) => (
            <li key={index}>
              <button 
                className={`top-nav-item ${item.active ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default TopNav;