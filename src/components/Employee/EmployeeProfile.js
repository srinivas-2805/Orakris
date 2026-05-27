import React, { useState, useEffect } from 'react';
import {
  FiEdit,
  FiSave,
  FiX,
  FiPlus,
  FiTrash2,
  FiCheckCircle,
  FiAlertCircle,
  FiDownload,
  FiFilter
} from 'react-icons/fi';
import axios from 'axios';
import EmpSidebarTopbar from './EmpSidebarTopbar';
import './EmployeeProfile.css';

const api = axios.create({ baseURL: process.env.REACT_APP_BASE_URL });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const CERTIFICATE_TYPES = [
  { value: '', label: '— Select Type —' },
  { value: 'TENTH_CERTIFICATE', label: '10th Certificate' },
  { value: 'TWELFTH_CERTIFICATE', label: '12th Certificate' },
  { value: 'DIPLOMA_CERTIFICATE', label: 'Diploma Certificate' },
  { value: 'DEGREE_CERTIFICATE', label: 'Degree Certificate' },
  { value: 'POST_GRADUATION_CERTIFICATE', label: 'Post Graduation Certificate' },
  { value: 'PHD_CERTIFICATE', label: 'PhD Certificate' },
  { value: 'EXPERIENCE_CERTIFICATE', label: 'Experience Certificate' },
  { value: 'RELIEVING_LETTER', label: 'Relieving Letter' },
  { value: 'SALARY_CERTIFICATE', label: 'Salary Certificate' },
  { value: 'TECHNICAL_CERTIFICATION', label: 'Technical Certification' },
  { value: 'PROFESSIONAL_CERTIFICATION', label: 'Professional Certification' },
  { value: 'TRAINING_CERTIFICATE', label: 'Training Certificate' },
  { value: 'AADHAAR_CARD', label: 'Aadhaar Card' },
  { value: 'PAN_CARD', label: 'PAN Card' },
  { value: 'PASSPORT', label: 'Passport' },
  { value: 'DRIVING_LICENSE', label: 'Driving License' },
  { value: 'VOTER_ID', label: 'Voter ID' },
  { value: 'MEDICAL_CERTIFICATE', label: 'Medical Certificate' },
  { value: 'CHARACTER_CERTIFICATE', label: 'Character Certificate' },
  { value: 'CASTE_CERTIFICATE', label: 'Caste Certificate' },
  { value: 'INCOME_CERTIFICATE', label: 'Income Certificate' },
  { value: 'RESIDENCE_CERTIFICATE', label: 'Residence Certificate' },
  { value: 'OTHER', label: 'Other' },
];

const EMPTY_CERT = {
  certificateName: '', certificateType: '', issuingAuthority: '',
  issueDate: '', expiryDate: '', remarks: '',
};

