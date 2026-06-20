import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building, 
  Image, 
  Users, 
  Mailbox, 
  Calendar, 
  MessageCircle, 
  FileText, 
  UserCircle, 
  Settings 
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const navItems = [
    { name: 'Ana Sayfa', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'İlan Yönetimi', path: '/listings', icon: <Building size={20} /> },
    { name: 'Medya', path: '/media', icon: <Image size={20} /> },
    { name: 'Müşteriler (CRM)', path: '/crm', icon: <Users size={20} /> },
    { name: 'Talepler', path: '/requests', icon: <Mailbox size={20} /> },
    { name: 'Randevular', path: '/appointments', icon: <Calendar size={20} /> },
    { name: 'WhatsApp', path: '/whatsapp', icon: <MessageCircle size={20} /> },
    { name: 'Blog', path: '/blog', icon: <FileText size={20} /> },
    { name: 'Personel', path: '/personnel', icon: <UserCircle size={20} /> },
    { name: 'Ayarlar', path: '/settings', icon: <Settings size={20} /> },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">
          <Building size={28} className="brand-icon" />
        </div>
        <h2>EmlakPanel</h2>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path} 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="sidebar-footer">
        <div className="user-card">
          <div className="user-avatar">AD</div>
          <div className="user-info">
            <h4>Ahmet Demir</h4>
            <p>Yönetici</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
