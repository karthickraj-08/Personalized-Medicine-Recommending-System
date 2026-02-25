import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './HomePage.css'

function HomePage() {
    const features = [
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z" />
                    <path d="M12 6v6l4 2" />
                </svg>
            ),
            title: 'Instant Analysis',
            desc: 'Get personalized medicine recommendations in seconds using our AI-powered symptom analysis engine.'
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M20 7h-9M14 17H5" />
                    <circle cx="17" cy="17" r="3" /><circle cx="7" cy="7" r="3" />
                </svg>
            ),
            title: 'Smart Matching',
            desc: 'TF-IDF vectorization and cosine similarity ensure accurate symptom-to-medicine matching with confidence scores.'
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
            ),
            title: 'Safe & Informed',
            desc: 'Every recommendation includes dosage guidelines, side effects, contraindications, and prescription requirements.'
        }
    ]

    const stats = [
        { value: '30+', label: 'Medicines' },
        { value: '8', label: 'Categories' },
        { value: '50+', label: 'Symptoms' },
        { value: 'AI', label: 'Powered' }
    ]

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero__bg">
                    <div className="hero__gradient-orb hero__gradient-orb--1" />
                    <div className="hero__gradient-orb hero__gradient-orb--2" />
                    <div className="hero__gradient-orb hero__gradient-orb--3" />
                    <div className="hero__grid-pattern" />
                </div>

                <div className="container hero__content">
                    <motion.div
                        className="hero__text"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="hero__badge">
                            <span className="hero__badge-dot" />
                            AI-Powered Healthcare
                        </div>

                        <h1 className="hero__title">
                            Personalized
                            <br />
                            <span className="hero__title-accent">Medicine</span>
                            <br />
                            Recommendations
                        </h1>

                        <p className="hero__subtitle">
                            Describe your symptoms and let our intelligent engine analyze,
                            match, and recommend the most suitable medicines — instantly
                            and accurately.
                        </p>

                        <div className="hero__cta">
                            <Link to="/recommend" className="btn-primary">
                                Start Symptom Check
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </Link>
                            <Link to="/history" className="btn-secondary">
                                View History
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero__visual"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="hero__card-stack">
                            <div className="hero__floating-card hero__floating-card--1">
                                <span className="hero__floating-icon">💊</span>
                                <div>
                                    <strong>Ibuprofen</strong>
                                    <span>92% match</span>
                                </div>
                            </div>
                            <div className="hero__floating-card hero__floating-card--2">
                                <span className="hero__floating-icon">🧬</span>
                                <div>
                                    <strong>AI Analysis</strong>
                                    <span>Processing...</span>
                                </div>
                            </div>
                            <div className="hero__floating-card hero__floating-card--3">
                                <span className="hero__floating-icon">✓</span>
                                <div>
                                    <strong>Safety Check</strong>
                                    <span>Verified</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats */}
            <section className="stats">
                <div className="container">
                    <div className="stats__grid">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                className="stats__item"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <span className="stats__value">{stat.value}</span>
                                <span className="stats__label">{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="features">
                <div className="container">
                    <motion.div
                        className="features__header"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="section-title">How It Works</h2>
                        <p className="section-subtitle">
                            Our AI engine uses advanced natural language processing to match your
                            symptoms against a comprehensive medicine database.
                        </p>
                    </motion.div>

                    <div className="features__grid">
                        {features.map((feature, i) => (
                            <motion.div
                                key={feature.title}
                                className="feature-card glass-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                            >
                                <div className="feature-card__icon">{feature.icon}</div>
                                <h3 className="feature-card__title">{feature.title}</h3>
                                <p className="feature-card__desc">{feature.desc}</p>
                                <div className="feature-card__number">0{i + 1}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <motion.div
                        className="cta-box"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="cta-box__glow" />
                        <h2 className="cta-box__title">Ready to Find the Right Medicine?</h2>
                        <p className="cta-box__desc">
                            Select your symptoms and get AI-powered recommendations in seconds.
                        </p>
                        <Link to="/recommend" className="btn-primary">
                            Get Started Now
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}

export default HomePage
