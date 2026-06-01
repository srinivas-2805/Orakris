import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { FiX, FiCheckSquare, FiSquare, FiTrash2, FiSend, FiMessageSquare, FiList, FiUser, FiSearch, FiChevronDown, FiCheck } from 'react-icons/fi';
import './TaskDetailsPanel.css';

const api = axios.create({ baseURL: process.env.REACT_APP_BASE_URL });
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

const AVATAR_COLORS = ['#6366f1', '#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#14b8a6', '#f97316'];

function Avatar({ name, size = 28 }) {
    const idx = name ? name.charCodeAt(0) % AVATAR_COLORS.length : 0;
    return (
        <div className="tdp-comment-avatar" style={{ background: AVATAR_COLORS[idx], width: size, height: size, fontSize: size * 0.4 }}>
            {name ? name.slice(0, 2).toUpperCase() : '?'}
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
        <div className="tdp-userpick" ref={ref}>
            <div className="tdp-userpick-trigger" onClick={() => setOpen(o => !o)}>
                {value ? <><Avatar name={value} size={20} /><span>{value}</span></> : <span className="tdp-userpick-ph"><FiUser size={12} /> Assign…</span>}
                <FiChevronDown size={11} />
            </div>
            {open && (
                <div className="tdp-userpick-drop">
                    <div className="tdp-userpick-search">
                        <FiSearch size={12} />
                        <input autoFocus value={search} onChange={e => setSearch(e.target.value)} placeholder="Search…" />
                        {search && <FiX size={11} onClick={() => setSearch('')} />}
                    </div>
                    <div className="tdp-userpick-list">
                        {filtered.map(u => (
                            <div key={u.id || u.username} className={`tdp-userpick-item ${value === u.username ? 'selected' : ''}`}
                                onClick={() => { onChange(u.username); setOpen(false); setSearch(''); }}>
                                <Avatar name={u.username} size={26} />
                                <div className="tdp-userpick-info">
                                    <span className="tdp-userpick-name">{u.username}</span>
                                    <span className="tdp-userpick-email">{u.email}</span>
                                </div>
                                {value === u.username && <FiCheck size={13} color="#2563eb" />}
                            </div>
                        ))}
                        {filtered.length === 0 && <div className="tdp-userpick-empty">No users found</div>}
                    </div>
                </div>
            )}
        </div>
    );
}

