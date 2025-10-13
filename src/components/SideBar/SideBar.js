import React from 'react';
import './SideBar.css';
import { Home, Layers, BarChart2, FileText, ClipboardList } from 'lucide-react';
import logo from '../../Assets/logo.png';

function SideBar() {
  return (
    <div className="sidebar">
      <div className="logo">
        <img src={logo} alt="SR Logo" className="logo-img" />
      </div>
      <nav className="menu">
        <button><Home /> Overview</button>
        <button className="active"><Layers /> Asset Library</button>
        <button><ClipboardList /> Tracking</button>
        <button><FileText /> Work Order</button>
        <button><BarChart2 /> Reports</button>
      </nav>
    </div>
  );
}

export default SideBar;
