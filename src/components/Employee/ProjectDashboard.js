import React from 'react';
import { useNavigate } from 'react-router-dom';
import EmpSidebarTopbar from './EmpSidebarTopbar';
import './ProjectDashboard.css';

const ProjectDashboard = () => {
  const navigate = useNavigate();

  const projectStats = {
    total: 42,
    completed: 20,
    inProgress: 14,
    pending: 8,
    overdue: 2
  };

  const projects = [
    {
      id: 1,
      name: 'Onboarding Process',
      department: 'Human Resource',
      responsible: 'Jenny Lim',
      progress: 42,
      status: 'In Progress',
      dueDate: '2024-03-15'
    },
    {
      id: 2,
      name: 'Cybersecurity Policy Update',
      department: 'Engineer',
      responsible: 'Michael Ardi',
      progress: 100,
      status: 'Completed',
      dueDate: '2024-03-10'
    },
    {
      id: 3,
      name: 'Website Redesign',
      department: 'Marketing',
      responsible: 'Sarah Johnson',
      progress: 75,
      status: 'In Progress',
      dueDate: '2024-03-20'
    },
    {
      id: 4,
      name: 'Mobile App Development',
      department: 'IT',
      responsible: 'David Chen',
      progress: 30,
      status: 'In Progress',
      dueDate: '2024-03-25'
    },
    {
      id: 5,
      name: 'Data Migration',
      department: 'IT',
      responsible: 'Robert Wilson',
      progress: 0,
      status: 'Pending',
      dueDate: '2024-04-01'
    },
    {
      id: 6,
      name: 'Annual Report',
      department: 'Finance',
      responsible: 'Emily Davis',
      progress: 90,
      status: 'In Progress',
      dueDate: '2024-03-12'
    },
    {
      id: 7,
      name: 'Customer Survey',
      department: 'Sales',
      responsible: 'James Miller',
      progress: 100,
      status: 'Completed',
      dueDate: '2024-03-05'
    },
    {
      id: 8,
      name: 'Office Renovation',
      department: 'Admin',
      responsible: 'Lisa Anderson',
      progress: 15,
      status: 'In Progress',
      dueDate: '2024-04-15'
    },
    {
      id: 9,
      name: 'Product Launch',
      department: 'Marketing',
      responsible: 'Tom Harris',
      progress: 60,
      status: 'In Progress',
      dueDate: '2024-03-18'
    },
    {
      id: 10,
      name: 'Security Audit',
      department: 'IT',
      responsible: 'Kevin Brown',
      progress: 0,
      status: 'Overdue',
      dueDate: '2024-03-01'
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return '#4caf50';
      case 'In Progress': return '#2196f3';
      case 'Pending': return '#ff9800';
      case 'Overdue': return '#f44336';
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
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  

  const handleProjectClick = (projectId) => {
    navigate(`/ProjectDetails/${projectId}`);
  };

  return (
    <div className="dashboard-layout">
      <EmpSidebarTopbar />
      
      <div className="main-content">
        <div className="overview-section">
          <h2>Project Overview</h2>
          <div className="overview-stats">
            <div className="stat-card total">
              <div className="stat-number">{projectStats.total}</div>
              <div className="stat-label">Total Projects</div>
            </div>
            <div className="stat-card completed">
              <div className="stat-number">{projectStats.completed}</div>
              <div className="stat-label">Completed</div>
            </div>
            <div className="stat-card in-progress">
              <div className="stat-number">{projectStats.inProgress}</div>
              <div className="stat-label">In Progress</div>
            </div>
            <div className="stat-card pending">
              <div className="stat-number">{projectStats.pending}</div>
              <div className="stat-label">Pending</div>
            </div>
            <div className="stat-card overdue">
              <div className="stat-number">{projectStats.overdue}</div>
              <div className="stat-label">Overdue</div>
            </div>
          </div>
        </div>
        
        <div className="projects-section">
          <div className="section-header">
            <h3>Projects</h3>
            
          </div>
          
          <div className="projects-grid">
            {projects.map(project => (
              <div key={project.id} className="project-card" onClick={() => handleProjectClick(project.id)}>
                <div className="project-header">
                  <h4 className="project-name">{project.name}</h4>
                  <span 
                    className="status-badge" 
                    style={{ backgroundColor: getStatusColor(project.status) }}
                  >
                    {project.status}
                  </span>
                </div>
                
                <div className="project-details">
                  <div className="detail-item">
                    <span className="detail-label">Department:</span>
                    <span className="detail-value">{project.department}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Responsible:</span>
                    <span className="detail-value">{project.responsible}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Due Date:</span>
                    <span className="detail-value">{formatDate(project.dueDate)}</span>
                  </div>
                </div>
                
                <div className="project-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ 
                        width: `${project.progress}%`,
                        backgroundColor: getProgressColor(project.progress)
                      }}
                    ></div>
                  </div>
                  <span className="progress-text">{project.progress}%</span>
                </div>
                
                <div className="project-actions">
                  <button className="action-btn">View Details</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDashboard;