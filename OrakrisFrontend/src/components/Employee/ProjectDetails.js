import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    FiArrowLeft, FiPlus, FiEdit2, FiTrash2, FiChevronDown,
    FiChevronRight, FiMessageSquare, FiX, FiCalendar,
    FiUser, FiAlertCircle, FiCheck, FiClock, FiList,
    FiSend, FiCheckSquare, FiMoreVertical
} from 'react-icons/fi';
import EmpSidebarTopbar from './EmpSidebarTopbar';
import './ProjectDetails.css';

const api = axios.create({ baseURL: process.env.REACT_APP_BASE_URL });
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

const STATUS_META = {
    NOT_STARTED: { label: 'Not Started', color: '#92400e', bg: '#fef3c7', dot: '#d97706' },
    CREATED: { label: 'Created', color: '#0369a1', bg: '#e0f2fe', dot: '#0ea5e9' },
    IN_PROGRESS: { label: 'In Progress', color: '#1e40af', bg: '#dbeafe', dot: '#3b82f6' },
    OVERDUE: { label: 'Overdue', color: '#92400e', bg: '#fef3c7', dot: '#f59e0b' },
    COMPLETED: { label: 'Completed', color: '#065f46', bg: '#d1fae5', dot: '#10b981' },
}

const AVATAR_COLORS = ['#6366f1', '#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6'];

const EMPTY_TASK = { title: '', description: '', taskStatus: 'NOT_STARTED', deadLine: '', username: '' };
const EMPTY_SUBTASK = { title: '', description: '', taskStatus: 'NOT_STARTED', deadLine: '', username: '' };

function Avatar({ name, size = 28 }) {
    const idx = name ? name.charCodeAt(0) % AVATAR_COLORS.length : 0;
    const color = AVATAR_COLORS[idx];
    const initials = name ? name.slice(0, 2).toUpperCase() : '?';
    return (
        <div style={{
            width: size, height: size, borderRadius: '50%', background: color,
            color: '#fff', fontWeight: 700, fontSize: size * 0.38,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
        }}>{initials}</div>
    );
}

