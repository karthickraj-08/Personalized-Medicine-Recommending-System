import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
    return (
        <footer className="footer">
            <div className="footer__pattern" />
            <div className="container footer__inner">
                <div className="footer__grid">
                    <div className="footer__brand">
                        <div className="footer__logo">
                            <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                                <path d="M14 2L2 8v12l12 6 12-6V8L14 2z" stroke="currentColor" strokeWidth="1.5" fill="none" />
                                <path d="M14 8v12M8 14h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                            <span>Med<span className="footer__accent">AI</span></span>
                        </div>
                        <p className="footer__desc">
                            AI-powered personalized medicine recommendations.
                            Helping you make informed health decisions.
                        </p>
                    </div>

                    <div className="footer__links">
                        <h4 className="footer__links-title">Quick Links</h4>
                        <Link to="/">Home</Link>
                        <Link to="/recommend">Get Recommendations</Link>
                        <Link to="/history">Search History</Link>
                    </div>

                    <div className="footer__links">
                        <h4 className="footer__links-title">Resources</h4>
                        <Link to="/about">About the AI Engine</Link>
                        <Link to="/medicines">Medicine Database</Link>
                        <Link to="/privacy">Privacy Policy</Link>
                    </div>
                </div>

                <div className="footer__disclaimer">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <p>
                        <strong>Medical Disclaimer:</strong> This application is for informational purposes only
                        and does not constitute medical advice. Always consult with a qualified healthcare
                        professional before taking any medication.
                    </p>
                </div>

                <div className="footer__bottom">
                    <p>© 2026 MedAI — Personalized Medicine Recommender. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
