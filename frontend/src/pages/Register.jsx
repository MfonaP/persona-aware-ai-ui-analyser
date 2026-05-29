import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { registerUser, loginUser, getMe } from '../services/api'

function Register() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError(null)
        try {
            await registerUser({ name, email, password })
            const loginResponse = await loginUser({ email, password })
            const token = loginResponse.data.access_token
            localStorage.setItem('token', token)
            const meResponse = await getMe()
            login(token, meResponse.data.name)
            navigate('/dashboard')
        } catch (err) {
            setError('Registration failed. Please try again.')
        }
    }

    return (
        <div className="auth-page">
            {/* Logo */}
            <div className="auth-logo">
                <svg width="38" height="24" viewBox="0 0 38 24" fill="none">
                    <circle cx="13" cy="12" r="12" fill="#8B5CF6" opacity="0.9" />
                    <circle cx="25" cy="12" r="12" fill="#8B5CF6" opacity="0.6" />
                </svg>
                <span className="auth-logo-text">Hemotion</span>
            </div>
            <p className="auth-subtitle">Create your account to start analyzing.</p>

            <div className="auth-card">
                {/* Tab Toggle */}
                <div className="auth-tabs">
                    <button
                        className="auth-tab"
                        onClick={() => navigate('/login')}
                    >
                        Sign In
                    </button>
                    <button className="auth-tab active">Sign Up</button>
                </div>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Display Name</label>
                        <input
                            className="form-input"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input
                            className="form-input"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            className="form-input"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-full btn-lg"
                        style={{ marginTop: '8px' }}
                    >
                        Create Account
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Register