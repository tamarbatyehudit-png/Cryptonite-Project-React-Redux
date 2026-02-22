import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home/Home';
import LiveReports from './pages/LiveReports/LiveReports';
import AIRecommendationPage from './pages/AIRecommendation/AIRecommendation';
import About from './pages/About/About';

export default function App() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '60px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/live-reports" element={<LiveReports />} />
          <Route path="/ai" element={<AIRecommendationPage />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </>
  );
}
