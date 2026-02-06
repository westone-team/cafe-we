import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SiteDataProvider } from '@/src/context/SiteDataContext';
import App from './App';
import AdminApp from './admin/AdminApp';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <SiteDataProvider>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/admin7963" element={<AdminApp />} />
        </Routes>
      </SiteDataProvider>
    </BrowserRouter>
  </React.StrictMode>
);
