import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import AuthContext from './AuthContext'

export default function AuthProvider({ children }) {
    const navigate = useNavigate()
    const [token, setToken] = useState(localStorage.getItem('token') || '')
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'))

    useEffect(() => {
        if (token) localStorage.setItem('token', token)
        else localStorage.removeItem('token')
    }, [token])

    useEffect(() => {
        if (user) localStorage.setItem('user', JSON.stringify(user))
        else localStorage.removeItem('user')
    }, [user])

    const login = ({ token: t, user: u }) => {
        setToken(t)
        setUser(u)
    }

    const logout = async () => {
        try {
            await api.post('/auth/logout')
        } catch {
        }
        setToken('')
        setUser(null)
        navigate('/login')
    }

    return (
        <AuthContext.Provider value={{ token, user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}
