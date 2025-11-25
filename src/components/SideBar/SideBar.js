import React from 'react';
import './SideBar.css';
import { Home, Layers, BarChart2, FileText, ClipboardList } from 'lucide-react';
import logo from '../../Assets/logo.png';

function SideBar({ activeMenu, onMenuClick }) {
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
    </div>
  );
}

export default SideBar;
