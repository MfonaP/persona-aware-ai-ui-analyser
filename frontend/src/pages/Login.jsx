import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../services/api'
import { getMe } from '../services/api'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError(null)

        try {
            const loginResponse = await loginUser({ email, password })
            console.log('Login response:', loginResponse)
            console.log('Response data:', loginResponse.data)
            const token = loginResponse.data.access_token
            localStorage.setItem('token', token)

            try {
                const meResponse = await getMe()
                login(token, meResponse.data.name)
            } catch (meErr) {
                console.log('getMe error:', meErr)
                login(token, email) // Fallback to email if name retrieval (getMe) fails
            }

            navigate('/dashboard')
        } catch (err) {
            console.log('Login error:', err)
            setError('Invalid email or password')
        }
    }

    return (
        <div>
            <h2>Login</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Password:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Login</button>
            </form>
            <p>Don't have an account? <a href="/register">Register here</a></p>
        </div>
    )
}


export default Login