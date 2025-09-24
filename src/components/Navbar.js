// components/Navbar.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getUserFromToken, canAccessAgentFeatures, canAccessAdminFeatures } from '../utils/auth';

const Navbar = ({ auth, onLogout }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isAgentDropdownOpen, setIsAgentDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const user = getUserFromToken();
  const canAccessAgent = canAccessAgentFeatures();
  const canAccessAdmin = canAccessAdminFeatures();

  const navButtonStyle = {
    color: 'white',
    textDecoration: 'none',
    padding: '10px 15px',
    borderRadius: '6px',
    transition: 'all 0.3s ease',
    display: 'inline-block'
  };

  const handleNavHover = (e) => {
    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
    e.target.style.color = '#f8f9fa';
  };

  const handleNavLeave = (e) => {
    e.target.style.backgroundColor = 'transparent';
    e.target.style.color = 'white';
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Mobile menu */}
      <div className={`site-mobile-menu site-navbar-target ${isMobileMenuOpen ? 'offcanvas-menu' : ''}`}>
        <div className="site-mobile-menu-header">
          <div className="site-mobile-menu-close">
            <span className="icofont-close js-menu-toggle" onClick={toggleMobileMenu}></span>
          </div>
        </div>
        <div className="site-mobile-menu-body">
          <ul className="site-mobile-menu-list">
            <li><Link to="/" onClick={toggleMobileMenu}>Home</Link></li>
            <li><Link to="/buy-property" onClick={toggleMobileMenu}>Buy Property</Link></li>
            <li><Link to="/sell-property" onClick={toggleMobileMenu}>Sell Property</Link></li>
            <li><Link to="/rent-property" onClick={toggleMobileMenu}>Rent Property</Link></li>
            {auth.token && <li><Link to="/lease-property" onClick={toggleMobileMenu}>Lease Property</Link></li>}
            {auth.token && <li><Link to="/my-properties" onClick={toggleMobileMenu}>Manage Property</Link></li>}
            <li><Link to="/favorites" onClick={toggleMobileMenu}>Favorites</Link></li>

            {canAccessAdmin && (
              <li><Link to="/admin/rent-review" onClick={toggleMobileMenu}>Review Rent Posts</Link></li>
            )}

            <li><Link to="/agents" onClick={toggleMobileMenu}>Our Agents</Link></li>
            <li><Link to="/about-us" onClick={toggleMobileMenu}>About</Link></li>
            <li><a href="/contact-us" onClick={toggleMobileMenu}>Contact Us</a></li>

            {!auth.token ? (
              <>
                <li><Link to="/login" onClick={toggleMobileMenu}>Login</Link></li>
                <li><Link to="/signup" onClick={toggleMobileMenu}>Sign Up</Link></li>
              </>
            ) : (
              <li><a href="#" onClick={() => { toggleMobileMenu(); onLogout(); }}>Logout</a></li>
            )}
          </ul>
        </div>
      </div>

      {/* Desktop nav */}
      <nav className="site-nav">
        <div className="container">
          <div className="menu-bg-wrap">
            <div className="site-navigation">
              <Link 
                to="/" 
                className="logo m-0 float-start"
                style={{ color: 'white', fontWeight: 'bold', textDecoration: 'none' }}
              >
                Homespot
              </Link>
              
              <ul className="d-none d-lg-inline-block text-start site-menu float-end">
                <li>
                  <Link to="/" style={navButtonStyle}
                    onMouseEnter={handleNavHover} onMouseLeave={handleNavLeave}>
                    Home
                  </Link>
                </li>

                <li className="has-children"
                  onMouseEnter={() => setIsDropdownOpen(true)}
                  onMouseLeave={() => setIsDropdownOpen(false)}
                >
                  <span style={{ ...navButtonStyle, cursor: 'pointer' }}>Properties</span>
                  <ul className={`dropdown ${isDropdownOpen ? 'show' : ''}`}>
                    <li><Link to="/buy-property">Buy Property</Link></li>
                    <li><Link to="/sell-property">Sell Property</Link></li>
                    <li><Link to="/rent-property">Rent Property</Link></li>
                    {auth.token && <li><Link to="/lease-property">Lease Property</Link></li>}
                    {auth.token && <li><Link to="/my-properties">Manage Property</Link></li>}
                    <li><Link to="/favorites">Favorites</Link></li>
                  </ul>
                </li>

                <li>
                  <Link to="/agents" style={navButtonStyle}
                    onMouseEnter={handleNavHover} onMouseLeave={handleNavLeave}>
                    Our Agents
                  </Link>
                </li>

                {canAccessAdmin && (
                  <li className="has-children">
                    <span style={{ ...navButtonStyle, cursor: 'pointer', color: '#FF5722' }}>
                      Admin Panel
                    </span>
                    <ul className="dropdown show">
                      <li><Link to="/admin/users">Manage Users</Link></li>
                      <li><Link to="/admin/estates">All Estates</Link></li>
                      <li><Link to="/admin/assignments">Agent Assignments</Link></li>
                      <li><Link to="/admin/rent-review">Review Rent Posts</Link></li>
                    </ul>
                  </li>
                )}

                <li>
                  <Link to="/about-us" style={navButtonStyle}
                    onMouseEnter={handleNavHover} onMouseLeave={handleNavLeave}>
                    About Us
                  </Link>
                </li>

                <li>
                  <a href="/contact-us" style={navButtonStyle}
                    onMouseEnter={handleNavHover} onMouseLeave={handleNavLeave}>
                    Contact Us
                  </a>
                </li>

                {auth.token ? (
                  <>
                    <li>
                      <span style={{ 
                        color: 'rgba(255, 255, 255, 0.8)', 
                        padding: '10px 15px', 
                        display: 'inline-block',
                        fontSize: '0.9rem'
                      }}>
                        Hi, {user?.name || auth.email || 'User'}
                      </span>
                    </li>
                    <li>
                      <a href="#" onClick={(e) => { e.preventDefault(); onLogout(); }}
                        style={navButtonStyle}
                        onMouseEnter={handleNavHover} onMouseLeave={handleNavLeave}>
                        Logout
                      </a>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <Link to="/login" style={navButtonStyle}
                        onMouseEnter={handleNavHover} onMouseLeave={handleNavLeave}>
                        Login
                      </Link>
                    </li>
                    <li>
                      <Link to="/signup" style={navButtonStyle}
                        onMouseEnter={handleNavHover} onMouseLeave={handleNavLeave}>
                        Sign Up
                      </Link>
                    </li>
                  </>
                )}
              </ul>

              <a href="#" className="burger light me-auto float-end mt-1 site-menu-toggle d-inline-block d-lg-none" 
                onClick={(e) => { e.preventDefault(); toggleMobileMenu(); }}>
                <span></span>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
