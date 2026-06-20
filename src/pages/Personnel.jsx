import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { Plus, X, Search, Filter } from 'lucide-react';
import toast from 'react-hot-toast';

const Personnel = () => {
  const [showModal, setShowModal] = useState(false);
  const [personnel, setPersonnel] = useState({ name: '', role: 'Danışman' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!personnel.name) {
      toast.error('Lütfen personel adını giriniz.');
      return;
    }
    toast.success('Yeni personel başarıyla eklendi!');
    setShowModal(false);
    setPersonnel({ name: '', role: 'Danışman' });
  };

  const handleFilter = () => toast('Gelişmiş filtreleme yakında!', { icon: '🔍' });

  return (
    <div className="page-animate">
      <PageHeader 
        title="Personel Yönetimi" 
        description="Emlak danışmanları ve diğer ofis çalışanlarının yönetimi."
      >
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} />
          Yeni Personel
        </button>
      </PageHeader>
      
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input type="text" className="form-control" placeholder="Personel adı veya rolü ara..." style={{ paddingLeft: '2.5rem' }} />
          </div>
          <button className="btn-secondary" onClick={handleFilter}>
            <Filter size={18} />
            Filtrele
          </button>
        </div>
        <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>Çalışan listesi ve yetkilendirme paneli buraya gelecek.</p>
        </div>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="glass-panel page-animate" style={{ width: '100%', maxWidth: '400px', padding: '2rem', position: 'relative' }}>
            <button className="icon-btn" onClick={() => setShowModal(false)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}>
              <X size={20} />
            </button>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Yeni Personel Ekle</h3>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Ad Soyad</label>
                <input type="text" className="form-control" value={personnel.name} onChange={e => setPersonnel({...personnel, name: e.target.value})} autoFocus />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Görev / Rol</label>
                <select className="form-control" value={personnel.role} onChange={e => setPersonnel({...personnel, role: e.target.value})}>
                  <option value="Danışman">Emlak Danışmanı</option>
                  <option value="Yönetici">Yönetici</option>
                  <option value="Asistan">Asistan</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>İptal</button>
                <button type="submit" className="btn-primary">Kaydet</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Personnel;
