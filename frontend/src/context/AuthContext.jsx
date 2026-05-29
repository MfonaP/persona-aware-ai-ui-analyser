//this file defines the AuthContext for managing user authentication 
//across the app. It provides a context with the current token and user name,
//as well as login and logout functions. The login function saves the 
//token and user name to localStorage because it needs to persist the authentication state,
//and updates the context state, while the logout function clears this information.
//This allows components throughout the app to access authentication
//state and perform login/logout actions as needed.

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