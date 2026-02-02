import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import AppProvider from './context/AppContext';
import FocusPage from './pages/FocusPage';
import InputPage from './pages/InputPage';
import PlanPage from './pages/PlanPage';
import MockExamPage from './pages/MockExamPage';
import AnalyticsPage from './pages/AnalyticsPage';
import Navbar from './components/Navbar';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen">
          <Navbar />
          <main className="pt-20">
            <Routes>
              {/* Dashboard / Entry */}
              <Route path="/" element={<InputPage />} />

              {/* Core Strategy Roadmap */}
              <Route path="/strategy" element={<PlanPage />} />

              {/* Daily High Intensity Study */}
              <Route path="/intensity" element={<FocusPage />} />

              {/* AI-Driven Knowledge Validation */}
              <Route path="/validation" element={<MockExamPage />} />

              {/* Performance Intelligence */}
              <Route path="/intelligence" element={<AnalyticsPage />} />

              {/* Fallbacks */}
              <Route path="/plan" element={<Navigate to="/strategy" replace />} />
              <Route path="/focus" element={<Navigate to="/intensity" replace />} />
              <Route path="/mock-exam" element={<Navigate to="/validation" replace />} />
              <Route path="/analytics" element={<Navigate to="/intelligence" replace />} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;