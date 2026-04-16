import React from 'react';
import { useNavigate } from 'react-router-dom';
import EmpSidebarTopbar from './EmpSidebarTopbar';
import './EmpDashboard.css';

const EmpDashboard = () => {
  const navigate = useNavigate();

  const tasks = [
    { id: 1, name: 'Redesign Fintech EmpDashboard', type: 'Design', deadline: '2024-03-15', status: 'In Progress', progress: 65 },
    { id: 2, name: 'Mobile App Development', type: 'Development', deadline: '2024-03-20', status: 'In Progress', progress: 40 },
    { id: 3, name: 'API Integration', type: 'Backend', deadline: '2024-03-10', status: 'Completed', progress: 100 },
    { id: 4, name: 'User Testing', type: 'QA', deadline: '2024-03-18', status: 'In Progress', progress: 30 },
    { id: 5, name: 'Database Optimization', type: 'Backend', deadline: '2024-03-25', status: 'Not Started', progress: 0 },
    { id: 6, name: 'Marketing Campaign', type: 'Marketing', deadline: '2024-03-12', status: 'In Progress', progress: 80 },
    { id: 7, name: 'Security Audit', type: 'Security', deadline: '2024-03-08', status: 'Completed', progress: 100 },
    { id: 8, name: 'Documentation Update', type: 'Documentation', deadline: '2024-03-22', status: 'Not Started', progress: 0 }
  ];

  const approachingDeadlines = [
    { name: 'Security Audit', deadline: '2024-03-08', daysLeft: 2 },
    { name: 'Marketing Campaign', deadline: '2024-03-12', daysLeft: 6 },
    { name: 'Redesign Fintech EmpDashboard', deadline: '2024-03-15', daysLeft: 9 }
  ];

  const upcomingHolidays = [
    { date: '12 FEB', name: 'Office Day', type: 'work' },
    { date: '15 FEB', name: 'Team Building', type: 'event' },
    { date: '20 FEB', name: 'Conference', type: 'event' }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return '#4caf50';
      case 'In Progress': return '#2196f3';
      case 'Not Started': return '#9e9e9e';
      default: return '#757575';
    }
  };

  const getProgressColor = (progress) => {
    if (progress >= 80) return '#4caf50';
    if (progress >= 50) return '#2196f3';
    if (progress >= 30) return '#ff9800';
    return '#f44336';
  };

  const formatDate = (dateString) => {
    const options = { month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const handleApplyLeave = () => {
    navigate('/EmpLeaveManagement');
  };

  const handleViewAll = () => {
    navigate('/TasksView');
  };

  return (
    <div className="dashboard-layout">
      <EmpSidebarTopbar />
      
      <div className="main-content">
        <div className="overview-section">
          <h2>Overview</h2>
          <div className="overview-stats">
            <div className="stat-card assigned">
              <div className="stat-number">23</div>
              <div className="stat-label">Assigned</div>
            </div>
            <div className="stat-card completed">
              <div className="stat-number">8</div>
              <div className="stat-label">Completed</div>
            </div>
            <div className="stat-card in-progress">
              <div className="stat-number">15</div>
              <div className="stat-label">In Progress</div>
            </div>
            <div className="stat-card blocker">
              <div className="stat-number">3</div>
              <div className="stat-label">Blocker</div>
            </div>
          </div>
        </div>
        
        <div className="dashboard-grid">
          <div className="task-overview-section">
            <div className="section-header">
              <h3>Task Overview</h3>
              <div className="header-buttons">
                <button className="view-all-btn" onClick={handleViewAll}>View All</button>
              </div>
            </div>
            <div className="task-table">
              <table>
                <thead>
                  <tr>
                    <th>Project Name</th>
                    <th>Type</th>
                    <th>Deadline</th>
                    <th>Status</th>
                    <th>Progress</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map(task => (
                    <tr key={task.id}>
                      <td className="project-name">{task.name}</td>
                      <td className="task-type">{task.type}</td>
                      <td className="deadline">{formatDate(task.deadline)}</td>
                      <td>
                        <span 
                          className="status-badge" 
                          style={{ backgroundColor: getStatusColor(task.status) }}
                        >
                          {task.status}
                        </span>
                      </td>
                      <td>
                        <div className="progress-bar">
                          <div 
                            className="progress-fill" 
                            style={{ 
                              width: `${task.progress}%`,
                              backgroundColor: getProgressColor(task.progress)
                            }}
                          ></div>
                        </div>
                        <span className="progress-text">{task.progress}%</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="right-sidebar">
            <div className="approaching-deadlines">
              <h3>Approaching Deadline</h3>
              <div className="deadline-list">
                {approachingDeadlines.map((deadline, index) => (
                  <div key={index} className="deadline-item">
                    <div className="deadline-info">
                      <div className="deadline-name">{deadline.name}</div>
                      <div className="deadline-date">{formatDate(deadline.deadline)}</div>
                    </div>
                    <div className="countdown">
                      <span className="countdown-number">{deadline.daysLeft}</span>
                      <span className="countdown-text">days left</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="upcoming-holidays">
              <h3>Upcoming Holidays</h3>
              <div className="holiday-list">
                {upcomingHolidays.map((holiday, index) => (
                  <div key={index} className="holiday-item">
                    <div className="holiday-date">{holiday.date}</div>
                    <div className="holiday-name">{holiday.name}</div>
                    <div className={`holiday-type ${holiday.type}`}>{holiday.type}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="weekly-progress">
              <h3>Weekly Progress</h3>
              <div className="progress-circle">
                <div className="progress-ring">
                  <svg width="120" height="120">
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="#e0e0e0"
                      strokeWidth="10"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="#1a2a6c"
                      strokeWidth="10"
                      strokeDasharray={`${2 * Math.PI * 50 * 0.49} ${2 * Math.PI * 50}`}
                      strokeDashoffset="0"
                      transform="rotate(-90 60 60)"
                    />
                  </svg>
                  <div className="progress-percentage">49%</div>
                </div>
              </div>
            </div>
            
            <div className="apply-for-leaves">
              <h3>Apply For Leaves</h3>
              <button className="apply-btn" onClick={handleApplyLeave}>Apply Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmpDashboard;