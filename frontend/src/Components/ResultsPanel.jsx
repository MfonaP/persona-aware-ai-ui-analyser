
import { useState } from 'react'
import { PieChart, Pie, Cell, Legend, Tooltip } from 'recharts'
import { BarChart2 } from 'lucide-react'
import { sendFollowUp } from '../services/api'

console.log(result)
function ResultsPanel({ result, analyzing }) {

    const [messages, setMessages] = useState([])
    const [input, setInput] = useState('')
    const [chatLoading, setChatLoading] = useState(false)

    const handleSend = async () => {
        if (!input.trim() || !result) return
        const question = input
        setInput('')
        setMessages(prev => [...prev, { question, response: '...' }])
        setChatLoading(true)

        try {
            const response = await sendFollowUp(result.analysis_id, question)
            setMessages(prev => prev.map((msg, i) =>
                i === prev.length - 1
                    ? { ...msg, response: response.data.response }
                    : msg
            ))
        } catch (err) {
            setMessages(prev => prev.map((msg, i) =>
                i === prev.length - 1
                    ? { ...msg, response: 'Failed to get response. Please try again.' }
                    : msg
            ))
        } finally {
            setChatLoading(false)
        }
    }

    return (
        <div style={{
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
        }}>
            {/* Header — always visible */}
            <div style={{
                padding: '16px 20px',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexShrink: 0,
            }}>
                <h3 style={{ fontSize: 'var(--font-size-md)', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Analysis Results
                </h3>
                {result && (
                    <div className="score-display" style={{
                        width: '52px', height: '52px',
                        border: '3px solid var(--color-primary)',
                        boxShadow: '0 0 0 5px var(--color-primary-muted)',
                    }}>
                        <span className="score-number" style={{ fontSize: '18px' }}>{result.overall_score || 0}</span>
                        <span className="score-label">/ 100</span>
                    </div>
                )}
            </div>

            {/* Results area — scrollable */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
                {analyzing ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '16px' }}>
                        <div className="loading-spinner" style={{ width: '36px', height: '36px', borderColor: 'var(--color-primary-muted)', borderTopColor: 'var(--color-primary)', borderWidth: '3px' }} />
                        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>Analyzing your design...</p>
                    </div>
                ) : !result ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '12px', textAlign: 'center' }}>
                        <div className="empty-state-icon"><BarChart2 size={28} color="var(--text-muted)" /></div>
                        <h3 className="empty-state-title">No Analysis Yet.</h3>
                        <p className="empty-state-text">Upload a design and click Analyze to see results here.</p>
                    </div>
                ) : (
                    <>
                        {/* Severity summary */}
                        <div style={{ marginBottom: '20px' }}>
                            <p style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>
                                Severity Summary
                            </p>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                {[
                                    { name: 'High', value: result.severity_summary?.high || 0, color: '#F87171' },
                                    { name: 'Medium', value: result.severity_summary?.medium || 0, color: '#FBBF24' },
                                    { name: 'Low', value: result.severity_summary?.low || 0, color: '#34D399' },
                                ].map(item => (
                                    <div key={item.name} style={{ flex: 1, padding: '10px', borderRadius: 'var(--radius-md)', background: `${item.color}20`, textAlign: 'center' }}>
                                        <p style={{ fontSize: '22px', fontWeight: 900, color: item.color }}>{item.value}</p>
                                        <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>{item.name}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Violations */}
                        <p style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>
                            Violations ({result.violations?.length || 0})
                        </p>
                        {result.violations?.map((violation, index) => (
                            <div key={index} className="violation-card">
                                <div className="violation-header">
                                    <h4 className="violation-title">{violation.title}</h4>
                                    <span className={`badge badge-${violation.severity?.toLowerCase()}`}>{violation.severity}</span>
                                </div>
                                <div className="violation-section">
                                    <p className="violation-section-label">What's wrong</p>
                                    <p className="violation-section-text">{violation.explanation}</p>
                                </div>
                                <div className="violation-section">
                                    <p className="violation-section-label">Impact on persona</p>
                                    <p className="violation-section-text">{violation.persona_impact}</p>
                                </div>
                                <div className="violation-suggestion">💡 {violation.suggestion}</div>
                            </div>
                        ))}
                    </>
                )}
            </div>

            {/* Chat — always visible, locked until analysis */}
            <div style={{
                borderTop: '1px solid var(--border-color)',
                padding: '14px 20px',
                flexShrink: 0,
                background: result ? 'var(--bg-card)' : 'var(--bg-input)',
            }}>
                <p style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: result ? 'var(--text-muted)' : 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>
                    {result ? 'Ask Follow-up Questions' : 'Follow-up Questions are only allowed after analysis'}
                </p>

                {/* Messages */}
                {messages.length > 0 && (
                    <div style={{ maxHeight: '160px', overflowY: 'auto', marginBottom: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {messages.map((msg, i) => (
                            <div key={i}>
                                <div style={{ padding: '8px 12px', background: 'var(--color-primary-muted)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)', color: 'var(--color-primary)', marginLeft: '24px' }}>
                                    {msg.question}
                                </div>
                                <div style={{ padding: '8px 12px', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)', marginTop: '4px', marginRight: '24px' }}>
                                    {msg.response}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Input */}
                <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                        className="form-input"
                        placeholder={result ? "Ask about this analysis..." : "Complete an analysis to enable questions..."}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && result && handleSend()}
                        disabled={!result}
                        style={{ flex: 1, opacity: result ? 1 : 0.5, cursor: result ? 'text' : 'not-allowed' }}
                    />
                    <button
                        className="btn btn-primary btn-sm"
                        onClick={handleSend}
                        disabled={!result || chatLoading || !input.trim()}
                        style={{ opacity: result ? 1 : 0.5 }}
                    >
                        {chatLoading ? '...' : 'Send'}
                    </button>
                </div>
            </div>
        </div>
    )

}
export default ResultsPanel