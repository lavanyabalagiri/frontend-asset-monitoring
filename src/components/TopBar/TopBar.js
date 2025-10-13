import React from 'react';
import './TopBar.css';

function TopBar() {
  return (
    <div className="topbar">
      <div className="toggle-section">
        <button>Fixed</button>
        <button>Linear</button>
        <button className="active">Non-Master</button>
        <button>Master</button>
      </div>

      <div className="stats">
        <div><b>Total:</b> 2,890</div>
        <div><b>Rectified:</b> 4,890</div>
        <div><b>Crossed SLA:</b> 390</div>
      </div>

      <div className="filters">
        <select><option>Date</option></select>
        <select><option>Chainage</option></select>
        <select><option>Assets</option></select>
        <select><option>Direction</option></select>
        <input type="text" placeholder="Search Anomaly ID" />
      </div>
    </div>
  );
}

export default TopBar;
