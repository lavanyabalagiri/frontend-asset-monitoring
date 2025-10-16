import './App.css';
import Sidebar from './components/SideBar/SideBar';
import TopBar from './components/TopBar/TopBar';
import RightPanel from './components/RightPanel/RightPanel';
import MapComponent from './components/MapComponent/MapComponent';
import { useState } from 'react';
import { useAnomalyData } from './hooks/useAnomalyData';

function App() {
  const [filters, setFilters] = useState({});
  const { breakdownData, mapPoints, loading } = useAnomalyData(filters);

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <TopBar />
        <div className="map-section">
          <MapComponent mapPoints={mapPoints} />
          <RightPanel breakdownData={breakdownData} />
        </div>
      </div>
    </div>
  );
}

export default App;
