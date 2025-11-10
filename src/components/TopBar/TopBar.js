import React, { useState, useRef, useEffect } from "react";
import "./TopBar.css";
import DateRangePicker from "../DateRangePicker/DateRangePicker"; // adjust path if needed

function TopBar({ filters, setFilters }) {
  const [selectedAssets, setSelectedAssets] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [chainagePopupOpen, setChainagePopupOpen] = useState(false);
  const [fromChainage, setFromChainage] = useState("");
  const [toChainage, setToChainage] = useState("");
  const [assetOptions, setAssetOptions] = useState([]);

  const dropdownRef = useRef(null);
  const chainageRef = useRef(null);

  // Fetch asset options from API
  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const res = await fetch("https://nodeqa.seekright.com/utils/asset_id");
        const data = await res.json();

        if (data.status === 200 && Array.isArray(data.data)) {
          const sortedAssets = data.data.sort(
            (a, b) => a.asset_id - b.asset_id
          );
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
  const toggleChainagePopup = () => setChainagePopupOpen(!chainagePopupOpen);

  // Handle selection
  const handleSelect = (id) => {
    setSelectedAssets((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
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
      if (dropdownRef.current && !dropdownRef.current.contains(event.target))
        setDropdownOpen(false);
      if (chainageRef.current && !chainageRef.current.contains(event.target))
        setChainagePopupOpen(false);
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

  // Handle Date Range change (from DateRangePicker)
  const handleDateChange = ({ from, to }) => {
    setFilters((prev) => ({
      ...prev,
      periodFrom: from ? from.toISOString().split("T")[0] : "",
      periodTo: to ? to.toISOString().split("T")[0] : "",
    }));
  };

  return (
    <div className="topbar">
      {/* Toggle Buttons */}
      <div className="toggle-section">
        <button>Fixed</button>
        <button>Linear</button>
      </div>

      {/* Statistics */}
      <div className="stats">
        <div>
          <b>Total:</b> 2,890
        </div>
        <div>
          <b>Rectified:</b> 4,890
        </div>
        <div>
          <b>Crossed SLA:</b> 390
        </div>
      </div>

      {/* Filters */}
      <div className="filters">
        {/* ✅ Date Range Picker */}
        <DateRangePicker onDateChange={handleDateChange} />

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
              {assetOptions.map((asset) => (
                <label key={asset.asset_id} className="dropdown-item">
                  <input
                    type="checkbox"
                    checked={selectedAssets.includes(asset.asset_id)}
                    onChange={() => handleSelect(asset.asset_id)}
                  />
                  {asset.asset_name}
                </label>
              ))}
            </div>
          )}
        </div>

        <select>
          <option>Direction</option>
        </select>

        <input type="text" placeholder="Search Anomaly ID" />
      </div>
    </div>
  );
}

export default TopBar;
