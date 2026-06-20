import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import toast from 'react-hot-toast';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('genel');
  
  const [settings, setSettings] = useState({
    firmaAdi: 'Premium Emlak',
    email: 'info@premiumemlak.com',
    telefon: '+90 555 123 4567',
    siteBasligi: 'Premium Emlak - Lüks Konut Uzmanı',
    metaAciklamasi: 'En seçkin emlak portföyü ile hayalinizdeki evi bulmanıza yardımcı oluyoruz.',
    temaRengi: '#6366f1',
    logoUrl: '/assets/logo.png',
    sahibindenApi: 'sk_test_12345',
    googleMapsApi: 'AIzaSyA...'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    toast.success('Ayarlar başarıyla kaydedildi!');
    console.log('Kaydedilen Ayarlar:', settings);
  };

  return (
    <div className="page-animate">
      <PageHeader 
        title="Genel Ayarlar" 
        description="SEO, site tasarımı, API entegrasyonları ve firma bilgileri."
      />
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button 
              className={`nav-link ${activeTab === 'genel' ? 'active' : ''}`} 
              onClick={() => setActiveTab('genel')}
              style={{ 
                textAlign: 'left', 
                padding: '0.75rem', 
                borderRadius: '8px',
                background: activeTab === 'genel' ? 'var(--primary-glow)' : 'transparent',
                color: activeTab === 'genel' ? 'var(--primary)' : 'var(--text-secondary)'
              }}>Genel Bilgiler</button>
            <button 
              className={`nav-link ${activeTab === 'seo' ? 'active' : ''}`} 
              onClick={() => setActiveTab('seo')}
              style={{ 
                textAlign: 'left', 
                padding: '0.75rem', 
                borderRadius: '8px',
                background: activeTab === 'seo' ? 'var(--primary-glow)' : 'transparent',
                color: activeTab === 'seo' ? 'var(--primary)' : 'var(--text-secondary)'
              }}>SEO Ayarları</button>
            <button 
              className={`nav-link ${activeTab === 'tasarim' ? 'active' : ''}`} 
              onClick={() => setActiveTab('tasarim')}
              style={{ 
                textAlign: 'left', 
                padding: '0.75rem', 
                borderRadius: '8px',
                background: activeTab === 'tasarim' ? 'var(--primary-glow)' : 'transparent',
                color: activeTab === 'tasarim' ? 'var(--primary)' : 'var(--text-secondary)'
              }}>Site Tasarımı</button>
            <button 
              className={`nav-link ${activeTab === 'api' ? 'active' : ''}`} 
              onClick={() => setActiveTab('api')}
              style={{ 
                textAlign: 'left', 
                padding: '0.75rem', 
                borderRadius: '8px',
                background: activeTab === 'api' ? 'var(--primary-glow)' : 'transparent',
                color: activeTab === 'api' ? 'var(--primary)' : 'var(--text-secondary)'
              }}>API & Entegrasyon</button>
          </div>
          <div>
            {activeTab === 'genel' && (
              <form onSubmit={handleSave}>
                <h3 style={{ marginBottom: '1.5rem' }}>Firma Bilgileri</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '500px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Firma Adı</label>
                    <input type="text" name="firmaAdi" className="form-control" value={settings.firmaAdi} onChange={handleChange} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>İletişim E-posta</label>
                    <input type="email" name="email" className="form-control" value={settings.email} onChange={handleChange} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Telefon</label>
                    <input type="text" name="telefon" className="form-control" value={settings.telefon} onChange={handleChange} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', marginTop: '1rem' }}>Değişiklikleri Kaydet</button>
                </div>
              </form>
            )}
            
            {activeTab === 'seo' && (
              <form onSubmit={handleSave}>
                <h3 style={{ marginBottom: '1.5rem' }}>SEO Ayarları</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '500px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Site Başlığı (Title)</label>
                    <input type="text" name="siteBasligi" className="form-control" value={settings.siteBasligi} onChange={handleChange} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Meta Açıklaması</label>
                    <textarea name="metaAciklamasi" className="form-control" rows="4" value={settings.metaAciklamasi} onChange={handleChange} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', marginTop: '1rem' }}>Değişiklikleri Kaydet</button>
                </div>
              </form>
            )}

            {activeTab === 'tasarim' && (
              <form onSubmit={handleSave}>
                <h3 style={{ marginBottom: '1.5rem' }}>Site Tasarımı</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '500px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Ana Tema Rengi</label>
                    <input type="color" name="temaRengi" className="form-control" value={settings.temaRengi} onChange={handleChange} style={{ height: '40px', padding: '4px' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Logo (URL)</label>
                    <input type="text" name="logoUrl" className="form-control" value={settings.logoUrl} onChange={handleChange} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', marginTop: '1rem' }}>Değişiklikleri Kaydet</button>
                </div>
              </form>
            )}

            {activeTab === 'api' && (
              <form onSubmit={handleSave}>
                <h3 style={{ marginBottom: '1.5rem' }}>API & Entegrasyon</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '500px' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Sahibinden.com API Anahtarı</label>
                    <input type="password" name="sahibindenApi" className="form-control" value={settings.sahibindenApi} onChange={handleChange} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Google Maps API Anahtarı</label>
                    <input type="password" name="googleMapsApi" className="form-control" value={settings.googleMapsApi} onChange={handleChange} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', marginTop: '1rem' }}>Değişiklikleri Kaydet</button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
