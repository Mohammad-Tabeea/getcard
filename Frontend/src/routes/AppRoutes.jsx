import { Routes, Route } from 'react-router-dom'
import Login from '../pages/Login'
import TaskList from '../pages/TaskList'
import TaskForm from '../pages/TaskForm'

export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/tasks" element={<TaskList />} />
            <Route path="/tasks/new" element={<TaskForm />} />
            <Route path="/tasks/edit/:id" element={<TaskForm />} />
            <Route path="*" element={<Login />} />
        </Routes>
    )
}
