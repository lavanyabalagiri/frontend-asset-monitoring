import './App.css';
import Sidebar from './components/SideBar/SideBar';
import TopBar from './components/TopBar/TopBar';
import RightPanel from './components/RightPanel/RightPanel';
import MapComponent from './components/MapComponent/MapComponent';
import { useState } from 'react';
import { useAnomalyData } from './hooks/useAnomalyData'; // make sure path is correct

function App() {
  // Define filters state
  const [filters, setFilters] = useState({});
    // fromDate: null,
    // toDate: null,
    // asset: null,
    // chainageFrom: null,
    // chainageTo: null,
  // });

  // Call hook inside component
  const { breakdownData, mapPoints, loading } = useAnomalyData(filters);

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <TopBar />
        <div className="map-section">
          <MapComponent mapPoints={mapPoints} />
          <RightPanel />
        </div>
      </div>
    </div>
  );
}

export default App;
