import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './components/Login';
import HrDashboard from './components/HrDashboard';
import EmpDashboard from './components/Employee/EmpDashboard';
import EmpLeaveManagement from './components/Employee/EmpLeaveManagement';
import TasksView from './components/Employee/TasksView';
import ProjectDashboard from './components/Employee/ProjectDashboard';
import EmployeeProfile from './components/Employee/EmployeeProfile';
import HrLeaveApprovals from './components/HrLeaveApprovals';
import HrAllLeaves from './components/HrAllLeaves';
import HrTeams from './components/HrTeams';
import ProfilePage from './components/ProfilePage';
import CertificateUpload from './components/Employee/CertificateUpload';
import ViewEmployeeProfile from './components/ViewEmployeeProfile';
import HrProjectManagement from './components/HrProjectManagement';
import ProjectDetails from './components/Employee/ProjectDetails';
import HrProductDetail from './components/HrProductDetail';
import HrTasksView from './components/HrTasksView';
import HiringDashboard from './pages/hr/HiringDashboard';
import JobPosting from './pages/hr/JobPosting';
import Applicants from './pages/hr/Applicants';
import Interviews from './pages/hr/Interviews';
import Offers from './pages/hr/Offers';
import Onboarding from './pages/hr/Onboarding';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('authToken');
  console.log('ProtectedRoute - isAuthenticated:', !!isAuthenticated);
  console.log('ProtectedRoute - authToken:', isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" />;
};

// Role-based redirect component
const RoleBasedRedirect = () => {
  const userRole = localStorage.getItem('role');
  const isAuthenticated = localStorage.getItem('authToken');

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (userRole === 'ADMIN') {
    return <Navigate to="/HrDashboard" />;
  } else if (userRole === 'USER') {
    return <Navigate to="/EmpDashboard" />;
  }
};

function App() {


  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/HrDashboard"
            element={
              <ProtectedRoute>
                <HrDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hr/leave-approvals"
            element={
              <ProtectedRoute>
                <HrLeaveApprovals />
              </ProtectedRoute>
            }
          />

          <Route
            path="/hr/all-leaves"
            element={
              <ProtectedRoute>
                <HrAllLeaves />
              </ProtectedRoute>
            }
          />

          <Route

            path="/hr/employee/:id"
            element={
              <ProtectedRoute>
                <ViewEmployeeProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hr/teams"
            element={
              <ProtectedRoute>
                <HrTeams />
              </ProtectedRoute>
            }
          />
          <Route
  path="/hr/hiring-dashboard"
  element={
    <ProtectedRoute>
      <HiringDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/hr/job-postings"
  element={
    <ProtectedRoute>
      <JobPosting />
    </ProtectedRoute>
  }
/>

<Route
  path="/hr/applicants"
  element={
    <ProtectedRoute>
      <Applicants />
    </ProtectedRoute>
  }
/>

<Route
  path="/hr/interviews"
  element={
    <ProtectedRoute>
      <Interviews />
    </ProtectedRoute>
  }
/>

<Route
  path="/hr/offers"
  element={
    <ProtectedRoute>
      <Offers />
    </ProtectedRoute>
  }
/>

<Route
  path="/hr/onboarding"
  element={
    <ProtectedRoute>
      <Onboarding />
    </ProtectedRoute>
  }
/>
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/EmpDashboard"
            element={
              <ProtectedRoute>
                <EmpDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/certificate"
            element={
              <ProtectedRoute>
                <CertificateUpload />
              </ProtectedRoute>
            }
          />

          <Route path="/" element={<RoleBasedRedirect />} />
          <Route
            path="/EmpLeaveManagement"
            element={
              <ProtectedRoute>
                <EmpLeaveManagement />
              </ProtectedRoute>
            }
          />
          <Route path="/TasksView" element={<TasksView />} />
          <Route path="/ProjectDashboard" element={<ProjectDashboard />} />
          <Route path="/ProjectDetails/:projectId" element={<ProtectedRoute><ProjectDetails /></ProtectedRoute>} />
          <Route path="/EmployeeProfile" element={<EmployeeProfile />} />
          <Route
            path="/hr/projects"
            element={
              <ProtectedRoute>
                <HrProjectManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hr/products/:productId"
            element={
              <ProtectedRoute>
                <HrProductDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hr/tasks"
            element={
              <ProtectedRoute>
                <HrTasksView />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;