import React, { useEffect, useState } from "react";
import HrSidebar from "../../components/HrSidebar";
import axios from "axios";
import "../../components/HrDashboard.css";
import { FaEdit, FaTrash } from "react-icons/fa";

const API = `${process.env.REACT_APP_BASE_URL}/interview`;
const APPLICANT_API = `${process.env.REACT_APP_BASE_URL}/applicant/getAll`;
const USER_API = `${process.env.REACT_APP_BASE_URL}/user/getAll`;

const initialInterview = {
    id: null,
    applicantId: "",
    interviewerId: "",
    round: "HR",
    mode: "ONLINE",
    interviewDate: "",
    location: "",
    feedback: "",
    rating: "",
    result: "PENDING"
};

export default function Interviews() {

    const [interviews, setInterviews] = useState([]);
    const [applicants, setApplicants] = useState([]);
    const [interviewers, setInterviewers] = useState([]);
    const [interview, setInterview] = useState(initialInterview);
    const [showForm, setShowForm] = useState(false);

    const token = localStorage.getItem("authToken");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    useEffect(() => {
        loadInterviews();
        loadApplicants();
        loadInterviewers();
    }, []);

    const loadInterviews = async () => {
        const res = await axios.get(`${API}/getAll`, config);
        setInterviews(res.data);
    };

    const loadApplicants = async () => {
        const res = await axios.get(APPLICANT_API, config);
        setApplicants(res.data);
    };

    const loadInterviewers = async () => {
        const res = await axios.get(USER_API, config);
        setInterviewers(res.data);
    };

    const handleChange = (e) => {
        setInterview({
            ...interview,
            [e.target.name]: e.target.value
        });
    };

    const saveInterview = async (e) => {

        e.preventDefault();

        await axios.post(
            `${API}/create`,
            interview,
            config
        );

        setShowForm(false);
        setInterview(initialInterview);
        loadInterviews();

    };

    const deleteInterview = async (id) => {

        if (!window.confirm("Delete Interview?"))
            return;

        await axios.delete(
            `${API}/${id}`,
            config
        );

        loadInterviews();

    };

    const editInterview = (i) => {

        setInterview(i);

        setShowForm(true);

    };

    return (

        <HrSidebar
            pageTitle="Interviews"
            breadcrumb="Hire / Interviews"
        >

            <div className="dashboard-content">

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "20px"
                    }}
                >

                    <h2>Interview Schedule</h2>

                    <button
                        className="btn-primary"
                        onClick={() => {

                            setInterview(initialInterview);

                            setShowForm(true);

                        }}
                    >

                        Schedule Interview

                    </button>

                </div>

                {showForm && (

<div className="modal-overlay">

    <div className="interview-modal">

        <div className="modal-header">

            <h2>

                {interview.id
                    ? "Edit Interview"
                    : "Schedule Interview"}

            </h2>

            <button
                className="close-btn"
                onClick={() => setShowForm(false)}
            >
                ×
            </button>

        </div>

        <form onSubmit={saveInterview}>

            <div className="modal-grid">

                <div className="form-group">

                    <label>Applicant *</label>

                    <select
                        name="applicantId"
                        value={interview.applicantId}
                        onChange={handleChange}
                        required
                    >

                        <option value="">
                            Select Applicant
                        </option>

                        {applicants.map(a => (

                            <option
                                key={a.id}
                                value={a.id}
                            >

                                {a.firstName} {a.lastName}

                            </option>

                        ))}

                    </select>

                </div>

                <div className="form-group">

                    <label>Interviewer *</label>

                    <select
                        name="interviewerId"
                        value={interview.interviewerId}
                        onChange={handleChange}
                    >

                        <option value="">
                            Select Interviewer
                        </option>

                        {interviewers.map(user => (

                            <option
                                key={user.id}
                                value={user.id}
                            >

                                {user.firstName} {user.lastName}

                            </option>

                        ))}

                    </select>

                </div>

                <div className="form-group">

                    <label>Interview Round</label>

                    <select
                        name="round"
                        value={interview.round}
                        onChange={handleChange}
                    >

                        <option>HR</option>
                        <option>TECHNICAL</option>
                        <option>MANAGERIAL</option>
                        <option>FINAL</option>

                    </select>

                </div>

                <div className="form-group">

                    <label>Interview Mode</label>

                    <select
                        name="mode"
                        value={interview.mode}
                        onChange={handleChange}
                    >

                        <option>ONLINE</option>
                        <option>OFFLINE</option>

                    </select>

                </div>

                <div className="form-group">

                    <label>Date & Time</label>

                    <input
                        type="datetime-local"
                        name="interviewDate"
                        value={interview.interviewDate}
                        onChange={handleChange}
                    />

                </div>

                <div className="form-group">

                    <label>Meeting Link / Location</label>

                    <input
                        name="location"
                        value={interview.location}
                        onChange={handleChange}
                        placeholder="Meeting Link / Office Location"
                    />

                </div>

                <div className="form-group">

                    <label>Rating</label>

                    <input
                        type="number"
                        name="rating"
                        value={interview.rating}
                        onChange={handleChange}
                        placeholder="Out of 10"
                    />

                </div>

                <div className="form-group">

                    <label>Result</label>

                    <select
                        name="result"
                        value={interview.result}
                        onChange={handleChange}
                    >

                        <option>PENDING</option>
                        <option>PASSED</option>
                        <option>FAILED</option>
                        <option>HOLD</option>

                    </select>

                </div>

            </div>

            <div className="form-group full-width">

                <label>Feedback</label>

                <textarea
                    rows="5"
                    name="feedback"
                    value={interview.feedback}
                    onChange={handleChange}
                    placeholder="Interview feedback..."
                />

            </div>

            <div className="modal-footer">

                <button
                    type="button"
                    className="btn-cancel"
                    onClick={() => setShowForm(false)}
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="btn-save"
                >

                    {interview.id
                        ? "Update Interview"
                        : "Schedule Interview"}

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

                            <th>Round</th>

                            <th>Mode</th>

                            <th>Date</th>

                            <th>Result</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            interviews.map(item => (

                                <tr key={item.id}>

                                    <td>{item.applicantId}</td>

                                    <td>{item.round}</td>

                                    <td>{item.mode}</td>

                                    <td>{item.interviewDate}</td>

                                    <td>{item.result}</td>

                                    <td>

    <div className="action-buttons">

        <button
            className="icon-btn edit-btn"
            onClick={() => editInterview(item)}
            title="Edit Interview"
        >
            <FaEdit />
        </button>

        <button
            className="icon-btn delete-btn"
            onClick={() => deleteInterview(item.id)}
            title="Delete Interview"
        >
            <FaTrash />
        </button>

    </div>

</td>
                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </HrSidebar>

    );

}