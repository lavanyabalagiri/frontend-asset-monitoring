import React, { useState, useRef, useEffect } from "react";
import "./TopBar.css";
import DateRangePicker from "../DateRangePicker/DateRangePicker";

function TopBar({ filters = {}, setFilters = () => {} }) {
  const [selectedAssets, setSelectedAssets] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [chainagePopupOpen, setChainagePopupOpen] = useState(false);
  const [fromChainage, setFromChainage] = useState("");
  const [toChainage, setToChainage] = useState("");
  const [assetOptions, setAssetOptions] = useState([]);
  const [anomalySearch, setAnomalySearch] = useState(filters.row_id || "");
  const [searchDirty, setSearchDirty] = useState(false); // ✅ track if value changed

  const dropdownRef = useRef(null);
  const chainageRef = useRef(null);
  const searchRef = useRef(null);

  // Fetch asset options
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

  // Dropdown toggle
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
  const toggleChainagePopup = () => setChainagePopupOpen(!chainagePopupOpen);

  // Handle asset select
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

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target))
        setDropdownOpen(false);
      if (chainageRef.current && !chainageRef.current.contains(event.target))
        setChainagePopupOpen(false);

      // ✅ Trigger search only if input lost focus and was modified
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target) &&
        searchDirty
      ) {
        applySearch();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [searchDirty, anomalySearch]);

  // Chainage filter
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

  // Date range filter
  const handleDateChange = ({ from, to }) => {
    setFilters((prev) => ({
      ...prev,
      periodFrom: from ? from.toISOString().split("T")[0] : "",
      periodTo: to ? to.toISOString().split("T")[0] : "",
    }));
  };

  // ✅ Apply search manually
  const applySearch = () => {
    setSearchDirty(false);
    setFilters((prev) => ({
      ...prev,
      row_id: anomalySearch.trim() || "",
    }));
  };

  // ✅ On Enter key press in search
  const handleSearchKey = (e) => {
    if (e.key === "Enter") {
      applySearch();
      e.target.blur();
    } else {
      setSearchDirty(true);
    }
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
        <DateRangePicker onDateChange={handleDateChange} />

        {/* Chainage Filter */}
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

        {/* Asset Multi-select */}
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

        {/* Direction Dropdown */}
        <select>
          <option>Direction</option>
        </select>

        {/* ✅ Anomaly Search */}
        <div ref={searchRef}>
          <input
            type="number"
            placeholder="Search Anomaly ID"
            value={anomalySearch}
            onChange={(e) => {
              setAnomalySearch(e.target.value);
              setSearchDirty(true);
            }}
            onKeyDown={handleSearchKey}
          />
        </div>
      </div>
    </div>
  );
}

export default TopBar;
