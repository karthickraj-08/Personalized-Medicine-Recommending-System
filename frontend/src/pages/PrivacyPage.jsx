import { motion } from 'framer-motion'
import './PrivacyPage.css'

function PrivacyPage() {
    const sections = [
        {
            icon: '📋',
            title: 'Information We Collect',
            content: [
                'Symptom selections you make during recommendations (stored locally in your browser\'s localStorage)',
                'Search history including selected symptoms and recommendation results',
                'No personally identifiable information (name, email, ID) is collected or required',
                'No account creation or login is necessary to use MedAI'
            ]
        },
        {
            icon: '🔧',
            title: 'How We Use Your Data',
            content: [
                'Symptom data is sent to our local backend API solely to generate medicine recommendations',
                'Search history is stored only in your browser (localStorage) — it never leaves your device',
                'We do not sell, share, or transmit your data to any third parties',
                'Data is used exclusively to improve your in-session experience'
            ]
        },
        {
            icon: '💾',
            title: 'Data Storage',
            content: [
                'All session data (search history, symptom selections) is stored in your browser\'s localStorage',
                'No server-side user data storage occurs',
                'You can clear your history at any time from the History page',
                'Clearing your browser data or localStorage will permanently remove all stored history'
            ]
        },
        {
            icon: '🍪',
            title: 'Cookies',
            content: [
                'MedAI does not use tracking cookies',
                'No analytics, advertising, or third-party cookies are set',
                'The application may use session-level browser storage but not persistent cookies'
            ]
        },
        {
            icon: '🔒',
            title: 'Data Security',
            content: [
                'All API communication occurs over the local network (localhost) during development',
                'No sensitive health data is stored on any remote server',
                'The application is designed with a privacy-first, data-minimal approach',
                'Medicine recommendation queries are processed in-memory and not logged'
            ]
        },
        {
            icon: '⚖️',
            title: 'Your Rights',
            content: [
                'You can delete all locally stored data by clearing your browser\'s localStorage',
                'You are not required to provide any personal information to use this service',
                'You may stop using the application at any time with no data retention consequences',
                'Since no accounts exist, there is no "account deletion" process required'
            ]
        },
        {
            icon: '📞',
            title: 'Contact',
            content: [
                'MedAI is a personal AI project developed as a demonstrative healthcare recommendation tool',
                'For any questions about this privacy policy, please raise an issue via the project repository',
                'This privacy policy is effective as of February 2026 and may be updated periodically'
            ]
        }
    ]

    return (
        <div className="privacy-page">
            <section className="privacy-hero">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="privacy-hero__content"
                    >
                        <span className="privacy-hero__badge">🔒 Legal</span>
                        <h1 className="privacy-hero__title">Privacy Policy</h1>
                        <p className="privacy-hero__subtitle">
                            Your privacy matters. This policy explains what data MedAI collects,
                            how it is used, and how it is protected.
                        </p>
                        <p className="privacy-hero__date">Last updated: February 25, 2026</p>
                    </motion.div>
                </div>
            </section>

            <section className="privacy-content">
                <div className="container">
                    <div className="privacy-sections">
                        {sections.map((sec, i) => (
                            <motion.div
                                key={sec.title}
                                className="privacy-section glass-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.35 }}
                            >
                                <div className="privacy-section__header">
                                    <span className="privacy-section__icon">{sec.icon}</span>
                                    <h2 className="privacy-section__title">{sec.title}</h2>
                                </div>
                                <ul className="privacy-section__list">
                                    {sec.content.map((item, j) => (
                                        <li key={j} className="privacy-section__item">
                                            <span className="privacy-section__bullet">→</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default PrivacyPage
