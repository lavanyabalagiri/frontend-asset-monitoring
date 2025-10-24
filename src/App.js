// src/App.js
import './App.css';
import Sidebar from './components/SideBar/SideBar';
import TopBar from './components/TopBar/TopBar';
import RightPanel from './components/RightPanel/RightPanel';
import MapComponent from './components/MapComponent/MapComponent';
import { useState } from 'react';
import { useDataFetcher } from './hooks/useDataFetcher';
// import { log } from '@luma.gl/core';

function App() {
  const [filters, setFilters] = useState({});
  const [activeMenu, setActiveMenu] = useState('tracking');

  const { breakdownData, mapPoints, loading } = useDataFetcher(filters, activeMenu);
console.log(mapPoints);

  return (
    <div className="app-container">
      <Sidebar activeMenu={activeMenu} onMenuClick={setActiveMenu} />
      <div className="main-content">
        <TopBar setFilters={setFilters} />
        <div className="map-section">
          <MapComponent mapPoints={mapPoints} loading={loading} />
          <RightPanel breakdownData={breakdownData} loading={loading} />
        </div>
      </div>
    </div>
  );
}

export default App;
