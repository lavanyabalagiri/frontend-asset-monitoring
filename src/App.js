import React, { useState, useEffect } from "react";
import axios from "axios";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import "./App.css";
import Sidebar from './components/SideBar/SideBar';
import TopBar from './components/TopBar/TopBar';
import RightPanel from './components/RightPanel/RightPanel';
import MapComponent from './components/MapComponent/MapComponent';
import LoginPage from "./components/Login/LoginPage"; 
import {useDataFetcher} from "./hooks/useDataFetcher";
import Reports from "./components/Reports/Reports";

function Dashboard({ user, onLogout }) {
  const [filters, setFilters] = useState({});
  const [activeMenu, setActiveMenu] = useState("tracking");

  const { breakdownData, mapPoints, loading } = useDataFetcher(filters, activeMenu);

  return (
    <div className="app-container">
      <Sidebar activeMenu={activeMenu}
               onMenuClick={setActiveMenu} 
               onLogout={onLogout} />
      <div className="main-content">
        <TopBar setFilters={setFilters} userId={user?.id} />
        <div className="map-section map-flex">
          {(activeMenu === "tracking" || activeMenu === "asset") && (
            <>
              <div className="map-area">
                <MapComponent mapPoints={mapPoints} loading={loading} />
              </div>

              <div className="right-panel-area">
                <RightPanel breakdownData={breakdownData} loading={loading} />
              </div>
            </>
          )}

          {activeMenu === "reports" && (
            <div className="map-area">
              <Reports mapPoints={mapPoints} />
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (token && storedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(storedUser));
    }
  }, []);

const handleLogout = async () => {
  const token = localStorage.getItem("token");

  try {
    if (token) {
      await axios.post(
        "https://nodeqa.seekright.com/user/logout",
        { accessToken: token },
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      );
    }
  } catch (error) {
    console.error("Logout API failed:", error);
  } finally {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsAuthenticated(false);
    setUser(null);
  }
};


  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={
            <LoginPage
              onLogin={(userData) => {
                setUser(userData);
                setIsAuthenticated(true);
              }}
            />
          }
        />
        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              <Dashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="*"
          element={
            <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
