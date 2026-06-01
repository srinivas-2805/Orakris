import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    FiSearch, FiPlus, FiChevronDown, FiMoreHorizontal,
    FiEdit2, FiTrash2, FiEye, FiCheckSquare, FiSquare,
    FiArrowUp, FiArrowRight, FiArrowDown, FiAlertCircle,
    FiRefreshCw, FiX, FiUser, FiLayers, FiCheck,
    FiCalendar, FiFolder, FiFilter, FiUsers
} from 'react-icons/fi';
import HrSidebar from './HrSidebar';
import TaskDetailsPanel from './TaskDetailsPanel';
import './HrTasksView.css';

const api = axios.create({ baseURL: process.env.REACT_APP_BASE_URL });
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

const STATUS_META = {
    CREATED: { label: 'Created', color: '#374151', bg: '#f3f4f6', border: '#d1d5db', dot: '#9ca3af' },
    NOT_STARTED: { label: 'Not Started', color: '#d97706', bg: '#fef3c7', border: '#fde68a', dot: '#f59e0b' },
    IN_PROGRESS: { label: 'In Progress', color: '#1d4ed8', bg: '#dbeafe', border: '#93c5fd', dot: '#3b82f6' },
    COMPLETED: { label: 'Completed', color: '#065f46', bg: '#d1fae5', border: '#6ee7b7', dot: '#10b981' },
    OVERDUE: { label: 'Overdue', color: '#dc2626', bg: '#fee2e2', border: '#fecaca', dot: '#ef4444' },
};

const PRIORITY_META = {
    HIGHEST: { label: 'Highest', color: '#dc2626', Icon: FiArrowUp },
    HIGH: { label: 'High', color: '#ea580c', Icon: FiArrowUp },
    MEDIUM: { label: 'Medium', color: '#d97706', Icon: FiArrowRight },
    LOW: { label: 'Low', color: '#2563eb', Icon: FiArrowDown },
    LOWEST: { label: 'Lowest', color: '#64748b', Icon: FiArrowDown },
};

const PROJECT_COLORS = [
    { bg: '#eff6ff', accent: '#3b82f6', border: '#bfdbfe', light: '#dbeafe' },
    { bg: '#fdf4ff', accent: '#a855f7', border: '#e9d5ff', light: '#f3e8ff' },
    { bg: '#fff7ed', accent: '#f97316', border: '#fed7aa', light: '#ffedd5' },
    { bg: '#f0fdf4', accent: '#22c55e', border: '#bbf7d0', light: '#dcfce7' },
    { bg: '#fff1f2', accent: '#f43f5e', border: '#fecdd3', light: '#ffe4e6' },
    { bg: '#f0f9ff', accent: '#0ea5e9', border: '#bae6fd', light: '#e0f2fe' },
    { bg: '#fffbeb', accent: '#f59e0b', border: '#fde68a', light: '#fef3c7' },
    { bg: '#f8fafc', accent: '#6366f1', border: '#c7d2fe', light: '#e0e7ff' },
];

const AVATAR_COLORS = ['#6366f1', '#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#14b8a6', '#f97316'];

const EMPTY_TASK = { title: '', description: '', taskStatus: 'NOT_STARTED', deadLine: null, username: '', projectId: '' };

// ── Helpers ──────────────────────────────────────────────────────────────────
function Avatar({ name, size = 28 }) {
    const idx = name ? name.charCodeAt(0) % AVATAR_COLORS.length : 0;
    return (
        <div style={{
            width: size, height: size, borderRadius: '50%', background: AVATAR_COLORS[idx],
            color: '#fff', fontWeight: 700, fontSize: size * 0.38,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            letterSpacing: '-0.5px'
        }}>
            {name ? name.slice(0, 2).toUpperCase() : '?'}
        </div>
    );
}

