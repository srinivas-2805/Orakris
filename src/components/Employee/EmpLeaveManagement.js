import React, { useState, useEffect, useCallback } from 'react';
import EmpSidebarTopbar from './EmpSidebarTopbar';
import './EmpLeaveManagement.css';
import axios from 'axios';


const api = axios.create({
  baseURL: `${process.env.REACT_APP_BASE_URL}`,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const TOTAL_ANNUAL_DAYS = 30;

const LEAVE_TYPES = [
  'ANNUAL',
  'SICK',
  'CASUAL',
  'MATERNITY',
  'PATERNITY',
];

const STATUS_COLORS = {
  APPROVED: '#4caf50',
  PENDING: '#ff9800',
  REJECTED: '#f44336',
  CANCELLED: '#9e9e9e',
};

const INITIAL_FORM = {
  leaveType: 'ANNUAL',
  startDate: '',
  endDate: '',
  reason: '',
};


const EmpLeaveManagement = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [leaveHistory, setLeaveHistory] = useState([]);
  const [leaveBalance, setLeaveBalance] = useState(TOTAL_ANNUAL_DAYS);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');


  const fetchLeaveHistory = useCallback(async () => {
    try {
      const response = await api.get('/leave/my-leaves');
      setLeaveHistory(response.data);
    } catch (err) {
      console.error('Error fetching leave history:', err);
      setError('Failed to load leave history. Please refresh the page.');
    }
  }, []);

  const fetchLeaveBalance = useCallback(async () => {
    try {
      const year = new Date().getFullYear();
      const response = await api.get(`/leave/balance/${year}`);
      setLeaveBalance(response.data);
    } catch (err) {
      console.error('Error fetching leave balance:', err);

    }
  }, []);

  const refreshData = useCallback(async () => {
    setLoading(true);
    await Promise.all([fetchLeaveHistory(), fetchLeaveBalance()]);
    setLoading(false);
  }, [fetchLeaveHistory, fetchLeaveBalance]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);



  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    setError('');
    setSuccessMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');


    if (form.startDate && form.endDate && form.startDate > form.endDate) {
      setError('Start date cannot be after end date.');
      return;
    }

    const toDateArray = (dateStr) => dateStr.split('-').map(Number);

    const payload = {
      leaveType: form.leaveType,
      startDate: toDateArray(form.startDate),
      endDate: toDateArray(form.endDate),
      reason: form.reason,
    };

    try {
      setSubmitting(true);
      await api.post('/leave/apply', payload);
      setSuccessMsg('Leave request submitted successfully!');
      setForm(INITIAL_FORM);
      await refreshData();
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data ||
        'Failed to submit leave request.';
      setError(typeof msg === 'string' ? msg : JSON.stringify(msg));
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelLeave = async (leaveId) => {
    if (!window.confirm('Are you sure you want to cancel this leave request?')) return;
    setError('');
    setSuccessMsg('');
    try {
      await api.put(`/leave/cancel/${leaveId}`, {});
      setSuccessMsg('Leave cancelled successfully.');
      await refreshData();
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data ||
        'Failed to cancel leave.';
      setError(typeof msg === 'string' ? msg : JSON.stringify(msg));
    }
  };



  const usedDays = TOTAL_ANNUAL_DAYS - leaveBalance;
  const progressPercent = Math.round((usedDays / TOTAL_ANNUAL_DAYS) * 100);

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';

    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };



  return (
    <div className="leave-management-layout">
      <EmpSidebarTopbar />

      <div className="leave-main-content">
        <div className="leave-header">
          <h1>Leave Management</h1>
          <p>Manage your leave requests and view your leave history</p>
        </div>


        {error && <div className="alert alert-error">{error}</div>}
        {successMsg && <div className="alert alert-success">{successMsg}</div>}

        <div className="leave-grid">


          <div className="leave-request-section">
            <h2>Apply for Leave</h2>
            <form onSubmit={handleSubmit} className="leave-form">

              <div className="form-group">
                <label htmlFor="leaveType">Leave Type</label>
                <select
                  id="leaveType"
                  name="leaveType"
                  value={form.leaveType}
                  onChange={handleChange}
                  className="form-control"
                  required
                >
                  {LEAVE_TYPES.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="startDate">Start Date</label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={form.startDate}
                  onChange={handleChange}
                  className="form-control"
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="endDate">End Date</label>
                <input
                  type="date"
                  id="endDate"
                  name="endDate"
                  value={form.endDate}
                  onChange={handleChange}
                  className="form-control"
                  min={form.startDate || new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="reason">Reason</label>
                <textarea
                  id="reason"
                  name="reason"
                  value={form.reason}
                  onChange={handleChange}
                  className="form-control"
                  rows="3"
                  placeholder="Please provide a reason for your leave request"
                />
              </div>

              <button
                type="submit"
                className="submit-btn"
                disabled={submitting}
              >
                {submitting ? 'Submitting…' : 'Submit Request'}
              </button>
            </form>
          </div>


          <div className="leave-balance-section">
            <h2>Leave Balance ({new Date().getFullYear()})</h2>
            <div className="balance-info">
              <div className="balance-item">
                <div className="balance-label">Remaining</div>
                <div className="balance-value">{leaveBalance}/{TOTAL_ANNUAL_DAYS}</div>
              </div>
              <div className="balance-item">
                <div className="balance-label">Used</div>
                <div className="balance-value">{usedDays}/{TOTAL_ANNUAL_DAYS}</div>
              </div>
            </div>
            <div className="balance-progress">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="progress-text">
                {progressPercent}% of annual leave used
              </div>
            </div>
          </div>


          <div className="leave-history-section">
            <h2>Leave History</h2>

            {loading ? (
              <p className="loading-text">Loading leave history…</p>
            ) : leaveHistory.length === 0 ? (
              <p className="empty-text">No leave requests found.</p>
            ) : (
              <div className="history-table">
                <table>
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Start Date</th>
                      <th>End Date</th>
                      <th>Days</th>
                      <th>Applied On</th>
                      <th>Status</th>
                      {/* <th>Remarks</th> */}
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaveHistory.map((leave) => (
                      <tr key={leave.id}>
                        <td>{leave.leaveType}</td>
                        <td>{formatDate(leave.startDate)}</td>
                        <td>{formatDate(leave.endDate)}</td>
                        <td>{leave.daysCount ?? '—'}</td>
                        <td>{formatDate(leave.appliedDate)}</td>
                        <td>
                          <span
                            className="status-badge"
                            style={{
                              backgroundColor: STATUS_COLORS[leave.status] || '#757575',
                            }}
                          >
                            {leave.status}
                          </span>
                        </td>
                        {/* <td>{leave.remarks || '—'}</td> */}
                        <td>
                          {leave.status === 'PENDING' && (
                            <button
                              className="cancel-btn"
                              onClick={() => handleCancelLeave(leave.id)}
                            >
                              Cancel
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default EmpLeaveManagement;