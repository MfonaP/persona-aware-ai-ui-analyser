// this component defines the PersonaModal,
// which is a modal dialog that allows users to input
// details about a persona for analyzing a UI design.
// It includes form fields for persona name, age, location, hobbies,
// lifestyle habits, technical literacy, disabilities, device preference,
// needs, and pain points. The modal also allows users to upload or
// change the screenshot of the design they want to analyze. 
// When the form is submitted, it sends the data to the analyzeUI API 
// endpoint and handles loading and error states accordingly.

import { useState, useRef } from 'react'
import { analyzeUI } from '../services/api'
import { X } from 'lucide-react'


function PersonaModal({ screenshot, screenshotPreview, onClose, onResult, setAnalyzing, onChangeImage }) {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [persona, onPersonaChange] = useState({
        persona_name: '',
        age: '',
        location: '',
        hobbies: '',
        lifestyle_habits: '',
        technical_literacy: 3,
        occupation: '',
        disabilities: [],
        device_preference: 'Mobile First',
        needs: '',
        pain_points: '',
    })

    const imageInputRef = useRef(null)
    const [localPreview, setLocalPreview] = useState(screenshotPreview)
    const [localScreenshot, setLocalScreenshot] = useState(screenshot)
    const [avatarPreview, setAvatarPreview] = useState(null)
    const avatarInputRef = useRef(null)

    const handleAvatarChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setAvatarPreview(URL.createObjectURL(file))
            setPersona({ ...persona, avatar: file })
        }
    }

    const handleChangeImage = (e) => {
        const file = e.target.files[0]
        if (file) {
            setLocalPreview(URL.createObjectURL(file))
            setLocalScreenshot(file)
            onChangeImage(file)
        }
    }


    const disabilityOptions = ['Visual Impairment', 'Cognitive Disability', 'Color Blindness', 'None']

    const toggleDisability = (option) => {
        onPersonaChange(prev => ({
            ...prev,
            disabilities: prev.disabilities.includes(option)
                ? prev.disabilities.filter(d => d !== option)
                : [...prev.disabilities, option]
        }))
    }

    // this function handles the form submission for analyzing the UI design.
    // It gathers all the persona details and the screenshot into a FormData 
    // object, sends it to the analyzeUI API endpoint, and manages loading and 
    // error states. If the analysis is successful, it calls the onResult 
    // callback with the response data.

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)
        setAnalyzing(true)

        try { // Gather form data into FormData object for submission
            const formData = new FormData()
            formData.append('screenshot', localScreenshot)
            formData.append('persona_name', persona.persona_name)
            formData.append('age', persona.age)
            formData.append('location', persona.location)
            formData.append('hobbies', persona.hobbies)
            formData.append('occupation', persona.occupation)
            formData.append('lifestyle_habits', persona.lifestyle_habits)
            formData.append('technical_literacy', persona.technical_literacy)
            formData.append('disabilities', persona.disabilities.join(', '))
            formData.append('device_preference', persona.device_preference)
            formData.append('needs', persona.needs)
            formData.append('pain_points', persona.pain_points)

            const response = await analyzeUI(formData)
            console.log('Full response:', response)
            console.log('Response data:', response.data)
            onResult({
                analysis_id: response.data.analysis_id,
                ...response.data.result
            })
            console.log("FINAL RESULT OBJECT:", {
                analysis_id: response.data.analysis_id,
                ...response.data.result
            })
        } catch (err) {
            setError('Analysis failed. Please try again.')
            setAnalyzing(false)
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            {/* Overlay */}
            <div
                onClick={onClose}
                style={{
                    position: 'fixed', inset: 0,
                    background: 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(4px)',
                    zIndex: 200,
                }}
            />

            {/* Modal Container */}
            <div style={{
                position: 'fixed',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '680px',
                maxHeight: '90vh',
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-xl)',
                boxShadow: 'var(--shadow-lg)',
                zIndex: 201,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
            }}>
                {/* Modal Header */}

                <div style={{
                    padding: '20px 24px',
                    borderBottom: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexShrink: 0,
                }}>
                    <div>
                        <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 700, color: 'var(--text-primary)' }}>
                            Define Your Persona
                        </h2>
                        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)', marginTop: '2px' }}>
                            Tell us who this design is for
                        </p>
                    </div>
                    <button className="navbar-icon-btn" onClick={onClose}>
                        <X size={18} />
                    </button>
                </div>

                {/* Modal Body */}
                <div style={{ overflowY: 'auto', padding: '24px', flex: 1 }}>

                    {/* Screenshot preview and change button */}
                    <div style={{ position: 'relative', marginBottom: '24px' }}>
                        <img
                            src={localPreview}
                            alt="Design preview"
                            style={{
                                width: '100%',
                                maxHeight: '160px',
                                objectFit: 'contain',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-color)',
                                background: 'var(--bg-input)',
                            }}
                        />

                        <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => imageInputRef.current.click()}
                            style={{
                                position: 'absolute',
                                bottom: '8px', right: '8px',
                            }}
                        >
                            Change Image
                        </button>
                        <input
                            ref={imageInputRef}
                            type="file"
                            accept="image/*"
                            style={{ display: 'none' }}
                            onChange={handleChangeImage}
                        />
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    {/* Form fields for persona details */}
                    <form onSubmit={handleSubmit}>
                        {/* Avatar Upload */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '20px' }}>
                            <div
                                onClick={() => avatarInputRef.current.click()}
                                style={{
                                    width: '80px', height: '80px',
                                    borderRadius: '50%',
                                    border: '2px dashed var(--color-primary)',
                                    background: avatarPreview ? 'transparent' : 'var(--color-primary-muted)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    cursor: 'pointer', overflow: 'hidden',
                                    transition: 'var(--transition)',
                                }}
                            >
                                {avatarPreview ? (
                                    <img src={avatarPreview} alt="Persona avatar"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    <span style={{ fontSize: '28px' }}>👤</span>
                                )}
                            </div>
                            <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '6px' }}>
                                {avatarPreview ? 'Click to change avatar' : 'Upload persona avatar'}
                            </p>
                            <input
                                ref={avatarInputRef}
                                type="file"
                                accept="image/*"
                                style={{ display: 'none' }}
                                onChange={handleAvatarChange}
                            />
                        </div>
                        <div className="grid-2">
                            <div className="form-group">
                                <label className="form-label">Persona Name *</label>
                                <input className="form-input" type="text" placeholder="e.g. Phylea"
                                    value={persona.persona_name}
                                    onChange={(e) => onPersonaChange({ ...persona, persona_name: e.target.value })}
                                    required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Age *</label>
                                <input className="form-input" type="number" placeholder="e.g. 25"
                                    value={persona.age}
                                    onChange={(e) => onPersonaChange({ ...persona, age: e.target.value })}
                                    required />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Location</label>
                            <input className="form-input" type="text" placeholder="e.g. Ancienne Route, Bonaberi, Douala"
                                value={persona.location}
                                onChange={(e) => onPersonaChange({ ...persona, location: e.target.value })} required />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Occupation</label>
                            <input className="form-input" type="text" placeholder="e.g. Software Engineer"
                                value={persona.occupation}
                                onChange={(e) => onPersonaChange({ ...persona, occupation: e.target.value })} required />
                        </div>

                        <div className="grid-2">
                            <div className="form-group">
                                <label className="form-label">Hobbies</label>
                                <textarea className="form-textarea" placeholder="e.g. Reading, music..."
                                    value={persona.hobbies}
                                    onChange={(e) => onPersonaChange({ ...persona, hobbies: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Lifestyle Habits</label>
                                <textarea className="form-textarea" placeholder="e.g. Uses phone mostly at night..."
                                    value={persona.lifestyle_habits}
                                    onChange={(e) => onPersonaChange({ ...persona, lifestyle_habits: e.target.value })} required />
                            </div>
                        </div>

                        {/* Technical literacy slider */}
                        <div className="form-group">
                            <label className="form-label">
                                Technical Literacy
                                <span className="slider-value">{persona.technical_literacy}/5</span>
                            </label>
                            <input className="form-slider" type="range" min="1" max="5"
                                value={persona.technical_literacy}
                                onChange={(e) => onPersonaChange({ ...persona, technical_literacy: e.target.value })} />
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Not tech savvy</span>
                                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Very tech savvy</span>
                            </div>
                        </div>

                        {/* Disabilities checkboxes */}

                        <div className="form-group">
                            <label className="form-label">Disabilities</label>
                            <div className="checkbox-group">
                                {disabilityOptions.map(option => (
                                    <label
                                        key={option}
                                        className={`checkbox-pill ${persona.disabilities.includes(option) ? 'checked' : ''}`}
                                        onClick={() => toggleDisability(option)}
                                    >
                                        {option}
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Device preference dropdown */}
                        <div className="form-group">
                            <label className="form-label">Device Preference</label>
                            <select className="form-select"
                                value={persona.device_preference}
                                onChange={(e) => onPersonaChange({ ...persona, device_preference: e.target.value })}>
                                <option value="Mobile First">Mobile First</option>
                                <option value="Desktop First">Desktop First</option>
                                <option value="Both">Both</option>
                            </select>
                        </div>

                        <div className="grid-2">
                            <div className="form-group">
                                <label className="form-label">Needs *</label>
                                <textarea className="form-textarea" placeholder="What does this user need from the design?"
                                    value={persona.needs}
                                    onChange={(e) => onPersonaChange({ ...persona, needs: e.target.value })}
                                    required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Pain Points *</label>
                                <textarea className="form-textarea" placeholder="What frustrates this user?"
                                    value={persona.pain_points}
                                    onChange={(e) => onPersonaChange({ ...persona, pain_points: e.target.value })}
                                    required />
                            </div>
                        </div>

                        {/* submit button with loading state */}
                        <button
                            type="submit"
                            className="btn btn-primary btn-full"
                            disabled={loading}
                            style={{ marginTop: '8px', padding: '14px' }}
                        >
                            {loading ? (
                                <><span className="loading-spinner" /> Analyzing your design...</>
                            ) : (
                                'Analyze Design'
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default PersonaModal