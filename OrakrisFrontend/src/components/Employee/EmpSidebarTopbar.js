import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiHome,
  FiCheckSquare,
  FiCalendar,
  FiFolder,
  FiTrendingUp,
  FiUsers,
  FiSettings,
  FiHelpCircle,
  FiBell,
  FiLogOut
} from 'react-icons/fi';
import './EmpSidebarTop.css';

const EmpSidebarTopbar = () => {
  const [activeItem, setActiveItem] = useState('EmpDashboard');
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const navigate = useNavigate();

  const handleItemClick = (item) => {
    setActiveItem(item);

    // Navigate based on the menu item clicked
    switch (item) {
      case 'EmpDashboard':
        navigate('/EmpDashboard');
        break;
      case 'Tasks':
        navigate('/TasksView');
        break;
      // case 'Calendar':
      //   // navigate('/Calendar'); // Add when Calendar page is ready
      //   break;
      case 'Projects':
        navigate('/ProjectDashboard');
        break;
      case 'Reports':
        // navigate('/Reports'); // Add when Reports page is ready
        break;
      // case 'Team':
      //   // navigate('/Team'); // Add when Team page is ready
      //   break;
      case 'Settings':
        navigate('/EmployeeProfile'); // Navigate to EmployeeProfile
        break;
      default:
        break;
    }
  };

  const handleLogout = () => {
    // Clear all localStorage data
    localStorage.removeItem('authToken');
    localStorage.removeItem('tokenType');
    localStorage.removeItem('username');
    localStorage.removeItem('role');

    // Navigate to login page
    navigate('/login');
  };

  const toggleProfileDropdown = () => {
    setShowProfileDropdown(!showProfileDropdown);
  };

  return (
    <>
      <div className="sidebar">
        <nav className="nav-menu">
          <ul>
            <li
              className={`nav-item ${activeItem === 'EmpDashboard' ? 'active' : ''}`}
              onClick={() => handleItemClick('EmpDashboard')}
            >
              <span className="nav-icon"><FiHome /></span>
              <span className="nav-text">Dashboard</span>
            </li>
            <li
              className={`nav-item ${activeItem === 'Tasks' ? 'active' : ''}`}
              onClick={() => handleItemClick('Tasks')}
            >
              <span className="nav-icon"><FiCheckSquare /></span>
              <span className="nav-text">Tasks</span>
            </li>
          {/* <li
            className={`nav-item ${activeItem === 'Calendar' ? 'active' : ''}`}
            onClick={() => handleItemClick('Calendar')}
          >
            <span className="nav-icon"><FiCalendar /></span>
            <span className="nav-text">Calendar</span>
          </li> */}
            <li
              className={`nav-item ${activeItem === 'Projects' ? 'active' : ''}`}
              onClick={() => handleItemClick('Projects')}
            >
              <span className="nav-icon"><FiFolder /></span>
              <span className="nav-text">Projects</span>
            </li>
            {/* <li
              className={`nav-item ${activeItem === 'Reports' ? 'active' : ''}`}
              onClick={() => handleItemClick('Reports')}
            >
              <span className="nav-icon"><FiTrendingUp /></span>
              <span className="nav-text">Reports</span>
            </li> */}
            <li
              className={`nav-item ${activeItem === 'Team' ? 'active' : ''}`}
              onClick={() => handleItemClick('Team')}
            >
              <span className="nav-icon"><FiUsers /></span>
              <span className="nav-text">Team</span>
            </li>
            <li
              className={`nav-item ${activeItem === 'Settings' ? 'active' : ''}`}
              onClick={() => handleItemClick('Settings')}
            >
              <span className="nav-icon"><FiSettings /></span>
              <span className="nav-text">Account Settings</span>
            </li>
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="help-section">
            <span className="nav-icon"><FiHelpCircle /></span>
            <span className="nav-text">Help & Support</span>
          </div>
        </div>
      </div>

      <div className="header">

        <div>

          <h1>

            Hello {

              localStorage
                .getItem('username')
              || 'User'

            }!

          </h1>
          <p className="current-date">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <div className="user-info">
          <div className="notification-bell">
            <span className="notification-dot"></span>
            <FiBell />
          </div>
          <div
            className="profile-section"
            onClick={toggleProfileDropdown}
          >

            <div className="avatar">

              {
                (
                  localStorage.getItem('username')
                  || 'U'
                )
                  .charAt(0)
                  .toUpperCase()
              }

            </div>

            <div className="user-details">

              <div className="user-name">

                {
                  localStorage.getItem('username')
                  || 'User'
                }

              </div>

              <div className="user-role">

                {
                  localStorage.getItem('role')
                    ?.replace('ROLE_', '')
                  || 'Employee'
                }

              </div>

            </div>
            {showProfileDropdown && (
              <div className="profile-dropdown">
                <div className="dropdown-item" onClick={handleLogout}>
                  <span className="dropdown-icon"><FiLogOut /></span>
                  Logout
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default EmpSidebarTopbar;