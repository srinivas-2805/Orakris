import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  FiHome,
  FiUsers,
  FiCalendar,
  FiBriefcase,
  FiFileText,
  FiUser,
  FiTarget,
  FiBook,
  FiDollarSign,
  FiCreditCard,
  FiTrendingUp,
  FiSettings,
  FiHelpCircle,
  FiLogOut,
  FiLayers,
  FiCheckSquare
} from 'react-icons/fi';
import './HrDashboard.css';

const HrSidebar = ({ pageTitle, breadcrumb, children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedSections, setExpandedSections] = useState({
    hire: false,
    finance: false
  });
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const toggleSection = (section) => {
    setExpandedSections({
      ...expandedSections,
      [section]: !expandedSections[section]
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('tokenType');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    window.location.href = '/login';
  };

  const toggleProfileDropdown = () => {
    setShowProfileDropdown(!showProfileDropdown);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="dashboard-container">

      {/* ── Sidebar ── */}
      <div className="sidebar">
        <nav className="nav-menu">
          <ul>
            <li
              className={`nav-item ${isActive('/HrDashboard') ? 'active' : ''}`}
              onClick={() => navigate('/HrDashboard')}
            >
              <span className="nav-icon"><FiHome /></span>
              <span>Dashboard</span>
            </li>
            <li
              className={`nav-item ${isActive('/hr/teams') ? 'active' : ''}`}
              onClick={() => {

                console.log(
                  "Navigating to teams"
                );

                navigate('/hr/teams');
              }}
            >
              <span className="nav-icon">
                <FiUsers />
              </span>

              <span>Teams</span>
            </li>
            <li
              className={`nav-item ${isActive('/hr/all-leaves') || isActive('/hr/leave-approvals') ? 'active' : ''
                }`}
              onClick={() => navigate('/hr/all-leaves')}
            >
              <span className="nav-icon"><FiCalendar /></span>
              <span>Time Off</span>
            </li>

            <li
              className={`nav-item ${isActive('/hr/projects') ? 'active' : ''}`}
              onClick={() => navigate('/hr/projects')}
            >
              <span className="nav-icon"><FiLayers /></span>
              <span>Projects</span>
            </li>

            <li
              className={`nav-item ${isActive('/hr/tasks') ? 'active' : ''}`}
              onClick={() => navigate('/hr/tasks')}
            >
              <span className="nav-icon"><FiCheckSquare /></span>
              <span>Tasks</span>
            </li>

            {/* Hire Section */}
<li className="nav-section">
  <div
    className="nav-item section-header"
    onClick={() => toggleSection("hire")}
  >
    <span className="nav-icon">
      <FiBriefcase />
    </span>

    <span>Hire</span>

    <span
      className={`expand-icon ${
        expandedSections.hire ? "expanded" : ""
      }`}
    >
      ▼
    </span>
  </div>

  <ul
    className={`sub-menu ${
      expandedSections.hire ? "expanded" : ""
    }`}
  >
    <li
      className={`nav-item sub-item ${
        isActive("/hr/hiring-dashboard") ? "active" : ""
      }`}
      onClick={() => navigate("/hr/hiring-dashboard")}
    >
      <span className="nav-icon">
        <FiHome />
      </span>

      <span>Dashboard</span>
    </li>

    <li
      className={`nav-item sub-item ${
        isActive("/hr/job-postings") ? "active" : ""
      }`}
      onClick={() => navigate("/hr/job-postings")}
    >
      <span className="nav-icon">
        <FiFileText />
      </span>

      <span>Job Postings</span>
    </li>

    <li
      className={`nav-item sub-item ${
        isActive("/hr/applicants") ? "active" : ""
      }`}
      onClick={() => navigate("/hr/applicants")}
    >
      <span className="nav-icon">
        <FiUsers />
      </span>

      <span>Applicants</span>
    </li>

    <li
      className={`nav-item sub-item ${
        isActive("/hr/interviews") ? "active" : ""
      }`}
      onClick={() => navigate("/hr/interviews")}
    >
      <span className="nav-icon">
        <FiCalendar />
      </span>

      <span>Interviews</span>
    </li>

    <li
      className={`nav-item sub-item ${
        isActive("/hr/offers") ? "active" : ""
      }`}
      onClick={() => navigate("/hr/offers")}
    >
      <span className="nav-icon">
        <FiFileText />
      </span>

      <span>Offers</span>
    </li>

    <li
      className={`nav-item sub-item ${
        isActive("/hr/onboarding") ? "active" : ""
      }`}
      onClick={() => navigate("/hr/onboarding")}
    >
      <span className="nav-icon">
        <FiTarget />
      </span>

      <span>Onboarding</span>
    </li>
  </ul>
</li>

            {/* Finance Section
            <li className="nav-section">
              <div
                className="nav-item section-header"
                onClick={() => toggleSection('finance')}
              >
                <span className="nav-icon"><FiDollarSign /></span>
                <span>Finance</span>
                <span className={`expand-icon ${expandedSections.finance ? 'expanded' : ''}`}>▼</span>
              </div>
              <ul className={`sub-menu ${expandedSections.finance ? 'expanded' : ''}`}>
                <li className="nav-item sub-item">
                  <span className="nav-icon"><FiDollarSign /></span>
                  <span>Payroll</span>
                </li>
                <li className="nav-item sub-item">
                  <span className="nav-icon"><FiCreditCard /></span>
                  <span>Expenses</span>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <span className="nav-icon"><FiTrendingUp /></span>
              <span>Reports</span>
            </li> */}
            <li className="nav-item" onClick={() => navigate('/profile')}>
              <span className="nav-icon"><FiSettings /></span>
              <span>Settings</span>
            </li>
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="help-section">
            <span className="nav-icon"><FiHelpCircle /></span>
            <span>Help & Support</span>
          </div>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="main-content">
        <div className="header">
          <div>
            <h1>{pageTitle}</h1>
            <p className="breadcrumb">Dashboard / {breadcrumb}</p>
          </div>
          <div className="user-info">
            <div className="notification-bell">
              <span className="notification-dot"></span>
              🔔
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

        {/* Page-specific content rendered here */}
        {children}
      </div>

    </div>
  );
};

export default HrSidebar;