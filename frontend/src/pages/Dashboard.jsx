import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext';
import { analyzeUI } from '../services/api';


function Dashboard() {
    const { userName, logout } = useAuth()
    const navigate = useNavigate()
    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <div>
            <h2>Dashboard</h2>
            <p>Welcome, {userName}!</p>
            <button onClick={() => { navigate('/analyze') }}>New Analysis</button>
            <button onClick={() => { navigate('/history') }}>View History</button>
            <button onClick={handleLogout}>Logout</button>
        </div>
    )
}

export default Dashboard