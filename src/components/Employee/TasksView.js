import React, { useState } from 'react';
import EmpSidebarTopbar from './EmpSidebarTopbar';
import './TasksView.css';

const TasksView = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 10;

  // Sample tasks data with arrow priorities
  const tasks = [
    { id: 1, projectName: 'E-commerce Platform', taskName: 'Fix Add Worklog API issue', status: 'In progress', date: 'Mar 22, 2023', priority: 'High', assignedBy: 'John Smith' },
    { id: 2, projectName: 'User Management System', taskName: 'Update user authentication flow', status: 'To do', date: 'Mar 23, 2023', priority: 'Medium', assignedBy: 'Sarah Johnson' },
    { id: 3, projectName: 'Database System', taskName: 'Database optimization for queries', status: 'In Review', date: 'Mar 24, 2023', priority: 'High', assignedBy: 'Mike Wilson' },
    { id: 4, projectName: 'Mobile App', taskName: 'Implement responsive design for mobile', status: 'Tasks completed', date: 'Mar 20, 2023', priority: 'Medium', assignedBy: 'Emily Davis' },
    { id: 5, projectName: 'Payment Gateway', taskName: 'Fix security vulnerability in payment module', status: 'Blocker', date: 'Mar 25, 2023', priority: 'High', assignedBy: 'John Smith' },
    { id: 6, projectName: 'Documentation', taskName: 'Create API documentation', status: 'In Review', date: 'Mar 26, 2023', priority: 'Low', assignedBy: 'Sarah Johnson' },
    { id: 7, projectName: 'Performance Optimization', taskName: 'Optimize image loading for dashboard', status: 'To do', date: 'Mar 27, 2023', priority: 'Medium', assignedBy: 'Mike Wilson' },
    { id: 8, projectName: 'UI/UX Enhancement', taskName: 'Implement dark mode feature', status: 'In progress', date: 'Mar 28, 2023', priority: 'Low', assignedBy: 'Emily Davis' },
    { id: 9, projectName: 'Reporting System', taskName: 'Fix bug in report generation', status: 'Tasks completed', date: 'Mar 19, 2023', priority: 'High', assignedBy: 'John Smith' },
    { id: 10, projectName: 'Search Feature', taskName: 'Add search functionality to customer list', status: 'In progress', date: 'Mar 29, 2023', priority: 'Medium', assignedBy: 'Sarah Johnson' },
    { id: 11, projectName: 'Legal Pages', taskName: 'Update terms and conditions page', status: 'To do', date: 'Mar 30, 2023', priority: 'Low', assignedBy: 'Mike Wilson' },
    { id: 12, projectName: 'Data Export', taskName: 'Implement data export feature', status: 'In Review', date: 'Mar 31, 2023', priority: 'Medium', assignedBy: 'Emily Davis' },
    { id: 13, projectName: 'System Performance', taskName: 'Fix memory leak in background process', status: 'Blocker', date: 'Apr 1, 2023', priority: 'High', assignedBy: 'John Smith' },
    { id: 14, projectName: 'User Onboarding', taskName: 'Create onboarding tutorial for new users', status: 'To do', date: 'Apr 2, 2023', priority: 'Low', assignedBy: 'Sarah Johnson' },
    { id: 15, projectName: 'Security System', taskName: 'Implement two-factor authentication', status: 'In progress', date: 'Apr 3, 2023', priority: 'High', assignedBy: 'Mike Wilson' },
    { id: 16, projectName: 'Database Optimization', taskName: 'Optimize database queries for reports', status: 'Tasks completed', date: 'Mar 18, 2023', priority: 'High', assignedBy: 'Emily Davis' },
    { id: 17, projectName: 'Task Management', taskName: 'Add filters to task management', status: 'In Review', date: 'Apr 4, 2023', priority: 'Medium', assignedBy: 'John Smith' },
    { id: 18, projectName: 'Responsive Design', taskName: 'Fix responsive issues on tablet view', status: 'To do', date: 'Apr 5, 2023', priority: 'Medium', assignedBy: 'Sarah Johnson' },
    { id: 19, projectName: 'Notification System', taskName: 'Implement real-time notifications', status: 'In progress', date: 'Apr 6, 2023', priority: 'High', assignedBy: 'Mike Wilson' },
    { id: 20, projectName: 'Privacy Policy', taskName: 'Update privacy policy', status: 'Tasks completed', date: 'Mar 17, 2023', priority: 'Low', assignedBy: 'Emily Davis' },
    { id: 21, projectName: 'Calendar Integration', taskName: 'Add calendar integration', status: 'To do', date: 'Apr 7, 2023', priority: 'Medium', assignedBy: 'John Smith' },
    { id: 22, projectName: 'Email System', taskName: 'Fix bug in email notification system', status: 'In Review', date: 'Apr 8, 2023', priority: 'High', assignedBy: 'Sarah Johnson' },
    { id: 23, projectName: 'Task Board', taskName: 'Implement drag and drop for task board', status: 'In progress', date: 'Apr 9, 2023', priority: 'Medium', assignedBy: 'Mike Wilson' },
    { id: 24, projectName: 'Backup System', taskName: 'Add backup and restore functionality', status: 'To do', date: 'Apr 10, 2023', priority: 'High', assignedBy: 'Emily Davis' },
    { id: 25, projectName: 'Dashboard Performance', taskName: 'Fix performance issues on dashboard', status: 'Blocker', date: 'Apr 11, 2023', priority: 'High', assignedBy: 'John Smith' },
    { id: 26, projectName: 'Admin Panel', taskName: 'Create admin panel for user management', status: 'In progress', date: 'Apr 12, 2023', priority: 'High', assignedBy: 'Sarah Johnson' },
    { id: 27, projectName: 'Keyboard Shortcuts', taskName: 'Add keyboard shortcuts', status: 'To do', date: 'Apr 13, 2023', priority: 'Low', assignedBy: 'Mike Wilson' },
    { id: 28, projectName: 'Audit System', taskName: 'Implement audit logging', status: 'In Review', date: 'Apr 14, 2023', priority: 'Medium', assignedBy: 'Emily Davis' },
    { id: 29, projectName: 'Time Tracking', taskName: 'Fix bug in time tracking module', status: 'Tasks completed', date: 'Mar 16, 2023', priority: 'Medium', assignedBy: 'John Smith' },
    { id: 30, projectName: 'Bulk Operations', taskName: 'Add bulk actions for tasks', status: 'In progress', date: 'Apr 15, 2023', priority: 'Medium', assignedBy: 'Sarah Johnson' },
    { id: 31, projectName: 'API Security', taskName: 'Implement API rate limiting', status: 'To do', date: 'Apr 16, 2023', priority: 'High', assignedBy: 'Mike Wilson' },
    { id: 32, projectName: 'File Management', taskName: 'Fix bug in file upload feature', status: 'In Review', date: 'Apr 17, 2023', priority: 'High', assignedBy: 'Emily Davis' }
  ];

  // Calculate statistics
  const todoCount = tasks.filter(task => task.status === 'To do').length;
  const completedCount = tasks.filter(task => task.status === 'Tasks completed').length;
  const inReviewCount = tasks.filter(task => task.status === 'In Review').length;
  const blockerCount = tasks.filter(task => task.status === 'Blocker').length;

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case 'Tasks completed': return '#4caf50';
      case 'In progress': return '#2196f3';
      case 'To do': return '#9e9e9e';
      case 'In Review': return '#ff9800';
      case 'Blocker': return '#f44336';
      default: return '#757575';
    }
  };

  // Get priority display with arrows
  const getPriorityDisplay = (priority) => {
    switch(priority) {
      case 'High': return { symbol: '↑', label: 'High', color: '#f44336' };
      case 'Medium': return { symbol: '→', label: 'Medium', color: '#ff9800' };
      case 'Low': return { symbol: '↓', label: 'Low', color: '#4caf50' };
      default: return { symbol: '•', label: 'Unknown', color: '#757575' };
    }
  };

  // Pagination
  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const currentTasks = tasks.slice(indexOfFirstTask, indexOfLastTask);
  const totalPages = Math.ceil(tasks.length / tasksPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="tasks-layout">
      <EmpSidebarTopbar />
      
      <div className="tasks-main-content">
        <div className="tasks-header">
          <div className="tasks-title">
            <h1>Tasks</h1>
            <span className="tasks-count">({tasks.length} tasks)</span>
          </div>
          <div className="tasks-actions">
            <button className="filter-btn">Filter</button>
            <button className="add-task-btn">Add Task</button>
          </div>
        </div>
        
        <div className="tasks-stats">
          <div className="stat-card todo">
            <div className="stat-number">{todoCount}</div>
            <div className="stat-label">To do</div>
          </div>
          <div className="stat-card completed">
            <div className="stat-number">{completedCount}</div>
            <div className="stat-label">Tasks completed</div>
          </div>
          <div className="stat-card in-review">
            <div className="stat-number">{inReviewCount}</div>
            <div className="stat-label">In Review</div>
          </div>
          <div className="stat-card blocker">
            <div className="stat-number">{blockerCount}</div>
            <div className="stat-label">Blocker</div>
          </div>
        </div>
        
        <div className="tasks-table-container">
          <table className="tasks-table">
            <thead>
              <tr>
                <th>Task Details</th>
                <th>Status</th>
                <th>Date</th>
                <th>Priority</th>
                <th>Assigned by</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentTasks.map(task => {
                const priorityDisplay = getPriorityDisplay(task.priority);
                return (
                  <tr key={task.id}>
                    <td className="task-details">
                      <div className="project-name">{task.projectName}</div>
                      <div className="task-name">{task.taskName}</div>
                    </td>
                    <td>
                      <span 
                        className="status-badge" 
                        style={{ backgroundColor: getStatusColor(task.status) }}
                      >
                        {task.status}
                      </span>
                    </td>
                    <td className="task-date">{task.date}</td>
                    <td>
                      <span 
                        className="priority-arrow" 
                        title={priorityDisplay.label}
                        style={{ color: priorityDisplay.color }}
                      >
                        {priorityDisplay.symbol}
                      </span>
                    </td>
                    <td className="assigned-by">{task.assignedBy}</td>
                    <td className="actions">
                      <button className="action-btn view-btn">View</button>
                      <button className="action-btn edit-btn">Edit</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        <div className="pagination">
          <button 
            className="pagination-btn" 
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <div className="page-numbers">
            {[...Array(totalPages)].map((_, index) => (
              <button 
                key={index} 
                className={`page-number ${currentPage === index + 1 ? 'active' : ''}`}
                onClick={() => handlePageChange(index + 1)}
              >
                {index + 1}
              </button>
            ))}
          </div>
          <button 
            className="pagination-btn" 
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default TasksView;