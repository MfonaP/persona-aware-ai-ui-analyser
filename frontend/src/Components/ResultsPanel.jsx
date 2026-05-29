import { PieChart, Pie, Cell, Legend, Tooltip } from 'recharts'
import { BarChart2 } from 'lucide-react'

function ResultsPanel({ result, analyzing }) {

    if (analyzing) {
        return (
            <div style={{
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px',
                padding: '24px',
            }}>
                <div className="loading-spinner" style={{
                    width: '36px', height: '36px',
                    borderColor: 'var(--color-primary-muted)',
                    borderTopColor: 'var(--color-primary)',
                    borderWidth: '3px',
                }} />
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                    Analyzing your design...
                </p>
            </div>
        )
    }

    if (!result) {
        return (
            <div style={{
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                padding: '24px',
                textAlign: 'center',
            }}>
                <div className="empty-state-icon">
                    <BarChart2 size={28} color="var(--text-muted)" />
                </div>
                <h3 className="empty-state-title">No Analysis Yet.</h3>
                <p className="empty-state-text">
                    Upload a design and click Analyze to see results here.
                </p>
            </div>
        )
    }

    const severityData = [
        { name: 'High', value: result.severity_summary?.high || 0, color: '#F87171' },
        { name: 'Medium', value: result.severity_summary?.medium || 0, color: '#FBBF24' },
        { name: 'Low', value: result.severity_summary?.low || 0, color: '#34D399' },
    ]

    return (
        <div style={{
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
        }}>
            {/* Header */}
            <div style={{
                padding: '16px 20px',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
            }}>
                <h3 style={{ fontSize: 'var(--font-size-md)', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Analysis Results
                </h3>
                <div className="score-display" style={{
                    width: '52px', height: '52px',
                    border: '3px solid var(--color-primary)',
                    boxShadow: '0 0 0 5px var(--color-primary-muted)',
                }}>
                    <span className="score-number" style={{ fontSize: '18px' }}>
                        {result.overall_score || 0}
                    </span>
                    <span className="score-label">/ 100</span>
                </div>
            </div>

            {/* Scrollable content */}
            <div style={{ overflowY: 'auto', flex: 1, padding: '16px 20px' }}>

                {/* Severity Chart */}
                <div style={{ marginBottom: '20px' }}>
                    <p style={{
                        fontSize: 'var(--font-size-xs)',
                        fontWeight: 700,
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        marginBottom: '8px'
                    }}>
                        Severity Summary
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {severityData.map(item => (
                            <div key={item.name} style={{
                                flex: 1,
                                padding: '10px',
                                borderRadius: 'var(--radius-md)',
                                background: `${item.color}20`,
                                textAlign: 'center',
                            }}>
                                <p style={{ fontSize: '22px', fontWeight: 900, color: item.color }}>
                                    {item.value}
                                </p>
                                <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>
                                    {item.name}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Violations */}
                <p style={{
                    fontSize: 'var(--font-size-xs)',
                    fontWeight: 700,
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    marginBottom: '10px'
                }}>
                    Violations ({result.violations?.length || 0})
                </p>

                {result.violations?.map((violation, index) => (
                    <div key={index} className="violation-card">
                        <div className="violation-header">
                            <h4 className="violation-title">{violation.title}</h4>
                            <span className={`badge badge-${violation.severity?.toLowerCase()}`}>
                                {violation.severity}
                            </span>
                        </div>

                        <div className="violation-section">
                            <p className="violation-section-label">What's wrong</p>
                            <p className="violation-section-text">{violation.explanation}</p>
                        </div>

                        <div className="violation-section">
                            <p className="violation-section-label">Impact on persona</p>
                            <p className="violation-section-text">{violation.persona_impact}</p>
                        </div>

                        <div className="violation-suggestion">
                            💡 {violation.suggestion}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ResultsPanel