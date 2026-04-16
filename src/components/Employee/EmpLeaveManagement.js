// EmpLeaveManagement.js
import React, { useState } from 'react';
import EmpSidebarTopbar from './EmpSidebarTopbar';
import './EmpLeaveManagement.css';

const EmpLeaveManagement = () => {
  const [leaveType, setLeaveType] = useState('Sick Leave');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [manager, setManager] = useState('Jack Jensen');
  const [reason, setReason] = useState('');
  
  const leaveHistory = [
    { id: 1, type: 'Paid Time Off', startDate: '04/04/2023', endDate: '06/04/2023', days: 3, status: 'Approved', appliedDate: '01/04/2023' },
    { id: 2, type: 'Sick Leave', startDate: '15/03/2023', endDate: '16/03/2023', days: 2, status: 'Approved', appliedDate: '14/03/2023' },
    { id: 3, type: 'Personal Leave', startDate: '10/02/2023', endDate: '12/02/2023', days: 3, status: 'Rejected', appliedDate: '05/02/2023' },
    { id: 4, type: 'Paid Time Off', startDate: '20/01/2023', endDate: '25/01/2023', days: 6, status: 'Approved', appliedDate: '15/01/2023' }
  ];
  
  const managers = ['Jack Jensen', 'Sarah Johnson', 'Michael Brown', 'Emily Davis'];
  const leaveTypes = ['Sick Leave', 'Paid Time Off', 'Personal Leave', 'Maternity Leave', 'Paternity Leave'];
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle leave submission logic here
    alert('Leave request submitted successfully!');
    // Reset form
    setLeaveType('Sick Leave');
    setStartDate('');
    setEndDate('');
    setManager('Jack Jensen');
    setReason('');
  };
  
  const getStatusColor = (status) => {
    switch(status) {
      case 'Approved': return '#4caf50';
      case 'Pending': return '#ff9800';
      case 'Rejected': return '#f44336';
      default: return '#757575';
    }
  };
  
  return (
    <div className="leave-management-layout">
      <EmpSidebarTopbar />
      
      <div className="leave-main-content">
        <div className="leave-header">
          <h1>Leave Management</h1>
          <p>Manage your leave requests and view your leave history</p>
        </div>
        
        <div className="leave-grid">
          {/* Leave Request Form */}
          <div className="leave-request-section">
            <h2>Leave Request</h2>
            <form onSubmit={handleSubmit} className="leave-form">
              <div className="form-group">
                <label htmlFor="manager">Approval Manager</label>
                <select 
                  id="manager" 
                  value={manager} 
                  onChange={(e) => setManager(e.target.value)}
                  className="form-control"
                >
                  {managers.map((mgr, index) => (
                    <option key={index} value={mgr}>{mgr}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="leaveType">Leave Type</label>
                <select 
                  id="leaveType" 
                  value={leaveType} 
                  onChange={(e) => setLeaveType(e.target.value)}
                  className="form-control"
                >
                  {leaveTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="startDate">Start Date</label>
                <input 
                  type="date" 
                  id="startDate" 
                  value={startDate} 
                  onChange={(e) => setStartDate(e.target.value)}
                  className="form-control"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="endDate">End Date</label>
                <input 
                  type="date" 
                  id="endDate" 
                  value={endDate} 
                  onChange={(e) => setEndDate(e.target.value)}
                  className="form-control"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="reason">Reason</label>
                <textarea 
                  id="reason" 
                  value={reason} 
                  onChange={(e) => setReason(e.target.value)}
                  className="form-control"
                  rows="3"
                  placeholder="Please provide a reason for your leave request"
                ></textarea>
              </div>
              
              <button type="submit" className="submit-btn">Submit Request</button>
            </form>
          </div>
          
          {/* Leave Balance Section */}
          <div className="leave-balance-section">
            <h2>Leave Balance</h2>
            <div className="balance-info">
              <div className="balance-item">
                <div className="balance-label">Remaining</div>
                <div className="balance-value">27/30</div>
              </div>
              <div className="balance-item">
                <div className="balance-label">Used</div>
                <div className="balance-value">3/30</div>
              </div>
            </div>
            <div className="balance-progress">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '10%' }}></div>
              </div>
              <div className="progress-text">10% of annual leave used</div>
            </div>
          </div>
          
          {/* Leave History Section */}
          <div className="leave-history-section">
            <h2>Leave History</h2>
            <div className="history-table">
              <table>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Dates</th>
                    <th>Days</th>
                    <th>Applied On</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {leaveHistory.map(leave => (
                    <tr key={leave.id}>
                      <td>{leave.type}</td>
                      <td>{leave.startDate} - {leave.endDate}</td>
                      <td>{leave.days}</td>
                      <td>{leave.appliedDate}</td>
                      <td>
                        <span 
                          className="status-badge" 
                          style={{ backgroundColor: getStatusColor(leave.status) }}
                        >
                          {leave.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmpLeaveManagement;