import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      console.log('Making API call to:', `${process.env.REACT_APP_BASE_URL}/api/auth/signin`);
      console.log('Request data:', { username: formData.username, password: formData.password });
      
      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/api/auth/signin`,
        {
          username: formData.username,
          password: formData.password
        }
      );

      console.log('Response:', response);
      console.log('Response data:', response.data);
      console.log('Response status:', response.status);

      // Check if response is successful
      if (response.status === 200 && response.data) {
        const { token, type, username, role } = response.data;
        
        console.log('Extracted data:', { token, type, username, role });
        
        // Store authentication data in localStorage
        localStorage.setItem('authToken', token);
        localStorage.setItem('tokenType', type);
        localStorage.setItem('username', username);
        localStorage.setItem('role', role); // Changed from 'userRole' to 'role'

        console.log('Stored in localStorage, checking role for navigation...');
        
        // Role-based navigation
        if (role === 'ADMIN') {
          console.log('Admin role detected, navigating to HR Dashboard');
          navigate('/HrDashboard');
        } else if (role === 'USER') {
          console.log('User role detected, navigating to Employee Dashboard');
          navigate('/EmpDashboard'); // Changed from '/Employee/EmpDashboard' to '/EmpDashboard'
        } else {
          console.log('Unknown role, defaulting to Employee Dashboard');
          navigate('/EmpDashboard');
        }
      } else {
        setError('Login failed. Invalid response from server.');
      }
      
    } catch (error) {
      console.error('Login error:', error);
      console.error('Error response:', error.response);
      setError(error.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="logo-container">
          <img 
            src="https://orakris.com/assets/orakrislogonav.png" 
            alt="Orakris Logo" 
            className="logo"
          />
        </div>
        {/* <h1 className="company-name">ORAKRIS</h1> */}
        <p className="tagline">Secure Access for Orakris Team</p>
      </div>
      
      <div className="login-right">
        <div className="login-form-container">
          <h2 className="form-title">Log in</h2>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <div className="input-with-icon">
                <span className="icon user-icon"></span>
                <input 
                  type="text" 
                  name="username"
                  placeholder="Employee ID or Email" 
                  value={formData.username}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            
            <div className="form-group">
              <div className="input-with-icon">
                <span className="icon lock-icon"></span>
                <input 
                  type={showPassword ? "text" : "password"} 
                  name="password"
                  placeholder="Password" 
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
                <button 
                  type="button" 
                  className="password-toggle"
                  onClick={togglePasswordVisibility}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>
            
            <button type="submit" className="login-button" disabled={loading}>
              {loading ? 'Logging in...' : 'Log in'}
            </button>
          </form>
          
          <div className="help-text">
            <p>Need Help? Contact IT</p>
          </div>
          
          <div className="copyright">
            <p>Copyright © 2023 Orakris. All rights Reserved</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;