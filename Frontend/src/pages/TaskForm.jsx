import { useEffect, useState, useContext } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api/axios'
import { AuthContext } from '../context/AuthContext'

export default function TaskForm() {
    const navigate = useNavigate()
    const { id } = useParams()
    const { token } = useContext(AuthContext)
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [dueDate, setDueDate] = useState('')
    const [statusId, setStatusId] = useState('')
    const [statuses, setStatuses] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {
        if (!token) return
        const fetchStatuses = async () => {
            try {
                const res = await api.get('/task-statuses')
                setStatuses(res.data.data || res.data)
            } catch (e) {
                console.error('Error fetching statuses:', e)
                setError('Failed to load task statuses.')
            }
        }
        fetchStatuses()
    }, [token])

    useEffect(() => {
        if (!id || !token) return
        const fetchTask = async () => {
            try {
                const res = await api.get(`/tasks/${id}`)
                const task = res.data.data || res.data
                setTitle(task.title)
                setDescription(task.description || '')
                setDueDate(task.due_date || '')
                setStatusId(task.status?.id || '')
            } catch (e) {
                console.error('Error fetching task:', e)
                setError('Failed to load task details.')
            }
        }
        fetchTask()
    }, [id, token])

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!token) return
        const payload = { title, description, due_date: dueDate, status_id: statusId }
        try {
            if (id) await api.put(`/tasks/${id}`, payload)
            else await api.post('/tasks', payload)
            navigate('/')
        } catch (e) {
            console.error('Error submitting task:', e)
            setError('Failed to submit task. Please try again.')
        }
    }

    return (
        <div
            className="min-vh-100 d-flex justify-content-center align-items-start py-5"
            style={{ background: 'linear-gradient(135deg, #6B73FF 0%, #000DFF 100%)', padding: '2rem 0' }}
        >
            <div className="card shadow-lg p-4 w-100" style={{ maxWidth: '500px', borderRadius: '1rem', backgroundColor: '#ffffff' }}>
                <h2 className="card-title text-center mb-4 fw-bold text-primary">
                    {id ? 'Edit Task' : 'Create Task'}
                </h2>

                {error && (
                    <div className="alert alert-danger text-center shadow-sm mb-3">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Title</label>
                        <input
                            type="text"
                            className="form-control shadow-sm"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter task title"
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-semibold">Description</label>
                        <textarea
                            className="form-control shadow-sm"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={3}
                            placeholder="Enter task description"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-semibold">Due Date</label>
                        <input
                            type="date"
                            className="form-control shadow-sm"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                        />
                    </div>

                    <div className="mb-4">
                        <label className="form-label fw-semibold">Status</label>
                        <select
                            className="form-select shadow-sm"
                            value={statusId}
                            onChange={(e) => setStatusId(e.target.value)}
                            required
                        >
                            <option value="">Select status</option>
                            {statuses.map(s => (
                                <option key={s.id} value={s.id}>{s.name}</option>
                            ))}
                        </select>
                    </div>

                    <button
                        type="submit"
                        className={`btn ${id ? 'btn-warning' : 'btn-success'} w-100 fw-bold shadow`}
                        style={{ fontSize: '1.05rem' }}
                    >
                        {id ? 'Update Task' : 'Create Task'}
                    </button>
                </form>
            </div>
        </div>
    )
}
