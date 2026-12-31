import React, { useEffect, useState } from "react";
import HrSidebar from "../../components/HrSidebar";
import axios from "axios";
import "../../components/HrDashboard.css";
import { FaEdit, FaTrash, FaEye } from "react-icons/fa";

const API = `${process.env.REACT_APP_BASE_URL}/job`;

const initialJob = {
    id: null,
    jobCode: "",
    title: "",
    department: "",
    location: "",
    employmentType: "FULL_TIME",
    experience: "",
    minimumSalary: "",
    maximumSalary: "",
    vacancies: "",
    description: "",
    applicationDeadline: "",
    status: "OPEN"
};

export default function JobPosting() {

    const [jobs, setJobs] = useState([]);
    const [job, setJob] = useState(initialJob);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("authToken");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    useEffect(() => {

        loadJobs();

    }, []);

    const loadJobs = async () => {

        try {

            setLoading(true);

            const res = await axios.get(
                `${API}/getAll`,
                config
            );

            setJobs(res.data);

        } catch (err) {

            console.log(err);

        } finally {

            setLoading(false);

        }

    };

    const handleChange = (e) => {

        setJob({
            ...job,
            [e.target.name]: e.target.value
        });

    };

    const saveJob = async (e) => {

        e.preventDefault();

        try {

            await axios.post(
                `${API}/create`,
                job,
                config
            );

            setShowForm(false);

            setJob(initialJob);

            loadJobs();

        } catch (err) {

            alert("Unable to save Job");

        }

    };

    const editJob = (item) => {

        setJob(item);

        setShowForm(true);

    };

    const deleteJob = async (id) => {

        if (!window.confirm("Delete Job ?"))
            return;

        await axios.delete(
            `${API}/${id}`,
            config
        );

        loadJobs();

    };

    return (

        <HrSidebar
            pageTitle="Job Postings"
            breadcrumb="Hire / Job Postings"
        >

            <div className="dashboard-content">

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "20px"
                    }}
                >

                    <h2>Job Postings</h2>

                    <button
                        className="btn-primary"
                        onClick={() => {

                            setJob(initialJob);

                            setShowForm(true);

                        }}
                    >

                        + New Job

                    </button>

                </div>

                {showForm && (
    <div className="modal-overlay">

        <div className="job-modal">

            <div className="modal-header">

                <h2>
                    {job.id ? "Edit Job Posting" : "New Job Posting"}
                </h2>

                <button
                    className="close-btn"
                    onClick={() => setShowForm(false)}
                >
                    ×
                </button>

            </div>

            <form onSubmit={saveJob}>

                <div className="job-form-grid">

                    <input
                        name="jobCode"
                        placeholder="Job Code"
                        value={job.jobCode}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="title"
                        placeholder="Job Title"
                        value={job.title}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="department"
                        placeholder="Department"
                        value={job.department}
                        onChange={handleChange}
                    />

                    <input
                        name="location"
                        placeholder="Location"
                        value={job.location}
                        onChange={handleChange}
                    />

                    <select
                        name="employmentType"
                        value={job.employmentType}
                        onChange={handleChange}
                    >
                        <option>FULL_TIME</option>
                        <option>PART_TIME</option>
                        <option>CONTRACT</option>
                        <option>INTERN</option>
                    </select>

                    <input
                        name="experience"
                        placeholder="Experience"
                        value={job.experience}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="minimumSalary"
                        placeholder="Minimum Salary"
                        value={job.minimumSalary}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="maximumSalary"
                        placeholder="Maximum Salary"
                        value={job.maximumSalary}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="vacancies"
                        placeholder="Vacancies"
                        value={job.vacancies}
                        onChange={handleChange}
                    />

                    <input
                        type="date"
                        name="applicationDeadline"
                        value={job.applicationDeadline}
                        onChange={handleChange}
                    />

                </div>

                <textarea
                    rows="5"
                    name="description"
                    placeholder="Job Description"
                    value={job.description}
                    onChange={handleChange}
                />

                <div className="modal-footer">

                    <button
                        type="button"
                        className="btn-cancel"
                        onClick={() => setShowForm(false)}
                    >
                        Cancel
                    </button>

                    <button
                        className="btn-save"
                    >
                        Save Job
                    </button>

                </div>

            </form>

        </div>

    </div>
)}

                {
                    loading
                        ?

                        <h3>Loading...</h3>

                        :

                        <table className="dashboard-table">

                            <thead>

                                <tr>

                                    <th>Code</th>

                                    <th>Title</th>

                                    <th>Department</th>

                                    <th>Vacancies</th>

                                    <th>Status</th>

                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    jobs.map(job => (

                                        <tr key={job.id}>

                                            <td>{job.jobCode}</td>

                                            <td>{job.title}</td>

                                            <td>{job.department}</td>

                                            <td>{job.vacancies}</td>

                                            <td>{job.status}</td>

                                           <td className="action-buttons">

    <button
        className="icon-btn edit-btn"
        onClick={() => editJob(job)}
        title="Edit"
    >
        <FaEdit />
    </button>

    <button
        className="icon-btn delete-btn"
        onClick={() => deleteJob(job.id)}
        title="Delete"
    >
        <FaTrash />
    </button>

</td>
                                        </tr>

                                    ))

                                }

                            </tbody>

                        </table>

                }

            </div>

        </HrSidebar>

    );

}