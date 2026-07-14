import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { analyzeUI } from '../services/api'
import Layout from '../Components/Layout'

function Analyze() {
    const navigate = useNavigate()

    const [screenshot, setScreenshot] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [persona, setPersona] = useState({
        persona_name: '',
        age: '',
        location: '',
        hobbies: '',
        lifestyle_habits: '',
        technical_literacy: 3,
        disabilities: '',
        device_preference: '',
        needs: '',
        pain_points: '',
    })

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            const formData = new FormData()
            formData.append('screenshot', screenshot)
            formData.append('persona_name', persona.persona_name)
            formData.append('age', persona.age)
            formData.append('location', persona.location)
            formData.append('hobbies', persona.hobbies)
            formData.append('lifestyle_habits', persona.lifestyle_habits)
            formData.append('technical_literacy', persona.technical_literacy)
            formData.append('disabilities', persona.disabilities)
            formData.append('device_preference', persona.device_preference)
            formData.append('needs', persona.needs)
            formData.append('pain_points', persona.pain_points)

            const response = await analyzeUI(formData)
            navigate('/results', { state: { analysis: response.data } })
        } catch (err) {
            setError('Analysis failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Layout title="New Analysis">
            <div>
                <h2>New Analysis</h2>
                {error && <p style={{ color: 'red' }}>{error}</p>}

                <form onSubmit={handleSubmit}>
                    {/* Screenshot Upload */}
                    <div>
                        <label>Upload Your Screenshot:</label>
                        <input
                            type="file"
                            accept="image/png, image/jpeg, image/jpg"
                            onChange={(e) => setScreenshot(e.target.files[0])}
                            required
                        />
                    </div>

                    {/* Persona Details */}
                    <div>
                        <label>Persona Name:</label>
                        <input
                            type="text"
                            value={persona.persona_name}
                            onChange={(e) => setPersona({ ...persona, persona_name: e.target.value })}
                            required
                        />
                    </div>

                    <div>
                        <label>Age:</label>
                        <input
                            type="number"
                            value={persona.age}
                            onChange={(e) => setPersona({ ...persona, age: e.target.value })}
                            required
                        />
                    </div>

                    <div>
                        <label>Location:</label>
                        <input
                            type="text"
                            value={persona.location}
                            onChange={(e) => setPersona({ ...persona, location: e.target.value })}
                            required
                        />
                    </div>

                    <div>
                        <label>Hobbies:</label>
                        <textarea
                            value={persona.hobbies}
                            onChange={(e) => setPersona({ ...persona, hobbies: e.target.value })}
                            required
                        />
                    </div>

                    <div>
                        <label>Lifestyle Habits:</label>
                        <textarea
                            value={persona.lifestyle_habits}
                            onChange={(e) => setPersona({ ...persona, lifestyle_habits: e.target.value })}
                            required
                        />
                    </div>

                    <div>
                        <label>Technical Literacy: {persona.technical_literacy}/5</label>
                        <input
                            type="range"
                            min="1"
                            max="5"
                            value={persona.technical_literacy}
                            onChange={(e) => setPersona({ ...persona, technical_literacy: e.target.value })}
                            required
                        />
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span>1 (Not tech savvy)</span>
                            <span>5 (Very tech savvy)</span>
                        </div>
                    </div>

                    <div>
                        <label>Disabilities:</label>
                        <input
                            type="text"
                            value={persona.disabilities}
                            onChange={(e) => setPersona({ ...persona, disabilities: e.target.value })}
                            required
                        />
                    </div>

                    <div>
                        <label>Device Preference:</label>
                        <select
                            value={persona.device_preference}
                            onChange={(e) => setPersona({ ...persona, device_preference: e.target.value })}
                            required
                        >
                            <option value="">Select a device</option>
                            <option value="mobile">Mobile</option>
                            <option value="tablet">Tablet</option>
                            <option value="desktop">Desktop</option>
                        </select>
                    </div>

                    <div>
                        <label>Needs:</label>
                        <textarea
                            value={persona.needs}
                            onChange={(e) => setPersona({ ...persona, needs: e.target.value })}
                            required
                        />
                    </div>

                    <div>
                        <label>Pain Points:</label>
                        <textarea
                            value={persona.pain_points}
                            onChange={(e) => setPersona({ ...persona, pain_points: e.target.value })}
                            required
                        />
                    </div>

                    <button type="submit" disabled={loading}>
                        {loading ? 'Analyzing...' : 'Analyze Design'}
                    </button>
                </form>
            </div>
        </Layout>
    )
}

export default Analyze