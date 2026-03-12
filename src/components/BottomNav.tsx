import React from 'react';
import { NavLink } from 'react-router-dom';
import './BottomNav.css';

const BottomNav: React.FC = () => {
  return (
    <nav className="bottom-nav">
      <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="material-symbols-outlined">home</span>
        <span className="nav-label">Home</span>
      </NavLink>
      <NavLink to="/create" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="material-symbols-outlined">person_add</span>
        <span className="nav-label">Add</span>
      </NavLink>
      <NavLink to="/qr" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="material-symbols-outlined">qr_code_2</span>
        <span className="nav-label">My QR</span>
      </NavLink>
      <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="material-symbols-outlined">settings</span>
        <span className="nav-label">Settings</span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;
