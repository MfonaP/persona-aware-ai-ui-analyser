import { createContext, useState, useContext } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [token, setToken] = useState(localStorage.getItem('token') || null)
    const [userName, setUserName] = useState(localStorage.getItem('userName') || null)

    const login = (accessToken, name) => {
        localStorage.setItem('token', accessToken)
        localStorage.setItem('userName', name)
        setToken(accessToken)
        setUserName(name)

        return accessToken
    }

    const logout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('userName')
        setToken(null)
        setUserName(null)
    }

    return (
        <AuthContext.Provider value={{ token, userName, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}