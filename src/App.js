import './App.css';
import Sidebar from './components/SideBar/SideBar';
import TopBar from './components/TopBar/TopBar';
import RightPanel from './components/RightPanel/RightPanel';
import MapComponent from './components/MapComponent/MapComponent';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <TopBar />
        <div className="map-section">
          <MapComponent />
          <RightPanel />
        </div>
      </div>
    </div>
  );
}

export default App;
