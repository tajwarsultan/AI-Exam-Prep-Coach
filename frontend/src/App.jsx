import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import { AppProvider } from './context/AppContext';
import FocusPage from './pages/FocusPage';
import InputPage from './pages/InputPage';
import PlanPage from './pages/PlanPage';

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<InputPage />} /> 
          <Route path="/plan" element={<PlanPage />} />  
          <Route path="/focus" element={<FocusPage />} />    
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;