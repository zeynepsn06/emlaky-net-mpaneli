import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import './Header.css';

const Header = () => {
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard' || location.pathname === '/';

  const handleNotifications = () => {
    toast('Yeni bildiriminiz yok.', { icon: '🔔' });
  };

  const handleQuickAdd = () => {
    toast.success('Hızlı Ekle menüsü yakında eklenecek!');
  };

  return (
    <header className="header" style={{ justifyContent: 'flex-end' }}>
      <div className="header-actions">
        <button className="icon-btn" onClick={handleNotifications} title="Bildirimler">
          <Bell size={20} />
          <span className="badge">3</span>
        </button>
        {isDashboard && (
          <button className="btn-primary" onClick={handleQuickAdd}>
            <Plus size={18} />
            <span>Yeni Ekle</span>
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
