// This component displays the user's analysis history.
// It fetches the history data from the backend API when the
// component mounts, and displays a list of past analyses.
// Each analysis item is clickable, allowing the user to navigate to the
// results page for that specific analysis. If there are no analyses,
// it shows a message prompting the auser to start a new analysis.
// It also includes a button to navigate back to the dashboard.
// The component uses the Layout component for consistent styling and
// structure across the app.


import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getHistory } from '../services/api'
import Layout from '../components/Layout'
import { Clock, ChevronRight, BarChart2 } from 'lucide-react'

function History() {
    const navigate = useNavigate()
    const [history, setHistory] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchHistory = async () => {
        try {
            const response = await getHistory()
            setHistory(response.data)
        } catch (error) {
            console.error('Error fetching history:', error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchHistory()
    }, [])

    return (
        <Layout title="My Analyses">
            <div style={{ maxWidth: '800px' }}>
                {/* Header */}
                <div className="page-header">
                    <h1 className="page-title">My Analyses</h1>
                    <p className="page-description">
                        All your past UI/UX evaluations in one place
                    </p>
                </div>

                {loading ? (
                    <div className="loading-state">
                        <div className="loading-spinner" style={{
                            width: '32px', height: '32px',
                            borderColor: 'var(--color-primary-muted)',
                            borderTopColor: 'var(--color-primary)',
                            borderWidth: '3px',
                        }} />
                        <p style={{ color: 'var(--text-secondary)' }}>Loading your analyses...</p>
                    </div>
                ) : history.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">
                            <BarChart2 size={28} color="var(--text-muted)" />
                        </div>
                        <h3 className="empty-state-title">No analyses yet</h3>
                        <p className="empty-state-text">
                            Upload a design and run your first analysis to see it here.
                        </p>
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate('/dashboard')}
                            style={{ marginTop: '8px' }}
                        >
                            Start Analyzing
                        </button>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {history.map((item) => (
                            <div
                                key={item.analysis_id}
                                className="history-item"
                                onClick={() => navigate('/results', {
                                    state: { analysis: item, feedback: item.feedback }
                                })}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                                    <div style={{
                                        width: '40px', height: '40px',
                                        borderRadius: 'var(--radius-md)',
                                        background: 'var(--color-primary-muted)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        flexShrink: 0,
                                    }}>
                                        <BarChart2 size={18} color="var(--color-primary)" />
                                    </div>
                                    <div>
                                        <p className="history-item-title">
                                            Analysis #{item.analysis_id}
                                        </p>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                                            <Clock size={11} color="var(--text-muted)" />
                                            <p className="history-item-date">
                                                {new Date(item.created_at).toLocaleDateString('en-GB', {
                                                    day: 'numeric', month: 'short', year: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <ChevronRight size={16} color="var(--text-muted)" />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    )
}

export default History