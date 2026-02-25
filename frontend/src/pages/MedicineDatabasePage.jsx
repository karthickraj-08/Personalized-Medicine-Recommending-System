import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getAllMedicines } from '../api/api'
import './MedicineDatabasePage.css'

const SEVERITY_COLOR = {
    mild: 'var(--clr-success)',
    moderate: 'var(--clr-warning)',
    severe: 'var(--clr-danger)'
}

const CATEGORY_ICONS = {
    'Pain Relief': '💊',
    'Cold & Flu': '🤧',
    'Allergy': '🌸',
    'Digestive': '🫁',
    'Cardiovascular': '❤️',
    'Mental Health': '🧠',
    'Respiratory': '💨',
    'Skin & Dermatology': '🧴',
    'Diabetes': '🩸'
}

function MedicineDatabasePage() {
    const [medicines, setMedicines] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [activeCategory, setActiveCategory] = useState('All')
    const [search, setSearch] = useState('')

    useEffect(() => {
        getAllMedicines()
            .then(res => {
                setMedicines(res.data.data || [])
                setLoading(false)
            })
            .catch(err => {
                setError('Failed to load medicines. Make sure the backend is running.')
                setLoading(false)
            })
    }, [])

    const categories = ['All', ...Array.from(new Set(medicines.map(m => m.category))).sort()]

    const filtered = medicines.filter(m => {
        const matchCat = activeCategory === 'All' || m.category === activeCategory
        const matchSearch = !search || m.name.toLowerCase().includes(search.toLowerCase()) ||
            m.generic_name?.toLowerCase().includes(search.toLowerCase())
        return matchCat && matchSearch
    })

    return (
        <div className="mdb-page">
            {/* Hero */}
            <section className="mdb-hero">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mdb-hero__content"
                    >
                        <span className="mdb-hero__badge">💊 Database</span>
                        <h1 className="mdb-hero__title">Medicine Database</h1>
                        <p className="mdb-hero__subtitle">
                            Browse our complete library of {medicines.length} medicines across{' '}
                            {categories.length - 1} categories, each with dosage, side effects, and safety information.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Filters */}
            <section className="mdb-filters">
                <div className="container">
                    {/* Search */}
                    <div className="mdb-search">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search medicines..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="mdb-search__input"
                        />
                    </div>

                    {/* Category tabs */}
                    <div className="mdb-categories">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`mdb-cat-btn ${activeCategory === cat ? 'mdb-cat-btn--active' : ''}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat !== 'All' && <span>{CATEGORY_ICONS[cat] || '💊'}</span>}
                                {cat}
                            </button>
                        ))}
                    </div>

                    <p className="mdb-count">
                        Showing <strong>{filtered.length}</strong> of {medicines.length} medicines
                    </p>
                </div>
            </section>

            {/* Grid */}
            <section className="mdb-grid-section">
                <div className="container">
                    {loading && (
                        <div className="mdb-loading">
                            <div className="mdb-spinner" />
                            <p>Loading medicines...</p>
                        </div>
                    )}

                    {error && (
                        <div className="mdb-error">
                            <span>⚠️</span>
                            <p>{error}</p>
                        </div>
                    )}

                    {!loading && !error && filtered.length === 0 && (
                        <div className="mdb-empty">
                            <span>🔍</span>
                            <p>No medicines match your search.</p>
                        </div>
                    )}

                    {!loading && !error && (
                        <div className="mdb-grid">
                            {filtered.map((med, i) => (
                                <motion.div
                                    key={med._id}
                                    className="mdb-card glass-card"
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="mdb-card__header">
                                        <span className="mdb-card__icon">{CATEGORY_ICONS[med.category] || '💊'}</span>
                                        <div className="mdb-card__badges">
                                            <span className="badge">{med.category}</span>
                                            {med.prescription_required && (
                                                <span className="badge badge--gold">Rx</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="mdb-card__body">
                                        <h3 className="mdb-card__name">{med.name}</h3>
                                        {med.generic_name && (
                                            <p className="mdb-card__generic">{med.generic_name}</p>
                                        )}
                                        <p className="mdb-card__desc">
                                            {med.description?.length > 100
                                                ? med.description.substring(0, 100) + '...'
                                                : med.description}
                                        </p>
                                    </div>

                                    <div className="mdb-card__footer">
                                        <span
                                            className="mdb-card__severity"
                                            style={{ color: SEVERITY_COLOR[med.severity_level] }}
                                        >
                                            ● {med.severity_level}
                                        </span>
                                        <Link to={`/medicine/${med._id}`} className="mdb-card__link">
                                            Details
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M5 12h14M12 5l7 7-7 7" />
                                            </svg>
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    )
}

export default MedicineDatabasePage
