import React, { useEffect, useState } from "react";
import HrSidebar from "../../components/HrSidebar";
import "./HrDashboard.css";
import axios from "axios";
import {
    FaBriefcase,
    FaUsers,
    FaUserCheck,
    FaHandshake,
    FaClipboardCheck
} from "react-icons/fa";

const HiringDashboard = () => {

    const [dashboard, setDashboard] = useState({
        openJobs: 0,
        closedJobs: 0,
        totalApplicants: 0,
        shortlistedApplicants: 0,
        selectedApplicants: 0,
        rejectedApplicants: 0,
        scheduledInterviews: 0,
        completedInterviews: 0,
        pendingOffers: 0,
        acceptedOffers: 0,
        pendingOnboarding: 0,
        completedOnboarding: 0
    });

    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("authToken");

    useEffect(() => {

        fetchDashboard();

    }, []);

    const fetchDashboard = async () => {

        try {

            const res = await axios.get(

                `${process.env.REACT_APP_BASE_URL}/hiring/dashboard`,

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setDashboard(res.data);

        } catch (err) {

            console.log(err);

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <HrSidebar
                pageTitle="Hiring Dashboard"
                breadcrumb="Hiring Dashboard"
            >

                <div className="dashboard-content">

                    <h3>Loading...</h3>

                </div>

            </HrSidebar>

        );

    }

    return (

        <HrSidebar
            pageTitle="Hiring Dashboard"
            breadcrumb="Hiring Dashboard"
        >

            <div className="dashboard-content">

                <div className="stats-grid">

    <div className="stat-card">
        <div className="stat-icon blue">
            <FaBriefcase />
        </div>
        <div>
            <h2>{dashboard.openJobs}</h2>
            <p>Open Jobs</p>
        </div>
    </div>

    <div className="stat-card">
        <div className="stat-icon green">
            <FaUsers />
        </div>
        <div>
            <h2>{dashboard.totalApplicants}</h2>
            <p>Applicants</p>
        </div>
    </div>

    <div className="stat-card">
        <div className="stat-icon orange">
            <FaUserCheck />
        </div>
        <div>
            <h2>{dashboard.scheduledInterviews}</h2>
            <p>Interviews</p>
        </div>
    </div>

    <div className="stat-card">
        <div className="stat-icon red">
            <FaHandshake />
        </div>
        <div>
            <h2>{dashboard.pendingOffers}</h2>
            <p>Pending Offers</p>
        </div>
    </div>

    <div className="stat-card">
        <div className="stat-icon purple">
            <FaClipboardCheck />
        </div>
        <div>
            <h2>{dashboard.pendingOnboarding}</h2>
            <p>Pending Onboarding</p>
        </div>
    </div>

</div>
<div className="dashboard-grid">

    <div className="dashboard-card">

        <h3>Applicant Statistics</h3>

        <div className="dashboard-list">

            <div>
                <span>Shortlisted</span>
                <strong>{dashboard.shortlistedApplicants}</strong>
            </div>

            <div>
                <span>Selected</span>
                <strong>{dashboard.selectedApplicants}</strong>
            </div>

            <div>
                <span>Rejected</span>
                <strong>{dashboard.rejectedApplicants}</strong>
            </div>

        </div>

    </div>

    <div className="dashboard-card">

        <h3>Offer Statistics</h3>

        <div className="dashboard-list">

            <div>
                <span>Pending</span>
                <strong>{dashboard.pendingOffers}</strong>
            </div>

            <div>
                <span>Accepted</span>
                <strong>{dashboard.acceptedOffers}</strong>
            </div>

        </div>

    </div>

    <div className="dashboard-card">

        <h3>Onboarding</h3>

        <div className="dashboard-list">

            <div>
                <span>Pending</span>
                <strong>{dashboard.pendingOnboarding}</strong>
            </div>

            <div>
                <span>Completed</span>
                <strong>{dashboard.completedOnboarding}</strong>
            </div>

        </div>

    </div>

</div>

            </div>

        </HrSidebar>

    );

};

export default HiringDashboard;