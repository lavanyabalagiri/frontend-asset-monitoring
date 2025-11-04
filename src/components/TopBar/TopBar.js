import React, { useState, useRef, useEffect } from "react";
import "./TopBar.css";

function TopBar({ filters, setFilters }) {
  const [selectedAssets, setSelectedAssets] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [chainagePopupOpen, setChainagePopupOpen] = useState(false);
  const [fromChainage, setFromChainage] = useState("");
  const [toChainage, setToChainage] = useState("");
  const [assetOptions, setAssetOptions] = useState([]);

  const dropdownRef = useRef(null);
  const chainageRef = useRef(null);

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const res = await fetch("https://nodeqa.seekright.com/utils/asset_id");
        const data = await res.json();

        if (data.status === 200 && Array.isArray(data.data)) {
          const sortedAssets = data.data.sort((a, b) => a - b);
          setAssetOptions(sortedAssets);
        } else {
          console.error("Unexpected API response:", data);
        }
      } catch (err) {
        console.error("Error fetching assets:", err);
      }
    };

    fetchAssets();
  }, []);

  // Toggle dropdown open/close
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  // Toggle Chainage popup
  const toggleChainagePopup = () => setChainagePopupOpen(!chainagePopupOpen);

  // Handle selection
  const handleSelect = (num) => {
    setSelectedAssets((prev) =>
      prev.includes(num) ? prev.filter((x) => x !== num) : [...prev, num]
    );
  };

  // Update filters when selected assets change
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      asset: selectedAssets.length > 0 ? selectedAssets.join(",") : "",
    }));
  }, [selectedAssets, setFilters]);

  // Close dropdown/popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (chainageRef.current && !chainageRef.current.contains(event.target)) {
        setChainagePopupOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle Apply button for Chainage
  const applyChainageFilter = () => {
    if (fromChainage && toChainage) {
      setFilters((prev) => ({
        ...prev,
        chainageFrom: fromChainage,
        chainageTo: toChainage,
      }));
      setChainagePopupOpen(false);
    } else {
      alert("Please enter both From and To chainage values.");
    }
  };

  return (
    <div className="topbar">
      <div className="toggle-section">
        <button>Fixed</button>
        <button>Linear</button>
      </div>

      <div className="stats">
        <div><b>Total:</b> 2,890</div>
        <div><b>Rectified:</b> 4,890</div>
        <div><b>Crossed SLA:</b> 390</div>
      </div>

      <div className="filters">
        <select><option>Date</option></select>

        {/* Chainage popup filter */}
        <div className="chainage-filter" ref={chainageRef}>
          <div className="chainage-header" onClick={toggleChainagePopup}>
            Chainage
          </div>
          {chainagePopupOpen && (
            <div className="chainage-popup">
              <div className="input-group">
                <label>From:</label>
                <input
                  type="number"
                  value={fromChainage}
                  onChange={(e) => setFromChainage(e.target.value)}
                  placeholder="Start"
                />
              </div>
              <div className="input-group">
                <label>To:</label>
                <input
                  type="number"
                  value={toChainage}
                  onChange={(e) => setToChainage(e.target.value)}
                  placeholder="End"
                />
              </div>
              <button onClick={applyChainageFilter}>Apply</button>
            </div>
          )}
        </div>

        {/* Asset Multi-select Dropdown */}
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
