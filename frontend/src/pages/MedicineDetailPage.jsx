import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getMedicineById } from '../api/api'
import './MedicineDetailPage.css'

function MedicineDetailPage() {
    const { id } = useParams()
    const [medicine, setMedicine] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchMedicine = async () => {
            try {
                const response = await getMedicineById(id)
                setMedicine(response.data.data)
            } catch (err) {
                setError('Failed to load medicine details. Make sure the backend is running.')
            } finally {
                setLoading(false)
            }
        }
        fetchMedicine()
    }, [id])

    if (loading) {
        return (
            <div className="detail container">
                <div className="detail__loading">
                    <div className="skeleton" style={{ width: '30%', height: '16px' }} />
                    <div className="skeleton" style={{ width: '60%', height: '36px', marginTop: '16px' }} />
                    <div className="skeleton" style={{ width: '100%', height: '120px', marginTop: '24px' }} />
                    <div className="skeleton" style={{ width: '100%', height: '200px', marginTop: '24px' }} />
                </div>
            </div>
        )
    }

    if (error || !medicine) {
        return (
            <div className="detail container">
                <div className="detail__error">
                    <h2>Medicine Not Found</h2>
                    <p>{error || 'The requested medicine could not be found.'}</p>
                    <Link to="/recommend" className="btn-primary">
                        Back to Recommendations
                    </Link>
                </div>
            </div>
        )
    }

    const getCategoryIcon = (cat) => {
        const icons = {
            'Pain Relief': '💊',
            'Cold & Flu': '🤧',
            'Allergy': '🌸',
            'Digestive': '🫁',
            'Cardiovascular': '❤️',
            'Mental Health': '🧠',
            'Respiratory': '🫁',
            'Skin & Dermatology': '🧴',
            'Diabetes': '🩸'
        }
        return icons[cat] || '💊'
    }

    return (
        <div className="detail">
            <div className="detail__bg-gradient" />

            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <Link to="/recommend" className="detail__back">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                        Back to Recommendations
                    </Link>
                </motion.div>

                <div className="detail__layout">
                    {/* Main Content */}
                    <motion.div
                        className="detail__main"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <div className="detail__header">
                            <div className="detail__icon">{getCategoryIcon(medicine.category)}</div>
                            <div>
                                <div className="detail__badges">
                                    <span className="badge">{medicine.category}</span>
                                    {medicine.prescription_required && (
                                        <span className="badge badge--gold">Prescription Required</span>
                                    )}
                                    <span className={`badge ${medicine.severity_level === 'severe' ? 'badge--danger' : 'badge--gold'}`}>
                                        {medicine.severity_level} severity
                                    </span>
                                </div>
                                <h1 className="detail__name">{medicine.name}</h1>
                                {medicine.generic_name && (
                                    <p className="detail__generic">Generic: {medicine.generic_name}</p>
                                )}
                            </div>
                        </div>

                        <div className="detail__description glass-card">
                            <h2 className="detail__section-title">Description</h2>
                            <p>{medicine.description}</p>
                        </div>

                        <div className="detail__dosage glass-card">
                            <h2 className="detail__section-title">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 2v20M2 12h20" />
                                </svg>
                                Dosage Information
                            </h2>
                            <p>{medicine.dosage}</p>
                        </div>

                        {medicine.side_effects && medicine.side_effects.length > 0 && (
                            <div className="detail__side-effects glass-card">
                                <h2 className="detail__section-title">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                                        <line x1="12" y1="9" x2="12" y2="13" />
                                        <line x1="12" y1="17" x2="12.01" y2="17" />
                                    </svg>
                                    Side Effects
                                </h2>
                                <div className="detail__tags">
                                    {medicine.side_effects.map((effect) => (
                                        <span key={effect} className="detail__tag detail__tag--warning">
                                            {effect}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {medicine.contraindications && medicine.contraindications.length > 0 && (
                            <div className="detail__contraindications glass-card">
                                <h2 className="detail__section-title">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                                    </svg>
                                    Contraindications
                                </h2>
                                <div className="detail__tags">
                                    {medicine.contraindications.map((contra) => (
                                        <span key={contra} className="detail__tag detail__tag--danger">
                                            {contra}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </motion.div>

                    {/* Sidebar */}
                    <motion.div
                        className="detail__sidebar"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <div className="detail__sidebar-card glass-card">
                            <h3 className="detail__sidebar-title">Symptom Profile</h3>
                            <div className="detail__sidebar-symptoms">
                                {medicine.symptoms && medicine.symptoms.map((symptom) => (
                                    <span key={symptom} className="detail__sidebar-symptom">
                                        {symptom}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="detail__sidebar-card glass-card">
                            <h3 className="detail__sidebar-title">Quick Info</h3>
                            <div className="detail__info-list">
                                <div className="detail__info-item">
                                    <span className="detail__info-label">Category</span>
                                    <span className="detail__info-value">{medicine.category}</span>
                                </div>
                                <div className="detail__info-item">
                                    <span className="detail__info-label">Severity</span>
                                    <span className="detail__info-value">{medicine.severity_level}</span>
                                </div>
                                <div className="detail__info-item">
                                    <span className="detail__info-label">Prescription</span>
                                    <span className="detail__info-value">
                                        {medicine.prescription_required ? 'Required' : 'OTC'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="detail__disclaimer-card">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                            <p>Always consult a healthcare professional before taking any medication.</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default MedicineDetailPage
