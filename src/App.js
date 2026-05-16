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
            path="/hr/teams"
            element={
              <ProtectedRoute>
                <HrTeams />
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
          <Route path="/EmployeeProfile" element={<EmployeeProfile />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;