import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { AuthContext } from '../context/AuthContext'

export default function Login() {
    const { login } = useContext(AuthContext)
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        try {
            const res = await api.post('/auth/login', { email, password })
            const token = res.data.token
            const user = res.data.data
            if (!token) throw new Error('No token returned from server')
            login({ token, user })
            navigate('/')
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Login failed')
        }
    }

    return (
        <div className="d-flex justify-content-center align-items-center vh-100"
            style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #162447 100%)' }}>

            <div className="card shadow-lg p-4"
                style={{ maxWidth: '400px', width: '100%', borderRadius: '1rem', backgroundColor: '#0f3460' }}>

                <h2 className="text-center mb-4 fw-bold text-primary">Welcome Back</h2>

                {error && (
                    <div className="alert alert-danger text-center shadow-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label fw-semibold text-light">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="form-control shadow-sm"
                            placeholder="example@mail.com"
                            style={{
                                backgroundColor: '#1f4068',
                                color: '#fff',
                                border: '1px solid #162447',
                                transition: 'all 0.3s'
                            }}
                            onFocus={(e) => e.target.style.boxShadow = '0 0 8px #00a8cc'}
                            onBlur={(e) => e.target.style.boxShadow = 'none'}
                        />
                    </div>

                    <div className="mb-4">
                        <label className="form-label fw-semibold text-light">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="form-control shadow-sm"
                            placeholder="••••••••"
                            style={{
                                backgroundColor: '#1f4068',
                                color: '#fff',
                                border: '1px solid #162447',
                                transition: 'all 0.3s'
                            }}
                            onFocus={(e) => e.target.style.boxShadow = '0 0 8px #00a8cc'}
                            onBlur={(e) => e.target.style.boxShadow = 'none'}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn w-100 py-2 fw-bold shadow"
                        style={{
                            fontSize: '1.1rem',
                            borderRadius: '0.5rem',
                            backgroundColor: '#00a8cc',
                            border: 'none',
                            transition: 'all 0.3s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0097b2'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#00a8cc'}
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    )
}