const EmployeeProfile = () => {
  const [activeTab, setActiveTab] = useState('professional');
  const [editMode, setEditMode] = useState({
    professional: false,
    address: false,
    documents: false
  });

  // Employee data
  const [employeeData, setEmployeeData] = useState({
    name: "Jane Doe",
    position: "Junior Technician",
    email: "hellogeorge@gmail.com",
    phone: "+33254483540",
    employeeId: "EMP-2023-0421",
    department: "Technical Support",
    joinDate: "15 March 2023",
    workLocation: "Paris Office",
    manager: "Sarah Johnson",
    employmentType: "Full-time",
    workSchedule: "9:00 AM - 6:00 PM",
    emergencyContact: "Emily Arafat (+33654872154)",
    education: "Higher Education",
    skills: "Technical Support/Communication",
    address: "729 Luxury House King's Garden, Paris, France",
    taxId: "93838403",
    bankName: "BNP Paribas",
    accountNumber: "FR7630006000011234567890189",
    salary: "€2,800/month",
    payGrade: "Grade 5",
    nextReviewDate: "15 March 2024",
    benefits: "Health Insurance, 20 Days Vacation, Performance Bonus"
  });

  // Documents data
  const [documents, setDocuments] = useState([]);

  const [certificateSummary, setCertificateSummary] =
    useState('');

  const [certificates, setCertificates] = React.useState([
    {
      ...EMPTY_CERT,
      file: null,
    }
  ]);

  const [certSubmitting, setCertSubmitting] = React.useState(false);

  const [certToast, setCertToast] = React.useState(null);

  const [showCertForm, setShowCertForm] = React.useState(false);

  const [certificateFilter, setCertificateFilter] = useState('ALL');

  const [showCertificateFilters, setShowCertificateFilters] =
    useState(false);

  const [certificateSearch, setCertificateSearch] =
    useState('');
  const [showCertificateSummary, setShowCertificateSummary] =
    useState(false);



  const showCertToast = (type, msg) => {
    setCertToast({ type, msg });
    setTimeout(() => setCertToast(null), 4000);
  };

  const fetchCertificates = async (type = certificateFilter) => {
    try {
      let endpoint = '/certificate/my-certificates';
      if (type === 'EDUCATIONAL') endpoint = '/certificate/my-certificates/educational';
      if (type === 'EXPERIENCE') endpoint = '/certificate/my-certificates/experience';

      const response = await api.get(endpoint);
      console.log('CERTIFICATES:', response.data);
      setDocuments(response.data || []);
    } catch (err) {
      console.error(err);
      showCertToast('error', 'Failed to load certificates');
    }
  };

  const fetchCertificateSummary = async () => {
    try {
      const response = await api.get('/certificate/my-summary');
      console.log('CERTIFICATE SUMMARY:', response.data);
      setCertificateSummary(response.data);
    } catch (err) {
      console.error('SUMMARY ERROR:', err);
    }
  };

  const handleCertChange = (index, e) => {

    const { name, value } = e.target;

    const updated = [...certificates];

    updated[index][name] = value;

    setCertificates(updated);
  };

  const handleCertFileChange = (index, e) => {

    const updated = [...certificates];

    updated[index].file =
      e.target.files[0] || null;

    setCertificates(updated);
  };

  const handleAddMore = () => {

    setCertificates([
      ...certificates,
      {
        ...EMPTY_CERT,
        file: null,
      }
    ]);
  };

  const handleRemoveCertificate = (index) => {

    if (certificates.length === 1) return;

    const updated =
      certificates.filter(
        (_, i) => i !== index
      );

    setCertificates(updated);
  };

  const handleCertSubmit = async (e) => {

    e.preventDefault();

    setCertSubmitting(true);

    try {

      for (const cert of certificates) {

        if (!cert.certificateName.trim()) {

          showCertToast(
            'error',
            'Certificate Name is required'
          );

          return;
        }

        if (!cert.certificateType) {

          showCertToast(
            'error',
            'Please select Certificate Type'
          );

          return;
        }

        const fd = new FormData();

        fd.append(
          'certificateName',
          cert.certificateName
        );

        fd.append(
          'certificateType',
          cert.certificateType
        );

        if (cert.issuingAuthority) {

          fd.append(
            'issuingAuthority',
            cert.issuingAuthority
          );
        }

        if (cert.issueDate) {

          fd.append(
            'issueDate',
            cert.issueDate
          );
        }

        if (cert.expiryDate) {

          fd.append(
            'expiryDate',
            cert.expiryDate
          );
        }

        if (cert.remarks) {

          fd.append(
            'remarks',
            cert.remarks
          );
        }

        if (cert.file) {

          fd.append(
            'file',
            cert.file
          );
        }

        await api.post(
          '/certificate/upload',
          fd,
          {
            headers: {
              'Content-Type':
                'multipart/form-data',
            },
          }
        );
      }

      showCertToast(
        'success',
        'Certificates uploaded successfully!'
      );
      await fetchCertificates();

      await fetchCertificateSummary();

      setCertificates([
        {
          ...EMPTY_CERT,
          file: null,
        }
      ]);

      setShowCertForm(false);

    } catch (err) {

      console.error(err);

      showCertToast(
        'error',
        'Upload failed'
      );

    } finally {

      setCertSubmitting(false);
    }
  };
  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleEditToggle = (section) => {
    setEditMode({
      ...editMode,
      [section]: !editMode[section]
    });
  };

  const handleInputChange = (e, field) => {
    setEmployeeData({
      ...employeeData,
      [field]: e.target.value
    });
  };

  const handleSave = (section) => {
    // Here you would typically save the data to a backend
    setEditMode({
      ...editMode,
      [section]: false
    });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newDoc = {
        id: documents.length + 1,
        name: file.name,
        uploadDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        type: file.type.split('/')[1].toUpperCase() || 'FILE'
      };
      setDocuments([...documents, newDoc]);
    }
  };

  const handleDeleteDocument = (id) => {
    setDocuments(documents.filter(doc => doc.id !== id));
  };

  const handleDownloadCertificate =
    async (certificateId) => {

      try {

        const response =
          await api.get(
            `/certificate/download/${certificateId}`,
            {
              responseType: 'blob',
            }
          );

        const contentDisposition =
          response.headers[
          'content-disposition'
          ];

        let fileName =
          'certificate-file';

        if (contentDisposition) {

          const fileNameMatch =
            contentDisposition.match(
              /filename="?(.+)"?/
            );

          if (
            fileNameMatch?.length === 2
          ) {

            fileName =
              fileNameMatch[1];
          }
        }

        const blob =
          new Blob([response.data], {
            type:
              response.headers[
              'content-type'
              ],
          });

        const url =
          window.URL.createObjectURL(blob);

        const link =
          document.createElement('a');

        link.href = url;

        link.setAttribute(
          'download',
          fileName
        );

        document.body.appendChild(link);

        link.click();

        link.remove();

        window.URL.revokeObjectURL(url);

      } catch (err) {

        console.error(err);

        showCertToast(
          'error',
          'Failed to download certificate'
        );
      }
    };

  useEffect(() => {
    fetchCertificates(certificateFilter);
    fetchCertificateSummary();
  }, [certificateFilter]);

  const filteredDocuments =
    documents.filter((doc) => {

      const search =
        certificateSearch.toLowerCase();

      const matchesSearch =

        doc.certificateName
          ?.toLowerCase()
          .includes(search)

        ||

        doc.certificateType
          ?.toLowerCase()
          .includes(search)

        ||

        doc.issuingAuthority
          ?.toLowerCase()
          .includes(search);

      if (
        certificateFilter === 'ALL'
      ) {
        return matchesSearch;
      }

      const educationalTypes = [

        'TENTH_CERTIFICATE',
        'TWELFTH_CERTIFICATE',
        'DIPLOMA_CERTIFICATE',
        'DEGREE_CERTIFICATE',
        'POST_GRADUATION_CERTIFICATE',
        'PHD_CERTIFICATE',
        'TRAINING_CERTIFICATE',
        'TECHNICAL_CERTIFICATION',
        'PROFESSIONAL_CERTIFICATION'
      ];

      const experienceTypes = [

        'EXPERIENCE_CERTIFICATE',
        'RELIEVING_LETTER',
        'SALARY_CERTIFICATE'
      ];

      if (
        certificateFilter === 'EDUCATIONAL'
      ) {

        return (
          educationalTypes.includes(
            doc.certificateType
          ) && matchesSearch
        );
      }

      if (
        certificateFilter === 'EXPERIENCE'
      ) {

        return (
          experienceTypes.includes(
            doc.certificateType
          ) && matchesSearch
        );
      }

      return matchesSearch;
    });

  const renderTabContent = () => {
    switch (activeTab) {
      case 'professional':
        return (
          <div className="tab-content">
            <div className="tab-header">
              <h3>Professional Information</h3>
              {!editMode.professional ? (
                <button className="edit-btn" onClick={() => handleEditToggle('professional')}>
                  <FiEdit /> Edit
                </button>
              ) : (
                <div className="edit-actions">
                  <button className="save-btn" onClick={() => handleSave('professional')}>
                    <FiSave /> Save
                  </button>
                  <button className="cancel-btn" onClick={() => handleEditToggle('professional')}>
                    <FiX /> Cancel
                  </button>
                </div>
              )}
            </div>
            <div className="info-grid">
              <div className="info-item">
                <label>Education</label>
                {editMode.professional ? (
                  <input
                    type="text"
                    value={employeeData.education}
                    onChange={(e) => handleInputChange(e, 'education')}
                  />
                ) : (
                  <p>{employeeData.education}</p>
                )}
              </div>
              <div className="info-item">
                <label>Skills</label>
                {editMode.professional ? (
                  <input
                    type="text"
                    value={employeeData.skills}
                    onChange={(e) => handleInputChange(e, 'skills')}
                  />
                ) : (
                  <p>{employeeData.skills}</p>
                )}
              </div>
              <div className="info-item">
                <label>Department</label>
                {editMode.professional ? (
                  <input
                    type="text"
                    value={employeeData.department}
                    onChange={(e) => handleInputChange(e, 'department')}
                  />
                ) : (
                  <p>{employeeData.department}</p>
                )}
              </div>
              <div className="info-item">
                <label>Manager</label>
                {editMode.professional ? (
                  <input
                    type="text"
                    value={employeeData.manager}
                    onChange={(e) => handleInputChange(e, 'manager')}
                  />
                ) : (
                  <p>{employeeData.manager}</p>
                )}
              </div>
            </div>
          </div>
        );
      case 'address':
        return (
          <div className="tab-content">
            <div className="tab-header">
              <h3>Home Address</h3>
              {!editMode.address ? (
                <button className="edit-btn" onClick={() => handleEditToggle('address')}>
                  <FiEdit /> Edit
                </button>
              ) : (
                <div className="edit-actions">
                  <button className="save-btn" onClick={() => handleSave('address')}>
                    <FiSave /> Save
                  </button>
                  <button className="cancel-btn" onClick={() => handleEditToggle('address')}>
                    <FiX /> Cancel
                  </button>
                </div>
              )}
            </div>
            <div className="info-grid">
              <div className="info-item">
                <label>Address</label>
                {editMode.address ? (
                  <input
                    type="text"
                    value={employeeData.address}
                    onChange={(e) => handleInputChange(e, 'address')}
                  />
                ) : (
                  <p>{employeeData.address}</p>
                )}
              </div>
            </div>
          </div>
        );
      case 'tax':
        return (
          <div className="tab-content">
            <h3>Tax Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <label>Tax ID</label>
                <p>{employeeData.taxId}</p>
              </div>
            </div>
          </div>
        );
      case 'job':
        return (
          <div className="tab-content">
            <h3>Job Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <label>Employee ID</label>
                <p>{employeeData.employeeId}</p>
              </div>
              <div className="info-item">
                <label>Position</label>
                <p>{employeeData.position}</p>
              </div>
              <div className="info-item">
                <label>Department</label>
                <p>{employeeData.department}</p>
              </div>
              <div className="info-item">
                <label>Employment Type</label>
                <p>{employeeData.employmentType}</p>
              </div>
              <div className="info-item">
                <label>Work Schedule</label>
                <p>{employeeData.workSchedule}</p>
              </div>
              <div className="info-item">
                <label>Work Location</label>
                <p>{employeeData.workLocation}</p>
              </div>
              <div className="info-item">
                <label>Join Date</label>
                <p>{employeeData.joinDate}</p>
              </div>
              <div className="info-item">
                <label>Emergency Contact</label>
                <p>{employeeData.emergencyContact}</p>
              </div>
            </div>
          </div>
        );
      case 'salary':
        return (
          <div className="tab-content">
            <h3>Salary Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <label>Salary</label>
                <p>{employeeData.salary}</p>
              </div>
              <div className="info-item">
                <label>Pay Grade</label>
                <p>{employeeData.payGrade}</p>
              </div>
              <div className="info-item">
                <label>Bank Name</label>
                <p>{employeeData.bankName}</p>
              </div>
              <div className="info-item">
                <label>Account Number</label>
                <p>{employeeData.accountNumber}</p>
              </div>
              <div className="info-item">
                <label>Next Review Date</label>
                <p>{employeeData.nextReviewDate}</p>
              </div>
              <div className="info-item">
                <label>Benefits</label>
                <p>{employeeData.benefits}</p>
              </div>
            </div>
          </div>
        );
      case 'payslips':
        return (
          <div className="tab-content">
            <h3>Payslips</h3>
            <div className="payslips-container">
              <div className="payslip-item">
                <div className="payslip-header">
                  <h4>March 2024</h4>
                  <button className="download-btn">Download</button>
                </div>
                <div className="payslip-details">
                  <p>Pay Date: 31 March 2024</p>
                  <p>Net Salary: €2,450</p>
                </div>
              </div>
              <div className="payslip-item">
                <div className="payslip-header">
                  <h4>February 2024</h4>
                  <button className="download-btn">Download</button>
                </div>
                <div className="payslip-details">
                  <p>Pay Date: 29 February 2024</p>
                  <p>Net Salary: €2,450</p>
                </div>
              </div>
              <div className="payslip-item">
                <div className="payslip-header">
                  <h4>January 2024</h4>
                  <button className="download-btn">Download</button>
                </div>
                <div className="payslip-details">
                  <p>Pay Date: 31 January 2024</p>
                  <p>Net Salary: €2,450</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'documents':
        return (
          <div className="tab-content">
            {/* ── Toast ── */}
            {certToast && (
              <div className={`cert-toast-inline cert-toast-inline--${certToast.type}`}>
                {certToast.type === 'success' ? <FiCheckCircle size={14} /> : <FiAlertCircle size={14} />}
                <span>{certToast.msg}</span>
                <button onClick={() => setCertToast(null)} className="cert-toast-x"><FiX size={12} /></button>
              </div>
            )}

            <div className="tab-header">

              <h3>
                Documents &amp; Certificates
              </h3>

              <div className="documents-top-actions">

                <button
                  type="button"
                  className="summary-btn"
                  onClick={() =>
                    setShowCertificateSummary(
                      !showCertificateSummary
                    )
                  }
                >
                  Summary
                </button>

                <button
                  className="edit-btn"
                  onClick={() =>
                    setShowCertForm(!showCertForm)
                  }
                >
                  <FiPlus />

                  {showCertForm
                    ? 'Cancel'
                    : 'Upload Certificate'}
                </button>

              </div>

            </div>

            {showCertificateSummary && (

              <div className="certificate-summary-dropdown">

                <h4>
                  Certificate Summary
                </h4>

                <p>
                  {certificateSummary}
                </p>

              </div>
            )}

            <div className="certificate-search-filter-wrapper">

              <div className="certificate-search-box">

                <input
                  type="text"
                  placeholder="Search certificates..."
                  value={certificateSearch}
                  onChange={(e) =>
                    setCertificateSearch(e.target.value)
                  }
                  onFocus={() =>
                    setShowCertificateFilters(true)
                  }
                />

              </div>

              <button
                type="button"
                className="certificate-filter-toggle"
                onClick={() =>
                  setShowCertificateFilters(
                    !showCertificateFilters
                  )
                }
              >
                <FiFilter />
              </button>

            </div>

            {showCertificateFilters && (

              <div className="certificate-filter-dropdown">

                <button
                  type="button"
                  className={
                    certificateFilter === 'ALL'
                      ? 'certificate-filter-item active'
                      : 'certificate-filter-item'
                  }
                  onClick={() => {

                    setCertificateFilter('ALL');

                    setShowCertificateFilters(false);
                  }}
                >
                  All Certificates
                </button>

                <button
                  type="button"
                  className={
                    certificateFilter === 'EDUCATIONAL'
                      ? 'certificate-filter-item active'
                      : 'certificate-filter-item'
                  }
                  onClick={() => {

                    setCertificateFilter(
                      'EDUCATIONAL'
                    );

                    setShowCertificateFilters(false);
                  }}
                >
                  Educational
                </button>

                <button
                  type="button"
                  className={
                    certificateFilter === 'EXPERIENCE'
                      ? 'certificate-filter-item active'
                      : 'certificate-filter-item'
                  }
                  onClick={() => {

                    setCertificateFilter(
                      'EXPERIENCE'
                    );

                    setShowCertificateFilters(false);
                  }}
                >
                  Experience
                </button>

              </div>
            )}

            {/* ── Upload Form ── */}
            {showCertForm && (
              <form
                className="cert-form-inline"
                onSubmit={handleCertSubmit}
                noValidate
              >

                {certificates.map((cert, index) => (

                  <div
                    key={index}
                    className="multi-cert-card"
                  >


                    <div className="cert-form-grid">

                      <div className="cert-form-field cert-form-field--full">

                        <label>
                          Certificate Name
                          <span className="cert-req">*</span>
                        </label>

                        <input
                          type="text"
                          name="certificateName"
                          placeholder="e.g. B.Tech Degree"
                          value={cert.certificateName}
                          onChange={(e) =>
                            handleCertChange(index, e)
                          }
                        />

                      </div>

                      <div className="cert-form-field">

                        <label>
                          Certificate Type
                          <span className="cert-req">*</span>
                        </label>

                        <select
                          name="certificateType"
                          value={cert.certificateType}
                          onChange={(e) =>
                            handleCertChange(index, e)
                          }
                        >
                          {CERTIFICATE_TYPES.map((t) => (
                            <option
                              key={t.value}
                              value={t.value}
                            >
                              {t.label}
                            </option>
                          ))}
                        </select>

                      </div>

                      <div className="cert-form-field">

                        <label>
                          Issuing Authority
                        </label>

                        <input
                          type="text"
                          name="issuingAuthority"
                          placeholder="e.g. JNTU Hyderabad"
                          value={cert.issuingAuthority}
                          onChange={(e) =>
                            handleCertChange(index, e)
                          }
                        />

                      </div>

                      <div className="cert-form-field">

                        <label>
                          Issue Date
                        </label>

                        <input
                          type="date"
                          name="issueDate"
                          value={cert.issueDate}
                          onChange={(e) =>
                            handleCertChange(index, e)
                          }
                        />

                      </div>

                      <div className="cert-form-field">

                        <label>
                          Expiry Date
                        </label>

                        <input
                          type="date"
                          name="expiryDate"
                          value={cert.expiryDate}
                          onChange={(e) =>
                            handleCertChange(index, e)
                          }
                        />

                      </div>

                      <div className="cert-form-field cert-form-field--full">

                        <label>
                          Remarks
                        </label>

                        <textarea
                          name="remarks"
                          rows={2}
                          placeholder="Additional notes..."
                          value={cert.remarks}
                          onChange={(e) =>
                            handleCertChange(index, e)
                          }
                        />

                      </div>

                      {/* File picker */}

                      <div className="cert-form-field cert-form-field--full">

                        <label>
                          Attach File
                        </label>

                        <div className="cert-file-row">

                          <label className="cert-file-pick">

                            {cert.file
                              ? cert.file.name
                              : 'Choose file (PDF, JPG, PNG)'}

                            <input
                              type="file"
                              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                              style={{ display: 'none' }}
                              onChange={(e) =>
                                handleCertFileChange(index, e)
                              }
                            />

                          </label>

                          {cert.file && (

                            <button
                              type="button"
                              className="cert-file-clear"
                              onClick={() => {

                                const updated = [...certificates];

                                updated[index].file = null;

                                setCertificates(updated);
                              }}
                            >
                              <FiX size={13} />
                            </button>
                          )}

                        </div>

                      </div>

                    </div>

                  </div>
                ))}

                <button
                  type="button"
                  className="add-more-btn"
                  onClick={handleAddMore}
                >
                  + Add More
                </button>

                <div className="cert-form-actions">

                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => {

                      if (certificates.length === 1) {

                        setShowCertForm(false);

                        setCertificates([
                          {
                            ...EMPTY_CERT,
                            file: null,
                          }
                        ]);

                      } else {

                        const updated =
                          certificates.slice(0, -1);

                        setCertificates(updated);
                      }
                    }}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="save-btn"
                    disabled={certSubmitting}
                  >
                    {certSubmitting
                      ? 'Uploading…'
                      : 'Upload'}
                  </button>

                </div>

              </form>
            )}

            {/* ── Documents list ── */}



            <div className="documents-container">
              {filteredDocuments.length === 0 && <p className="cert-empty">No documents uploaded yet.</p>}
              {filteredDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="document-item"
                >

                  <div className="document-header">

                    <h4>
                      {doc.certificateName}
                    </h4>

                    <div className="document-actions">

                      <button
                        className="download-btn"
                        onClick={() =>
                          handleDownloadCertificate(doc.id)
                        }
                      >
                        <FiDownload />
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          handleDeleteDocument(doc.id)
                        }
                      >
                        <FiTrash2 />
                      </button>

                    </div>

                  </div>

                  <div className="document-details">

                    <p>
                      Type:
                      {' '}
                      {doc.certificateType}
                    </p>

                    <p>
                      Authority:
                      {' '}
                      {doc.issuingAuthority || '-'}
                    </p>

                    <p>
                      Issue Date:
                      {' '}
                      {doc.issueDate || '-'}
                    </p>

                  </div>

                </div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-layout">
      <EmpSidebarTopbar />

      <div className="main-content">
        <div className="employee-profile">
          <h2>Employee Profile</h2>

          <div className="profile-container">
            <div className="profile-left">
              <div className="profile-photo">
                <div className="photo-placeholder">
                  <span>GA</span>
                </div>
              </div>

              <div className="basic-info">
                <h3>{employeeData.name}</h3>
                <p className="position">{employeeData.position}</p>

                <div className="info-item">
                  <label>Email</label>
                  <p>{employeeData.email}</p>
                </div>

                <div className="info-item">
                  <label>Phone</label>
                  <p>{employeeData.phone}</p>
                </div>
              </div>
            </div>

            <div className="profile-right">
              <div className="tabs">
                <button
                  className={`tab-button ${activeTab === 'professional' ? 'active' : ''}`}
                  onClick={() => handleTabChange('professional')}
                >
                  Professional Information
                </button>
                <button
                  className={`tab-button ${activeTab === 'address' ? 'active' : ''}`}
                  onClick={() => handleTabChange('address')}
                >
                  Home Address
                </button>
                <button
                  className={`tab-button ${activeTab === 'tax' ? 'active' : ''}`}
                  onClick={() => handleTabChange('tax')}
                >
                  Tax Information
                </button>
                <button
                  className={`tab-button ${activeTab === 'job' ? 'active' : ''}`}
                  onClick={() => handleTabChange('job')}
                >
                  Job Information
                </button>
                <button
                  className={`tab-button ${activeTab === 'salary' ? 'active' : ''}`}
                  onClick={() => handleTabChange('salary')}
                >
                  Salary Information
                </button>
                <button
                  className={`tab-button ${activeTab === 'payslips' ? 'active' : ''}`}
                  onClick={() => handleTabChange('payslips')}
                >
                  Payslips
                </button>
                <button
                  className={`tab-button ${activeTab === 'documents' ? 'active' : ''}`}
                  onClick={() => handleTabChange('documents')}
                >
                  Documents
                </button>
              </div>

              <div className="tab-content-container">
                {renderTabContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;