import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getHistory } from '../services/api'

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

    if (loading) return <p>Loading history...</p>

    return (
        <div>
            <h2>Analysis History</h2>
            {history.length === 0 ? (
                <p>No analyses yet. Start a new analysis!</p>
            ) : (
                history.map((item) => (
                    <div key={item.analysis_id} onClick={() => navigate('/results', { state: { analysis: item } })}>
                        <p>Analysis #{item.analysis_id}</p>
                        <p>Created: {new Date(item.created_at).toLocaleDateString()}</p>
                    </div>
                ))
            )}
            <button onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
        </div>
    )
}

export default History