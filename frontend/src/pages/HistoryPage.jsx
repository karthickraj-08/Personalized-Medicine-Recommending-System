import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './HistoryPage.css'

function HistoryPage() {
    const [history, setHistory] = useState([])
    const [filter, setFilter] = useState('all')

    // Load history from localStorage (since we don't require user auth for this demo)
    useEffect(() => {
        const stored = localStorage.getItem('medai_history')
        if (stored) {
            try {
                setHistory(JSON.parse(stored))
            } catch {
                setHistory([])
            }
        }
    }, [])

    // Save history helper (used by RecommendPage)
    // This is exposed via window for simplicity
    useEffect(() => {
        window.__saveToHistory = (entry) => {
            const updated = [{ ...entry, id: Date.now(), timestamp: new Date().toISOString() }, ...history]
            setHistory(updated)
            localStorage.setItem('medai_history', JSON.stringify(updated))
        }
        return () => { delete window.__saveToHistory }
    }, [history])

    const clearHistory = () => {
        setHistory([])
        localStorage.removeItem('medai_history')
    }

    const filteredHistory = filter === 'all'
        ? history
        : history.filter(h => {
            const date = new Date(h.timestamp)
            const now = new Date()
            if (filter === 'today') {
                return date.toDateString() === now.toDateString()
            }
            if (filter === 'week') {
                const weekAgo = new Date(now - 7 * 24 * 60 * 60 * 1000)
                return date >= weekAgo
            }
            return true
        })

    return (
        <div className="history">
            <div className="history__bg-gradient" />

            <div className="container">
                <motion.div
                    className="history__header"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="history__header-text">
                        <h1 className="section-title">Search History</h1>
                        <p className="section-subtitle">
                            View your past symptom searches and recommendations.
                        </p>
                    </div>

                    {history.length > 0 && (
                        <button className="btn-secondary history__clear" onClick={clearHistory}>
                            Clear History
                        </button>
                    )}
                </motion.div>

                {/* Filters */}
                {history.length > 0 && (
                    <motion.div
                        className="history__filters"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        {['all', 'today', 'week'].map((f) => (
                            <button
                                key={f}
                                className={`history__filter ${filter === f ? 'history__filter--active' : ''}`}
                                onClick={() => setFilter(f)}
                            >
                                {f === 'all' ? 'All Time' : f === 'today' ? 'Today' : 'This Week'}
                            </button>
                        ))}
                    </motion.div>
                )}

                {/* History Items */}
                {filteredHistory.length > 0 ? (
                    <div className="history__timeline">
                        {filteredHistory.map((entry, i) => (
                            <motion.div
                                key={entry.id || i}
                                className="history__item glass-card"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                            >
                                <div className="history__item-dot" />
                                <div className="history__item-content">
                                    <div className="history__item-header">
                                        <span className="history__item-date">
                                            {new Date(entry.timestamp).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </span>
                                        <span className="history__item-count">
                                            {entry.results?.length || 0} result{(entry.results?.length || 0) !== 1 ? 's' : ''}
                                        </span>
                                    </div>

                                    <div className="history__item-symptoms">
                                        <span className="history__item-label">Symptoms:</span>
                                        {entry.symptoms.map((s) => (
                                            <span key={s} className="history__item-symptom">{s}</span>
                                        ))}
                                    </div>

                                    {entry.results && entry.results.length > 0 && (
                                        <div className="history__item-results">
                                            <span className="history__item-label">Top Matches:</span>
                                            {entry.results.slice(0, 3).map((r) => (
                                                <span key={r.name} className="history__item-result">
                                                    {r.name} ({r.confidence_score}%)
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <motion.div
                        className="history__empty"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="history__empty-icon">
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                                <circle cx="12" cy="12" r="10" />
                                <polyline points="12 6 12 12 16 14" />
                            </svg>
                        </div>
                        <h3>No Search History Yet</h3>
                        <p>Your symptom searches and recommendations will appear here.</p>
                        <Link to="/recommend" className="btn-primary">
                            Start Your First Search
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </motion.div>
                )}
            </div>
        </div>
    )
}

export default HistoryPage
