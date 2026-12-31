import React, { useEffect, useState } from "react";
import HrSidebar from "../../components/HrSidebar";
import axios from "axios";
import "./Applicants.css";
import {
    FaCalendarAlt,
    FaTrash,
    FaUserCircle
} from "react-icons/fa";

const API = `${process.env.REACT_APP_BASE_URL}/applicant`;

export default function Applicants() {
    const [applicants, setApplicants] = useState([]);
    const [filteredApplicants, setFilteredApplicants] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("authToken");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };

    useEffect(() => {
        loadApplicants();
    }, []);

    useEffect(() => {
        filterApplicants();
    }, [search, statusFilter, applicants]);

    const loadApplicants = async () => {
        try {
            setLoading(true);

            const res = await axios.get(`${API}/getAll`, config);

            setApplicants(res.data || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const filterApplicants = () => {
        let data = [...applicants];

        if (statusFilter !== "ALL") {
            data = data.filter((a) => a.status === statusFilter);
        }

        if (search.trim() !== "") {
            data = data.filter((a) =>
                `${a.firstName} ${a.lastName}`
                    .toLowerCase()
                    .includes(search.toLowerCase())
            );
        }

        setFilteredApplicants(data);
    };

    const deleteApplicant = async (id) => {
        if (!window.confirm("Are you sure you want to delete this applicant?"))
            return;

        try {
            await axios.delete(`${API}/${id}`, config);
            loadApplicants();
        } catch (err) {
            console.error(err);
        }
    };

    const changeStatus = async (id, status) => {
        try {
            await axios.patch(
                `${API}/${id}/status?status=${status}`,
                {},
                config
            );

            loadApplicants();
        } catch (err) {
            console.error(err);
        }
    };

    const scheduleInterview = (applicant) => {
        alert(`Schedule interview for ${applicant.firstName} ${applicant.lastName}`);
        // Navigate to interview page later
    };

    return (
        <HrSidebar
            pageTitle="Applicants"
            breadcrumb="Hire / Applicants"
        >
            <div className="dashboard-content">

                {/* Filter Section */}

                <div className="filter-bar">

                    <div className="search-box">
                        <input
                            type="text"
                            placeholder="🔍 Search applicant..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        className="filter-select"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="ALL">All Status</option>
                        <option value="APPLIED">Applied</option>
                        <option value="SHORTLISTED">Shortlisted</option>
                        <option value="INTERVIEW_SCHEDULED">
                            Interview Scheduled
                        </option>
                        <option value="INTERVIEWED">
                            Interviewed
                        </option>
                        <option value="SELECTED">Selected</option>
                        <option value="REJECTED">Rejected</option>
                        <option value="OFFER_SENT">Offer Sent</option>
                        <option value="OFFER_ACCEPTED">Offer Accepted</option>
                    </select>

                </div>

                {loading ? (

                    <div className="loading">
                        Loading Applicants...
                    </div>

                ) : (

                    <table className="dashboard-table">

                        <thead>

                            <tr>
                                <th>Application No</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Experience</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>

                        </thead>

                        <tbody>

                            {filteredApplicants.length === 0 ? (

                                <tr>
                                    <td colSpan="6">
                                        <div className="no-data">
                                            No applicants found.
                                        </div>
                                    </td>
                                </tr>

                            ) : (

                                filteredApplicants.map((applicant) => (

                                    <tr key={applicant.id}>

                                        <td>{applicant.applicationNumber}</td>

                                        <td>
    <div className="applicant-info">

        <div className="avatar">
            {applicant.firstName.charAt(0)}
            {applicant.lastName.charAt(0)}
        </div>

        <div>

            <div className="applicant-name">
                {applicant.firstName} {applicant.lastName}
            </div>

            <div className="applicant-id">
                {applicant.applicationNumber}
            </div>

        </div>

    </div>
</td>

                                        <td>{applicant.email}</td>

                                       <td>
    <span className="exp-badge">
        💼 {applicant.experienceYears} Years
    </span>
</td>

                                        <td>

                                            <select
                                                className="status-select"
                                                value={applicant.status}
                                                onChange={(e) =>
                                                    changeStatus(
                                                        applicant.id,
                                                        e.target.value
                                                    )
                                                }
                                            >
                                                <option value="APPLIED">Applied</option>
                                                <option value="SHORTLISTED">Shortlisted</option>
                                                <option value="INTERVIEW_SCHEDULED">
                                                    Interview Scheduled
                                                </option>
                                                <option value="INTERVIEWED">
                                                    Interviewed
                                                </option>
                                                <option value="SELECTED">Selected</option>
                                                <option value="REJECTED">Rejected</option>
                                                <option value="OFFER_SENT">Offer Sent</option>
                                                <option value="OFFER_ACCEPTED">
                                                    Offer Accepted
                                                </option>
                                            </select>

                                        </td>

                                        <td className="action-buttons">

    <button
        className="icon-btn interview-btn"
        onClick={() => scheduleInterview(applicant)}
        title="Schedule Interview"
    >
        <FaCalendarAlt />
    </button>

    <button
        className="icon-btn delete-btn"
        onClick={() => deleteApplicant(applicant.id)}
        title="Delete Applicant"
    >
        <FaTrash />
    </button>

</td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                )}

            </div>
        </HrSidebar>
    );
}