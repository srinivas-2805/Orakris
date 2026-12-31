import React, { useEffect, useState } from "react";
import HrSidebar from "../../components/HrSidebar";
import axios from "axios";
import "../../components/HrDashboard.css";
import { FaEdit, FaTrash } from "react-icons/fa";
const OFFER_API = `${process.env.REACT_APP_BASE_URL}/offer`;
const APPLICANT_API = `${process.env.REACT_APP_BASE_URL}/applicant/getAll`;

const initialOffer = {
    id: null,
    applicantId: "",
    offeredSalary: "",
    designation: "",
    department: "",
    joiningDate: "",
    offerExpiryDate: "",
    offerNotes: "",
    status: "PENDING"
};

export default function Offers() {

    const [offers, setOffers] = useState([]);
    const [applicants, setApplicants] = useState([]);
    const [offer, setOffer] = useState(initialOffer);
    const [showForm, setShowForm] = useState(false);

    const token = localStorage.getItem("authToken");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    useEffect(() => {

        loadOffers();
        loadApplicants();

    }, []);

    const loadOffers = async () => {

        const res = await axios.get(
            `${OFFER_API}/getAll`,
            config
        );

        setOffers(res.data);

    };

    const loadApplicants = async () => {

        const res = await axios.get(
            APPLICANT_API,
            config
        );

        console.log(res.data);

        setApplicants(res.data);

    };

    const handleChange = (e) => {

        setOffer({
            ...offer,
            [e.target.name]: e.target.value
        });

    };

    const saveOffer = async (e) => {

        e.preventDefault();

        await axios.post(
            `${OFFER_API}/create`,
            offer,
            config
        );

        setOffer(initialOffer);
        setShowForm(false);

        loadOffers();

    };

    const editOffer = (item) => {
    console.log(item);

    setOffer({
        ...item,
        applicantId:
            item.applicantId?.id ??
            item.applicant?.id ??
            item.applicantId
    });

    setShowForm(true);
};

    const deleteOffer = async (id) => {

        if (!window.confirm("Delete Offer?"))
            return;

        await axios.delete(
            `${OFFER_API}/${id}`,
            config
        );

        loadOffers();

    };

    const getApplicantName = (id) => {
    const applicant = applicants.find(a => a.id === id);

    if (!applicant) return id;

    return `${applicant.firstName} ${applicant.lastName}`;
};

    return (

        <HrSidebar
            pageTitle="Offers"
            breadcrumb="Hire / Offers"
        >

            <div className="dashboard-content">

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 20
                    }}
                >

                    <h2>Offer Management</h2>

                    <button
                        className="btn-primary"
                        onClick={() => {

                            setOffer(initialOffer);

                            setShowForm(true);

                        }}
                    >

                        Create Offer

                    </button>

                </div>

                {
showForm && (

<div className="modal-overlay">

    <div className="offer-modal">

        <div className="modal-header">

            <h2>

                {offer.id
                    ? "Edit Offer"
                    : "Create Offer"}

            </h2>

            <button
                className="close-btn"
                onClick={() => setShowForm(false)}
            >
                ×
            </button>

        </div>

        <form onSubmit={saveOffer}>

            <div className="modal-grid">

                <div className="form-group">

                    <label>Applicant *</label>

                    <select
                        name="applicantId"
                        value={offer.applicantId}
                        onChange={handleChange}
                        required
                    >

                        <option value="">
                            Select Applicant
                        </option>

                        {
                            applicants
                            //.filter(a => a.status==="SELECTED")
                            .map(a=>(

                                <option
                                    key={a.id}
                                    value={a.id}
                                >

                                    {a.firstName} {a.lastName}

                                </option>

                            ))
                        }

                    </select>

                </div>

                <div className="form-group">

                    <label>Designation *</label>

                    <input
                        name="designation"
                        value={offer.designation}
                        onChange={handleChange}
                        placeholder="Java Developer"
                    />

                </div>

                <div className="form-group">

                    <label>Department *</label>

                    <input
                        name="department"
                        value={offer.department}
                        onChange={handleChange}
                    />

                </div>

                <div className="form-group">

                    <label>Salary *</label>

                    <input
                        type="number"
                        name="offeredSalary"
                        value={offer.offeredSalary}
                        onChange={handleChange}
                        placeholder="850000"
                    />

                </div>

                <div className="form-group">

                    <label>Joining Date</label>

                    <input
                        type="date"
                        name="joiningDate"
                        value={offer.joiningDate}
                        onChange={handleChange}
                    />

                </div>

                <div className="form-group">

                    <label>Offer Expiry</label>

                    <input
                        type="date"
                        name="offerExpiryDate"
                        value={offer.offerExpiryDate}
                        onChange={handleChange}
                    />

                </div>

                <div className="form-group">

                    <label>Status</label>

                    <select
                        name="status"
                        value={offer.status}
                        onChange={handleChange}
                    >

                        <option>PENDING</option>
                        <option>ACCEPTED</option>
                        <option>REJECTED</option>
                        <option>EXPIRED</option>

                    </select>

                </div>

            </div>

            <div className="form-group full-width">

                <label>Offer Notes</label>

                <textarea
                    rows="5"
                    name="offerNotes"
                    value={offer.offerNotes}
                    onChange={handleChange}
                    placeholder="Offer Notes..."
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

                    {offer.id
                        ? "Update Offer"
                        : "Create Offer"}

                </button>

            </div>

        </form>

    </div>

</div>

)
}

                <table className="dashboard-table">

                    <thead>

                        <tr>

                            <th>Applicant</th>

                            <th>Designation</th>

                            <th>Department</th>

                            <th>Salary</th>

                            <th>Status</th>

                            <th>Joining Date</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            offers.map(item => (

                                <tr key={item.id}>

                                    <td>{getApplicantName(item.applicantId)}</td>

                                    <td>{item.designation}</td>

                                    <td>{item.department}</td>

                                    <td>₹ {item.offeredSalary}</td>

                                    <td>{item.status}</td>

                                    <td>{item.joiningDate}</td>

                                    <td>
    <div className="action-buttons">

        <button
            className="icon-btn edit-btn"
            onClick={() => editOffer(item)}
            title="Edit"
        >
            <FaEdit />
        </button>

        <button
            className="icon-btn delete-btn"
            onClick={() => deleteOffer(item.id)}
            title="Delete"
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