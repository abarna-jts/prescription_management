// src/Components/layouts/MainLayout.jsx
import React from 'react';
import Navbar from '../Components/Navbar.jsx';
import Sidebar from '../Components/Sidebar.jsx';

const MainLayout = ({ children }) => {
  return (
    <>
      <div className="d-flex">
        <div className="sidebar_wrapper">
            <Sidebar />
        </div>
        <div className="flex-grow-1">
          <Navbar />
          {children}
        </div>
      </div>
    </>
    
  );
};

export default MainLayout;
