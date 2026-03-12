import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Landing from './pages/Landing';
import PublicCard from './pages/PublicCard';
import CreateContact from './pages/CreateContact';
import QRCodeShare from './pages/QRCodeShare';
import { ContactProvider } from './context/ContactContext';

const App: React.FC = () => {
  return (
    <ContactProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/card" element={<PublicCard />} />
            <Route path="/create" element={<CreateContact />} />
            <Route path="/qr" element={<QRCodeShare />} />
            <Route path="/settings" element={<div style={{padding: '2rem', textAlign: 'center'}}>Settings Placeholder</div>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ContactProvider>
  );
};

export default App;
