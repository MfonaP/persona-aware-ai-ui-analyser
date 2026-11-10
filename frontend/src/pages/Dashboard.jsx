
import { useState, useRef } from 'react'
import Layout from '../components/Layout'
import PersonaModal from '../components/personaModal'
import ResultsPanel from '../components/ResultsPanel'
import { useCanvas } from '../context/CanvasContext'

function Dashboard() {
    const { canvases, addCanvas, closeCanvas, updateCanvas, activeCanvas, setActiveCanvas } = useCanvas()
    const [showModal, setShowModal] = useState(false)
    const [analyzing, setAnalyzing] = useState(false)
    const fileInputRef = useRef(null)
    const [savedPersona, setSavedPersona] = useState({
        persona_name: '', age: '', location: '', hobbies: '',
        lifestyle_habits: '', technical_literacy: 3, occupation: '',
        disabilities: [], device_preference: 'Mobile First',
        needs: '', pain_points: '',
    })

    const current = canvases[activeCanvas] || canvases[0]

    const updateCurrent = (updates) => {
        if (current) updateCanvas(current.id, updates)
    }

    const handleFileDrop = (e) => {
        e.preventDefault()
        const file = e.dataTransfer.files[0]
        if (file && file.type.startsWith('image/')) {
            updateCurrent({ screenshot: file, preview: URL.createObjectURL(file) })
            setShowModal(true)
        }
    }

    const handleFileSelect = (e) => {
        const file = e.target.files[0]
        if (file) {
            updateCurrent({ screenshot: file, preview: URL.createObjectURL(file) })
        }
    }

    const handleChangeImage = (file) => {
        updateCurrent({ screenshot: file, preview: URL.createObjectURL(file) })
    }

    const addNewCanvas = () => {
        addCanvas({
            name: `Canvas ${canvases.length + 1}`,
            screenshot: null,
            preview: null,
            result: null
        })
        setActiveCanvas(canvases.length)
    }

    const currentAnalyzing = current?.analyzing || false

    const [resultWidth, setResultWidth] = useState(420)
    const isResizing = useRef(false)

    const handleMouseDown = () => {
        isResizing.current = true
        document.addEventListener('mousemove', handleMouseMove)
        document.addEventListener('mouseup', handleMouseUp)
    }

    const handleMouseMove = (e) => {
        if (!isResizing.current) return
        const newWidth = window.innerWidth - e.clientX - 20
        if (newWidth > 300 && newWidth < 800) {
            setResultWidth(newWidth)
        }
    }

    const handleMouseUp = () => {
        isResizing.current = false
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
    }

    return (
        <Layout title="Dashboard">
            <div style={{
                display: 'grid',
                gridTemplateColumns: `1fr ${resultWidth}px`,
                gap: '24px',
                height: 'calc(100vh - 120px)',
            }}>

                {/* Canvas Panel */}
                <div style={{
                    background: 'var(--bg-card)',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--border-color)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                }}>
                    {/* Tab bar */}
                    <div style={{
                        padding: '10px 16px',
                        borderBottom: '1px solid var(--border-color)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        overflowX: 'auto',
                        flexShrink: 0,
                    }}>
                        {canvases.map((canvas, index) => (
                            <div
                                key={canvas.id}
                                onClick={() => setActiveCanvas(index)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    padding: '5px 12px',
                                    borderRadius: 'var(--radius-full)',
                                    border: '1px solid var(--border-color)',
                                    background: activeCanvas === index ? 'var(--color-primary-muted)' : 'transparent',
                                    color: activeCanvas === index ? 'var(--color-primary)' : 'var(--text-secondary)',
                                    fontSize: '12px',
                                    fontWeight: activeCanvas === index ? 600 : 400,
                                    cursor: 'pointer',
                                    flexShrink: 0,
                                    userSelect: 'none',
                                }}
                            >
                                {canvas.name}
                                {canvases.length > 1 && (
                                    <span
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            closeCanvas(canvas.id)
                                            if (activeCanvas >= canvases.length - 1) {
                                                setActiveCanvas(Math.max(0, canvases.length - 2))
                                            }
                                        }}
                                        style={{
                                            marginLeft: '2px',
                                            color: 'var(--text-muted)',
                                            fontSize: '16px',
                                            lineHeight: 1,
                                            padding: '0 2px',
                                        }}
                                    >
                                        ×
                                    </span>
                                )}
                            </div>
                        ))}
                        <button
                            onClick={addNewCanvas}
                            style={{
                                padding: '5px 12px',
                                borderRadius: 'var(--radius-full)',
                                border: '1px dashed var(--border-color)',
                                background: 'transparent',
                                color: 'var(--color-primary)',
                                fontSize: '12px',
                                fontWeight: 600,
                                cursor: 'pointer',
                                flexShrink: 0,
                            }}
                        >
                            + New
                        </button>
                    </div>

                    {/* Upload zone */}
                    <div style={{ flex: 1, padding: '24px', position: 'relative', overflow: 'hidden' }}>
                        {current?.preview ? (
                            /* Image preview state */
                            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <div style={{
                                    flex: 1,
                                    border: '1px solid var(--border-color)',
                                    borderRadius: 'var(--radius-lg)',
                                    overflow: 'hidden',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: 'var(--bg-input)',
                                }}>
                                    <img
                                        src={current.preview}
                                        alt="Uploaded design"
                                        style={{
                                            maxWidth: '100%',
                                            maxHeight: '100%',
                                            objectFit: 'contain',
                                            padding: '12px',
                                        }}
                                    />
                                </div>
                                {/* Action buttons */}
                                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                    <button
                                        className="btn btn-secondary btn-sm"
                                        onClick={() => fileInputRef.current.click()}
                                    >
                                        Change Image
                                    </button>
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => setShowModal(true)}
                                    >
                                        Define Persona
                                    </button>
                                </div>
                            </div>
                        ) : (
                            /* Empty drop zone */
                            <div
                                className="upload-area"
                                style={{ height: '100%' }}
                                onDrop={handleFileDrop}
                                onDragOver={(e) => e.preventDefault()}
                                onClick={() => fileInputRef.current.click()}
                            >
                                <div className="upload-icon">⬆️</div>
                                <p className="upload-text">
                                    Drop your design here<br />
                                    PNG, JPG , <span>or browse</span>
                                </p>
                                <p className="upload-hint">Supports PNG, JPG, JPEG</p>
                            </div>
                        )}
                    </div>

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/png, image/jpeg, image/jpg"
                        style={{ display: 'none' }}
                        onChange={handleFileSelect}
                    />
                </div>

                {/* Results Panel */}
                <ResultsPanel result={current?.result} analyzing={analyzing} />
            </div>

            {/* Persona Modal */}
            {showModal && current?.preview && (
                <PersonaModal
                    screenshot={current.screenshot}
                    screenshotPreview={current.preview}
                    persona={savedPersona}
                    onPersonaChange={setSavedPersona}
                    onClose={() => setShowModal(false)}
                    onChangeImage={handleChangeImage}
                    onResult={(result) => {
                        updateCurrent({ result: result })
                        setShowModal(false)
                        setAnalyzing(false)
                    }}
                    setAnalyzing={setAnalyzing}
                />
            )}
        </Layout>
    )
}

export default Dashboard