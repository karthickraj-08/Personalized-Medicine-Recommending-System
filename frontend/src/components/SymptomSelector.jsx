import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './SymptomSelector.css'

const SYMPTOM_CATEGORIES = {
    'General': ['fever', 'fatigue', 'body aches', 'mild pain', 'inflammation'],
    'Head & Throat': ['headache', 'sore throat', 'dizziness', 'toothache'],
    'Respiratory': ['cough', 'cold', 'nasal congestion', 'sneezing', 'runny nose', 'chest congestion', 'wheezing', 'shortness of breath', 'asthma', 'chest tightness', 'breathing difficulty', 'bronchospasm', 'mucus', 'bronchitis'],
    'Eyes & Nose': ['itchy eyes', 'watery eyes', 'itchy nose', 'hay fever'],
    'Digestive': ['nausea', 'heartburn', 'acid reflux', 'stomach ulcer', 'gastritis', 'indigestion', 'diarrhea', 'loose stools', 'stomach cramps', 'upset stomach'],
    'Pain & Muscles': ['muscle pain', 'joint pain', 'back pain', 'menstrual cramps', 'arthritis'],
    'Skin': ['skin rash', 'itching', 'eczema', 'dermatitis', 'hives', 'insect bites', 'skin irritation', 'fungal infection', 'athlete\'s foot', 'ringworm'],
    'Heart & Blood': ['high blood pressure', 'chest pain', 'rapid heartbeat', 'palpitations', 'high cholesterol', 'hypertension', 'angina'],
    'Mental Health': ['anxiety', 'depression', 'panic attacks', 'insomnia', 'nervousness', 'tension', 'OCD', 'PTSD', 'social anxiety'],
    'Allergic': ['allergic reaction', 'skin rash', 'hives', 'itching'],
    'Metabolic': ['type 2 diabetes', 'high blood sugar', 'insulin resistance']
}

function SymptomSelector({ onSymptomsChange, selectedSymptoms = [] }) {
    const [search, setSearch] = useState('')
    const [activeCategory, setActiveCategory] = useState('General')

    const allSymptoms = useMemo(() => {
        const set = new Set()
        Object.values(SYMPTOM_CATEGORIES).forEach(arr => arr.forEach(s => set.add(s)))
        return Array.from(set).sort()
    }, [])

    const filteredSymptoms = useMemo(() => {
        if (search.trim()) {
            return allSymptoms.filter(s => s.toLowerCase().includes(search.toLowerCase()))
        }
        return SYMPTOM_CATEGORIES[activeCategory] || []
    }, [search, activeCategory, allSymptoms])

    const toggleSymptom = (symptom) => {
        const updated = selectedSymptoms.includes(symptom)
            ? selectedSymptoms.filter(s => s !== symptom)
            : [...selectedSymptoms, symptom]
        onSymptomsChange(updated)
    }

    const clearAll = () => {
        onSymptomsChange([])
        setSearch('')
    }

    return (
        <div className="symptom-selector">
            <div className="symptom-selector__header">
                <h3 className="symptom-selector__title">Select Your Symptoms</h3>
                {selectedSymptoms.length > 0 && (
                    <button className="symptom-selector__clear" onClick={clearAll}>
                        Clear all ({selectedSymptoms.length})
                    </button>
                )}
            </div>

            {/* Selected symptoms chips */}
            <AnimatePresence>
                {selectedSymptoms.length > 0 && (
                    <motion.div
                        className="symptom-selector__selected"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {selectedSymptoms.map((symptom) => (
                            <button
                                key={symptom}
                                className="symptom-chip symptom-chip--selected"
                                onClick={() => toggleSymptom(symptom)}
                            >
                                {symptom}
                                <span className="symptom-chip__remove">×</span>
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Search */}
            <div className="symptom-selector__search">
                <svg className="symptom-selector__search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
                <input
                    type="text"
                    placeholder="Search symptoms..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="symptom-selector__search-input"
                />
            </div>

            {/* Category tabs */}
            {!search && (
                <div className="symptom-selector__categories">
                    {Object.keys(SYMPTOM_CATEGORIES).map((cat) => (
                        <button
                            key={cat}
                            className={`symptom-selector__category ${activeCategory === cat ? 'symptom-selector__category--active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            )}

            {/* Symptom list */}
            <div className="symptom-selector__list">
                {filteredSymptoms.map((symptom) => {
                    const isSelected = selectedSymptoms.includes(symptom)
                    return (
                        <button
                            key={symptom}
                            className={`symptom-chip ${isSelected ? 'symptom-chip--active' : ''}`}
                            onClick={() => toggleSymptom(symptom)}
                        >
                            {isSelected && <span className="symptom-chip__check">✓</span>}
                            {symptom}
                        </button>
                    )
                })}
                {filteredSymptoms.length === 0 && (
                    <p className="symptom-selector__empty">No symptoms found matching "{search}"</p>
                )}
            </div>
        </div>
    )
}

export default SymptomSelector
