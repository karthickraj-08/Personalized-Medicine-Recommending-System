import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import RecommendPage from './pages/RecommendPage'
import MedicineDetailPage from './pages/MedicineDetailPage'
import HistoryPage from './pages/HistoryPage'
import AboutPage from './pages/AboutPage'
import MedicineDatabasePage from './pages/MedicineDatabasePage'
import PrivacyPage from './pages/PrivacyPage'
import './App.css'

function App() {
  return (
    <div className="app">
      <ScrollToTop />
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/recommend" element={<RecommendPage />} />
          <Route path="/medicine/:id" element={<MedicineDetailPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/medicines" element={<MedicineDatabasePage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
