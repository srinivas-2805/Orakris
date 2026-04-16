import React, { useState } from 'react';
import { FiEdit, FiSave, FiX, FiPlus, FiUpload, FiTrash2 } from 'react-icons/fi';
import EmpSidebarTopbar from './EmpSidebarTopbar';
import './EmployeeProfile.css';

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
  const [documents, setDocuments] = useState([
    {
      id: 1,
      name: "Employment Contract",
      uploadDate: "15 March 2023",
      type: "PDF"
    },
    {
      id: 2,
      name: "Employee Handbook",
      uploadDate: "20 March 2023",
      type: "PDF"
    },
    {
      id: 3,
      name: "Training Certificate",
      uploadDate: "10 May 2023",
      type: "PDF"
    }
  ]);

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

  const renderTabContent = () => {
    switch(activeTab) {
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
            <div className="tab-header">
              <h3>Documents</h3>
              {!editMode.documents ? (
                <button className="edit-btn" onClick={() => handleEditToggle('documents')}>
                  <FiPlus /> Add Document
                </button>
              ) : (
                <div className="edit-actions">
                  <button className="save-btn" onClick={() => handleSave('documents')}>
                    <FiSave /> Save
                  </button>
                  <button className="cancel-btn" onClick={() => handleEditToggle('documents')}>
                    <FiX /> Cancel
                  </button>
                </div>
              )}
            </div>
            
            {editMode.documents && (
              <div className="upload-section">
                <div className="file-upload">
                  <input 
                    type="file" 
                    id="file-upload" 
                    onChange={handleFileUpload}
                    style={{ display: 'none' }}
                  />
                  <label htmlFor="file-upload" className="upload-btn-label">
                    <FiUpload /> Choose File
                  </label>
                </div>
              </div>
            )}
            
            <div className="documents-container">
              {documents.map(doc => (
                <div key={doc.id} className="document-item">
                  <div className="document-header">
                    <h4>{doc.name}</h4>
                    {editMode.documents && (
                      <button 
                        className="delete-btn" 
                        onClick={() => handleDeleteDocument(doc.id)}
                      >
                        <FiTrash2 />
                      </button>
                    )}
                  </div>
                  <div className="document-details">
                    <p>Uploaded: {doc.uploadDate}</p>
                    <p>Type: {doc.type}</p>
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