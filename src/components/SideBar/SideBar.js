import React from 'react';
import './SideBar.css';
import { Home, Layers, BarChart2, FileText, ClipboardList, LogOut } from 'lucide-react';
import logo from '../../Assets/logo.png';
import { useNavigate } from "react-router-dom";

function SideBar({ activeMenu, onMenuClick, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = async() => {
    await onLogout();        
    navigate("/login", {replace: true}); 
  };

  return (
    <div className="sidebar">
      <div className="logo">
        <img src={logo} alt="SR Logo" className="logo-img" />
      </div>
      <nav className="menu">
        <button className={activeMenu === 'overview' ? 'active' : ''}><Home /> Overview</button>
        <button
          className={activeMenu === 'asset' ? 'active' : ''}
          onClick={() => onMenuClick('asset')}
        >
          <Layers /> Asset Library
        </button>
        <button
          className={activeMenu === 'tracking' ? 'active' : ''}
          onClick={() => onMenuClick('tracking')}
        >
          <ClipboardList /> Anomaly
        </button>
        <button className={activeMenu === 'workorder' ? 'active' : ''}><FileText /> Work Order</button>
        <button
          className={activeMenu === 'reports' ? 'active' : ''}
          onClick={() => onMenuClick('reports')}
          >
          <BarChart2 /> Reports
        </button>
      </nav>

      <div className="logout-section">
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={25} strokeWidth={2.6}/> Logout
        </button>
      </div>
    </div>
  );
}

export default SideBar;