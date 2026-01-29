import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import AppProvider from './context/AppContext';
import FocusPage from './pages/FocusPage';
import InputPage from './pages/InputPage';
import PlanPage from './pages/PlanPage';
import Navbar from './components/Navbar';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen">
          <Navbar />
          <main className="pt-20">
            <Routes>
              <Route path="/" element={<InputPage />} />
              <Route path="/plan" element={<PlanPage />} />
              <Route path="/focus" element={<FocusPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AppProvider>
  );
}


export default App;