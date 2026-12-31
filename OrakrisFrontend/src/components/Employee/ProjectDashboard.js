import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  FiFolder, FiCalendar, FiDollarSign, FiAlertCircle,
  FiSearch, FiX, FiArrowRight, FiUser, FiRefreshCw,
  FiCheckCircle, FiClock, FiPauseCircle, FiActivity
} from 'react-icons/fi';
import EmpSidebarTopbar from './EmpSidebarTopbar';
import './ProjectDashboard.css';

const api = axios.create({ baseURL: process.env.REACT_APP_BASE_URL });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const STATUS_META = {
  PLANNING: { label: 'Planning', color: '#d97706', bg: '#fef3c7', dot: '#f59e0b' },
  IN_PROGRESS: { label: 'In Progress', color: '#2563eb', bg: '#dbeafe', dot: '#3b82f6' },
  COMPLETED: { label: 'Completed', color: '#059669', bg: '#d1fae5', dot: '#10b981' },
  ON_HOLD: { label: 'On Hold', color: '#ea580c', bg: '#ffedd5', dot: '#f97316' },
  CANCELLED: { label: 'Cancelled', color: '#dc2626', bg: '#fee2e2', dot: '#ef4444' },
};

const ProjectDashboard = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem('username') || 'User';
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const fetchProjects = async () => {
    setLoading(true); setError('');
    try {
      const res = await api.get('/project/getAllProjects');
      setProjects(res.data);
    } catch { setError('Failed to load projects.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProjects(); }, []);

  const filtered = projects.filter(p => {
    const matchSearch =
      p.projectName?.toLowerCase().includes(search.toLowerCase()) ||
      p.projectCode?.toLowerCase().includes(search.toLowerCase()) ||
      p.clientName?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'ALL' || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = {
    total: projects.length,
    inProgress: projects.filter(p => p.status === 'IN_PROGRESS').length,
    completed: projects.filter(p => p.status === 'COMPLETED').length,
    planning: projects.filter(p => p.status === 'PLANNING').length,
  };

  const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : null;
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  const isOverdue = (d) => d && new Date(d) < new Date();

  return (
    <div className="dashboard-layout">
      <EmpSidebarTopbar />
      <div className="epd-main">

        {/* ── Greeting ── */}
        <div className="epd-greeting-bar">
          <div>
            <h1 className="epd-greeting">Hello {username}!</h1>
            <p className="epd-date">{today}</p>
          </div>
          <button className="epd-refresh-btn" onClick={fetchProjects} title="Refresh">
            <FiRefreshCw size={14} className={loading ? 'epd-spin' : ''} />
          </button>
        </div>

        {/* ── Stats ── */}
        <div className="epd-stats-section">
          <h2 className="epd-section-title">My Projects</h2>
          <div className="epd-stats-grid">
            {[
              { num: stats.total, label: 'Total Projects', color: '#1a2a6c', accent: '#dbeafe', Icon: FiFolder },
              { num: stats.inProgress, label: 'In Progress', color: '#2563eb', accent: '#dbeafe', Icon: FiActivity },
              { num: stats.completed, label: 'Completed', color: '#059669', accent: '#d1fae5', Icon: FiCheckCircle },
              { num: stats.planning, label: 'Planning', color: '#d97706', accent: '#fef3c7', Icon: FiClock },
            ].map((s, i) => (
              <div key={i} className="epd-stat-card" style={{ '--accent': s.color, '--accent-bg': s.accent }}>
                <div className="epd-stat-icon-wrap"><s.Icon size={18} /></div>
                <div>
                  <div className="epd-stat-num">{s.num}</div>
                  <div className="epd-stat-label">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Projects section ── */}
        <div className="epd-projects-section">
          <div className="epd-projects-header">
            <h3 className="epd-projects-title">Projects</h3>
            <div className="epd-projects-controls">
              <div className="epd-search-wrap">
                <FiSearch size={13} className="epd-search-icon" />
                <input className="epd-search" placeholder="Search projects…"
                  value={search} onChange={e => setSearch(e.target.value)} />
                {search && <FiX size={12} className="epd-search-clear" onClick={() => setSearch('')} />}
              </div>
            </div>
          </div>

          {/* Status filter pills */}
          <div className="epd-filter-pills">
            {['ALL', ...Object.keys(STATUS_META)].map(k => (
              <button key={k}
                className={`epd-pill ${statusFilter === k ? 'active' : ''}`}
                style={statusFilter === k && k !== 'ALL' ? { background: STATUS_META[k].bg, color: STATUS_META[k].color, borderColor: STATUS_META[k].color } : {}}
                onClick={() => setStatusFilter(k)}>
                {k === 'ALL' ? 'All' : STATUS_META[k].label}
              </button>
            ))}
          </div>

          {error && <div className="epd-error"><FiAlertCircle size={14} /> {error}</div>}

          {loading ? (
            <div className="epd-loading">Loading projects…</div>
          ) : filtered.length === 0 ? (
            <div className="epd-empty">
              <FiFolder size={40} />
              <p>{search ? 'No projects match your search.' : 'No projects assigned to you yet.'}</p>
            </div>
          ) : (
            <div className="epd-grid">
              {filtered.map(project => {
                const sm = STATUS_META[project.status] || STATUS_META.PLANNING;
                const overdue = isOverdue(project.endDate) && project.status !== 'COMPLETED';
                return (
                  <div key={project.id} className="epd-card"
                    onClick={() => navigate(`/ProjectDetails/${project.id}`)}>
                    {/* Card header */}
                    <div className="epd-card-top">
                      <div className="epd-card-icon">
                        <FiFolder size={18} />
                      </div>
                      <span className="epd-card-status"
                        style={{ color: sm.color, background: sm.bg }}>
                        {sm.label}
                      </span>
                    </div>

                    {/* Name + code */}
                    <div className="epd-card-name">{project.projectName}</div>
                    <div className="epd-card-code">{project.projectCode}</div>

                    {/* Details */}
                    <div className="epd-card-details">
                      {project.clientName && (
                        <div className="epd-detail-row">
                          <span className="epd-detail-key">CLIENT</span>
                          <span className="epd-detail-val">{project.clientName}</span>
                        </div>
                      )}
                      {project.projectManagerId && (
                        <div className="epd-detail-row">
                          <span className="epd-detail-key">MANAGER</span>
                          <span className="epd-detail-val">{project.projectManagerId}</span>
                        </div>
                      )}
                      {project.endDate && (
                        <div className="epd-detail-row">
                          <span className="epd-detail-key"><FiCalendar size={10} /> DUE</span>
                          <span className={`epd-detail-val ${overdue ? 'overdue' : ''}`}>
                            {fmt(project.endDate)}
                          </span>
                        </div>
                      )}
                      {project.budget && (
                        <div className="epd-detail-row">
                          <span className="epd-detail-key"><FiDollarSign size={10} /> BUDGET</span>
                          <span className="epd-detail-val">₹{Number(project.budget).toLocaleString()}</span>
                        </div>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="epd-card-footer">
                      <span className="epd-view-link">
                        View Details <FiArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDashboard;