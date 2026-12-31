import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  FiSearch, FiFilter, FiChevronDown, FiMoreHorizontal,
  FiTrash2, FiEye, FiCheckSquare, FiSquare,
  FiArrowUp, FiArrowRight, FiArrowDown, FiAlertCircle,
  FiRefreshCw, FiX, FiLayers
} from 'react-icons/fi';
import EmpSidebarTopbar from './EmpSidebarTopbar';
import TaskDetailsPanel from '../TaskDetailsPanel';
import './TasksView.css';

const api = axios.create({ baseURL: process.env.REACT_APP_BASE_URL });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const STATUS_META = {
  NOT_STARTED: { label: 'Not Started', color: '#374151', bg: '#f3f4f6', border: '#d1d5db' },
  CREATED: { label: 'Created', color: '#0369a1', bg: '#e0f2fe', border: '#7dd3fc' },
  IN_PROGRESS: { label: 'In Progress', color: '#1d4ed8', bg: '#dbeafe', border: '#93c5fd' },
  OVERDUE: { label: 'Overdue', color: '#b45309', bg: '#fef3c7', border: '#fcd34d' },
  COMPLETED: { label: 'Completed', color: '#065f46', bg: '#d1fae5', border: '#6ee7b7' },
};

const PRIORITY_META = {
  HIGHEST: { label: 'Highest', color: '#dc2626', Icon: FiArrowUp },
  HIGH: { label: 'High', color: '#ea580c', Icon: FiArrowUp },
  MEDIUM: { label: 'Medium', color: '#d97706', Icon: FiArrowRight },
  LOW: { label: 'Low', color: '#2563eb', Icon: FiArrowDown },
  LOWEST: { label: 'Lowest', color: '#64748b', Icon: FiArrowDown },
};

const AVATAR_COLORS = ['#6366f1', '#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#14b8a6', '#f97316'];

function Avatar({ name, size = 26 }) {
  const idx = name ? name.charCodeAt(0) % AVATAR_COLORS.length : 0;
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', background: AVATAR_COLORS[idx],
      color: '#fff', fontWeight: 700, fontSize: size * 0.38,
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
    }}>{name ? name.slice(0, 2).toUpperCase() : '?'}</div>
  );
}

function FixedDropdown({ anchorRef, open, children, minWidth = 130 }) {
  const [pos, setPos] = useState({ top: 0, right: 0 });

  useEffect(() => {
    if (open && anchorRef.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      setPos({ top: rect.bottom + 4, right: window.innerWidth - rect.right });
    }
  }, [open, anchorRef]);

  if (!open) return null;

  return (
    <div
      className="tv-fixed-dropdown"
      style={{ top: pos.top, right: pos.right, minWidth }}
    >
      {children}
    </div>
  );
}

function PriorityDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const wrapRef = useRef(null);
  const pm = PRIORITY_META[value] || PRIORITY_META.MEDIUM;

  useEffect(() => {
    const h = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target) &&
        !btnRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <button ref={btnRef} className="tv-pri-btn"
        onClick={(e) => { e.stopPropagation(); setOpen(o => !o); }}>
        <pm.Icon size={12} style={{ color: pm.color }} />
        <span style={{ color: pm.color }}>{pm.label}</span>
        <FiChevronDown size={10} className={`tv-chevron ${open ? 'open' : ''}`} />
      </button>
      <FixedDropdown anchorRef={btnRef} open={open} minWidth={130}>
        {Object.entries(PRIORITY_META).map(([k, v]) => (
          <button key={k} className={`tv-dd-item ${value === k ? 'active' : ''}`}
            onClick={(e) => { e.stopPropagation(); onChange(k); setOpen(false); }}>
            <v.Icon size={12} style={{ color: v.color }} />
            <span>{v.label}</span>
          </button>
        ))}
      </FixedDropdown>
    </div>
  );
}

function RowMenu({ task, onView, onViewTask, onDelete, userRole }) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const h = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target) &&
        !btnRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <button ref={btnRef} className="tv-row-menu-btn"
        onClick={(e) => { e.stopPropagation(); setOpen(o => !o); }}>
        <FiMoreHorizontal size={15} />
      </button>
      <FixedDropdown anchorRef={btnRef} open={open} minWidth={170}>
        <button className="tv-dd-item" onClick={() => { onViewTask(task); setOpen(false); }}>
          <FiEye size={13} /> View task details
        </button>
        <button className="tv-dd-item" onClick={() => { onView(task); setOpen(false); }}>
          <FiLayers size={13} /> View project
        </button>
        {(userRole === 'ADMIN' || userRole === 'SUPERADMIN') && (
          <>
            <div className="tv-dd-divider" />
            <button className="tv-dd-item danger" onClick={() => { onDelete(task); setOpen(false); }}>
              <FiTrash2 size={13} /> Delete
            </button>
          </>
        )}
      </FixedDropdown>
    </div>
  );
}

