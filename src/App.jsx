import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Listings from './pages/Listings';
import Media from './pages/Media';
import CRM from './pages/CRM';
import Requests from './pages/Requests';
import Appointments from './pages/Appointments';
import WhatsApp from './pages/WhatsApp';
import Blog from './pages/Blog';
import Personnel from './pages/Personnel';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <Toaster position="top-right" toastOptions={{ style: { background: 'var(--bg-surface)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' } }} />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="listings" element={<Listings />} />
          <Route path="media" element={<Media />} />
          <Route path="crm" element={<CRM />} />
          <Route path="requests" element={<Requests />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="whatsapp" element={<WhatsApp />} />
          <Route path="blog" element={<Blog />} />
          <Route path="personnel" element={<Personnel />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
