import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import InterviewPage from './pages/InterviewPage';
import Dashboard from './pages/Dashboard';
import CandidateAnalysis from './pages/CandidateAnalysis';
import ChatDrawer from './components/ChatDrawer';
import './App.css';

function RecruiterLayout({ children }) {
  return (
    <div className="layout">
      <nav className="navbar">
        <span className="brand">ScreenAI</span>
        <span className="navTag">Recruiter Portal</span>
      </nav>
      <main className="content">{children}</main>
      <ChatDrawer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/interview" element={<InterviewPage />} />
        <Route path="/dashboard" element={<RecruiterLayout><Dashboard /></RecruiterLayout>} />
        <Route path="/candidate/:id" element={<RecruiterLayout><CandidateAnalysis /></RecruiterLayout>} />
      </Routes>
    </BrowserRouter>
  );
}
