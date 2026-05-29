import { useLocation, useNavigate } from "react-router-dom";
import { PieChart, Pie, Cell, Legend, Tooltip } from "recharts";
import Layout from "../Components/Layout";


function Results() {
    const location = useLocation()
    const navigate = useNavigate()
    const analysis = location.state?.analysis

    const severityData = [
        { name: 'Low', value: analysis?.severity_summary?.low || 0, color: '#00C49F' },
        { name: 'Medium', value: analysis?.severity_summary?.medium || 0, color: '#FFA500' },
        { name: 'High', value: analysis?.severity_summary?.high || 0, color: '#FF4444' },
    ]

    return (
        <Layout title="Analysis Results">
            <div>
                <h2>Analysis Results</h2>

                {/* Overall Score */}
                <p>Overall Score: {analysis?.overall_score}/100</p>

                {/* Severity Chart */}
                <PieChart width={300} height={300}>
                    <Pie data={severityData} dataKey="value" nameKey="name">
                        {severityData.map((entry, index) => (
                            <Cell key={index} fill={entry.color} />
                        ))}
                    </Pie>
                    <Legend />
                    <Tooltip />
                </PieChart>

                {/* Violations */}
                {analysis?.violations?.map((violation, index) => (
                    <div key={index}>
                        <h3>{violation.title}</h3>
                        <p><strong>Severity:</strong> {violation.severity}</p>
                        <p>{violation.explanation}</p>
                        <p>{violation.persona_impact}</p>
                        <p><strong>Suggestion:</strong> {violation.suggestion}</p>
                    </div>
                ))}

                {/* Back button */}
                <button onClick={() => navigate('/dashboard')}>
                    Back to Dashboard
                </button>
            </div>
        </Layout>
    )
}

export default Results