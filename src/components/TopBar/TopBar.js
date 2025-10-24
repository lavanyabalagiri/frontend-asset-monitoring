import React, { useState, useRef, useEffect } from "react";
import './TopBar.css';

function TopBar() {
  const [selectedAssets, setSelectedAssets] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Options from 30 to 90
  const assetOptions = Array.from({ length: 61 }, (_, i) => i + 30);

  // Toggle dropdown open/close
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  // Handle selection
  const handleSelect = (num) => {
    setSelectedAssets((prev) =>
      prev.includes(num) ? prev.filter((x) => x !== num) : [...prev, num]
    );
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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

        {/* Custom Multi-select Dropdown */}
        <div className="dropdown" ref={dropdownRef}>
          <div className="dropdown-header" onClick={toggleDropdown}>
            Assets {selectedAssets.length > 0 && `(${selectedAssets.length})`}
          </div>
          {dropdownOpen && (
            <div className="dropdown-list">
              {assetOptions.map((num) => (
                <label key={num} className="dropdown-item">
                  <input
                    type="checkbox"
                    checked={selectedAssets.includes(num)}
                    onChange={() => handleSelect(num)}
                  />
                  {num}
                </label>
              ))}
            </div>
          )}
        </div>

        <select><option>Direction</option></select>
        <input type="text" placeholder="Search Anomaly ID" />
      </div>
    </div>
  );
}

export default TopBar;