function FixedDropdown({ anchorRef, open, children, minWidth = 160 }) {
    const [pos, setPos] = React.useState({ top: 0, right: 0 });
    React.useEffect(() => {
        if (open && anchorRef.current) {
            const rect = anchorRef.current.getBoundingClientRect();
            // Anchor to right edge of button so dropdown opens leftward
            setPos({ top: rect.bottom + 4, right: window.innerWidth - rect.right });
        }
    }, [open, anchorRef]);
    if (!open) return null;
    return (
        <div className="htv2-fixed-dropdown" style={{ top: pos.top, right: pos.right, minWidth }}>
            {children}
        </div>
    );
}

function RowMenu({ task, onView, onEdit, onDelete }) {
    const [open, setOpen] = useState(false);
    const btnRef = useRef(null);
    const wrapRef = useRef(null);

    useEffect(() => {
        const h = (e) => {
            if (wrapRef.current && !wrapRef.current.contains(e.target) &&
                !btnRef.current?.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', h);
        return () => document.removeEventListener('mousedown', h);
    }, []);

    return (
        <div ref={wrapRef} style={{ position: 'relative' }}>
            <button ref={btnRef} className="htv2-row-menu-btn"
                onClick={(e) => { e.stopPropagation(); setOpen(o => !o); }}>
                <FiMoreHorizontal size={14} />
            </button>
            <FixedDropdown anchorRef={btnRef} open={open} minWidth={150}>
                <button className="htv2-dd-item" onClick={(e) => { e.stopPropagation(); onView(task); setOpen(false); }}>
                    <FiEye size={13} /> View details
                </button>
                <button className="htv2-dd-item" onClick={(e) => { e.stopPropagation(); onEdit(task); setOpen(false); }}>
                    <FiEdit2 size={13} /> Edit task
                </button>
                <div className="htv2-dd-divider" />
                <button className="htv2-dd-item danger" onClick={(e) => { e.stopPropagation(); onDelete(task); setOpen(false); }}>
                    <FiTrash2 size={13} /> Delete task
                </button>
            </FixedDropdown>
        </div>
    );
}

function UserPicker({ value, users, onChange }) {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState('');
    const ref = useRef(null);
    useEffect(() => {
        const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
        document.addEventListener('mousedown', h);
        return () => document.removeEventListener('mousedown', h);
    }, []);
    const filtered = users.filter(u =>
        u.username?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase())
    );
    return (
        <div className="htv2-userpick" ref={ref}>
            <div className="htv2-userpick-trigger" onClick={() => setOpen(o => !o)}>
                {value ? <><Avatar name={value} size={20} /><span>{value}</span></> : <span className="htv2-userpick-ph"><FiUser size={12} /> Assign…</span>}
                <FiChevronDown size={11} />
            </div>
            {open && (
                <div className="htv2-userpick-drop">
                    <div className="htv2-userpick-search">
                        <FiSearch size={12} />
                        <input autoFocus value={search} onChange={e => setSearch(e.target.value)} placeholder="Search…" />
                        {search && <FiX size={11} onClick={() => setSearch('')} />}
                    </div>
                    <div className="htv2-userpick-list">
                        {filtered.map(u => (
                            <div key={u.id} className={`htv2-userpick-item ${value === u.username ? 'selected' : ''}`}
                                onClick={() => { onChange(u.username); setOpen(false); setSearch(''); }}>
                                <Avatar name={u.username} size={26} />
                                <div className="htv2-userpick-info">
                                    <span className="htv2-userpick-name">{u.username}</span>
                                    <span className="htv2-userpick-email">{u.email}</span>
                                </div>
                                {value === u.username && <FiCheck size={13} color="#2563eb" />}
                            </div>
                        ))}
                        {filtered.length === 0 && <div className="htv2-userpick-empty">No users found</div>}
                    </div>
                </div>
            )}
        </div>
    );
}

// ── User Row inside a project ─────────────────────────────────────────────────
function UserTaskRow({ username, tasks, onView, onEdit, onDelete, onStatusChange, priorities, onPriorityChange, selected, onToggleRow, statusFilter, search }) {
    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();

    const filtered = tasks.filter(t => {
        const matchSearch = !search || t.title?.toLowerCase().includes(search.toLowerCase());
        const matchStatus = statusFilter === 'ALL' || t.taskStatus === statusFilter;
        return matchSearch && matchStatus;
    });

    if (filtered.length === 0) return null;

    const done = filtered.filter(t => t.taskStatus === 'COMPLETED').length;
    const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : null;

    return (
        <div className="htv2-user-section">
            {/* User header */}
            <div className="htv2-user-header" onClick={() => setCollapsed(c => !c)}>
                <div className="htv2-user-header-left">
                    <span className={`htv2-user-chevron ${collapsed ? 'collapsed' : ''}`}>
                        <FiChevronDown size={12} />
                    </span>
                    <Avatar name={username} size={24} />
                    <span className="htv2-username">{username || 'Unassigned'}</span>
                    <span className="htv2-user-count">{filtered.length} task{filtered.length !== 1 ? 's' : ''}</span>
                </div>
                <div className="htv2-user-header-right">
                    <span className="htv2-user-done">{done}/{filtered.length} done</span>
                </div>
            </div>

            {/* Tasks */}
            {!collapsed && (
                <div className="htv2-user-tasks">
                    {filtered.map(task => {
                        const sm = STATUS_META[task.taskStatus] || STATUS_META.NOT_STARTED;
                        const pri = priorities[task.taskId] || 'MEDIUM';
                        const pm = PRIORITY_META[pri];
                        const isChecked = selected.has(task.taskId);
                        const isOverdue = task.deadLine && new Date(task.deadLine) < new Date() && task.taskStatus !== 'COMPLETED';
                        return (
                            <div key={task.taskId} className={`htv2-task-row ${isChecked ? 'checked' : ''}`}>
                                <div className="htv2-task-row-check">
                                    <button className="htv2-checkbox" onClick={() => onToggleRow(task.taskId)}>
                                        {isChecked
                                            ? <FiCheckSquare size={13} color="#2563eb" />
                                            : <FiSquare size={13} />}
                                    </button>
                                </div>
                                <div className="htv2-task-row-main">
                                    <span className="htv2-tid">TASK-{task.taskId}</span>
                                    <span className="htv2-tname">{task.title}</span>
                                    {task.description && <span className="htv2-tdesc">{task.description}</span>}
                                </div>
                                <div className="htv2-task-row-meta">
                                    <div className="htv2-pri-pill" style={{ color: pm.color }}>
                                        <pm.Icon size={10} />
                                        <span>{pm.label}</span>
                                    </div>
                                    <select
                                        className="htv2-status-select"
                                        value={task.taskStatus}
                                        style={{ color: sm.color, background: sm.bg, borderColor: sm.border }}
                                        onChange={e => onStatusChange(task, e.target.value)}
                                        onClick={e => e.stopPropagation()}
                                    >
                                        {Object.entries(STATUS_META).map(([k, v]) => (
                                            <option key={k} value={k}>{v.label}</option>
                                        ))}
                                    </select>
                                    {task.deadLine
                                        ? <span className={`htv2-due ${isOverdue ? 'overdue' : ''}`}>
                                            <FiCalendar size={10} /> {fmt(task.deadLine)}
                                        </span>
                                        : <span className="htv2-due-none">No due date</span>
                                    }
                                    <RowMenu task={task} onView={onView} onEdit={onEdit} onDelete={onDelete} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

// ── Project Group ─────────────────────────────────────────────────────────────
function ProjectGroup({ project, tasks, colorScheme, onView, onEdit, onDelete, onStatusChange, priorities, onPriorityChange, selected, onToggleRow, search, statusFilter }) {
    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();

    // Group tasks by username
    const tasksByUser = {};
    tasks.forEach(t => {
        const u = t.username || 'Unassigned';
        if (!tasksByUser[u]) tasksByUser[u] = [];
        tasksByUser[u].push(t);
    });

    // Stats
    const counts = { CREATED: 0, NOT_STARTED: 0, IN_PROGRESS: 0, COMPLETED: 0, OVERDUE: 0 };
    tasks.forEach(t => { if (counts[t.taskStatus] !== undefined) counts[t.taskStatus]++; });
    const completionPct = tasks.length > 0 ? Math.round((counts.COMPLETED / tasks.length) * 100) : 0;
    const userCount = Object.keys(tasksByUser).length;

    const visibleBadges = Object.entries(counts).filter(([, v]) => v > 0);

    return (
        <div className="htv2-project-group">
            {/* Group Header */}
            <div className="htv2-group-header" style={{ borderLeftColor: colorScheme.accent }}>
                <div className="htv2-group-header-left">
                    <button className={`htv2-collapse-btn ${collapsed ? 'collapsed' : ''}`}
                        onClick={() => setCollapsed(c => !c)}>
                        <FiChevronDown size={14} />
                    </button>
                    <div className="htv2-group-icon"
                        style={{ background: colorScheme.bg, color: colorScheme.accent, border: `1px solid ${colorScheme.border}` }}>
                        <FiFolder size={13} />
                    </div>
                    <div className="htv2-group-info">
                        <span className="htv2-group-name"
                            onClick={() => project.productId ? navigate(`/hr/products/${project.productId}`) : null}
                            style={!project.productId ? { cursor: 'default', textDecoration: 'none' } : {}}>
                            {project.projectName}
                        </span>
                        <span className="htv2-group-code">{project.projectCode}</span>
                    </div>
                    <div className="htv2-group-badges">
                        {visibleBadges.map(([k, v]) => (
                            <span key={k} className="htv2-group-badge"
                                style={{ color: STATUS_META[k].color, background: STATUS_META[k].bg }}>
                                {v} {STATUS_META[k].label}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="htv2-group-header-right">
                    <span className="htv2-member-count">
                        <FiUsers size={11} /> {userCount} member{userCount !== 1 ? 's' : ''}
                    </span>
                    <div className="htv2-progress-wrap">
                        <div className="htv2-progress-track">
                            <div className="htv2-progress-fill"
                                style={{ width: `${completionPct}%`, background: colorScheme.accent }} />
                        </div>
                        <span className="htv2-progress-pct" style={{ color: colorScheme.accent }}>
                            {completionPct}%
                        </span>
                    </div>
                    <span className="htv2-group-total">{tasks.length} task{tasks.length !== 1 ? 's' : ''}</span>
                </div>
            </div>

            {/* User sections */}
            {!collapsed && (
                <div className="htv2-group-body">
                    {tasks.length === 0 ? (
                        <div className="htv2-group-empty">No tasks in this project yet</div>
                    ) : (
                        Object.entries(tasksByUser).map(([username, userTasks]) => (
                            <UserTaskRow
                                key={username}
                                username={username}
                                tasks={userTasks}
                                onView={onView}
                                onEdit={onEdit}
                                onDelete={onDelete}
                                onStatusChange={onStatusChange}
                                priorities={priorities}
                                onPriorityChange={onPriorityChange}
                                selected={selected}
                                onToggleRow={onToggleRow}
                                search={search}
                                statusFilter={statusFilter}
                            />
                        ))
                    )}
                </div>
            )}
        </div>
    );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function HrTasksView() {
    const navigate = useNavigate();

    const [projects, setProjects] = useState([]);
    const [tasksByProject, setTasksByProject] = useState({});
    const [allUsers, setAllUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [priorities, setPriorities] = useState({});
    const [selected, setSelected] = useState(new Set());
    const [showFilterBar, setShowFilterBar] = useState(false);

    const [showModal, setShowModal] = useState(false);
    const [taskForm, setTaskForm] = useState(EMPTY_TASK);
    const [editingId, setEditingId] = useState(null);
    const [saving, setSaving] = useState(false);

    const [selectedTaskForPanel, setSelectedTaskForPanel] = useState(null);
    const currentUser = localStorage.getItem('username') || 'admin';
    const [projectUsers, setProjectUsers] = useState([]);

    useEffect(() => {
        if (taskForm.projectId) {
            api.get(`/project/${taskForm.projectId}/users`)
                .then(r => setProjectUsers(r.data))
                .catch(() => setProjectUsers([]));
        } else {
            setProjectUsers(allUsers);
        }
    }, [taskForm.projectId, allUsers]);

    const fetchAll = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const [projRes, usersRes] = await Promise.all([
                api.get('/project/getAllProjects'),
                api.get('/admin/users').catch(() => ({ data: [] })),
            ]);
            const projs = projRes.data;
            setProjects(projs);
            setAllUsers(usersRes.data);

            // Fetch tasks per project using the working path
            const taskResults = await Promise.allSettled(
                projs.map(p => api.get(`/project/tasks/byproject/${p.id}`))
            );

            const byProject = {};
            projs.forEach((p, idx) => {
                const result = taskResults[idx];
                byProject[p.id] = result.status === 'fulfilled'
                    ? (result.value.data || [])
                    : [];
            });
            setTasksByProject(byProject);
        } catch (e) {
            setError('Failed to load data.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchAll(); }, [fetchAll]);

    const allTasks = Object.values(tasksByProject).flat();
    const counts = { CREATED: 0, NOT_STARTED: 0, IN_PROGRESS: 0, COMPLETED: 0, OVERDUE: 0 };
    allTasks.forEach(t => { if (counts[t.taskStatus] !== undefined) counts[t.taskStatus]++; });

    const updateStatus = async (task, newStatus) => {
        try {
            await api.post('/project/task/create', {
                taskId: task.taskId, title: task.title, description: task.description,
                taskStatus: newStatus, deadLine: task.deadLine || null,
                projectId: task.projectId, username: task.username
            });
            setTasksByProject(prev => {
                const copy = { ...prev };
                if (copy[task.projectId]) {
                    copy[task.projectId] = copy[task.projectId].map(t =>
                        t.taskId === task.taskId ? { ...t, taskStatus: newStatus } : t
                    );
                }
                return copy;
            });
        } catch { }
    };

    const deleteTask = async (task) => {
        if (!window.confirm(`Delete "${task.title}"?`)) return;
        try {
            await api.delete(`/project/task/${task.taskId}`);
            setTasksByProject(prev => {
                const copy = { ...prev };
                if (copy[task.projectId]) {
                    copy[task.projectId] = copy[task.projectId].filter(t => t.taskId !== task.taskId);
                }
                return copy;
            });
        } catch { alert('Cannot delete — task may have subtasks.'); }
    };

    const openAdd = () => { setTaskForm({ ...EMPTY_TASK }); setEditingId(null); setShowModal(true); };
    const openEdit = (task) => {
        setTaskForm({
            title: task.title, description: task.description || '',
            taskStatus: task.taskStatus, deadLine: task.deadLine || null,
            username: task.username, projectId: String(task.projectId)
        });
        setEditingId(task.taskId);
        setShowModal(true);
    };
    const saveTask = async () => {
        if (!taskForm.title.trim()) { alert('Title is required.'); return; }
        if (!taskForm.projectId) { alert('Project is required.'); return; }
        if (!taskForm.username) { alert('Assignee is required.'); return; }
        setSaving(true);
        try {
            const body = { ...taskForm, projectId: parseInt(taskForm.projectId), deadLine: taskForm.deadLine || null };
            if (editingId) body.taskId = editingId;
            await api.post('/project/task/create', body);
            setShowModal(false);
            fetchAll();
        } catch { alert('Failed to save task.'); }
        finally { setSaving(false); }
    };

    const toggleRow = (id) => setSelected(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });

    const visibleProjects = projects.filter(p => {
        const ptasks = tasksByProject[p.id] || [];
        if (statusFilter === 'ALL' && !search) return true;
        return ptasks.some(t => {
            const matchSearch = !search || t.title?.toLowerCase().includes(search.toLowerCase()) || t.username?.toLowerCase().includes(search.toLowerCase());
            const matchStatus = statusFilter === 'ALL' || t.taskStatus === statusFilter;
            return matchSearch && matchStatus;
        });
    });

    return (
        <HrSidebar pageTitle="All Tasks" breadcrumb="Tasks">
            <div className="htv2-page">

                {/* Header */}
                <div className="htv2-page-header">
                    <div className="htv2-header-left">
                        <h1 className="htv2-page-title">Project Tasks</h1>
                        <p className="htv2-page-sub">{allTasks.length} tasks across {projects.length} projects</p>
                    </div>
                    <div className="htv2-header-right">
                        <button className="htv2-refresh-btn" onClick={fetchAll} title="Refresh">
                            <FiRefreshCw size={14} className={loading ? 'htv2-spinning' : ''} />
                        </button>
                        <button className="htv2-add-btn" onClick={openAdd}>
                            <FiPlus size={14} /> Add Task
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div className="htv2-stats-row">
                    <div className="htv2-stat-total">
                        <span className="htv2-stat-num">{allTasks.length}</span>
                        <span className="htv2-stat-lbl">Total Tasks</span>
                    </div>
                    {Object.entries(STATUS_META).map(([k, v]) => (
                        <button key={k}
                            className={`htv2-stat-card ${statusFilter === k ? 'active' : ''}`}
                            style={{ '--accent': v.color, '--accent-bg': v.bg, '--dot': v.dot }}
                            onClick={() => setStatusFilter(statusFilter === k ? 'ALL' : k)}>
                            <span className="htv2-snum">{counts[k]}</span>
                            <div className="htv2-slabel-row">
                                <span className="htv2-sdot"></span>
                                <span className="htv2-slbl">{v.label}</span>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Toolbar */}
                <div className="htv2-toolbar">
                    <div className="htv2-search-wrap">
                        <FiSearch size={13} className="htv2-search-icon" />
                        <input className="htv2-search" placeholder="Search tasks or assignees…"
                            value={search} onChange={e => setSearch(e.target.value)} />
                        {search && <FiX size={12} className="htv2-search-clear" onClick={() => setSearch('')} />}
                    </div>
                    <button className={`htv2-filter-btn ${showFilterBar ? 'active' : ''}`}
                        onClick={() => setShowFilterBar(o => !o)}>
                        <FiFilter size={13} />
                        {statusFilter !== 'ALL' && <span className="htv2-filter-badge">1</span>}
                    </button>
                    {selected.size > 0 && (
                        <div className="htv2-bulk-bar">
                            <span>{selected.size} selected</span>
                            <button onClick={() => setSelected(new Set())}>Clear</button>
                        </div>
                    )}
                    <div className="htv2-toolbar-right">
                        <span className="htv2-count-label">{visibleProjects.length} project{visibleProjects.length !== 1 ? 's' : ''}</span>
                    </div>
                </div>

                {/* Filter bar */}
                {showFilterBar && (
                    <div className="htv2-filter-bar">
                        <span className="htv2-filter-label">Status</span>
                        {['ALL', ...Object.keys(STATUS_META)].map(k => (
                            <button key={k}
                                className={`htv2-filter-chip ${statusFilter === k ? 'active' : ''}`}
                                onClick={() => setStatusFilter(k)}>
                                {k === 'ALL' ? 'All statuses' : STATUS_META[k].label}
                            </button>
                        ))}
                        {statusFilter !== 'ALL' && (
                            <button className="htv2-filter-clear" onClick={() => setStatusFilter('ALL')}>
                                <FiX size={11} /> Clear
                            </button>
                        )}
                    </div>
                )}

                {error && <div className="htv2-error"><FiAlertCircle size={14} /> {error}</div>}

                {/* Project Groups */}
                {loading ? (
                    <div className="htv2-loading">
                        <div className="htv2-spinner" />
                        <span>Loading projects and tasks…</span>
                    </div>
                ) : visibleProjects.length === 0 ? (
                    <div className="htv2-empty-state">
                        <FiCheckSquare size={40} />
                        <p>No tasks found{search ? ` for "${search}"` : ''}.</p>
                        <button className="htv2-add-btn" onClick={openAdd}><FiPlus size={13} /> Add your first task</button>
                    </div>
                ) : (
                    <div className="htv2-groups">
                        {visibleProjects.map((project, idx) => (
                            <ProjectGroup
                                key={project.id}
                                project={project}
                                tasks={tasksByProject[project.id] || []}
                                colorScheme={PROJECT_COLORS[idx % PROJECT_COLORS.length]}
                                onView={(task) => setSelectedTaskForPanel(task)}
                                onEdit={openEdit}
                                onDelete={deleteTask}
                                onStatusChange={updateStatus}
                                priorities={priorities}
                                onPriorityChange={(taskId, pri) => setPriorities(p => ({ ...p, [taskId]: pri }))}
                                selected={selected}
                                onToggleRow={toggleRow}
                                search={search}
                                statusFilter={statusFilter}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Task Modal */}
            {showModal && (
                <div className="htv2-modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="htv2-modal" onClick={e => e.stopPropagation()}>
                        <div className="htv2-modal-head">
                            <h3>{editingId ? 'Edit Task' : 'New Task'}</h3>
                            <button onClick={() => setShowModal(false)}><FiX /></button>
                        </div>
                        <div className="htv2-modal-body">
                            <div className="htv2-field">
                                <label>Title *</label>
                                <input value={taskForm.title}
                                    onChange={e => setTaskForm({ ...taskForm, title: e.target.value })}
                                    placeholder="Task title…" />
                            </div>
                            <div className="htv2-field">
                                <label>Description</label>
                                <textarea rows={3} value={taskForm.description}
                                    onChange={e => setTaskForm({ ...taskForm, description: e.target.value })}
                                    placeholder="Optional description…" />
                            </div>
                            <div className="htv2-field">
                                <label>Project *</label>
                                <select value={taskForm.projectId}
                                    onChange={e => setTaskForm({ ...taskForm, projectId: e.target.value })}>
                                    <option value="">Select project…</option>
                                    {projects.map(p => <option key={p.id} value={p.id}>{p.projectName} ({p.projectCode})</option>)}
                                </select>
                            </div>
                            <div className="htv2-field">
                                <label>Assign To *</label>
                                <UserPicker value={taskForm.username} users={taskForm.projectId ? projectUsers : allUsers}
                                    onChange={v => setTaskForm({ ...taskForm, username: v })} />
                            </div>
                            <div className="htv2-field-row">
                                <div className="htv2-field">
                                    <label>Deadline</label>
                                    <input type="date" value={taskForm.deadLine || ''}
                                        onChange={e => setTaskForm({ ...taskForm, deadLine: e.target.value || null })} />
                                </div>
                                <div className="htv2-field">
                                    <label>Status</label>
                                    <select value={taskForm.taskStatus}
                                        onChange={e => setTaskForm({ ...taskForm, taskStatus: e.target.value })}>
                                        {Object.entries(STATUS_META).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="htv2-modal-foot">
                            <button className="htv2-ghost-btn" onClick={() => setShowModal(false)}>Cancel</button>
                            <button className="htv2-primary-btn" onClick={saveTask} disabled={saving}>
                                {saving ? 'Saving…' : editingId ? 'Update Task' : 'Create Task'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Task Details Panel */}
            {selectedTaskForPanel && (
                <TaskDetailsPanel
                    task={selectedTaskForPanel}
                    onClose={() => setSelectedTaskForPanel(null)}
                    currentUser={currentUser}
                />
            )}
        </HrSidebar>
    );
}