export default function TaskDetailsPanel({ task, onClose, currentUser }) {
    const [activeTab, setActiveTab] = useState('subtasks');

    // Data states
    const [subtasks, setSubtasks] = useState([]);
    const [comments, setComments] = useState([]);
    const [projectUsers, setProjectUsers] = useState([]);

    // Loading states
    const [loadingData, setLoadingData] = useState(true);

    // Form states
    const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
    const [newSubtaskAssignee, setNewSubtaskAssignee] = useState('');
    const [submittingSubtask, setSubmittingSubtask] = useState(false);

    const [newComment, setNewComment] = useState('');
    const [submittingComment, setSubmittingComment] = useState(false);

    const userRole = localStorage.getItem('role') || 'USER';

    useEffect(() => {
        if (!task) return;
        fetchData();
    }, [task]);

    const fetchData = async () => {
        setLoadingData(true);
        try {
            const [stRes, cmRes, usrRes] = await Promise.allSettled([
                api.get(`/project/task/subtask/${task.taskId}`),
                api.get(`/project/task/comment/getComments?taskId=${task.taskId}`),
                api.get(`/project/${task.projectId}/users`)
            ]);

            if (stRes.status === 'fulfilled') setSubtasks(stRes.value.data || []);
            if (cmRes.status === 'fulfilled') setComments(cmRes.value.data || []);
            if (usrRes.status === 'fulfilled') {
                setProjectUsers(usrRes.value.data || []);
                if (usrRes.value.data && usrRes.value.data.length > 0) {
                    setNewSubtaskAssignee(currentUser || usrRes.value.data[0].username);
                }
            }
        } catch (error) {
            console.error("Error fetching task details:", error);
        } finally {
            setLoadingData(false);
        }
    };

    const handleAddSubtask = async (e) => {
        e.preventDefault();
        if (!newSubtaskTitle.trim() || !newSubtaskAssignee) return;

        setSubmittingSubtask(true);
        try {
            const payload = {
                parentTaskId: task.taskId,
                title: newSubtaskTitle.trim(),
                description: "",
                taskStatus: "NOT_STARTED",
                deadLine: null,
                projectId: task.projectId,
                username: newSubtaskAssignee
            };
            const res = await api.post('/project/task/subtask/create', payload);
            if (res.data) {
                setSubtasks([...subtasks, res.data]);
                setNewSubtaskTitle('');
            } else {
                fetchData(); // fallback
            }
        } catch (error) {
            alert('Failed to create subtask.');
        } finally {
            setSubmittingSubtask(false);
        }
    };

    const handleDeleteSubtask = async (subtaskId) => {
        if (!window.confirm("Delete this subtask?")) return;
        try {
            await api.delete(`/project/task/subtask/${subtaskId}`);
            setSubtasks(subtasks.filter(s => s.taskId !== subtaskId));
        } catch (error) {
            alert('Failed to delete subtask.');
        }
    };

    const toggleSubtaskStatus = async (subtask) => {
        const newStatus = subtask.taskStatus === 'COMPLETED' ? 'NOT_STARTED' : 'COMPLETED';
        try {
            const payload = { ...subtask, taskStatus: newStatus };
            // Optional: update locally first for responsiveness
            setSubtasks(subtasks.map(s => s.taskId === subtask.taskId ? { ...s, taskStatus: newStatus } : s));
            await api.post('/project/task/subtask/create', payload);
        } catch (error) {
            // Revert on error
            fetchData();
        }
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        setSubmittingComment(true);
        try {
            const payload = {
                description: newComment.trim(),
                username: currentUser,
                taskId: task.taskId
            };
            const res = await api.post('/project/task/comment/newcomment', payload);
            if (res.data) {
                setComments([...comments, res.data]);
                setNewComment('');
            } else {
                fetchData();
            }
        } catch (error) {
            alert('Failed to post comment.');
        } finally {
            setSubmittingComment(false);
        }
    };

    const handleDeleteComment = async (commentId) => {
        if (!window.confirm("Delete this comment?")) return;
        try {
            await api.delete(`/project/task/comment/${commentId}`);
            setComments(comments.filter(c => c.id !== commentId));
        } catch (error) {
            alert('Failed to delete comment.');
        }
    };

    if (!task) return null;

    return (
        <div className="tdp-overlay" onClick={onClose}>
            <div className="tdp-panel" onClick={e => e.stopPropagation()}>
                {/* Header */}
                <div className="tdp-header">
                    <div className="tdp-title-wrap">
                        <span className="tdp-task-id">TASK-{task.taskId}</span>
                        <h2 className="tdp-title">{task.title}</h2>
                        {task.description && <p className="tdp-desc">{task.description}</p>}
                    </div>
                    <button className="tdp-close-btn" onClick={onClose}><FiX size={18} /></button>
                </div>

                {/* Tabs */}
                <div className="tdp-tabs">
                    <button
                        className={`tdp-tab ${activeTab === 'subtasks' ? 'active' : ''}`}
                        onClick={() => setActiveTab('subtasks')}
                    >
                        <FiList style={{ marginRight: 6, verticalAlign: '-1px' }} /> Subtasks
                    </button>
                    <button
                        className={`tdp-tab ${activeTab === 'comments' ? 'active' : ''}`}
                        onClick={() => setActiveTab('comments')}
                    >
                        <FiMessageSquare style={{ marginRight: 6, verticalAlign: '-1px' }} /> Comments
                    </button>
                </div>

                {/* Body */}
                <div className="tdp-body">
                    {loadingData ? (
                        <div className="tdp-loading">Loading details...</div>
                    ) : activeTab === 'subtasks' ? (
                        <div className="tdp-section">
                            <div className="tdp-section-title">
                                Subtasks
                                <span className="tdp-badge">{subtasks.length}</span>
                            </div>

                            <div className="tdp-subtask-list">
                                {subtasks.length === 0 ? (
                                    <div className="tdp-empty">No subtasks yet.</div>
                                ) : (
                                    subtasks.map((st, idx) => (
                                        <div key={st.taskId ? st.taskId + '-' + idx : idx} className={`tdp-subtask-item ${st.taskStatus === 'COMPLETED' ? 'completed' : ''}`}>
                                            <div className="tdp-subtask-check" onClick={() => toggleSubtaskStatus(st)} style={{ cursor: 'pointer' }}>
                                                {st.taskStatus === 'COMPLETED' ? <FiCheckSquare size={16} /> : <FiSquare size={16} />}
                                            </div>
                                            <div className="tdp-subtask-info">
                                                <div className="tdp-subtask-title">{st.title}</div>
                                                <div className="tdp-subtask-meta">
                                                    <span className="tdp-subtask-assignee">
                                                        <FiUser size={10} /> {st.username}
                                                    </span>
                                                </div>
                                            </div>
                                            {(userRole === 'ADMIN' || userRole === 'SUPERADMIN') && (
                                                <button className="tdp-del-btn" onClick={() => handleDeleteSubtask(st.taskId)} title="Delete subtask">
                                                    <FiTrash2 size={14} />
                                                </button>
                                            )}
                                        </div>
                                    ))
                                )}
                            </div>

                            <form className="tdp-add-subtask" onSubmit={handleAddSubtask}>
                                <div className="tdp-add-subtask-title">Add Subtask</div>
                                <div className="tdp-field">
                                    <input
                                        className="tdp-input"
                                        placeholder="What needs to be done?"
                                        value={newSubtaskTitle}
                                        onChange={e => setNewSubtaskTitle(e.target.value)}
                                    />
                                </div>
                                <div className="tdp-field">
                                    <UserPicker
                                        value={newSubtaskAssignee}
                                        users={projectUsers}
                                        onChange={v => setNewSubtaskAssignee(v)}
                                    />
                                </div>
                                <button type="submit" className="tdp-btn-primary" disabled={!newSubtaskTitle.trim() || !newSubtaskAssignee}>
                                    {submittingSubtask ? 'Adding...' : 'Add Subtask'}
                                </button>
                            </form>
                        </div>
                    ) : (
                        <div className="tdp-section" style={{ display: 'flex', flexDirection: 'column', height: '100%', paddingBottom: 0 }}>
                            <div className="tdp-section-title">
                                Discussion
                                <span className="tdp-badge">{comments.length}</span>
                            </div>

                            <div className="tdp-comments-list">
                                {comments.length === 0 ? (
                                    <div className="tdp-empty">No comments yet.</div>
                                ) : (
                                    comments.map((c, idx) => (
                                        <div key={c.id ? c.id + '-' + idx : idx} className="tdp-comment">
                                            <Avatar name={c.username} />
                                            <div className="tdp-comment-content">
                                                <div className="tdp-comment-header">
                                                    <span className="tdp-comment-author">{c.username}</span>
                                                    {(c.username === currentUser || currentUser === 'admin') && ( // simple admin check fallback
                                                        <button className="tdp-del-btn" onClick={() => handleDeleteComment(c.id)}>
                                                            <FiTrash2 size={12} />
                                                        </button>
                                                    )}
                                                </div>
                                                <div className="tdp-comment-text">{c.description}</div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Comment Input pinned to bottom if in comments tab */}
                {activeTab === 'comments' && (
                    <form className="tdp-add-comment" onSubmit={handleAddComment}>
                        <Avatar name={currentUser} />
                        <div className="tdp-comment-input-wrap">
                            <textarea
                                className="tdp-comment-textarea"
                                placeholder="Add a comment..."
                                rows={1}
                                value={newComment}
                                onChange={e => setNewComment(e.target.value)}
                                onKeyDown={e => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        handleAddComment(e);
                                    }
                                }}
                            />
                            <button type="submit" className="tdp-comment-submit" disabled={submittingComment || !newComment.trim()}>
                                <FiSend size={14} />
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div >
    );
}