export default function ProjectDetails() {
    const { projectId } = useParams();
    const navigate = useNavigate();
    const me = localStorage.getItem('username') || '';
    const role = localStorage.getItem('role') || '';
    const isAdmin = role === 'ADMIN' || role === 'SUPERADMIN';

    const [project, setProject] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [expanded, setExpanded] = useState({});
    const [subtasks, setSubtasks] = useState({});
    const [comments, setComments] = useState({});
    const [activeTab, setActiveTab] = useState({});
    const [commentDrafts, setCommentDrafts] = useState({});
    const [openMenu, setOpenMenu] = useState(null);

    // Task modal
    const [showTaskModal, setShowTaskModal] = useState(false);
    const [taskForm, setTaskForm] = useState(EMPTY_TASK);
    const [editingTask, setEditingTask] = useState(null);

    // Subtask modal
    const [showSubModal, setShowSubModal] = useState(false);
    const [subtaskForm, setSubtaskForm] = useState(EMPTY_SUBTASK);
    const [subtaskParent, setSubtaskParent] = useState(null);
    const [editingSub, setEditingSub] = useState(null);

    const fetchProject = useCallback(async () => {
        try { const r = await api.get(`/project/${projectId}`); setProject(r.data); } catch { }
    }, [projectId]);

    const fetchTasks = useCallback(async () => {
        setLoading(true); setError('');
        try {
            const r = await api.get('/project/task/getMyTasks');
            setTasks(r.data.filter(t => String(t.projectId) === String(projectId)));
        } catch { setError('Failed to load tasks.'); }
        finally { setLoading(false); }
    }, [projectId]);

    useEffect(() => { fetchProject(); fetchTasks(); }, [fetchProject, fetchTasks]);

    const toggleTask = async (taskId) => {
        const open = !expanded[taskId];
        setExpanded(prev => ({ ...prev, [taskId]: open }));
        if (open) {
            if (!subtasks[taskId]) fetchSubtasks(taskId);
            if (!comments[taskId]) fetchComments(taskId);
            if (!activeTab[taskId]) setActiveTab(prev => ({ ...prev, [taskId]: 'subtasks' }));
        }
    };

    const fetchSubtasks = async (taskId) => {
        try { const r = await api.get(`/project/task/subtask/${taskId}`); setSubtasks(p => ({ ...p, [taskId]: r.data })); }
        catch { setSubtasks(p => ({ ...p, [taskId]: [] })); }
    };

    const fetchComments = async (taskId) => {
        try { const r = await api.get(`/project/task/comment/getComments?taskId=${taskId}`); setComments(p => ({ ...p, [taskId]: r.data })); }
        catch { setComments(p => ({ ...p, [taskId]: [] })); }
    };

    // Task CRUD
    const openAddTask = () => { setTaskForm({ ...EMPTY_TASK, username: me }); setEditingTask(null); setShowTaskModal(true); };
    const openEditTask = (t) => { setTaskForm({ title: t.title, description: t.description || '', taskStatus: t.taskStatus, deadLine: t.deadLine || '', username: t.username }); setEditingTask(t.taskId); setShowTaskModal(true); setOpenMenu(null); };
    const saveTask = async () => {
        try {
            const body = { ...taskForm, projectId: parseInt(projectId) };
            if (editingTask) body.taskId = editingTask;
            await api.post('/project/task/create', body);
            setShowTaskModal(false); fetchTasks();
        } catch { alert('Failed to save task.'); }
    };
    const deleteTask = async (taskId) => {
        if (!window.confirm('Delete this task?')) return;
        try { await api.delete(`/project/task/${taskId}`); fetchTasks(); setOpenMenu(null); }
        catch { alert('Cannot delete — task may have subtasks.'); }
    };
    const updateTaskStatus = async (task, newStatus) => {
        try {
            await api.post('/project/task/create', { taskId: task.taskId, title: task.title, description: task.description, taskStatus: newStatus, deadLine: task.deadLine, projectId: task.projectId, username: task.username });
            fetchTasks();
        } catch { }
    };

    // Subtask CRUD
    const openAddSub = (parentId) => { setSubtaskForm({ ...EMPTY_SUBTASK, username: me }); setSubtaskParent(parentId); setEditingSub(null); setShowSubModal(true); };
    const openEditSub = (sub, parentId) => { setSubtaskForm({ title: sub.title, description: sub.description || '', taskStatus: sub.taskStatus, deadLine: sub.deadLine || '', username: sub.username }); setSubtaskParent(parentId); setEditingSub(sub.taskId); setShowSubModal(true); };
    const saveSub = async () => {
        try {
            const body = { ...subtaskForm, parentTaskId: subtaskParent, projectId: parseInt(projectId) };
            if (editingSub) body.taskId = editingSub;
            await api.post('/project/task/subtask/create', body);
            setShowSubModal(false); fetchSubtasks(subtaskParent);
        } catch { alert('Failed to save subtask.'); }
    };
    const deleteSub = async (subId, parentId) => {
        if (!window.confirm('Delete subtask?')) return;
        try { await api.delete(`/project/task/subtask/${subId}`); fetchSubtasks(parentId); }
        catch { alert('Failed to delete subtask.'); }
    };

    // Comments
    const submitComment = async (taskId) => {
        const text = (commentDrafts[taskId] || '').trim();
        if (!text) return;
        try {
            await api.post('/project/task/comment/newcomment', { description: text, username: me, taskId });
            setCommentDrafts(p => ({ ...p, [taskId]: '' }));
            fetchComments(taskId);
        } catch { alert('Failed to post comment.'); }
    };
    const deleteComment = async (cId, taskId) => {
        try { await api.delete(`/project/task/comment/${cId}`); fetchComments(taskId); }
        catch { alert('Failed to delete comment.'); }
    };

    const fmt = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : null;

    const tasksByStatus = {
        TODO: tasks.filter(t => t.taskStatus === 'TODO'),
        IN_PROGRESS: tasks.filter(t => t.taskStatus === 'IN_PROGRESS'),
        REVIEW: tasks.filter(t => t.taskStatus === 'REVIEW'),
        DONE: tasks.filter(t => t.taskStatus === 'DONE'),
    };

    return (
        <div className="dashboard-layout" onClick={() => setOpenMenu(null)}>
            <EmpSidebarTopbar />
            <div className="pdet-main">

                {/* ── Header ── */}
                <div className="pdet-header">
                    <button className="pdet-back" onClick={() => navigate('/ProjectDashboard')}>
                        <FiArrowLeft /> Back to Projects
                    </button>

                    {project && (
                        <div className="pdet-banner">
                            <div className="pdet-banner-left">
                                <div className="pdet-banner-icon">
                                    <FiCheckSquare size={22} />
                                </div>
                                <div>
                                    <div className="pdet-banner-title-row">
                                        <h2 className="pdet-title">{project.projectName}</h2>
                                        <span className="pdet-code">{project.projectCode}</span>
                                    </div>
                                    {project.description && <p className="pdet-desc">{project.description}</p>}
                                    <div className="pdet-meta-row">
                                        {project.clientName && <span><FiUser size={12} /> {project.clientName}</span>}
                                        {project.endDate && <span><FiCalendar size={12} /> Due {fmt(project.endDate)}</span>}
                                        {project.projectManagerId && <span><FiUser size={12} /> Manager: {project.projectManagerId}</span>}
                                    </div>
                                </div>
                            </div>
                            <div className="pdet-banner-stats">
                                <div className="pdet-stat"><span className="pdet-stat-num">{tasks.length}</span><span className="pdet-stat-label">Total</span></div>
                                <div className="pdet-stat"><span className="pdet-stat-num blue">{tasksByStatus.IN_PROGRESS.length}</span><span className="pdet-stat-label">Active</span></div>
                                <div className="pdet-stat"><span className="pdet-stat-num green">{tasksByStatus.DONE.length}</span><span className="pdet-stat-label">Done</span></div>
                            </div>
                        </div>
                    )}
                </div>

                {/* ── Tasks section ── */}
                <div className="pdet-body">
                    <div className="pdet-section-bar">
                        <h3 className="pdet-section-title">Tasks</h3>
                        {isAdmin && (
                            <button className="pdet-add-btn" onClick={openAddTask}>
                                <FiPlus /> Add Task
                            </button>
                        )}
                    </div>

                    {error && <div className="pdet-error"><FiAlertCircle /> {error}</div>}

                    {loading ? (
                        <div className="pdet-loading">Loading tasks…</div>
                    ) : tasks.length === 0 ? (
                        <div className="pdet-empty">
                            <FiCheckSquare size={40} />
                            <p>No tasks assigned to you in this project.</p>
                            {isAdmin && <button className="pdet-add-btn" onClick={openAddTask}><FiPlus /> Add first task</button>}
                        </div>
                    ) : (
                        <div className="pdet-task-list">
                            {tasks.map(task => {
                                const sm = STATUS_META[task.taskStatus] || STATUS_META.TODO;
                                const isOpen = expanded[task.taskId];
                                const tab = activeTab[task.taskId] || 'subtasks';
                                const subList = subtasks[task.taskId] || [];
                                const cmtList = comments[task.taskId] || [];

                                return (
                                    <div key={task.taskId} className={`pdet-task ${isOpen ? 'open' : ''}`}>
                                        {/* Task row */}
                                        <div className="pdet-task-row" onClick={() => toggleTask(task.taskId)}>
                                            <div className="pdet-task-expand">
                                                {isOpen ? <FiChevronDown size={16} /> : <FiChevronRight size={16} />}
                                            </div>

                                            <div className="pdet-task-dot" style={{ background: sm.dot }} />

                                            <div className="pdet-task-info">
                                                <span className="pdet-task-title">{task.title}</span>
                                                {task.description && <span className="pdet-task-subdesc">{task.description}</span>}
                                            </div>

                                            <div className="pdet-task-meta" onClick={e => e.stopPropagation()}>
                                                {task.deadLine && (
                                                    <span className="pdet-due-chip">
                                                        <FiCalendar size={11} /> {fmt(task.deadLine)}
                                                    </span>
                                                )}
                                                <Avatar name={task.username} size={26} />
                                                <select
                                                    className="pdet-status-pill"
                                                    value={task.taskStatus}
                                                    style={{ color: sm.color, background: sm.bg, borderColor: sm.bg }}
                                                    onChange={e => updateTaskStatus(task, e.target.value)}
                                                >
                                                    {Object.entries(STATUS_META).map(([k, v]) => (
                                                        <option key={k} value={k}>{v.label}</option>
                                                    ))}
                                                </select>

                                                {isAdmin && (
                                                    <div className="pdet-menu-wrap">
                                                        <button className="pdet-menu-btn" onClick={e => { e.stopPropagation(); setOpenMenu(openMenu === task.taskId ? null : task.taskId); }}>
                                                            <FiMoreVertical size={15} />
                                                        </button>
                                                        {openMenu === task.taskId && (
                                                            <div className="pdet-dropdown">
                                                                <button onClick={() => openEditTask(task)}><FiEdit2 size={13} /> Edit</button>
                                                                <button className="danger" onClick={() => deleteTask(task.taskId)}><FiTrash2 size={13} /> Delete</button>
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Expanded panel */}
                                        {isOpen && (
                                            <div className="pdet-task-panel">
                                                {/* Tabs */}
                                                <div className="pdet-panel-tabs">
                                                    <button className={`pdet-ptab ${tab === 'subtasks' ? 'active' : ''}`} onClick={() => setActiveTab(p => ({ ...p, [task.taskId]: 'subtasks' }))}>
                                                        <FiCheckSquare size={13} /> Subtasks
                                                        <span className="pdet-ptab-count">{subList.length}</span>
                                                    </button>
                                                    <button className={`pdet-ptab ${tab === 'comments' ? 'active' : ''}`} onClick={() => setActiveTab(p => ({ ...p, [task.taskId]: 'comments' }))}>
                                                        <FiMessageSquare size={13} /> Comments
                                                        <span className="pdet-ptab-count">{cmtList.length}</span>
                                                    </button>
                                                </div>

                                                {/* Subtasks */}
                                                {tab === 'subtasks' && (
                                                    <div className="pdet-subtask-list">
                                                        {subList.length === 0 && <p className="pdet-sub-empty">No subtasks yet.</p>}
                                                        {subList.map(sub => {
                                                            const ss = STATUS_META[sub.taskStatus] || STATUS_META.TODO;
                                                            return (
                                                                <div key={sub.taskId} className="pdet-subtask-row">
                                                                    <div className="pdet-sub-check" style={{ borderColor: ss.dot }}>
                                                                        {sub.taskStatus === 'DONE' && <FiCheck size={10} color={ss.dot} />}
                                                                    </div>
                                                                    <span className="pdet-sub-title" style={{ textDecoration: sub.taskStatus === 'DONE' ? 'line-through' : 'none', color: sub.taskStatus === 'DONE' ? '#94a3b8' : '#1e293b' }}>
                                                                        {sub.title}
                                                                    </span>
                                                                    <Avatar name={sub.username} size={22} />
                                                                    <span className="pdet-sub-pill" style={{ color: ss.color, background: ss.bg }}>{ss.label}</span>
                                                                    {sub.deadLine && <span className="pdet-sub-due"><FiCalendar size={10} /> {fmt(sub.deadLine)}</span>}
                                                                    <button className="pdet-sub-btn" onClick={() => openEditSub(sub, task.taskId)}><FiEdit2 size={12} /></button>
                                                                    {isAdmin && <button className="pdet-sub-btn danger" onClick={() => deleteSub(sub.taskId, task.taskId)}><FiTrash2 size={12} /></button>}
                                                                </div>
                                                            );
                                                        })}
                                                        <button className="pdet-add-sub-btn" onClick={() => openAddSub(task.taskId)}>
                                                            <FiPlus size={13} /> Add subtask
                                                        </button>
                                                    </div>
                                                )}

                                                {/* Comments */}
                                                {tab === 'comments' && (
                                                    <div className="pdet-comments">
                                                        {cmtList.length === 0 && <p className="pdet-sub-empty">No comments yet. Start the conversation.</p>}
                                                        {cmtList.map(c => (
                                                            <div key={c.id} className="pdet-comment-row">
                                                                <Avatar name={c.username} size={30} />
                                                                <div className="pdet-comment-bubble">
                                                                    <span className="pdet-comment-user">{c.username}</span>
                                                                    <p className="pdet-comment-text">{c.description}</p>
                                                                </div>
                                                                {(c.username === me || isAdmin) && (
                                                                    <button className="pdet-sub-btn danger" onClick={() => deleteComment(c.id, task.taskId)}><FiTrash2 size={12} /></button>
                                                                )}
                                                            </div>
                                                        ))}
                                                        <div className="pdet-comment-input-wrap">
                                                            <Avatar name={me} size={28} />
                                                            <input
                                                                className="pdet-comment-input"
                                                                placeholder="Write a comment…"
                                                                value={commentDrafts[task.taskId] || ''}
                                                                onChange={e => setCommentDrafts(p => ({ ...p, [task.taskId]: e.target.value }))}
                                                                onKeyDown={e => e.key === 'Enter' && submitComment(task.taskId)}
                                                            />
                                                            <button className="pdet-send-btn" onClick={() => submitComment(task.taskId)}><FiSend size={14} /></button>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* ── Task Modal ── */}
            {showTaskModal && (
                <div className="pdet-overlay" onClick={() => setShowTaskModal(false)}>
                    <div className="pdet-modal" onClick={e => e.stopPropagation()}>
                        <div className="pdet-modal-head">
                            <h3>{editingTask ? 'Edit Task' : 'New Task'}</h3>
                            <button onClick={() => setShowTaskModal(false)}><FiX /></button>
                        </div>
                        <div className="pdet-modal-body">
                            <div className="pdet-mfield"><label>Title *</label>
                                <input value={taskForm.title} onChange={e => setTaskForm({ ...taskForm, title: e.target.value })} placeholder="Task title…" /></div>
                            <div className="pdet-mfield"><label>Description</label>
                                <textarea rows={3} value={taskForm.description} onChange={e => setTaskForm({ ...taskForm, description: e.target.value })} placeholder="Optional description…" /></div>
                            <div className="pdet-mfield-row">
                                <div className="pdet-mfield"><label>Assign To</label>
                                    <input value={taskForm.username} onChange={e => setTaskForm({ ...taskForm, username: e.target.value })} placeholder="username" /></div>
                                <div className="pdet-mfield"><label>Deadline</label>
                                    <input type="date" value={taskForm.deadLine} onChange={e => setTaskForm({ ...taskForm, deadLine: e.target.value })} /></div>
                            </div>
                            <div className="pdet-mfield"><label>Status</label>
                                <select value={taskForm.taskStatus} onChange={e => setTaskForm({ ...taskForm, taskStatus: e.target.value })}>
                                    {Object.entries(STATUS_META).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                                </select></div>
                        </div>
                        <div className="pdet-modal-foot">
                            <button className="pdet-ghost-btn" onClick={() => setShowTaskModal(false)}>Cancel</button>
                            <button className="pdet-primary-btn" onClick={saveTask}>Save Task</button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Subtask Modal ── */}
            {showSubModal && (
                <div className="pdet-overlay" onClick={() => setShowSubModal(false)}>
                    <div className="pdet-modal" onClick={e => e.stopPropagation()}>
                        <div className="pdet-modal-head">
                            <h3>{editingSub ? 'Edit Subtask' : 'New Subtask'}</h3>
                            <button onClick={() => setShowSubModal(false)}><FiX /></button>
                        </div>
                        <div className="pdet-modal-body">
                            <div className="pdet-mfield"><label>Title *</label>
                                <input value={subtaskForm.title} onChange={e => setSubtaskForm({ ...subtaskForm, title: e.target.value })} placeholder="Subtask title…" /></div>
                            <div className="pdet-mfield"><label>Description</label>
                                <textarea rows={2} value={subtaskForm.description} onChange={e => setSubtaskForm({ ...subtaskForm, description: e.target.value })} /></div>
                            <div className="pdet-mfield-row">
                                <div className="pdet-mfield"><label>Assign To</label>
                                    <input value={subtaskForm.username} onChange={e => setSubtaskForm({ ...subtaskForm, username: e.target.value })} placeholder="username" /></div>
                                <div className="pdet-mfield"><label>Deadline</label>
                                    <input type="date" value={subtaskForm.deadLine} onChange={e => setSubtaskForm({ ...subtaskForm, deadLine: e.target.value })} /></div>
                            </div>
                            <div className="pdet-mfield"><label>Status</label>
                                <select value={subtaskForm.taskStatus} onChange={e => setSubtaskForm({ ...subtaskForm, taskStatus: e.target.value })}>
                                    {Object.entries(STATUS_META).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                                </select></div>
                        </div>
                        <div className="pdet-modal-foot">
                            <button className="pdet-ghost-btn" onClick={() => setShowSubModal(false)}>Cancel</button>
                            <button className="pdet-primary-btn" onClick={saveSub}>Save Subtask</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}