import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { MessageCircle, X, Search, Filter } from 'lucide-react';
import toast from 'react-hot-toast';

const WhatsApp = () => {
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState({ phone: '', text: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.phone || !message.text) {
      toast.error('Lütfen telefon numarası ve mesaj giriniz.');
      return;
    }
    toast.success('Mesaj WhatsApp API kuyruğuna eklendi!');
    setShowModal(false);
    setMessage({ phone: '', text: '' });
  };

  const handleFilter = () => toast('Gelişmiş filtreleme yakında!', { icon: '🔍' });

  return (
    <div className="page-animate">
      <PageHeader 
        title="WhatsApp Entegrasyonu" 
        description="Müşterilerinizle WhatsApp üzerinden hızlıca iletişime geçin."
      >
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <MessageCircle size={18} />
          Yeni Mesaj
        </button>
      </PageHeader>
      
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input type="text" className="form-control" placeholder="Kişi veya mesaj içeriği ara..." style={{ paddingLeft: '2.5rem' }} />
          </div>
          <button className="btn-secondary" onClick={handleFilter}>
            <Filter size={18} />
            Filtrele
          </button>
        </div>
        <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>WhatsApp Business API sohbet arayüzü buraya gelecek.</p>
        </div>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="glass-panel page-animate" style={{ width: '100%', maxWidth: '400px', padding: '2rem', position: 'relative' }}>
            <button className="icon-btn" onClick={() => setShowModal(false)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}>
              <X size={20} />
            </button>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Yeni Mesaj Gönder</h3>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Telefon Numarası</label>
                <input type="text" className="form-control" value={message.phone} onChange={e => setMessage({...message, phone: e.target.value})} autoFocus placeholder="+90 5XX XXX XX XX" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Mesajınız</label>
                <textarea className="form-control" rows="4" value={message.text} onChange={e => setMessage({...message, text: e.target.value})} placeholder="Merhaba, ilgilendiğiniz ilan hakkında..." />
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>İptal</button>
                <button type="submit" className="btn-primary">Gönder</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default WhatsApp;
