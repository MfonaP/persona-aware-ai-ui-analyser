import { useLocation, useNavigate } from "react-router-dom"
import { PieChart, Pie, Cell, Legend, Tooltip } from "recharts"
import Layout from "../components/Layout"
import { BarChart2, ArrowLeft, Download } from "lucide-react"

function Results() {
    const location = useLocation()
    const navigate = useNavigate()
    const analysis = location.state?.analysis

    if (!analysis) {
        return (
            <Layout title="Analysis Results">
                <div className="empty-state">
                    <div className="empty-state-icon">
                        <BarChart2 size={28} color="var(--text-muted)" />
                    </div>
                    <h3 className="empty-state-title">Analysis not found</h3>
                    <button className="btn btn-primary" onClick={() => navigate('/history')}>
                        Back to History
                    </button>
                </div>
            </Layout>
        )
    }

    let violations = analysis.violations || []
    let severitySummary = analysis.severity_summary || {}
    let overallScore = analysis.overall_score || 0

    if (analysis.feedback && typeof analysis.feedback === 'string') {
        try {
            const parsed = JSON.parse(analysis.feedback)
            violations = parsed.violations || []
            severitySummary = parsed.severity_summary || {}
            overallScore = parsed.overall_score || 0
        } catch (e) {
            console.error('Failed to parse feedback:', e)
        }
    }

    const severityData = [
        { name: 'High', value: severitySummary.high || 0, color: '#F87171' },
        { name: 'Medium', value: severitySummary.medium || 0, color: '#FBBF24' },
        { name: 'Low', value: severitySummary.low || 0, color: '#34D399' },
    ]

    const scoreColor = overallScore >= 70 ? '#34D399' : overallScore >= 40 ? '#FBBF24' : '#F87171'

    const handleExportPDF = async () => {
        try {
            const token = localStorage.getItem('token')
            const response = await fetch(
                `http://127.0.0.1:8000/analyze/export-pdf/${analysis.analysis_id}`,
                {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Accept': 'application/pdf'
                    }
                }
            )
            if (response.ok) {
                const blob = await response.blob()
                const url = window.URL.createObjectURL(blob)
                const a = document.createElement('a')
                a.href = url
                a.download = `hemotion-analysis-${analysis.analysis_id}.pdf`
                document.body.appendChild(a)
                a.click()
                document.body.removeChild(a)
                window.URL.revokeObjectURL(url)
            } else {
                console.error('Export failed:', response.status)
            }
        } catch (err) {
            console.error('Export failed:', err)
        }
    }

    return (
        <Layout title="Analysis Results">
            <div style={{ maxWidth: '900px' }}>

                <button className="back-link" onClick={() => navigate('/history')}>
                    <ArrowLeft size={14} /> Back to History
                </button>

                {/* Header card */}
                <div className="card" style={{ marginBottom: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
                        <div>
                            <h1 className="page-title">Analysis Results</h1>
                            <p className="page-description">
                                Analysis #{analysis.analysis_id}
                            </p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <button
                                className="btn btn-secondary"
                                onClick={handleExportPDF}
                                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                            >
                                <Download size={15} /> Export PDF
                            </button>

                            {analysis.screenshot && (
                                <div className="card" style={{ marginBottom: '24px' }}>
                                    <h3 className="card-title" style={{ marginBottom: '12px' }}>Analyzed Design</h3>
                                    <img
                                        src={'http://127.0.0.1:8000/${analysis.screenshot}'}
                                        alt="Analyzed design"
                                        style={{
                                            maxWidth: '100%',
                                            borderRadius: 'var(--radius-md)',
                                            border: '1px solid var(--border-color)'
                                        }}
                                    />
                                </div>
                            )}

                            <div style={{
                                width: '80px', height: '80px',
                                borderRadius: '50%',
                                border: `4px solid ${scoreColor}`,
                                boxShadow: `0 0 0 6px ${scoreColor}20`,
                                display: 'flex', flexDirection: 'column',
                                alignItems: 'center', justifyContent: 'center',
                            }}>
                                <span style={{ fontSize: '22px', fontWeight: 900, color: scoreColor, lineHeight: 1 }}>
                                    {overallScore}
                                </span>
                                <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600 }}>/ 100</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Analyzed Design */}
                {analysis.screenshot && (
                    <div className="card" style={{ marginBottom: '24px' }}>
                        <h3 className="card-title" style={{ marginBottom: '12px' }}>
                            Analyzed Design
                        </h3>
                        <img
                            src={`http://127.0.0.1:8000/${analysis.screenshot}`}
                            alt="Analyzed design"
                            style={{
                                maxWidth: '100%',
                                maxHeight: '400px',
                                objectFit: 'contain',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-color)',
                                display: 'block',
                            }}
                        />
                    </div>
                )}

                {/* Severity summary */}
                <div className="card" style={{ marginBottom: '24px' }}>
                    <h3 className="card-title" style={{ marginBottom: '16px' }}>Severity Summary</h3>
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', gap: '12px', flex: 1 }}>
                            {severityData.map(item => (
                                <div key={item.name} style={{
                                    flex: 1, padding: '16px 12px',
                                    borderRadius: 'var(--radius-md)',
                                    background: `${item.color}15`,
                                    border: `1px solid ${item.color}30`,
                                    textAlign: 'center',
                                }}>
                                    <p style={{ fontSize: '32px', fontWeight: 900, color: item.color, lineHeight: 1 }}>
                                        {item.value}
                                    </p>
                                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600, marginTop: '4px' }}>
                                        {item.name}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <PieChart width={180} height={160}>
                            <Pie data={severityData} dataKey="value" nameKey="name"
                                cx={90} cy={75} outerRadius={65} innerRadius={35}>
                                {severityData.map((entry, index) => (
                                    <Cell key={index} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend iconSize={10} />
                        </PieChart>
                    </div>
                </div>

                {/* Violations */}
                <div style={{ marginBottom: '24px' }}>
                    <h3 style={{
                        fontSize: 'var(--font-size-md)', fontWeight: 700,
                        color: 'var(--text-primary)', marginBottom: '16px',
                        display: 'flex', alignItems: 'center', gap: '8px'
                    }}>
                        Violations
                        <span style={{
                            background: 'var(--color-primary-muted)',
                            color: 'var(--color-primary)',
                            padding: '2px 10px',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '12px', fontWeight: 700
                        }}>
                            {violations.length}
                        </span>
                    </h3>

                    {violations.length === 0 ? (
                        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
                            <p style={{ color: 'var(--text-muted)' }}>No violations found.</p>
                        </div>
                    ) : (
                        violations.map((violation, index) => (
                            <div key={index} className="violation-card" style={{ marginBottom: '12px' }}>
                                <div className="violation-header">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <span style={{
                                            width: '24px', height: '24px',
                                            borderRadius: '50%',
                                            background: 'var(--color-primary-muted)',
                                            color: 'var(--color-primary)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontSize: '11px', fontWeight: 700, flexShrink: 0
                                        }}>
                                            {index + 1}
                                        </span>
                                        <h4 className="violation-title">{violation.title}</h4>
                                    </div>
                                    <span className={`badge badge-${violation.severity?.toLowerCase()}`}>
                                        {violation.severity}
                                    </span>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '12px' }}>
                                    <div className="violation-section">
                                        <p className="violation-section-label">What's wrong</p>
                                        <p className="violation-section-text">{violation.explanation}</p>
                                    </div>
                                    <div className="violation-section">
                                        <p className="violation-section-label">Impact on persona</p>
                                        <p className="violation-section-text">{violation.persona_impact}</p>
                                    </div>
                                </div>

                                <div className="violation-suggestion" style={{ marginTop: '12px' }}>
                                    💡 <strong>Suggestion:</strong> {violation.suggestion}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
                    ← Back to Dashboard
                </button>
            </div>
        </Layout>
    )
}

export default Results