export default function TasksView() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(new Set());
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorities, setPriorities] = useState({});
  const [showFilter, setShowFilter] = useState(false);
  const [selectedTaskForPanel, setSelectedTaskForPanel] = useState(null);
  const currentUser = localStorage.getItem('username') || 'user';
  const userRole = localStorage.getItem('role') || 'USER';
  const [page, setPage] = useState(1);
  const PER_PAGE = 25;

  const fetchTasks = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const r = await api.get('/project/task/getMyTasks');
      setTasks(r.data);
    } catch { setError('Failed to load tasks.'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

  const updateStatus = async (task, newStatus) => {
    try {
      await api.post('/project/task/create', {
        taskId: task.taskId, title: task.title, description: task.description,
        taskStatus: newStatus, deadLine: task.deadLine || null,
        projectId: task.projectId, username: task.username
      });
      setTasks(prev => prev.map(t => t.taskId === task.taskId ? { ...t, taskStatus: newStatus } : t));
    } catch { }
  };

  const deleteTask = async (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      await api.delete(`/project/task/${task.taskId}`);
      setTasks(prev => prev.filter(t => t.taskId !== task.taskId));
    } catch { alert('Cannot delete — task may have subtasks.'); }
  };

  const filtered = tasks.filter(t => {
    const matchSearch = t.title?.toLowerCase().includes(search.toLowerCase()) ||
      t.username?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'ALL' || t.taskStatus === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const allSelected = paginated.length > 0 && paginated.every(t => selected.has(t.taskId));
  const toggleAll = () => {
    if (allSelected) setSelected(p => { const n = new Set(p); paginated.forEach(t => n.delete(t.taskId)); return n; });
    else setSelected(p => { const n = new Set(p); paginated.forEach(t => n.add(t.taskId)); return n; });
  };
  const toggleRow = (id) => setSelected(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const counts = {};
  Object.keys(STATUS_META).forEach(k => { counts[k] = tasks.filter(t => t.taskStatus === k).length; });

  return (
    <div className="dashboard-layout">
      <EmpSidebarTopbar />
      <div className="tv-main">

        {/* Header */}
        <div className="tv-page-header">
          <div>
            <h1 className="tv-page-title">My Tasks</h1>
            <p className="tv-page-sub">{tasks.length} tasks assigned to you</p>
          </div>
          <button className="tv-refresh-btn" onClick={fetchTasks}>
            <FiRefreshCw size={14} className={loading ? 'tv-spin' : ''} />
          </button>
        </div>

        {/* Stats */}
        <div className="tv-stats">
          {Object.entries(STATUS_META).map(([k, v]) => (
            <button key={k}
              className={`tv-stat-card ${statusFilter === k ? 'active' : ''}`}
              style={{ '--accent': v.color, '--accent-bg': v.bg }}
              onClick={() => { setStatusFilter(statusFilter === k ? 'ALL' : k); setPage(1); }}>
              <span className="tv-stat-num">{counts[k] || 0}</span>
              <span className="tv-stat-label">{v.label}</span>
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className="tv-toolbar">
          <div className="tv-search-wrap">
            <FiSearch size={13} className="tv-search-icon" />
            <input className="tv-search" placeholder="Search work…"
              value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
            {search && <FiX size={12} className="tv-search-clear" onClick={() => setSearch('')} />}
          </div>
          <button className={`tv-filter-btn ${showFilter ? 'active' : ''}`}
            onClick={() => setShowFilter(o => !o)}>
            <FiFilter size={13} /> Filter
            {statusFilter !== 'ALL' && <span className="tv-filter-badge">1</span>}
          </button>
          {selected.size > 0 && (
            <div className="tv-bulk-bar">
              <span>{selected.size} selected</span>
              <button onClick={() => setSelected(new Set())}>Clear</button>
            </div>
          )}
          <span className="tv-count-right">{filtered.length} of {tasks.length}</span>
        </div>

        {showFilter && (
          <div className="tv-filter-bar">
            <span className="tv-filter-label">STATUS:</span>
            {['ALL', ...Object.keys(STATUS_META)].map(k => (
              <button key={k} className={`tv-filter-chip ${statusFilter === k ? 'active' : ''}`}
                onClick={() => { setStatusFilter(k); setPage(1); }}>
                {k === 'ALL' ? 'All' : STATUS_META[k].label}
              </button>
            ))}
            {statusFilter !== 'ALL' && (
              <button className="tv-filter-clear" onClick={() => setStatusFilter('ALL')}>
                <FiX size={11} /> Clear
              </button>
            )}
          </div>
        )}

        {error && <div className="tv-error"><FiAlertCircle size={14} /> {error}</div>}

        {/* Table — overflow visible so dropdowns escape */}
        <div className="tv-table-wrap">
          <table className="tv-table">
            <thead>
              <tr>
                <th className="tv-th-check">
                  <button className="tv-checkbox" onClick={toggleAll}>
                    {allSelected ? <FiCheckSquare size={14} color="#2563eb" /> : <FiSquare size={14} />}
                  </button>
                </th>
                <th className="tv-th-work">Work</th>
                <th className="tv-th-assignee">Assignee</th>
                <th className="tv-th-project">Project</th>
                <th className="tv-th-priority">Priority</th>
                <th className="tv-th-status">Status</th>
                <th className="tv-th-due">Due date</th>
                <th className="tv-th-actions"></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={8}><div className="tv-loading">Loading tasks…</div></td></tr>
              ) : paginated.length === 0 ? (
                <tr><td colSpan={8}>
                  <div className="tv-empty">
                    <FiCheckSquare size={38} />
                    <p>{search ? `No tasks match "${search}"` : 'No tasks found.'}</p>
                  </div>
                </td></tr>
              ) : (
                paginated.map(task => {
                  const sm = STATUS_META[task.taskStatus] || STATUS_META.NOT_STARTED;
                  const pri = priorities[task.taskId] || 'MEDIUM';
                  const isChecked = selected.has(task.taskId);
                  const overdue = task.deadLine && new Date(task.deadLine) < new Date() && task.taskStatus !== 'COMPLETED';

                  return (
                    <tr key={task.taskId} className={`tv-row ${isChecked ? 'checked' : ''}`}>
                      <td className="tv-td-check">
                        <button className="tv-checkbox" onClick={() => toggleRow(task.taskId)}>
                          {isChecked ? <FiCheckSquare size={14} color="#2563eb" /> : <FiSquare size={14} />}
                        </button>
                      </td>
                      <td className="tv-td-work">
                        <div className="tv-task-id">TASK-{task.taskId}</div>
                        <div className="tv-task-title"
                          onClick={() => setSelectedTaskForPanel(task)}>
                          {task.title}
                        </div>
                        {task.description && <div className="tv-task-subdesc">{task.description}</div>}
                      </td>
                      <td className="tv-td-assignee">
                        <div className="tv-assignee-cell">
                          <Avatar name={task.username} size={24} />
                          <span>{task.username}</span>
                        </div>
                      </td>
                      <td className="tv-td-project">
                        <span className="tv-proj-chip"
                          onClick={() => navigate(`/ProjectDetails/${task.projectId}`)}>
                          <FiLayers size={10} /> P-{task.projectId}
                        </span>
                      </td>
                      <td className="tv-td-priority">
                        <PriorityDropdown value={pri}
                          onChange={v => setPriorities(p => ({ ...p, [task.taskId]: v }))} />
                      </td>
                      <td className="tv-td-status">
                        {(userRole === 'ADMIN' || userRole === 'SUPERADMIN') ? (
                          <div className="tv-status-wrap">
                            <select className="tv-status-select" value={task.taskStatus}
                              style={{ color: sm.color, background: sm.bg, borderColor: sm.border }}
                              onChange={e => updateStatus(task, e.target.value)}>
                              {Object.entries(STATUS_META).map(([k, v]) => (
                                <option key={k} value={k}>{v.label}</option>
                              ))}
                            </select>
                            <FiChevronDown size={10} className="tv-status-arrow" style={{ color: sm.color }} />
                          </div>
                        ) : (
                          <div className="tv-status-wrap" style={{ cursor: 'default' }}>
                            <div className="tv-status-select" style={{ color: sm.color, background: sm.bg, borderColor: sm.border, cursor: 'default' }}>
                              {sm.label}
                            </div>
                          </div>
                        )}
                      </td>
                      <td className="tv-td-due">
                        {task.deadLine
                          ? <span className={`tv-due-val ${overdue ? 'overdue' : ''}`}>{fmt(task.deadLine)}</span>
                          : <span className="tv-due-none">None</span>}
                      </td>
                      <td className="tv-td-actions">
                        <RowMenu task={task}
                          onView={t => navigate(`/ProjectDetails/${t.projectId}`)}
                          onViewTask={t => setSelectedTaskForPanel(t)}
                          onDelete={deleteTask}
                          userRole={userRole} />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="tv-pagination">
            <span className="tv-pag-info">{(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}</span>
            <div className="tv-pag-pages">
              <button className="tv-pag-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</button>
              {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                const p = totalPages <= 7 ? i + 1 : page <= 4 ? i + 1 : page >= totalPages - 3 ? totalPages - 6 + i : page - 3 + i;
                return <button key={p} className={`tv-pag-btn ${page === p ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>;
              })}
              <button className="tv-pag-btn" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>›</button>
            </div>
          </div>
        )}
        <div className="tv-footer">{filtered.length} of {tasks.length} tasks shown</div>

        {/* Task Details Panel */}
        {selectedTaskForPanel && (
          <TaskDetailsPanel
            task={selectedTaskForPanel}
            onClose={() => setSelectedTaskForPanel(null)}
            currentUser={currentUser}
          />
        )}
      </div>
    </div>
  );
}