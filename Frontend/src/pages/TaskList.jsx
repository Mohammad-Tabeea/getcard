import { useEffect, useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { AuthContext } from '../context/AuthContext'

export default function TaskList() {
    const [tasks, setTasks] = useState([])
    const [filterStatus, setFilterStatus] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [lastPage, setLastPage] = useState(1)
    const { logout } = useContext(AuthContext)
    const navigate = useNavigate()

    const statusMap = {
        pending: 1,
        in_progress: 2,
        done: 3
    }

    const loadTasks = async (page = 1, statusName = '') => {
        try {
            const res = await api.get('/tasks', {
                params: {
                    page,
                    status_id: statusName ? statusMap[statusName] : null
                }
            })
            setTasks(res.data.data)
            setCurrentPage(res.data.meta.current_page)
            const total = res.data.meta.total
            const perPage = res.data.meta.per_page
            setLastPage(Math.ceil(total / perPage))
        } catch (e) {
            console.error('Error loading tasks:', e)
        }
    }

    // Initial load
    useEffect(() => {
        loadTasks(1, filterStatus)
    }, [filterStatus])

    const handleLogout = async () => {
        try {
            await api.post('/logout');
        } catch (e) {
            console.error('Error logging out from server:', e);
        } finally {
            logout()
            navigate('/login')
        }
    }


    const handleDelete = async (taskId) => {
        const confirmed = window.confirm('Are you sure you want to delete this task?')
        if (!confirmed) return
        try {
            await api.delete(`/tasks/${taskId}`)
            setTasks(tasks.filter(task => task.id !== taskId))
        } catch (e) {
            console.error('Error deleting task:', e)
            alert('Failed to delete task.')
        }
    }

    const statusCounts = {
        pending: tasks.filter(t => t.status?.name === 'pending').length,
        in_progress: tasks.filter(t => t.status?.name === 'in_progress').length,
        done: tasks.filter(t => t.status?.name === 'done').length
    }

    const goToPage = (page) => {
        if (page < 1 || page > lastPage) return
        loadTasks(page, filterStatus)
    }

    return (
        <div className="min-vh-100 d-flex flex-column align-items-center"
            style={{ background: 'linear-gradient(135deg, #6B73FF 0%, #000DFF 100%)', padding: '2rem 0' }}>
            <div className="container" style={{ maxWidth: 700 }}>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h1 className="text-white display-5 fw-bold">My Tasks</h1>
                    <button className="btn btn-danger btn-lg" onClick={handleLogout}>
                        Logout
                    </button>
                </div>

                <div className="mb-4 d-flex align-items-center flex-wrap gap-3">
                    <Link to="/tasks/create" className="text-decoration-none">
                        <button className="btn btn-primary btn-lg shadow-sm">
                            + Create Task
                        </button>
                    </Link>

                    <select
                        className="form-select w-auto"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="">All statuses</option>
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="done">Done</option>
                    </select>
                </div>


                <ul className="list-group">
                    {tasks.length === 0 && (
                        <li className="list-group-item text-center text-muted shadow-sm mb-2 rounded">
                            No tasks available. Create one now!
                        </li>
                    )}
                    {tasks.map(task => (
                        <li
                            key={task.id}
                            className="list-group-item d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center shadow-sm mb-3 rounded"
                            style={{
                                backgroundColor: '#ffffff',
                                transition: 'transform 0.2s, box-shadow 0.2s',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = 'scale(1.02)'
                                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.15)'
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = 'scale(1)'
                                e.currentTarget.style.boxShadow = '0 1px 6px rgba(0,0,0,0.1)'
                            }}
                        >
                            <div className="flex-grow-1 mb-2 mb-md-0">
                                <h5 className="mb-1">{task.title}</h5>
                                {task.description && <p className="mb-1 text-muted small">{task.description}</p>}
                                {task.due_date && <small className="text-muted">Due: {task.due_date}</small>}
                                <div className="mt-2">
                                    <span className={`badge ${task.status?.name === 'done' ? 'bg-success' :
                                            task.status?.name === 'in_progress' ? 'bg-warning text-dark' :
                                                'bg-secondary'
                                        }`}>
                                        {task.status?.name || 'No status'}
                                    </span>
                                </div>
                            </div>

                            <div className="d-flex gap-2 flex-wrap">
                                <Link
                                    to={`/tasks/${task.id}/edit`}
                                    className="btn btn-outline-primary btn-sm"
                                >
                                    Edit
                                </Link>
                                <button
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() => handleDelete(task.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>

                {lastPage > 1 && (
                    <nav className="mt-4">
                        <ul className="pagination justify-content-center">
                            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                                <button className="page-link" onClick={() => goToPage(currentPage - 1)}>Previous</button>
                            </li>
                            {[...Array(lastPage)].map((_, i) => (
                                <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                                    <button className="page-link" onClick={() => goToPage(i + 1)}>{i + 1}</button>
                                </li>
                            ))}
                            <li className={`page-item ${currentPage === lastPage ? 'disabled' : ''}`}>
                                <button className="page-link" onClick={() => goToPage(currentPage + 1)}>Next</button>
                            </li>
                        </ul>
                    </nav>
                )}
            </div>
        </div>
    )
}
