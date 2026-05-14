import React, { useState, useEffect } from 'react';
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
  FiLogOut
} from 'react-icons/fi';
import './HrDashboard.css';
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_BASE_URL,
});

api.interceptors.request.use((config) => {

  const token = localStorage.getItem('authToken');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

const Dashboard = () => {
  const [activeItem, setActiveItem] = useState('Dashboard');
  const [expandedSections, setExpandedSections] = useState({
    hire: false,
    finance: false
  });
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [pendingLeaves, setPendingLeaves] = useState([]);
  const [loadingLeaves, setLoadingLeaves] = useState(false);
  const [leaveError, setLeaveError] = useState('');

  const toggleSection = (section) => {
    setExpandedSections({
      ...expandedSections,
      [section]: !expandedSections[section]
    });
  };

  const handleItemClick = (item) => {
    setActiveItem(item);
  };

  const handleLogout = () => {
    // Clear all localStorage data
    localStorage.removeItem('authToken');
    localStorage.removeItem('tokenType');
    localStorage.removeItem('username');
    localStorage.removeItem('role');

    // Navigate to login page
    window.location.href = '/login';
  };

  const toggleProfileDropdown = () => {
    setShowProfileDropdown(!showProfileDropdown);
  };

  const fetchPendingLeaves = async () => {

    try {

      setLoadingLeaves(true);

      const response = await api.get('/leave/pending');

      console.log("Pending Leaves:", response.data);

      setPendingLeaves(response.data);

    } catch (error) {

      console.error(
        "Error fetching pending leaves:",
        error
      );

      setLeaveError(
        'Failed to fetch pending leave requests.'
      );

    } finally {

      setLoadingLeaves(false);

    }
  };

  useEffect(() => {
    fetchPendingLeaves();
  }, []);
  return (
    <div className="dashboard-container">
      <div className="sidebar">
        <nav className="nav-menu">
          <ul>
            <li
              className={`nav-item ${activeItem === 'Dashboard' ? 'active' : ''}`}
              onClick={() => handleItemClick('Dashboard')}
            >
              <span className="nav-icon"><FiHome /></span>
              <span>Dashboard</span>
            </li>
            <li
              className={`nav-item ${activeItem === 'Teams' ? 'active' : ''}`}
              onClick={() => handleItemClick('Teams')}
            >
              <span className="nav-icon"><FiUsers /></span>
              <span>Teams</span>
            </li>
            <li
              className={`nav-item ${activeItem === 'Time Off' ? 'active' : ''}`}
              onClick={() => handleItemClick('Time Off')}
            >
              <span className="nav-icon"><FiCalendar /></span>
              <span>Time Off</span>
            </li>

            {/* Hire Section */}
            <li className="nav-section">
              <div
                className="nav-item section-header"
                onClick={() => toggleSection('hire')}
              >
                <span className="nav-icon"><FiBriefcase /></span>
                <span>Hire</span>
                <span className={`expand-icon ${expandedSections.hire ? 'expanded' : ''}`}>▼</span>
              </div>
              <ul className={`sub-menu ${expandedSections.hire ? 'expanded' : ''}`}>
                <li
                  className={`nav-item sub-item ${activeItem === 'Job Postings' ? 'active' : ''}`}
                  onClick={() => handleItemClick('Job Postings')}
                >
                  <span className="nav-icon"><FiFileText /></span>
                  <span>Job Postings</span>
                </li>
                <li
                  className={`nav-item sub-item ${activeItem === 'Applicants' ? 'active' : ''}`}
                  onClick={() => handleItemClick('Applicants')}
                >
                  <span className="nav-icon"><FiUser /></span>
                  <span>Applicants</span>
                </li>
                <li
                  className={`nav-item sub-item ${activeItem === 'Onboarding' ? 'active' : ''}`}
                  onClick={() => handleItemClick('Onboarding')}
                >
                  <span className="nav-icon"><FiTarget /></span>
                  <span>Onboarding</span>
                </li>
                <li
                  className={`nav-item sub-item ${activeItem === 'Hiring Handbook' ? 'active' : ''}`}
                  onClick={() => handleItemClick('Hiring Handbook')}
                >
                  <span className="nav-icon"><FiBook /></span>
                  <span>Hiring Handbook</span>
                </li>
              </ul>
            </li>

            {/* Finance Section */}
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
                <li
                  className={`nav-item sub-item ${activeItem === 'Payroll' ? 'active' : ''}`}
                  onClick={() => handleItemClick('Payroll')}
                >
                  <span className="nav-icon"><FiDollarSign /></span>
                  <span>Payroll</span>
                </li>
                <li
                  className={`nav-item sub-item ${activeItem === 'Expenses' ? 'active' : ''}`}
                  onClick={() => handleItemClick('Expenses')}
                >
                  <span className="nav-icon"><FiCreditCard /></span>
                  <span>Expenses</span>
                </li>
              </ul>
            </li>

            <li
              className={`nav-item ${activeItem === 'Reports' ? 'active' : ''}`}
              onClick={() => handleItemClick('Reports')}
            >
              <span className="nav-icon"><FiTrendingUp /></span>
              <span>Reports</span>
            </li>
            <li
              className={`nav-item ${activeItem === 'Settings' ? 'active' : ''}`}
              onClick={() => handleItemClick('Settings')}
            >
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

      <div className="main-content">
        <div className="header">
          <div>
            <h1>{activeItem}</h1>
            <p className="breadcrumb">Dashboard / {activeItem}</p>
          </div>
          <div className="user-info">
            <div className="notification-bell">
              <span className="notification-dot"></span>
              🔔
            </div>
            <div className="profile-section" onClick={toggleProfileDropdown}>
              <div className="avatar">AU</div>
              <div className="user-details">
                <div className="user-name">Admin User</div>
                <div className="user-role">Administrator</div>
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

        <div className="dashboard-stats">
          <div className="stat-card primary">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <div className="stat-value">150</div>
              <div className="stat-label">Total Employees</div>
            </div>
          </div>

          <div className="stat-card success">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <div className="stat-value">120</div>
              <div className="stat-label">Present Today</div>
            </div>
          </div>

          <div className="stat-card warning">
            <div className="stat-icon">⏱️</div>
            <div className="stat-content">
              <div className="stat-value">12</div>
              <div className="stat-label">Late Arrivals</div>
            </div>
          </div>

          <div className="stat-card info">
            <div className="stat-icon">📈</div>
            <div className="stat-content">
              <div className="stat-value">5</div>
              <div className="stat-label">New Hires</div>
            </div>
          </div>
        </div>

        <div className="dashboard-cards">
          <div className="card">
            <div className="card-header">
              <h3>Pending Approvals</h3>
              <span className="card-badge">10</span>
            </div>
            <div className="card-content">
              <div className="approval-item">
                <div className="approval-info">
                  <div className="approval-type">
                    Leave Requests
                  </div>

                  <div className="approval-meta">
                    {loadingLeaves
                      ? 'Loading...'
                      : `${pendingLeaves.length} pending`}
                  </div>
                </div>

                <div className="approval-count">
                  {loadingLeaves ? '...' : pendingLeaves.length}
                </div>
              </div>
              <div className="approval-item">
                <div className="approval-info">
                  <div className="approval-type">Expenses</div>
                  <div className="approval-meta">5 pending</div>
                </div>
                <div className="approval-count">5</div>
              </div>
              <div className="approval-item">
                <div className="approval-info">
                  <div className="approval-type">New Hires</div>
                  <div className="approval-meta">2 pending</div>
                </div>
                <div className="approval-count">2</div>
              </div>
            </div>
            <div className="card-footer">

              <button
                className="card-action"
                onClick={() =>
                  window.location.href =
                  '/hr/all-leaves'
                }
              >
                View All Approvals
              </button>

            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Payroll Status</h3>
              <span className="card-status">On Track</span>
            </div>
            <div className="card-content">
              <div className="payroll-info">
                <div className="payroll-label">Next Payday:</div>
                <div className="payroll-value highlight">Apr 30</div>
              </div>
              <div className="payroll-info">
                <div className="payroll-label">Last Paid:</div>
                <div className="payroll-value">$6,200</div>
              </div>
              <div className="payroll-info">
                <div className="payroll-label">Days Until Payday:</div>
                <div className="payroll-value highlight">5 days</div>
              </div>
            </div>
            <div className="card-footer">
              <button className="card-action">Manage Payroll</button>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Hiring Pipeline</h3>
              <span className="card-badge">12 Open</span>
            </div>
            <div className="card-content">
              <div className="pipeline-chart">
                <div className="pipeline-stage">
                  <div className="pipeline-label">Open Positions</div>
                  <div className="pipeline-bar">
                    <div className="pipeline-fill" style={{ width: '100%' }}></div>
                  </div>
                  <div className="pipeline-value">12</div>
                </div>
                <div className="pipeline-stage">
                  <div className="pipeline-label">Applicants</div>
                  <div className="pipeline-bar">
                    <div className="pipeline-fill" style={{ width: '75%' }}></div>
                  </div>
                  <div className="pipeline-value">9</div>
                </div>
                <div className="pipeline-stage">
                  <div className="pipeline-label">Interviews</div>
                  <div className="pipeline-bar">
                    <div className="pipeline-fill" style={{ width: '58%' }}></div>
                  </div>
                  <div className="pipeline-value">7</div>
                </div>
                <div className="pipeline-stage">
                  <div className="pipeline-label">Hired</div>
                  <div className="pipeline-bar">
                    <div className="pipeline-fill" style={{ width: '25%' }}></div>
                  </div>
                  <div className="pipeline-value">3</div>
                </div>
              </div>
            </div>
            <div className="card-footer">
              <button className="card-action">View Pipeline</button>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Quick Actions</h3>
            </div>
            <div className="card-content">
              <div className="quick-links">
                <button className="quick-link-btn primary">
                  <span className="btn-icon">➕</span>
                  Add Employee
                </button>
                <button className="quick-link-btn success">
                  <span className="btn-icon">💰</span>
                  Run Payroll
                </button>
                <button
                  className="quick-link-btn info"
                  onClick={() =>
                    window.location.href =
                    '/hr/leave-approvals'
                  }
                >
                  <span className="btn-icon">✅</span>
                  Approve Leave
                </button>
                <button className="quick-link-btn warning">
                  <span className="btn-icon">📝</span>
                  Create Report
                </button>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Recent Activity</h3>
            </div>
            <div className="card-content">
              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-icon">👤</div>
                  <div className="activity-details">
                    <div className="activity-title">New employee onboarded</div>
                    <div className="activity-time">2 hours ago</div>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-icon">📅</div>
                  <div className="activity-details">
                    <div className="activity-title">Leave request approved</div>
                    <div className="activity-time">4 hours ago</div>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-icon">💳</div>
                  <div className="activity-details">
                    <div className="activity-title">Expense report submitted</div>
                    <div className="activity-time">Yesterday</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="card-footer">
              <button className="card-action">View All Activity</button>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Upcoming Events</h3>
            </div>
            <div className="card-content">
              <div className="event-list">
                <div className="event-item">
                  <div className="event-date">
                    <div className="event-day">15</div>
                    <div className="event-month">MAY</div>
                  </div>
                  <div className="event-details">
                    <div className="event-title">Team Building Event</div>
                    <div className="event-time">10:00 AM - 2:00 PM</div>
                  </div>
                </div>
                <div className="event-item">
                  <div className="event-date">
                    <div className="event-day">22</div>
                    <div className="event-month">MAY</div>
                  </div>
                  <div className="event-details">
                    <div className="event-title">Quarterly Review</div>
                    <div className="event-time">1:00 PM - 4:00 PM</div>
                  </div>
                </div>
                <div className="event-item">
                  <div className="event-date">
                    <div className="event-day">05</div>
                    <div className="event-month">JUN</div>
                  </div>
                  <div className="event-details">
                    <div className="event-title">Benefits Enrollment</div>
                    <div className="event-time">All Day</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="card-footer">
              <button className="card-action">View Calendar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const HrDashboard = () => {
  useEffect(() => {
    console.log('HrDashboard component mounted');
    console.log('Auth token:', localStorage.getItem('authToken'));
    console.log('Username:', localStorage.getItem('username'));
    console.log('User role:', localStorage.getItem('userRole'));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('tokenType');
    localStorage.removeItem('username');
    localStorage.removeItem('userRole');
    window.location.href = '/login';
  };

  return (
    <div style={{ padding: '2rem', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <header style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          padding: '1rem',
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h1 style={{ color: '#333', margin: 0 }}>HR Dashboard</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span>Welcome, {localStorage.getItem('username')}</span>
            <button
              onClick={handleLogout}
              style={{
                padding: '8px 16px',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Logout
            </button>
          </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          <div style={{
            padding: '1.5rem',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ color: '#333', marginTop: 0 }}>Employee Management</h3>
            <p>Manage employee records, attendance, and performance.</p>
          </div>

          <div style={{
            padding: '1.5rem',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ color: '#333', marginTop: 0 }}>Recruitment</h3>
            <p>Handle job postings, applications, and hiring process.</p>
          </div>

          <div style={{
            padding: '1.5rem',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ color: '#333', marginTop: 0 }}>Payroll</h3>
            <p>Process salaries, benefits, and compensation.</p>
          </div>
        </div>

        <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: 'white', borderRadius: '8px' }}>
          <h3>Debug Information:</h3>
          <pre style={{ backgroundColor: '#f8f9fa', padding: '1rem', borderRadius: '4px' }}>
            {JSON.stringify({
              token: localStorage.getItem('authToken') ? 'Present' : 'Missing',
              username: localStorage.getItem('username'),
              role: localStorage.getItem('userRole'),
              tokenType: localStorage.getItem('tokenType')
            }, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
export { HrDashboard };