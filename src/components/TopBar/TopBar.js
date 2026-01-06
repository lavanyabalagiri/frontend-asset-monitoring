import React, { useState, useRef, useEffect } from "react";
import "./TopBar.css";
import DateRangePicker from "../DateRangePicker/DateRangePicker";

function TopBar({ filters = {}, setFilters = () => {} }) {
  const [selectedAssets, setSelectedAssets] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [assetOptions, setAssetOptions] = useState([]);
  const [anomalySearch, setAnomalySearch] = useState(filters.row_id || "");
  const [searchDirty, setSearchDirty] = useState(false);
  const [direction, setDirection] = useState(filters.isShoulderMedian || "");

  const [siteDropdownOpen, setSiteDropdownOpen] = useState(false);
  const [sites, setSites] = useState([]);
  const [selectedSite, setSelectedSite] = useState(null);
  const [directionOpen, setDirectionOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const directionRef = useRef(null);

  const dropdownRef = useRef(null);
  const siteDropdownRef = useRef(null);
  const searchRef = useRef(null);

useEffect(() => {
  const fetchAssets = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("https://nodeqa.seekright.com/utils/asset_id", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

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


  const handleSelect = (id) => {
    setSelectedAssets((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      asset: selectedAssets.length > 0 ? selectedAssets.join(",") : "",
    }));
  }, [selectedAssets, setFilters]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target))
        setDropdownOpen(false);

      if (
        siteDropdownRef.current &&
        !siteDropdownRef.current.contains(event.target)
      )
        setSiteDropdownOpen(false);

      if (
        directionRef.current &&
        !directionRef.current.contains(event.target)
      )
        setDirectionOpen(false);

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

  const handleDateChange = ({ from, to }) => {
    setFilters((prev) => ({
      ...prev,
      periodFrom: from ? from.toISOString().split("T")[0] : "",
      periodTo: to ? to.toISOString().split("T")[0] : "",
    }));
  };

  const applySearch = () => {
    setSearchDirty(false);
    setFilters((prev) => ({
      ...prev,
      row_id: anomalySearch.trim() || "",
    }));
  };

  const handleSearchKey = (e) => {
    if (e.key === "Enter") {
      applySearch();
      e.target.blur();
    } else {
      setSearchDirty(true);
    }
  };

  const handleDirectionChange = (value) => {
    setDirection(value);
    setFilters((prev) => {
      if (prev.isShoulderMedian === value) return prev;
      return { ...prev, isShoulderMedian: value };
    });
    setDirectionOpen(false);
  };

const fetchSites = async () => {
  try {
    const userId = localStorage.getItem("user_id") || 1;
    const token = localStorage.getItem("token");

    const res = await fetch(`https://nodeqa.seekright.com/site/${userId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (Array.isArray(data.sites)) {
      setSites(data.sites);
    } else {
      console.error("Unexpected site API response:", data);
    }
  } catch (err) {
    console.error("Error fetching sites:", err);
  }
};


  const handleSelectSite = (site) => {
    setSelectedSite(site);
    setFilters((prev) => ({
      ...prev,
      site_ids: site.site_ids.join(","),
    }));
    setSiteDropdownOpen(false);
  };

  return (
    <div className="topbar">
      {/* Toggle Buttons */}
      {/* <div className="toggle-section">
        <button>Fixed</button>
        <button>Linear</button>
      </div> */}

      {/* Stats */}
      <div className="stats">
        <div className="stat-box">
          <span className="stat-label">Total</span>
          <span className="stat-value">2,890</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Rectified</span>
          <span className="stat-value">4,890</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Crossed SLA</span>
          <span className="stat-value">390</span>
        </div>
      </div>

      {/* Filters */}
      <div className="filters">
        {/* Date Range */}
        <DateRangePicker onDateChange={handleDateChange} />

        {/* Site Dropdown */}
        <div className="site-filter" ref={siteDropdownRef}>
          <div
            className="site-header"
            onClick={() => {
              if (!siteDropdownOpen) fetchSites();
              setSiteDropdownOpen(!siteDropdownOpen);
            }}
          >
            {selectedSite ? selectedSite.site_name : "Select Site"}
          </div>

          {siteDropdownOpen && (
            <div className="site-dropdown-list">
              {sites.map((site, idx) => (
                <div
                  key={idx}
                  className="site-item"
                  onClick={() => handleSelectSite(site)}
                >
                  {site.site_name}
                </div>
              ))}
            </div>
          )}
        </div>

     {/* Asset Dropdown */}
      <div className="dropdown" ref={dropdownRef}>
        <div
          className="dropdown-header"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          Assets {selectedAssets.length > 0 && `(${selectedAssets.length})`}
        </div>

        {dropdownOpen && (
          <div className="dropdown-list">

            {/* 🔍 Search Input */}
            <input
              type="text"
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="dropdown-search"
            />

            {/* 📌 Sorted + Filtered List */}
            {assetOptions
              .map((asset) => ({
                ...asset,
                formattedName: asset.asset_name.replace(/_/g, " ")
              }))
              .sort((a, b) => a.formattedName.localeCompare(b.formattedName))
              .filter((a) =>
                a.formattedName.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((asset) => (
                <label key={asset.asset_id} className="dropdown-item">
                  <input
                    type="checkbox"
                    checked={selectedAssets.includes(asset.asset_id)}
                    onChange={() => handleSelect(asset.asset_id)}
                  />
                  {asset.formattedName}
                </label>
              ))}
          </div>
        )}
      </div>

        {/* Direction Dropdown */}
        <div className="dropdown" ref={directionRef} style={{ minWidth: "fit-content", width: "auto" }}>
          <div
            className="dropdown-header"
            onClick={() => setDirectionOpen(!directionOpen)}
          >
            {direction || "Direction"}
          </div>
          {directionOpen && (
            <div className="dropdown-list">
              {["Shoulder", "Median"].map((dir) => (
                <div
                  key={dir}
                  className="dropdown-item"
                  onClick={() => {
                    // Toggle selection
                    if (direction === dir) {
                      handleDirectionChange(""); 
                    } else {
                      handleDirectionChange(dir);
                    }
                  }}
                >
                  {dir}
                </div>
              ))}
            </div>
          )}
        </div>


        {/* Anomaly Search */}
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
