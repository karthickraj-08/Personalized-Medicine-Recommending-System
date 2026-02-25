import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './MedicineCard.css'

function MedicineCard({ medicine, index = 0 }) {
    const {
        _id,
        name,
        generic_name,
        category,
        confidence_score,
        matched_symptoms = [],
        severity_level,
        prescription_required,
        description
    } = medicine

    const getScoreColor = (score) => {
        if (score >= 70) return 'var(--clr-emerald-glow)'
        if (score >= 40) return 'var(--clr-gold)'
        return 'var(--clr-text-muted)'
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
        <motion.div
            className="medicine-card glass-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
        >
            <div className="medicine-card__header">
                <div className="medicine-card__category-icon">{getCategoryIcon(category)}</div>
                <div className="medicine-card__badges">
                    <span className="badge">{category}</span>
                    {prescription_required && (
                        <span className="badge badge--gold">Rx Required</span>
                    )}
                </div>
            </div>

            <div className="medicine-card__body">
                <h3 className="medicine-card__name">{name}</h3>
                {generic_name && (
                    <p className="medicine-card__generic">{generic_name}</p>
                )}
                <p className="medicine-card__desc">
                    {description && description.length > 120
                        ? `${description.substring(0, 120)}...`
                        : description}
                </p>
            </div>

            {confidence_score !== undefined && (
                <div className="medicine-card__score">
                    <div className="medicine-card__score-bar">
                        <motion.div
                            className="medicine-card__score-fill"
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(confidence_score, 100)}%` }}
                            transition={{ delay: 0.2, duration: 0.5, ease: 'easeOut' }}
                            style={{ background: getScoreColor(confidence_score) }}
                        />
                    </div>
                    <span
                        className="medicine-card__score-text"
                        style={{ color: getScoreColor(confidence_score) }}
                    >
                        {confidence_score}% match
                    </span>
                </div>
            )}

            {matched_symptoms.length > 0 && (
                <div className="medicine-card__matched">
                    <span className="medicine-card__matched-label">Matched:</span>
                    {matched_symptoms.slice(0, 3).map(s => (
                        <span key={s} className="medicine-card__matched-tag">{s}</span>
                    ))}
                    {matched_symptoms.length > 3 && (
                        <span className="medicine-card__matched-more">+{matched_symptoms.length - 3}</span>
                    )}
                </div>
            )}

            <Link to={`/medicine/${_id}`} className="medicine-card__link">
                View Details
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
            </Link>
        </motion.div>
    )
}

export default MedicineCard
