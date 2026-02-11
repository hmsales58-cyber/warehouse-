

import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { NAVIGATION_ITEMS } from './constants';
import WarehouseDashboard from './pages/WarehouseDashboard'; // New dashboard component

const App: React.FC = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-black text-gray-100">
      {/* Navbar for navigation */}
      <nav className="bg-black shadow-lg p-4 sticky top-0 z-50">
        <div className="container mx-auto flex flex-wrap justify-center sm:justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 mb-4 sm:mb-0">
            <span className="text-2xl font-bold text-new-primary-blue">SECURED</span>
            <span className="text-xl font-light text-new-secondary-light-gray">LOGISTICS</span>
          </Link>
          <div className="flex flex-wrap justify-center sm:justify-end gap-3 sm:gap-6">
            {NAVIGATION_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`py-2 px-4 rounded-md text-sm font-semibold transition-all duration-300 ease-in-out
                  ${location.pathname === item.path
                    ? 'bg-new-primary-blue text-white shadow-lg animate-pulse'
                    : 'text-new-secondary-light-gray hover:bg-gray-700 hover:text-new-primary-blue hover:shadow-md'
                  }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow container mx-auto px-6 py-12 flex items-center justify-center">
        <Routes>
          {/* Main route for the new dashboard */}
          <Route path="/" element={<WarehouseDashboard />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-black text-gray-500 text-center p-4 text-sm mt-16">
        © {new Date().getFullYear()} Secured Logistics Solution. All rights reserved.
      </footer>
    </div>
  );
};

export default App;