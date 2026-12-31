import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './HrAllLeaves.css';
import HrSidebar from './HrSidebar';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiFilter } from 'react-icons/fi';

const api = axios.create({ baseURL: process.env.REACT_APP_BASE_URL, });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

const HrAllLeaves = () => {

    const navigate = useNavigate();

    const [leaves, setLeaves] = useState([]);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState('');

    const [selectedStatus, setSelectedStatus] = useState('ALL');

    const [selectedType, setSelectedType] = useState('ALL');
    const [showPendingOnly, setShowPendingOnly] =
        useState(false);

    const [showFilter, setShowFilter] = useState(false);
    const [leaveBalances, setLeaveBalances] = useState({});

    const filteredApprovalLeaves =
        leaves.filter((leave) => {

            if (showPendingOnly) {

                return (
                    leave.status === 'PENDING'
                );
            }

            return true;
        });
    const fetchAllLeaves = async (status = 'ALL', type = 'ALL') => {
        try {
            setLoading(true);
            let response;
            if (status !== 'ALL') {
                response = await api.get(`/leave/status/${status}`);
            } else if (type !== 'ALL') {

                response = await api.get(`/leave/type/${type}`);
            } else {
                response = await api.get('/leave/all');
            }

            let filteredLeaves = response.data;
            if (type !== 'ALL') {
                filteredLeaves = filteredLeaves.filter((leave) => leave.leaveType === type);
            }

            console.log("Filtered Leaves:", filteredLeaves);
            setLeaves(filteredLeaves);
            filteredLeaves.forEach((leave) => {
                fetchLeaveBalance(leave.employeeId);
            }
            );
        } catch (err) {
            console.error(err);
            setError('Failed to fetch leave requests');
        } finally {
            setLoading(false);
        }
    };
    const fetchLeaveBalance = async (employeeId) => {
        try {

            const year = new Date().getFullYear();

            const response = await api.get(`/leave/balance/${employeeId}/${year}`);

            console.log("Balance Response:", response.data);

            setLeaveBalances((prev) => ({ ...prev, [employeeId]: response.data }));

        } catch (err) {

            console.error("Balance Error:", err);
        }
    };

    const handleLeaveAction =
        async (leaveId, status) => {

            try {

                const remarks =
                    status === 'APPROVED'
                        ? 'Approved by HR'
                        : 'Rejected by HR';

                const payload = {

                    leaveId,

                    status,

                    remarks
                };

                console.log(
                    'LEAVE ACTION PAYLOAD:',
                    payload
                );

                const response =
                    await api.put(
                        '/leave/approve',
                        payload
                    );

                console.log(
                    'LEAVE ACTION RESPONSE:',
                    response.data
                );

                fetchAllLeaves(
                    selectedStatus,
                    selectedType
                );

            } catch (err) {

                console.error(err);

                alert(
                    `Failed to ${status.toLowerCase()} leave`
                );
            }
        };

    useEffect(() => {

        fetchAllLeaves();

    }, []);

    return (

        <HrSidebar pageTitle="All Leave Requests" breadcrumb="All Leaves">

            <div className="search-filter-row">

                <div className="search-container">

                    <button
                        className="search-back-btn"
                        onClick={() => navigate('/HrDashboard')}
                    >
                        <FiArrowLeft />
                    </button>

                    <input
                        type="text"
                        placeholder="Search leave requests..."
                        className="search-input"
                        onFocus={() =>
                            setShowFilter(true)
                        }
                    />

                    <button
                        className="filter-icon-btn inside-search-filter"
                        onClick={() =>
                            setShowFilter(!showFilter)
                        }
                    >
                        <FiFilter />
                    </button>

                    {
                        showFilter && (

                            <div className="filter-dropdown-panel">

                                <h3 className="filter-heading">
                                    Filters
                                </h3>

                                <div className="filter-grid">

                                    <div className="filter-group">

                                        <label className="filter-label">
                                            Leave Status
                                        </label>

                                        <select
                                            className="filter-select"
                                            value={selectedStatus}
                                            onChange={(e) => {

                                                const value =
                                                    e.target.value;

                                                setSelectedStatus(
                                                    value
                                                );

                                                fetchAllLeaves(
                                                    value,
                                                    selectedType
                                                );
                                            }}
                                        >

                                            <option value="ALL">
                                                All Status
                                            </option>

                                            <option value="PENDING">
                                                Pending
                                            </option>

                                            <option value="APPROVED">
                                                Approved
                                            </option>

                                            <option value="REJECTED">
                                                Rejected
                                            </option>

                                        </select>

                                    </div>

                                    <div className="filter-group">

                                        <label className="filter-label">
                                            Leave Type
                                        </label>

                                        <select
                                            className="filter-select"
                                            value={selectedType}
                                            onChange={(e) => {

                                                const value =
                                                    e.target.value;

                                                setSelectedType(
                                                    value
                                                );

                                                fetchAllLeaves(
                                                    selectedStatus,
                                                    value
                                                );
                                            }}
                                        >

                                            <option value="ALL">
                                                All Types
                                            </option>

                                            <option value="ANNUAL">
                                                Annual
                                            </option>

                                            <option value="SICK">
                                                Sick
                                            </option>

                                            <option value="CASUAL">
                                                Casual
                                            </option>

                                            <option value="MATERNITY">
                                                Maternity
                                            </option>

                                            <option value="PATERNITY">
                                                Paternity
                                            </option>

                                        </select>

                                    </div>

                                </div>

                            </div>
                        )
                    }

                </div>

                <div className="approval-radio-group">

                    <label
                        className={`approval-radio ${showPendingOnly
                            ? 'active'
                            : ''
                            }`}
                    >

                        <input
                            type="checkbox"
                            checked={showPendingOnly}
                            onChange={() =>
                                setShowPendingOnly(
                                    !showPendingOnly
                                )
                            }
                        />

                        <span>
                            {
                                showPendingOnly
                                    ? 'To Be Approved'
                                    : 'All Leaves'
                            }
                        </span>

                    </label>

                </div>



            </div>

            <div className="all-leaves-container">

                {loading ? (

                    <p>Loading leave requests...</p>

                ) : error ? (

                    <p>{error}</p>

                ) : leaves.length === 0 ? (

                    <p>No leave requests found</p>

                ) : (

                    <div className="leave-list">

                        {filteredApprovalLeaves.map((leave) => (

                            <div key={leave.id} className="leave-card">

                                <div className="leave-details">

                                    <div className="card-top-row">

                                        <h3 className="employee-heading">

                                            {leave.employeeId}
                                            {' : '}
                                            {
                                                leave.employeeName ||
                                                'Employee'
                                            }

                                        </h3>

                                        <div className="leave-balance-box">

                                            <span>Leave Balance :</span>

                                            <strong>
                                                {
                                                    leaveBalances[
                                                    leave.employeeId
                                                    ] ?? '--'
                                                }
                                            </strong>

                                        </div>

                                    </div>

                                    <p>
                                        <strong>
                                            Leave Type:
                                        </strong>
                                        {' '}
                                        {leave.leaveType}
                                    </p>

                                    <p>
                                        <strong>
                                            Start Date:
                                        </strong>
                                        {' '}
                                        {leave.startDate}
                                    </p>

                                    <p>
                                        <strong>
                                            End Date:
                                        </strong>
                                        {' '}
                                        {leave.endDate}
                                    </p>

                                    <p>
                                        <strong>
                                            No. of Days:
                                        </strong>
                                        {' '}
                                        {leave.daysCount}
                                    </p>

                                    <p>

                                        <strong>
                                            Reason:
                                        </strong>
                                        {' '}

                                        {
                                            leave.reason
                                                ? leave.reason
                                                : 'No reason provided'
                                        }

                                    </p>

                                    <p>

                                        <strong>
                                            Status:
                                        </strong>
                                        {' '}

                                        <span
                                            className={`status-badge ${leave.status?.toLowerCase()
                                                }`}
                                        >
                                            {leave.status}
                                        </span>

                                    </p>

                                    <p>

                                        <strong>
                                            Applied Date:
                                        </strong>
                                        {' '}

                                        {
                                            leave.appliedDate
                                                ? new Date(
                                                    leave.appliedDate
                                                ).toLocaleString()
                                                : 'N/A'
                                        }

                                    </p>

                                    <p>

                                        <strong>
                                            Approved By:
                                        </strong>
                                        {' '}

                                        {
                                            leave.approvedBy
                                                ? leave.approvedBy
                                                : 'Not Approved Yet'
                                        }

                                    </p>

                                    <p>

                                        <strong>
                                            Approved Date:
                                        </strong>
                                        {' '}

                                        {
                                            leave.approvedDate
                                                ? new Date(
                                                    leave.approvedDate
                                                ).toLocaleString()
                                                : 'Pending'
                                        }

                                    </p>

                                    <p>

                                        <strong>
                                            Remarks:
                                        </strong>
                                        {' '}

                                        {
                                            leave.remarks
                                                ? leave.remarks
                                                : 'No remarks'
                                        }

                                    </p>
                                    {
                                        leave.status === 'PENDING' && (

                                            <div className="leave-actions">

                                                <button
                                                    className="approve-btn"
                                                    onClick={() =>
                                                        handleLeaveAction(
                                                            leave.id,
                                                            'APPROVED'
                                                        )
                                                    }
                                                >
                                                    Approve
                                                </button>

                                                <button
                                                    className="reject-btn"
                                                    onClick={() =>
                                                        handleLeaveAction(
                                                            leave.id,
                                                            'REJECTED'
                                                        )
                                                    }
                                                >
                                                    Reject
                                                </button>

                                            </div>
                                        )
                                    }

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </HrSidebar>
    );
};

export default HrAllLeaves;