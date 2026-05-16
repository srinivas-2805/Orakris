import React, {
    useEffect,
    useState
} from 'react';

import axios from 'axios';

import {
    FiEdit2,
    FiTrash2,
    FiPlus,
    FiSearch,
    FiEye,
    FiEyeOff
} from 'react-icons/fi';

import HrSidebar from './HrSidebar';

import './HrTeams.css';

const api = axios.create({
    baseURL:
        process.env.REACT_APP_BASE_URL,
});

api.interceptors.request.use(
    (config) => {

        const token =
            localStorage.getItem(
                'authToken'
            );

        if (token) {

            config.headers.Authorization =
                `Bearer ${token}`;
        }

        return config;
    }
);

const HrTeams = () => {

    const [
        employees,
        setEmployees
    ] = useState([]);

    const [
        loading,
        setLoading
    ] = useState(false);

    const [
        error,
        setError
    ] = useState('');

    const [
        searchTerm,
        setSearchTerm
    ] = useState('');

    const [
        showRegisterModal,
        setShowRegisterModal
    ] = useState(false);

    const [
        showPassword,
        setShowPassword
    ] = useState(false);

    const [
        showEditModal,
        setShowEditModal
    ] = useState(false);

    const [
        editEmployee,
        setEditEmployee
    ] = useState(null);

    const [
        editFormData,
        setEditFormData
    ] = useState({});

    const [
        editSaving,
        setEditSaving
    ] = useState(false);

    const [
        showEditPassword,
        setShowEditPassword
    ] = useState(false);

    const [
        deleteTarget,
        setDeleteTarget
    ] = useState(null);   /* employee to delete — null = modal closed */

    const [
        deleteLoading,
        setDeleteLoading
    ] = useState(false);

    const [formData,
        setFormData
    ] = useState({

        username: '',
        password: '',
        email: '',
        role: 'USER',
        employeeId: '',

        firstName: '',
        middleName: '',
        lastName: '',

        dateOfBirth: '',
        gender: 'MALE',

        phoneNumber: '',
        alternatePhone: '',

        addressLine1: '',
        addressLine2: '',

        city: '',
        state: '',
        postalCode: '',
        country: '',

        hireDate: '',

        jobTitle: '',
        department: '',

        managerId: '',

        employmentType: 'FULL_TIME',

        workLocation: '',

        salary: '',

        bankAccountNumber: '',
        bankName: '',
        ifscCode: '',

        emergencyContactName: '',
        emergencyContactPhone: '',
        emergencyContactRelationship: ''
    });


    const fetchEmployees =
        async () => {

            try {

                setLoading(true);
                setError('');

                const response =
                    await api.get(
                        '/api/admin/users'
                    );

                setEmployees(
                    response.data
                );

            } catch (err) {

                console.error(err);

                setError(
                    err?.response?.data?.message ||
                    'Failed to load employees. Check your permissions.'
                );

            } finally {

                setLoading(false);
            }
        };

    useEffect(() => {

        fetchEmployees();

    }, []);

    const handleInputChange =
        (e) => {

            const {
                name,
                value
            } = e.target;

            setFormData((prev) => ({
                ...prev,
                [name]: value
            }));
        };

    const handleRegister =
        async () => {

            try {

                const payload = {

                    ...formData,

                    managerId:
                        formData.managerId
                            ? Number(formData.managerId)
                            : null,

                    salary:
                        formData.salary
                            ? Number(formData.salary)
                            : 0
                };

                console.log(
                    "REGISTER PAYLOAD:",
                    payload
                );

                const response =
                    await api.post(
                        '/auth/signup',
                        payload
                    );

                console.log(
                    "REGISTER SUCCESS:",
                    response.data
                );

                alert(response.data);

                const newEmployee = {

                    id:
                        employees.length + 1,

                    employeeId:
                        formData.employeeId,

                    firstName:
                        formData.firstName,

                    middleName:
                        formData.middleName,

                    lastName:
                        formData.lastName,

                    role:
                        formData.role,

                    email:
                        formData.email
                };

                setEmployees([
                    ...employees,
                    newEmployee
                ]);

                setShowRegisterModal(false);

            } catch (err) {

                console.error(
                    "FULL REGISTER ERROR:",
                    err
                );

                if (err.response) {

                    console.error(
                        "Backend Response:",
                        err.response.data
                    );

                    alert(
                        typeof err.response.data === 'string'
                            ? err.response.data
                            : JSON.stringify(
                                err.response.data
                            )
                    );

                } else if (err.request) {

                    alert(
                        'Server did not respond'
                    );

                } else {

                    alert(
                        err.message
                    );
                }
            }
        };

    /* ── Open edit modal pre-filled with employee data ── */
    const handleEditClick = (employee) => {
        setEditEmployee(employee);
        setEditFormData({
            username: employee.username || '',
            password: '',
            email: employee.email || '',
            role: employee.role || 'USER',
            firstName: employee.firstName || '',
            middleName: employee.middleName || '',
            lastName: employee.lastName || '',
            dateOfBirth: employee.dateOfBirth ? String(employee.dateOfBirth).slice(0, 10) : '',
            gender: employee.gender || 'MALE',
            phoneNumber: employee.phoneNumber || '',
            alternatePhone: employee.alternatePhone || '',
            addressLine1: employee.addressLine1 || '',
            addressLine2: employee.addressLine2 || '',
            city: employee.city || '',
            state: employee.state || '',
            postalCode: employee.postalCode || '',
            country: employee.country || '',
            hireDate: employee.hireDate ? String(employee.hireDate).slice(0, 10) : '',
            jobTitle: employee.jobTitle || '',
            department: employee.department || '',
            managerId: employee.managerId || '',
            employmentType: employee.employmentType || 'FULL_TIME',
            workLocation: employee.workLocation || '',
            salary: employee.salary || '',
            bankAccountNumber: employee.bankAccountNumber || '',
            bankName: employee.bankName || '',
            ifscCode: employee.ifscCode || '',
            emergencyContactName: employee.emergencyContactName || '',
            emergencyContactPhone: employee.emergencyContactPhone || '',
            emergencyContactRelationship: employee.emergencyContactRelationship || '',
            isActive: employee.isActive ?? true,
        });
        setShowEditPassword(false);
        setShowEditModal(true);
    };

    const handleEditInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setEditFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    /* ── PUT /api/admin/users/{id} ── */
    const handleUpdate = async () => {
        if (!editEmployee) return;
        setEditSaving(true);
        try {
            const payload = {
                /* @NotBlank fields — always required by DTO validation */
                username: editEmployee.username,          // service ignores it but @NotBlank requires it
                password: editFormData.password || 'UNCHANGED_PASSWORD_PLACEHOLDER', // service ignores it but @NotBlank requires it
                email: editFormData.email,
                employeeId: editEmployee.employeeId,        // @NotBlank — send existing value

                /* Personal */
                firstName: editFormData.firstName,
                middleName: editFormData.middleName || null,
                lastName: editFormData.lastName,
                dateOfBirth: editFormData.dateOfBirth || null,
                gender: editFormData.gender || null,

                /* Phone: must be 10 digits or null — never send empty string */
                phoneNumber: editFormData.phoneNumber?.replace(/\D/g, '').slice(0, 10) || null,
                alternatePhone: editFormData.alternatePhone || null,

                /* Address */
                addressLine1: editFormData.addressLine1 || null,
                addressLine2: editFormData.addressLine2 || null,
                city: editFormData.city || null,
                state: editFormData.state || null,
                postalCode: editFormData.postalCode || null,
                country: editFormData.country || null,

                /* Job */
                jobTitle: editFormData.jobTitle || null,
                department: editFormData.department || null,
                hireDate: editFormData.hireDate || null,
                managerId: editFormData.managerId ? Number(editFormData.managerId) : null,
                employmentType: editFormData.employmentType || null,
                workLocation: editFormData.workLocation || null,
                salary: editFormData.salary ? Number(editFormData.salary) : null,

                /* Banking */
                bankName: editFormData.bankName || null,
                bankAccountNumber: editFormData.bankAccountNumber || null,
                ifscCode: editFormData.ifscCode || null,

                /* Emergency */
                emergencyContactName: editFormData.emergencyContactName || null,
                emergencyContactPhone: editFormData.emergencyContactPhone || null,
                emergencyContactRelationship: editFormData.emergencyContactRelationship || null,

                /* Status */
                isActive: editFormData.isActive,
                role: editFormData.role,
            };

            await api.put(`/api/admin/users/${editEmployee.id}`, payload);

            /* Update row in table immediately */
            setEmployees(prev =>
                prev.map(emp =>
                    emp.id === editEmployee.id
                        ? { ...emp, ...payload, username: editEmployee.username }
                        : emp
                )
            );

            setShowEditModal(false);
            setEditEmployee(null);
            alert('User updated successfully');
        } catch (err) {
            console.error('Update error:', err);
            const msg = err?.response?.data;
            if (msg && typeof msg === 'object') {
                /* Spring validation errors come as { field: "message", ... } */
                const errors = Object.entries(msg).map(([k, v]) => k + ': ' + v).join('\n');
                alert('Validation errors:\n' + errors);
            } else {
                alert(typeof msg === 'string' ? msg : err.message || 'Update failed.');
            }
        } finally {
            setEditSaving(false);
        }
    };

    const filteredEmployees =
        employees.filter(
            (employee) => {

                const term = searchTerm.toLowerCase();

                const fullName = [
                    employee.firstName,
                    employee.middleName,
                    employee.lastName,
                ]
                    .filter(Boolean)
                    .join(' ')
                    .toLowerCase();

                return (
                    employee.employeeId?.toLowerCase().includes(term) ||
                    fullName.includes(term) ||
                    employee.email?.toLowerCase().includes(term) ||
                    employee.department?.toLowerCase().includes(term) ||
                    employee.jobTitle?.toLowerCase().includes(term) ||
                    employee.phoneNumber?.toLowerCase().includes(term) ||
                    employee.role?.toLowerCase().includes(term)
                );
            }
        );

    /* ── Open delete confirmation modal ── */
    const handleDeleteClick = (employee) => {
        setDeleteTarget(employee);
    };

    /* ── DELETE /admin/users/{id} ── */
    const handleDeleteConfirm = async () => {
        if (!deleteTarget) return;
        setDeleteLoading(true);
        try {
            await api.delete(`/api/admin/users/${deleteTarget.id}`);
            setEmployees(prev => prev.filter(emp => emp.id !== deleteTarget.id));
            setDeleteTarget(null);
        } catch (err) {
            console.error('Delete error:', err);
            const msg = err?.response?.data;
            alert(typeof msg === 'string' ? msg : err.message || 'Delete failed.');
        } finally {
            setDeleteLoading(false);
        }
    };

    /* ── Tooltip: track mouse to position fixed ::after pseudo-element ── */
    useEffect(() => {
        const handleMouseMove = (e) => {
            document.documentElement.style.setProperty('--tt-x', e.clientX + 'px');
            document.documentElement.style.setProperty('--tt-y', e.clientY + 'px');
        };
        document.addEventListener('mousemove', handleMouseMove);
        return () => document.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (

        <HrSidebar
            pageTitle="Teams"
            breadcrumb="Teams"
        >

            <div className="teams-container">

                <div className="teams-top-bar">

                    <div className="teams-search-row">

                        <div className="teams-search">

                            <FiSearch
                                className="search-icon"
                            />

                            <input
                                type="text"
                                placeholder="Search employee..."
                                value={searchTerm}
                                onChange={(e) =>
                                    setSearchTerm(
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                        <button
                            className="filter-btn"
                            title="Filter"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                            </svg>
                        </button>

                    </div>

                    <button
                        className="register-btn"
                        onClick={() =>
                            setShowRegisterModal(true)
                        }
                    >

                        <FiPlus />

                        Register

                    </button>

                </div>

                <div className="teams-table-wrapper">

                    {
                        loading ? (

                            <div className="teams-message">
                                Loading employees...
                            </div>

                        ) : error ? (

                            <div className="teams-message error">
                                {error}
                            </div>

                        ) : (

                            <table className="teams-table">
                                <colgroup>
                                    <col />{/* Employee ID */}
                                    <col />{/* Full Name   */}
                                    <col />{/* Job Title   */}
                                    <col />{/* Department  */}
                                    <col />{/* Email       */}
                                    <col />{/* Phone       */}
                                    <col />{/* Role        */}
                                    <col />{/* Status      */}
                                    <col />{/* Action      */}
                                </colgroup>

                                <thead>
                                    <tr>
                                        <th>Employee ID</th>
                                        <th>Full Name</th>
                                        <th>Job Title</th>
                                        <th>Department</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Role</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {
                                        filteredEmployees.length === 0 ? (
                                            <tr>
                                                <td colSpan="9" className="teams-empty">
                                                    No employees found.
                                                </td>
                                            </tr>
                                        ) : (
                                            filteredEmployees.map(
                                                (employee) => (
                                                    <tr key={employee.id}>
                                                        <td className="teams-empid">
                                                            <span className="cell-tooltip" data-tooltip={employee.employeeId || '—'}>
                                                                {employee.employeeId || '—'}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            {(() => {
                                                                const full = [employee.firstName, employee.middleName, employee.lastName].filter(Boolean).join(' ') || '—';
                                                                return <span className="cell-tooltip" data-tooltip={full}>{full}</span>;
                                                            })()}
                                                        </td>
                                                        <td><span className="cell-tooltip" data-tooltip={employee.jobTitle || '—'}>{employee.jobTitle || '—'}</span></td>
                                                        <td><span className="cell-tooltip" data-tooltip={employee.department || '—'}>{employee.department || '—'}</span></td>
                                                        <td><span className="cell-tooltip" data-tooltip={employee.email || '—'}>{employee.email || '—'}</span></td>
                                                        <td><span className="cell-tooltip" data-tooltip={employee.phoneNumber || '—'}>{employee.phoneNumber || '—'}</span></td>
                                                        <td>
                                                            <span className={`teams-role-badge teams-role--${(employee.role || '').toLowerCase()}`}>
                                                                {employee.role || '—'}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <span className={`teams-status-badge ${employee.isActive ? 'teams-status--active' : 'teams-status--inactive'}`}>
                                                                {employee.isActive ? 'Active' : 'Inactive'}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <div className="action-btns">
                                                                <button
                                                                    className="edit-btn"
                                                                    title="Edit"
                                                                    onClick={() => handleEditClick(employee)}
                                                                >
                                                                    <FiEdit2 size={14} />
                                                                </button>
                                                                <button
                                                                    className="delete-btn"
                                                                    title="Delete"
                                                                    onClick={() => handleDeleteClick(employee)}
                                                                >
                                                                    <FiTrash2 size={14} />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )
                                            )
                                        )
                                    }
                                </tbody>

                            </table>
                        )
                    }

                </div>

            </div>

            {
                showRegisterModal && (

                    <div className="modal-overlay">

                        <div className="register-modal">

                            <div className="modal-header">

                                <h2>
                                    Register Employee
                                </h2>

                                <button
                                    className="close-btn"
                                    onClick={() =>
                                        setShowRegisterModal(false)
                                    }
                                >
                                    ×
                                </button>

                            </div>

                            <div className="form-section">

                                <h3 className="section-title">
                                    Basic Information
                                </h3>

                                <div className="form-grid">

                                    <div className="form-group">

                                        <label>Username</label>

                                        <input
                                            type="text"
                                            name="username"
                                            placeholder='Enter Username'
                                            value={formData.username}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Password</label>

                                        <div className="password-input-wrapper">

                                            <input
                                                type={
                                                    showPassword
                                                        ? 'text'
                                                        : 'password'
                                                }
                                                name="password"
                                                placeholder='Enter password'
                                                value={formData.password}
                                                onChange={handleInputChange}
                                            />

                                            <button
                                                type="button"
                                                className="password-toggle-btn"
                                                onClick={() =>
                                                    setShowPassword(
                                                        !showPassword
                                                    )
                                                }
                                            >

                                                {
                                                    showPassword
                                                        ? <FiEyeOff />
                                                        : <FiEye />
                                                }

                                            </button>

                                        </div>

                                    </div>

                                    <div className="form-group">

                                        <label>Email</label>

                                        <input
                                            type="email"
                                            name="email"
                                            placeholder='company@orakris.com'
                                            value={formData.email}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Role</label>

                                        <select
                                            name="role"
                                            value={formData.role}
                                            onChange={handleInputChange}
                                        >

                                            <option value="USER">
                                                USER
                                            </option>

                                            <option value="ADMIN">
                                                ADMIN
                                            </option>

                                            <option value="SUPERADMIN">
                                                SUPERADMIN
                                            </option>

                                        </select>

                                    </div>

                                    <div className="form-group">

                                        <label>Employee ID</label>

                                        <input
                                            type="text"
                                            name="employeeId"
                                            placeholder='EMP001'
                                            value={formData.employeeId}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>First Name</label>

                                        <input
                                            type="text"
                                            name="firstName"
                                            placeholder='Enter First Name'
                                            value={formData.firstName}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Middle Name</label>

                                        <input
                                            type="text"
                                            name="middleName"
                                            placeholder='Enter Middle Name'
                                            value={formData.middleName}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Last Name</label>

                                        <input
                                            type="text"
                                            name="lastName"
                                            placeholder='Enter Last Name'
                                            value={formData.lastName}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Date Of Birth</label>

                                        <input
                                            type="date"
                                            name="dateOfBirth"
                                            placeholder='Enter Date Of Birth'
                                            value={formData.dateOfBirth}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Gender</label>

                                        <select
                                            name="gender"
                                            value={formData.gender}
                                            onChange={handleInputChange}
                                        >

                                            <option value="MALE">
                                                MALE
                                            </option>

                                            <option value="FEMALE">
                                                FEMALE
                                            </option>

                                        </select>

                                    </div>

                                    <div className="form-group">

                                        <label>Phone Number</label>

                                        <input
                                            type="text"
                                            name="phoneNumber"
                                            placeholder='Enter Phone Number'
                                            value={formData.phoneNumber}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Alternate Phone</label>

                                        <input
                                            type="text"
                                            name="alternatePhone"
                                            placeholder='Enter Alternate Phone'
                                            value={formData.alternatePhone}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                </div>

                            </div>

                            {/* JOB INFO */}

                            <div className="form-section">

                                <h3 className="section-title">
                                    Job Information
                                </h3>

                                <div className="form-grid">

                                    <div className="form-group">

                                        <label>Department</label>

                                        <input
                                            type="text"
                                            name="department"
                                            placeholder='Enter Department'
                                            value={formData.department}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Job Title</label>

                                        <input
                                            type="text"
                                            name="jobTitle"
                                            placeholder='Enter Job Title'
                                            value={formData.jobTitle}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Hire Date</label>

                                        <input
                                            type="date"
                                            name="hireDate"
                                            placeholder='Enter Hire Date'
                                            value={formData.hireDate}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Manager ID</label>

                                        <input
                                            type="number"
                                            name="managerId"
                                            placeholder='Enter Manager ID'
                                            value={formData.managerId}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Employment Type</label>

                                        <select
                                            name="employmentType"
                                            value={formData.employmentType}
                                            onChange={handleInputChange}
                                        >

                                            <option value="FULL_TIME">
                                                FULL_TIME
                                            </option>

                                            <option value="PART_TIME">
                                                PART_TIME
                                            </option>

                                            <option value="CONTRACT">
                                                CONTRACT
                                            </option>

                                        </select>

                                    </div>

                                    <div className="form-group">

                                        <label>Work Location</label>

                                        <input
                                            type="text"
                                            name="workLocation"
                                            placeholder='Enter Work Location'
                                            value={formData.workLocation}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Salary</label>

                                        <input
                                            type="number"
                                            name="salary"
                                            placeholder='Enter Salary'
                                            value={formData.salary}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                </div>

                            </div>

                            {/* ADDRESS */}

                            <div className="form-section">

                                <h3 className="section-title">
                                    Address Information
                                </h3>

                                <div className="form-grid">

                                    <div className="form-group">

                                        <label>Address Line 1</label>

                                        <input
                                            type="text"
                                            name="addressLine1"
                                            placeholder='Enter Address Line 1'
                                            value={formData.addressLine1}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Address Line 2</label>

                                        <input
                                            type="text"
                                            name="addressLine2"
                                            placeholder='Enter Address Line 2'
                                            value={formData.addressLine2}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>City</label>

                                        <input
                                            type="text"
                                            name="city"
                                            placeholder='Enter City'
                                            value={formData.city}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>State</label>

                                        <input
                                            type="text"
                                            name="state"
                                            placeholder='Enter State'
                                            value={formData.state}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Postal Code</label>

                                        <input
                                            type="text"
                                            name="postalCode"
                                            placeholder='Enter Postal Code'
                                            value={formData.postalCode}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Country</label>

                                        <input
                                            type="text"
                                            name="country"
                                            placeholder='Enter Country'
                                            value={formData.country}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                </div>

                            </div>

                            {/* BANK */}

                            <div className="form-section">

                                <h3 className="section-title">
                                    Banking Information
                                </h3>

                                <div className="form-grid">

                                    <div className="form-group">

                                        <label>Bank Account Number</label>

                                        <input
                                            type="text"
                                            name="bankAccountNumber"
                                            placeholder='Enter Bank Account Number'
                                            value={formData.bankAccountNumber}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Bank Name</label>

                                        <input
                                            type="text"
                                            name="bankName"
                                            placeholder='Enter Bank Name'
                                            value={formData.bankName}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>IFSC Code</label>

                                        <input
                                            type="text"
                                            name="ifscCode"
                                            placeholder='Enter IFSC Code'
                                            value={formData.ifscCode}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                </div>

                            </div>

                            {/* EMERGENCY */}

                            <div className="form-section">

                                <h3 className="section-title">
                                    Emergency Contact
                                </h3>

                                <div className="form-grid">

                                    <div className="form-group">

                                        <label>Emergency Contact Name</label>

                                        <input
                                            type="text"
                                            name="emergencyContactName"
                                            placeholder='Enter Emergency Contact Name'
                                            value={formData.emergencyContactName}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Emergency Contact Phone</label>

                                        <input
                                            type="text"
                                            name="emergencyContactPhone"
                                            placeholder='Enter Emergency Contact Phone'
                                            value={formData.emergencyContactPhone}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Relationship</label>

                                        <input
                                            type="text"
                                            name="emergencyContactRelationship"
                                            placeholder='Enter Relationship'
                                            value={formData.emergencyContactRelationship}
                                            onChange={handleInputChange}
                                        />

                                    </div>

                                </div>

                            </div>

                            <div className="modal-actions">

                                <button
                                    className="cancel-btn"
                                    onClick={() =>
                                        setShowRegisterModal(false)
                                    }
                                >
                                    Cancel
                                </button>

                                <button
                                    className="submit-btn"
                                    onClick={handleRegister}
                                >
                                    Register Employee
                                </button>

                            </div>



                        </div>

                    </div>
                )
            }

            {/* ════════════ DELETE CONFIRMATION MODAL ════════════ */}
            {deleteTarget && (
                <div className="modal-overlay">
                    <div className="confirm-modal">
                        <div className="confirm-icon">
                            <FiTrash2 size={28} />
                        </div>
                        <h3 className="confirm-title">Delete Employee</h3>
                        <p className="confirm-message">
                            Are you sure you want to deactivate{' '}
                            <strong>
                                {[deleteTarget.firstName, deleteTarget.lastName].filter(Boolean).join(' ') || deleteTarget.employeeId}
                            </strong>?
                            <br />
                            <span className="confirm-sub">This action will deactivate the account.</span>
                        </p>
                        <div className="confirm-actions">
                            <button
                                className="cancel-btn"
                                onClick={() => setDeleteTarget(null)}
                                disabled={deleteLoading}
                            >
                                Cancel
                            </button>
                            <button
                                className="confirm-delete-btn"
                                onClick={handleDeleteConfirm}
                                disabled={deleteLoading}
                            >
                                {deleteLoading ? 'Deleting…' : 'Yes, Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ════════════ EDIT MODAL ════════════ */}
            {showEditModal && editEmployee && (
                <div className="modal-overlay">
                    <div className="register-modal">

                        <div className="modal-header">
                            <h2>Edit Employee — {editEmployee.employeeId}</h2>
                            <button className="close-btn" onClick={() => setShowEditModal(false)}>×</button>
                        </div>

                        {/* BASIC INFO */}
                        <div className="form-section">
                            <h3 className="section-title">Basic Information</h3>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Username</label>
                                    <input type="text" name="username" value={editFormData.username} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>New Password <span className="form-optional">(leave blank to keep current)</span></label>
                                    <div className="password-input-wrapper">
                                        <input
                                            type={showEditPassword ? 'text' : 'password'}
                                            name="password"
                                            placeholder="Enter new password"
                                            value={editFormData.password}
                                            onChange={handleEditInputChange}
                                        />
                                        <button type="button" className="password-toggle-btn" onClick={() => setShowEditPassword(!showEditPassword)}>
                                            {showEditPassword ? <FiEyeOff /> : <FiEye />}
                                        </button>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input type="email" name="email" value={editFormData.email} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Role</label>
                                    <select name="role" value={editFormData.role} onChange={handleEditInputChange}>
                                        <option value="USER">USER</option>
                                        <option value="ADMIN">ADMIN</option>
                                        <option value="SUPERADMIN">SUPERADMIN</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>First Name</label>
                                    <input type="text" name="firstName" value={editFormData.firstName} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Middle Name</label>
                                    <input type="text" name="middleName" value={editFormData.middleName} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Last Name</label>
                                    <input type="text" name="lastName" value={editFormData.lastName} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Date of Birth</label>
                                    <input type="date" name="dateOfBirth" value={editFormData.dateOfBirth} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Gender</label>
                                    <select name="gender" value={editFormData.gender} onChange={handleEditInputChange}>
                                        <option value="MALE">MALE</option>
                                        <option value="FEMALE">FEMALE</option>
                                        <option value="OTHER">OTHER</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <input type="text" name="phoneNumber" value={editFormData.phoneNumber} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Alternate Phone</label>
                                    <input type="text" name="alternatePhone" value={editFormData.alternatePhone} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Active</label>
                                    <select name="isActive" value={editFormData.isActive ? 'true' : 'false'}
                                        onChange={e => setEditFormData(prev => ({ ...prev, isActive: e.target.value === 'true' }))}>
                                        <option value="true">Active</option>
                                        <option value="false">Inactive</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* JOB INFO */}
                        <div className="form-section">
                            <h3 className="section-title">Job Information</h3>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Job Title</label>
                                    <input type="text" name="jobTitle" value={editFormData.jobTitle} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Department</label>
                                    <input type="text" name="department" value={editFormData.department} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Hire Date</label>
                                    <input type="date" name="hireDate" value={editFormData.hireDate} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Manager ID</label>
                                    <input type="number" name="managerId" value={editFormData.managerId} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Employment Type</label>
                                    <select name="employmentType" value={editFormData.employmentType} onChange={handleEditInputChange}>
                                        <option value="FULL_TIME">FULL_TIME</option>
                                        <option value="PART_TIME">PART_TIME</option>
                                        <option value="CONTRACT">CONTRACT</option>
                                        <option value="INTERN">INTERN</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Work Location</label>
                                    <input type="text" name="workLocation" value={editFormData.workLocation} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Salary (₹)</label>
                                    <input type="number" name="salary" value={editFormData.salary} onChange={handleEditInputChange} />
                                </div>
                            </div>
                        </div>

                        {/* ADDRESS */}
                        <div className="form-section">
                            <h3 className="section-title">Address Information</h3>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Address Line 1</label>
                                    <input type="text" name="addressLine1" value={editFormData.addressLine1} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Address Line 2</label>
                                    <input type="text" name="addressLine2" value={editFormData.addressLine2} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>City</label>
                                    <input type="text" name="city" value={editFormData.city} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>State</label>
                                    <input type="text" name="state" value={editFormData.state} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Postal Code</label>
                                    <input type="text" name="postalCode" value={editFormData.postalCode} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Country</label>
                                    <input type="text" name="country" value={editFormData.country} onChange={handleEditInputChange} />
                                </div>
                            </div>
                        </div>

                        {/* BANKING */}
                        <div className="form-section">
                            <h3 className="section-title">Banking Information</h3>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Bank Name</label>
                                    <input type="text" name="bankName" value={editFormData.bankName} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Account Number</label>
                                    <input type="text" name="bankAccountNumber" value={editFormData.bankAccountNumber} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>IFSC Code</label>
                                    <input type="text" name="ifscCode" value={editFormData.ifscCode} onChange={handleEditInputChange} />
                                </div>
                            </div>
                        </div>

                        {/* EMERGENCY */}
                        <div className="form-section">
                            <h3 className="section-title">Emergency Contact</h3>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Contact Name</label>
                                    <input type="text" name="emergencyContactName" value={editFormData.emergencyContactName} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Contact Phone</label>
                                    <input type="text" name="emergencyContactPhone" value={editFormData.emergencyContactPhone} onChange={handleEditInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>Relationship</label>
                                    <input type="text" name="emergencyContactRelationship" value={editFormData.emergencyContactRelationship} onChange={handleEditInputChange} />
                                </div>
                            </div>
                        </div>

                        <div className="modal-actions">
                            <button className="cancel-btn" onClick={() => setShowEditModal(false)} disabled={editSaving}>
                                Cancel
                            </button>
                            <button className="submit-btn" onClick={handleUpdate} disabled={editSaving}>
                                {editSaving ? 'Saving…' : 'Update Employee'}
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </HrSidebar >
    );
};

export default HrTeams;