import React from 'react';
import HeaderComponent from './header';
import { Outlet } from 'react-router-dom';
import FooterComponent from './footer';

const Layout = () => {
  return (
    <>
    <HeaderComponent />
    <Outlet />
    <FooterComponent />
    </>
      
    
  );
};

export default Layout;