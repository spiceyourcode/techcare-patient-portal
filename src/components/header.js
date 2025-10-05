import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <h1 className="clinic-name">Tech.Care</h1>
        </div>
        <div className="header-right">
          <button className="header-btn" aria-label="Search">
            <span className="btn-icon">🔍</span>
          </button>
          <button className="header-btn" aria-label="Notifications">
            <span className="btn-icon">🔔</span>
          </button>
          <button className="header-btn" aria-label="Settings">
            <span className="btn-icon">⚙️</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;