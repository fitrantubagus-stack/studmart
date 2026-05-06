import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Chat } from './pages/Chat';
import { LanguageCoach } from './pages/LanguageCoach';
import { TaskMaster } from './pages/TaskMaster';
import { MoodTracker } from './pages/MoodTracker';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/language" element={<LanguageCoach />} />
          <Route path="/tasks" element={<TaskMaster />} />
          <Route path="/mood" element={<MoodTracker />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}
