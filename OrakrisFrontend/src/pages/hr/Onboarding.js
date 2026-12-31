import React, { useEffect, useState } from "react";
import HrSidebar from "../../components/HrSidebar";
import axios from "axios";
import "../../components/HrDashboard.css";
import "./Onboarding.css";

import { FaEdit } from "react-icons/fa";

const API = `${process.env.REACT_APP_BASE_URL}/onboarding`;

export default function Onboarding() {

    const token = localStorage.getItem("authToken");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    const [onboardingList, setOnboardingList] = useState([]);
    const [selected, setSelected] = useState(null);
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const res = await axios.get(`${API}/getAll`, config);
            setOnboardingList(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const edit = (item) => {
        setSelected({ ...item });
        setShowForm(true);
    };

    const update = async (e) => {
        e.preventDefault();

        await axios.post(
            `${API}/update`,
            selected,
            config
        );

        setShowForm(false);
        loadData();
    };

    const checkbox = (field) => {
        setSelected({
            ...selected,
            [field]: !selected[field]
        });
    };

    return (

        <HrSidebar
            pageTitle="Onboarding"
            breadcrumb="Hire / Onboarding"
        >

            <div className="dashboard-content">

                <div className="page-header">

                    <h2>Employee Onboarding</h2>

                    {/* <button
                        className="btn-primary"
                        onClick={() => {
                            if (onboardingList.length > 0) {
                                edit(onboardingList[0]);
                            }
                        }}
                    >
                        Start Onboarding
                    </button> */}

                </div>

                {showForm && selected && (

                    <div className="modal-overlay">

                        <div className="modal-container">

                            <div className="modal-header">

                                <h2>Candidate Onboarding</h2>

                                <button
                                    className="close-btn"
                                    onClick={() => setShowForm(false)}
                                >
                                    ✕
                                </button>

                            </div>

                            <form onSubmit={update}>

                                <div className="form-grid">

                                    <div className="form-group">

                                        <label>Applicant</label>

                                        <input
                                            value={selected.applicantName || selected.applicantId}
                                            readOnly
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Employee ID</label>

                                        <input
                                            value={selected.employeeId || ""}
                                            onChange={(e) =>
                                                setSelected({
                                                    ...selected,
                                                    employeeId: e.target.value
                                                })
                                            }
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Department</label>

                                        <input
                                            value={selected.department || ""}
                                            readOnly
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Designation</label>

                                        <input
                                            value={selected.designation || ""}
                                            readOnly
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Joining Date</label>

                                        <input
                                            type="date"
                                            value={selected.joiningDate || ""}
                                            readOnly
                                        />

                                    </div>

                                    <div className="form-group">

                                        <label>Status</label>

                                        <select
                                            value={selected.status}
                                            onChange={(e) =>
                                                setSelected({
                                                    ...selected,
                                                    status: e.target.value
                                                })
                                            }
                                        >
                                            <option>PENDING</option>
                                            <option>DOCUMENT_VERIFICATION</option>
                                            <option>ACCOUNT_CREATION</option>
                                            <option>COMPLETED</option>
                                        </select>

                                    </div>

                                </div>

                                <div className="checkbox-grid">

                                    <label>

                                        <input
                                            type="checkbox"
                                            checked={selected.documentsVerified}
                                            onChange={() =>
                                                checkbox("documentsVerified")
                                            }
                                        />

                                        Documents Verified

                                    </label>

                                    <label>

                                        <input
                                            type="checkbox"
                                            checked={selected.assetsIssued}
                                            onChange={() =>
                                                checkbox("assetsIssued")
                                            }
                                        />

                                        Assets Issued

                                    </label>

                                    <label>

                                        <input
                                            type="checkbox"
                                            checked={selected.orientationCompleted}
                                            onChange={() =>
                                                checkbox("orientationCompleted")
                                            }
                                        />

                                        Orientation Completed

                                    </label>

                                    <label>

                                        <input
                                            type="checkbox"
                                            checked={selected.accountCreated}
                                            onChange={() =>
                                                checkbox("accountCreated")
                                            }
                                        />

                                        Account Created

                                    </label>

                                </div>

                                <div className="modal-footer">

                                    <button
                                        type="button"
                                        className="btn-secondary"
                                        onClick={() =>
                                            setShowForm(false)
                                        }
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        className="btn-primary"
                                    >
                                        Save Onboarding
                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                )}

                <table className="dashboard-table">

                    <thead>

                        <tr>

                            <th>Applicant</th>
                            <th>Department</th>
                            <th>Designation</th>
                            <th>Joining</th>
                            <th>Status</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {onboardingList.map(item => (

                            <tr key={item.id}>

                                <td>{item.applicantName || item.applicantId}</td>

                                <td>{item.department}</td>

                                <td>{item.designation}</td>

                                <td>{item.joiningDate}</td>

                                <td>

                                    <span
                                        className={
                                            item.status === "COMPLETED"
                                                ? "status-completed"
                                                : "status-pending"
                                        }
                                    >
                                        {item.status}
                                    </span>

                                </td>

                                <td>

                                    <button
                                        className="icon-btn edit-btn"
                                        onClick={() => edit(item)}
                                    >
                                        <FaEdit />
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </HrSidebar>

    );

}