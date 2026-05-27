import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './HrLeaveApprovals.css';
import HrSidebar from './HrSidebar';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';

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

const HrLeaveApprovals = () => {

    const navigate = useNavigate();
    const [pendingLeaves, setPendingLeaves] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [leaveBalances, setLeaveBalances] = useState({});

    const fetchPendingLeaves = async () => {
        try {
            setLoading(true);
            const response = await api.get('/leave/pending');
            console.log("Pending Leaves:", response.data);
            setPendingLeaves(response.data);
            response.data.forEach((leave) => {

                fetchLeaveBalance(
                    leave.employeeId
                );
            });
        } catch (err) {
            console.error(err);
            setError('Failed to fetch pending leave requests');
        } finally {
            setLoading(false);
        }
    };

    const fetchLeaveBalance = async (employeeId) => {

        try {

            const year =
                new Date()
                    .getFullYear();

            const response =
                await api.get(
                    `/leave/balance/${employeeId}/${year}`
                );

            console.log(
                "Balance Response:",
                response.data
            );

            setLeaveBalances(
                (prev) => ({

                    ...prev,

                    [employeeId]:
                        response.data
                })
            );

        } catch (err) {

            console.error(
                "Balance Error:",
                err
            );
        }
    };

    useEffect(() => {
        fetchPendingLeaves();
    }, []);

    const calculateDays = (startDate, endDate) => {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const difference = end - start;
        return Math.ceil(difference / (1000 * 60 * 60 * 24)) + 1;
    };

    const handleLeaveAction = async (leaveId, status) => {
        try {
            const remarks = status === 'APPROVED'
                ? 'Approved. Enjoy your vacation.'
                : 'Rejected by admin';

            const payload = { leaveId, status, remarks };
            console.log("Approval Payload:", payload);

            const response = await api.put('/leave/approve', payload);
            console.log("Approval Response:", response.data);

            alert(`Leave ${status.toLowerCase()} successfully`);
            fetchPendingLeaves();
        } catch (err) {
            console.error(err); 
            if (err.response) {
                alert(err.response.data.message || `Failed to ${status.toLowerCase()} leave`);
            } else {
                alert('Server error');
            }
        }
    };

    return (
        <HrSidebar pageTitle="Leave Approvals" breadcrumb="Leave Approvals">

            <button
                className="back-btn"
                onClick={() => navigate('/HrDashboard')}
            >
                <FiArrowLeft />
                Back to Dashboard
            </button>

            <div className="leave-approvals-container">

                {loading ? (
                    <p>Loading pending requests...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : pendingLeaves.length === 0 ? (
                    <p>No pending leave requests</p>
                ) : (
                    <div className="leave-list">
                        {pendingLeaves.map((leave) => (
                            <div key={leave.id} className="leave-card">
                                <div className="leave-details">
                                    <div className="card-top-row">

                                        <h3 className="employee-heading">
                                            {leave.employeeId}
                                            {' : '}
                                            {leave.employeeName}
                                        </h3>

                                        <div className="leave-balance-box">

                                            <span>
                                                Leave Balance:
                                            </span>

                                            <strong>
                                                {
                                                    leaveBalances[
                                                    leave.employeeId
                                                    ] ?? '--'
                                                }
                                            </strong>

                                        </div>

                                    </div>
                                    <p><strong>Type:</strong> {leave.leaveType}</p>
                                    <p>
                                        <strong>Dates:</strong>{' '}
                                        {leave.startDate}{' '}→{' '}{leave.endDate}
                                    </p>
                                    <p>
                                        <strong>No. of Days:</strong>{' '}
                                        {calculateDays(leave.startDate, leave.endDate)}
                                    </p>
                                    <p>
                                        <strong>Reason:</strong> {leave.reason ? leave.reason : "Reason not provided"}
                                    </p>
                                    <p><strong>Status:</strong> {leave.status}</p>
                                </div>
                                <div className="leave-actions">
                                    <button
                                        className="approve-btn"
                                        onClick={() => handleLeaveAction(leave.id, 'APPROVED')}
                                    >
                                        Approve
                                    </button>
                                    <button
                                        className="reject-btn"
                                        onClick={() => handleLeaveAction(leave.id, 'REJECTED')}
                                    >
                                        Reject
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>

        </HrSidebar>
    );
};

export default HrLeaveApprovals;