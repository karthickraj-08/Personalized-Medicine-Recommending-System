import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SymptomSelector from '../components/SymptomSelector'
import MedicineCard from '../components/MedicineCard'
import { getRecommendations } from '../api/api'
import './RecommendPage.css'

function RecommendPage() {
    const [symptoms, setSymptoms] = useState([])
    const [results, setResults] = useState([])
    const [loading, setLoading] = useState(false)
    const [searched, setSearched] = useState(false)
    const [error, setError] = useState(null)

    const handleSubmit = async () => {
        if (symptoms.length === 0) return

        setLoading(true)
        setError(null)
        setSearched(true)

        try {
            const response = await getRecommendations(symptoms)
            const data = response.data.data
            setResults(data)

            // Save to localStorage for history
            const historyEntry = {
                id: Date.now(),
                symptoms: [...symptoms],
                results: data.slice(0, 5).map(r => ({ name: r.name, confidence_score: r.confidence_score })),
                timestamp: new Date().toISOString()
            }
            const existing = JSON.parse(localStorage.getItem('medai_history') || '[]')
            localStorage.setItem('medai_history', JSON.stringify([historyEntry, ...existing].slice(0, 50)))
        } catch (err) {
            console.error('Recommendation error:', err)
            setError('Failed to get recommendations. Please make sure the backend server is running.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="recommend">
            <div className="recommend__bg">
                <div className="recommend__gradient" />
            </div>

            <div className="container recommend__content">
                <motion.div
                    className="recommend__header"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="section-title">Get Medicine Recommendations</h1>
                    <p className="section-subtitle">
                        Select your symptoms below and our AI engine will analyze and recommend
                        the most suitable medicines for you.
                    </p>
                </motion.div>

                <div className="recommend__layout">
                    {/* Left Panel - Symptom Selection */}
                    <motion.div
                        className="recommend__selector-panel"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <SymptomSelector
                            selectedSymptoms={symptoms}
                            onSymptomsChange={setSymptoms}
                        />

                        <div className="recommend__actions">
                            <button
                                className="btn-primary recommend__submit"
                                onClick={handleSubmit}
                                disabled={symptoms.length === 0 || loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="recommend__spinner" />
                                        Analyzing...
                                    </>
                                ) : (
                                    <>
                                        Find Medicines
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M5 12h14M12 5l7 7-7 7" />
                                        </svg>
                                    </>
                                )}
                            </button>

                            {symptoms.length > 0 && (
                                <span className="recommend__count">
                                    {symptoms.length} symptom{symptoms.length > 1 ? 's' : ''} selected
                                </span>
                            )}
                        </div>
                    </motion.div>

                    {/* Right Panel - Results */}
                    <div className="recommend__results-panel">
                        <AnimatePresence mode="wait">
                            {!searched && !loading && (
                                <motion.div
                                    className="recommend__placeholder"
                                    key="placeholder"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <div className="recommend__placeholder-icon">
                                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                            <polyline points="14 2 14 8 20 8" />
                                            <line x1="12" y1="18" x2="12" y2="12" />
                                            <line x1="9" y1="15" x2="15" y2="15" />
                                        </svg>
                                    </div>
                                    <h3>Select Symptoms to Begin</h3>
                                    <p>Choose your symptoms from the panel and click "Find Medicines" to get personalized recommendations.</p>
                                </motion.div>
                            )}

                            {loading && (
                                <motion.div
                                    className="recommend__loading"
                                    key="loading"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                >
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="recommend__skeleton-card">
                                            <div className="skeleton" style={{ width: '40%', height: '14px' }} />
                                            <div className="skeleton" style={{ width: '70%', height: '20px', marginTop: '8px' }} />
                                            <div className="skeleton" style={{ width: '100%', height: '40px', marginTop: '12px' }} />
                                            <div className="skeleton" style={{ width: '60%', height: '8px', marginTop: '12px' }} />
                                        </div>
                                    ))}
                                </motion.div>
                            )}

                            {error && (
                                <motion.div
                                    className="recommend__error"
                                    key="error"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <circle cx="12" cy="12" r="10" />
                                        <line x1="12" y1="8" x2="12" y2="12" />
                                        <line x1="12" y1="16" x2="12.01" y2="16" />
                                    </svg>
                                    <h3>Connection Error</h3>
                                    <p>{error}</p>
                                    <button className="btn-secondary" onClick={handleSubmit}>
                                        Try Again
                                    </button>
                                </motion.div>
                            )}

                            {searched && !loading && !error && (
                                <motion.div
                                    key="results"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <div className="recommend__results-header">
                                        <h2 className="recommend__results-title">
                                            {results.length > 0
                                                ? `${results.length} Recommendation${results.length > 1 ? 's' : ''} Found`
                                                : 'No Matches Found'}
                                        </h2>
                                        <p className="recommend__results-subtitle">
                                            {results.length > 0
                                                ? 'Ranked by symptom match confidence'
                                                : 'Try selecting different symptoms'}
                                        </p>
                                    </div>

                                    <div className="recommend__results-grid">
                                        {results.map((med, i) => (
                                            <MedicineCard key={med._id} medicine={med} index={i} />
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RecommendPage
