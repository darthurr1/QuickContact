import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const MainLayout: React.FC = () => {
  const location = useLocation();
  // We don't want to show bottom nav on Landing page or Public Card page typically,
  // but according to the design plan, let's conditionally render it based on route.
  const showNav = ['/create', '/qr'].includes(location.pathname);

  return (
    <div className="app-container">
      <div style={{ paddingBottom: showNav ? '80px' : '0' }}>
        <Outlet />
      </div>
      {showNav && <BottomNav />}
    </div>
  );
};

export default MainLayout;
