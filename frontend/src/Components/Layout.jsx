
import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
    Sun, Moon, Bell, LogOut, User,
    Settings, ChevronLeft, ChevronRight,
    PlusCircle, FolderOpen, LayoutDashboard
} from 'lucide-react'
import { useCanvas } from '../context/CanvasContext'



function Layout({ children, title }) {
    const navigate = useNavigate()
    const location = useLocation()
    const { userName, logout } = useAuth()
    const [collapsed, setCollapsed] = useState(false)
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light')
    const { canvases, setActiveCanvas, addCanvas } = useCanvas()

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        localStorage.setItem('theme', theme)
    }, [theme])

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light')
    }

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    const sidebarWidth = collapsed ? '64px' : '248px'

    return (
        <div className="app-shell">
            {/* Sidebar */}
            <aside className="sidebar" style={{ width: sidebarWidth, transition: 'width 0.25s ease' }}>

                {/* Logo */}
                <div className="sidebar-logo" style={{ justifyContent: collapsed ? 'center' : 'flex-start' }}>
                    <svg width="32" height="20" viewBox="0 0 38 24" fill="none" style={{ flexShrink: 0 }}>
                        <circle cx="13" cy="12" r="12" fill="#8B5CF6" opacity="0.9" />
                        <circle cx="25" cy="12" r="12" fill="#8B5CF6" opacity="0.6" />
                    </svg>
                    {!collapsed && <span className="sidebar-logo-text">Hemotion</span>}
                </div>

                {/* New Canvas Button */}
                {!collapsed ? (
                    <button className="sidebar-new-btn" onClick={() => {
                        addCanvas({
                            name: `Canvas ${canvases.length + 1}`,
                            screenshot: null,
                            preview: null,
                            result: null
                        })
                        setActiveCanvas(canvases.length) // Set the new canvas as active
                        navigate('/dashboard')
                    }}>

                        <PlusCircle size={15} />
                        Create New Canvas
                    </button>
                ) : (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0' }}>
                        <button className="navbar-icon-btn" onClick={() => navigate('/analyze')} title="New Canvas">
                            <PlusCircle size={18} />
                        </button>
                    </div>
                )}

                {/* Nav */}
                <nav className="sidebar-nav">
                    {!collapsed && <p className="sidebar-section-label">Canvases</p>}

                    <button
                        className={`sidebar-nav-item ${location.pathname === '/dashboard' ? 'active' : ''}`}
                        onClick={() => navigate('/dashboard')}
                        title="Dashboard"
                        style={{ justifyContent: collapsed ? 'center' : 'flex-start' }}
                    >
                        <LayoutDashboard size={16} />
                        {!collapsed && 'Dashboard'}
                    </button>

                    <button
                        className={`sidebar-nav-item ${location.pathname === '/history' ? 'active' : ''}`}
                        onClick={() => navigate('/history')}
                        title="My Analyses"
                        style={{ justifyContent: collapsed ? 'center' : 'flex-start' }}
                    >
                        <FolderOpen size={16} />
                        {!collapsed && 'My Analyses'}
                    </button>
                </nav>

                {/* Footer */}
                <div className="sidebar-footer">
                    <button
                        className="sidebar-footer-item"
                        title="Profile"
                        style={{ justifyContent: collapsed ? 'center' : 'flex-start' }}
                    >
                        <User size={16} />
                        {!collapsed && 'Profile'}
                    </button>
                    <button
                        className="sidebar-footer-item"
                        title="Settings"
                        style={{ justifyContent: collapsed ? 'center' : 'flex-start' }}
                    >
                        <Settings size={16} />
                        {!collapsed && 'Settings'}
                    </button>
                    <button
                        className="sidebar-footer-item"
                        onClick={handleLogout}
                        title="Log out"
                        style={{ justifyContent: collapsed ? 'center' : 'flex-start', color: 'var(--color-error)' }}
                    >
                        <LogOut size={16} />
                        {!collapsed && 'Log out'}
                    </button>
                </div>
            </aside>

            {/* ── Main ── */}
            <div className="main-content" style={{ marginLeft: sidebarWidth, transition: 'margin-left 0.25s ease' }}>

                {/* Navbar */}
                <header className="navbar">
                    <div className="navbar-left" style={{ gap: '12px' }}>
                        {/* Collapse toggle */}
                        <button className="navbar-icon-btn" onClick={() => setCollapsed(prev => !prev)} title="Toggle sidebar">
                            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                        </button>
                        <span className="navbar-title">{title}</span>
                    </div>

                    <div className="navbar-right" style={{ gap: '4px', alignItems: 'center' }}>
                        {/* Welcome */}
                        <span style={{
                            fontSize: '13px',
                            color: 'var(--text-secondary)',
                            marginRight: '8px',
                            fontWeight: 600
                        }}>
                            Welcome, {userName}
                        </span>

                        {/* Theme toggle */}
                        <button className="navbar-icon-btn" onClick={toggleTheme} title="Toggle theme">
                            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                        </button>

                        {/* Notifications */}
                        <button className="navbar-icon-btn" title="Notifications">
                            <Bell size={18} />
                        </button>

                        {/* Logout */}
                        <button
                            className="navbar-icon-btn"
                            onClick={handleLogout}
                            title="Log out"
                            style={{ color: 'var(--color-error)' }}
                        >
                            <LogOut size={18} />
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <div className="page-content">
                    {children}
                </div>
            </div>
        </div >
    )
}

export default Layout