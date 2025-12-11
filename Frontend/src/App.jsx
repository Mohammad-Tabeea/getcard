import { Routes, Route, Navigate } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from './context/AuthContext'

import Login from './pages/Login'
import TaskList from './pages/TaskList'
import TaskForm from './pages/TaskForm'

export default function App() {
    const { token } = useContext(AuthContext)

    const PrivateRoute = ({ children }) => {
        return token ? children : <Navigate to="/login" />
    }

    return (
        <Routes>
    <Route path="/login" element={<Login />} />

    <Route
        path="/"
        element={
            <PrivateRoute>
                <TaskList />
            </PrivateRoute>
        }
    />

    <Route
        path="/tasks"
        element={
            <PrivateRoute>
                <TaskList />
            </PrivateRoute>
        }
    />

    <Route
        path="/tasks/create"
        element={
            <PrivateRoute>
                <TaskForm />
            </PrivateRoute>
        }
    />
    <Route
        path="/tasks/:id/edit"
        element={
            <PrivateRoute>
                <TaskForm />
            </PrivateRoute>
        }
    />
</Routes>

    )
}
