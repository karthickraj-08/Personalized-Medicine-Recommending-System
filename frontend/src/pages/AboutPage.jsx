import { motion } from 'framer-motion'
import './AboutPage.css'

function AboutPage() {
    const steps = [
        {
            num: '01',
            icon: '\uD83D\uDD0D',
            title: 'Symptom Input',
            desc: 'You select symptoms from our curated list covering 11 categories. Each chosen symptom becomes part of a structured query sent to the AI engine.'
        },
        {
            num: '02',
            icon: '\uD83E\uDDE0',
            title: 'TF-IDF Vectorization',
            desc: 'Each medicine in our database has its symptoms encoded as a TF-IDF (Term Frequency-Inverse Document Frequency) vector. Your input is transformed into the same vector space for fair comparison.'
        },
        {
            num: '03',
            icon: '\uD83D\uDCD0',
            title: 'Cosine Similarity',
            desc: 'We compute the cosine similarity between your symptom vector and every medicine symptom profile. This measures directional similarity, not just word count, giving a more accurate match.'
        },
        {
            num: '04',
            icon: '\u26A1',
            title: 'Overlap Scoring',
            desc: 'A direct symptom overlap score is calculated: how many of your symptoms exactly match a medicine\'s listed symptoms. This raw overlap is combined with cosine similarity for better accuracy.'
        },
        {
            num: '05',
            icon: '\uD83C\uDFC6',
            title: 'Combined Ranking',
            desc: 'The final confidence score = 60% cosine similarity + 40% direct overlap. Medicines are ranked by this score and the top 10 are returned as your personalized recommendations.'
        }
    ]

    const stats = [
        { value: '29+', label: 'Medicines', sub: 'in our database' },
        { value: '50+', label: 'Symptoms', sub: 'mapped across categories' },
        { value: 'TF-IDF', label: 'Algorithm', sub: 'industry-standard NLP' },
        { value: '< 1s', label: 'Response', sub: 'real-time results' }
    ]

    return (
        <div className="about-page">
            {/* Hero */}
            <section className="about-hero">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="about-hero__content"
                    >
                        <span className="about-hero__badge">AI Engine</span>
                        <h1 className="about-hero__title">How Our AI Works</h1>
                        <p className="about-hero__subtitle">
                            MedAI uses Natural Language Processing to intelligently match your
                            symptoms to the most suitable medicines — fast, accurately, and transparently.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Stats Strip */}
            <section className="about-stats">
                <div className="container">
                    <div className="about-stats__grid">
                        {stats.map((s, i) => (
                            <motion.div
                                key={s.label}
                                className="about-stats__item"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <span className="about-stats__value">{s.value}</span>
                                <span className="about-stats__label">{s.label}</span>
                                <span className="about-stats__sub">{s.sub}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Steps */}
            <section className="about-steps">
                <div className="container">
                    <h2 className="section-title">The Recommendation Pipeline</h2>
                    <p className="section-subtitle">
                        Five stages from symptom input to ranked, confidence-scored results.
                    </p>
                    <div className="about-steps__list">
                        {steps.map((step, i) => (
                            <motion.div
                                key={step.num}
                                className="about-step glass-card"
                                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4 }}
                            >
                                <div className="about-step__num">{step.num}</div>
                                <div className="about-step__icon">{step.icon}</div>
                                <div className="about-step__body">
                                    <h3 className="about-step__title">{step.title}</h3>
                                    <p className="about-step__desc">{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Score Formula */}
            <section className="about-formula">
                <div className="container">
                    <div className="about-formula__box glass-card">
                        <h2 className="about-formula__title">Confidence Score Formula</h2>
                        <div className="about-formula__eq">
                            <span className="about-formula__result">Confidence</span>
                            <span className="about-formula__op">=</span>
                            <span className="about-formula__term about-formula__term--cos">0.6 x Cosine Similarity</span>
                            <span className="about-formula__op">+</span>
                            <span className="about-formula__term about-formula__term--overlap">0.4 x Symptom Overlap</span>
                        </div>
                        <p className="about-formula__note">
                            Displayed as a percentage (0-100%). Scores above 70% indicate a strong match.
                        </p>
                    </div>
                </div>
            </section>

            {/* Disclaimer */}
            <section className="about-disclaimer">
                <div className="container">
                    <div className="about-disclaimer__box">
                        <span className="about-disclaimer__icon">!</span>
                        <div>
                            <strong>Medical Disclaimer</strong>
                            <p>
                                MedAI is an informational tool only. Recommendations do not constitute medical advice,
                                diagnosis, or treatment. Always consult a qualified healthcare professional before
                                taking any medication.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default AboutPage
