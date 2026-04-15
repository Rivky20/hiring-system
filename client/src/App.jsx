import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import CandidateAnalysis from './pages/CandidateAnalysis';
import ChatDrawer from './components/ChatDrawer';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <nav className="navbar">
          <span className="brand">ScreenAI</span>
          <span className="navTag">Recruiter Portal</span>
        </nav>
        <main className="content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/candidate/:id" element={<CandidateAnalysis />} />
          </Routes>
        </main>
        <ChatDrawer />
      </div>
    </BrowserRouter>
  );
}
