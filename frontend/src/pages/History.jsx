// This component displays the user's analysis history.
// It fetches the history data from the backend API when the
// component mounts, and displays a list of past analyses.
// Each analysis item is clickable, allowing the user to navigate to the
// results page for that specific analysis. If there are no analyses,
// it shows a message prompting the user to start a new analysis.
// It also includes a button to navigate back to the dashboard.
// The component uses the Layout component for consistent styling and
// structure across the app.


import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getHistory } from '../services/api'
import Layout from '../Components/Layout'

function History() {
    const navigate = useNavigate()
    const [history, setHistory] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchHistory = async () => { // Fetches the user's analysis history from the backend API. It sets the loading state to true while fetching, and updates the history state with the response data. If there's an error during fetching, it logs the error to the console. Finally, it sets loading to false after the fetch is complete.
        try {
            const response = await getHistory()
            setHistory(response.data)
        } catch (error) {
            console.error('Error fetching history:', error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { // useEffect hook to fetch history data when the component mounts. It calls the fetchHistory function defined above to retrieve the user's analysis history from the backend API.
        fetchHistory()
    }, [])

    if (loading) return <p>Loading history...</p> // Show loading state while fetching history

    return ( // Render the history page with a list of past analyses. If there are no analyses, show a message prompting the user to start a new analysis. Each analysis item is clickable and navigates to the results page for that specific analysis. Also includes a button to navigate back to the dashboard.
        <Layout title="My Analyses">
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
        </Layout>
    )
}
export default History