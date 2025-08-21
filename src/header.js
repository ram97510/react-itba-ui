import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './header.css';
import logo from './img/logo.png';
import '@fortawesome/fontawesome-free/css/all.min.css';

const Header = ({ onLogout }) => {
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setDropdownOpen(!isDropdownOpen);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const goToLetterPage = () => {
    navigate('/Case1');
    setDropdownOpen(false);
  };

  const goToHomePage = () => {
    navigate('/home');
  };

  const goToInboxPage = () =>{
    navigate('/inbox');
    // window.location.reload()
    setDropdownOpen(false);
  };

  return (
    <div>
      <img src={logo} alt="Logo" className='logo-dash' />
      <header className="header">
        <nav className="nav">
          <ul className="nav-list">
            <li className="nav-item" onClick={goToHomePage} id='home-page'>Home</li>
            <li className="nav-item" ref={dropdownRef}>
              <button onClick={toggleDropdown} className="dropdown-toggle">
                Case <i className="fas fa-chevron-down" id='down-icon'></i>
              </button>
              {isDropdownOpen && (
                <ul className="dropdown-menu">
                  <li className="dropdown-item" onClick={goToLetterPage}>Issues/Letter/Notices</li>
                  <li className="dropdown-item" id='inbox-1' onClick={goToInboxPage}>Inbox</li>
                </ul>
              )}
            </li>
            <li className="nav-item">Reports</li>
            <li className="nav-item">FAQs</li>
            <li className="nav-item">Help</li>
          </ul>
        </nav>
        <div className="logout-container">
          <button onClick={onLogout} className="logout-button">Logout</button>
        </div>
      </header>
    </div>
  );
};

export default Header;
