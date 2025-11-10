import { useKeycloak } from '@react-keycloak/web';
import React from 'react';
import { useModal } from './ModalContext';
import logo from '../assets/logo.png';

function Navbar() {
   const { openModal } = useModal();
   const { keycloak } = useKeycloak();

   const handleLogout = () => {
      keycloak.logout();
   };

   return (
      <header className="navbar">
         <div className="navbar-left">
            <img src={logo} alt="AI Symptom Checker" className="logo" />
            <span className="brand">Health AI</span>
         </div>
         <nav className="navbar-right">
            <a href="/home">Home</a>
            <button className="link-button" onClick={() => openModal('profile')}>
               Profile
            </button>
            <button className="link-button" onClick={handleLogout}>
               Logout
            </button>
         </nav>
      </header>
   );
}

export default Navbar;
