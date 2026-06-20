import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { Plus, X, UploadCloud, Search, Filter } from 'lucide-react';
import toast from 'react-hot-toast';

const Media = () => {
  const [showModal, setShowModal] = useState(false);
  const [media, setMedia] = useState({ title: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!media.title) {
      toast.error('Lütfen medya adı giriniz.');
      return;
    }
    toast.success('Medya başarıyla yüklendi!');
    setShowModal(false);
    setMedia({ title: '' });
  };

  const handleFilter = () => toast('Gelişmiş filtreleme yakında!', { icon: '🔍' });

  return (
    <div className="page-animate">
      <PageHeader 
        title="Fotoğraf ve Medya Yönetimi" 
        description="İlan fotoğraflarını ve ofis medya dosyalarınızı yönetin."
      >
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} />
          Medya Yükle
        </button>
      </PageHeader>
      
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input type="text" className="form-control" placeholder="Medya veya albüm ara..." style={{ paddingLeft: '2.5rem' }} />
          </div>
          <button className="btn-secondary" onClick={handleFilter}>
            <Filter size={18} />
            Filtrele
          </button>
        </div>
        <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>Buraya sürükle-bırak dosya yükleme alanı gelecek.</p>
        </div>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="glass-panel page-animate" style={{ width: '100%', maxWidth: '400px', padding: '2rem', position: 'relative' }}>
            <button className="icon-btn" onClick={() => setShowModal(false)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}>
              <X size={20} />
            </button>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Yeni Medya Yükle</h3>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ border: '2px dashed var(--border-color)', borderRadius: '8px', padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                <UploadCloud size={48} style={{ marginBottom: '1rem', color: 'var(--primary)' }} />
                <p>Dosyaları sürükleyip bırakın veya seçin</p>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Medya Adı / Klasörü</label>
                <input type="text" className="form-control" value={media.title} onChange={e => setMedia({...media, title: e.target.value})} placeholder="Örn: Kadıköy Daire Fotoları" autoFocus />
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>İptal</button>
                <button type="submit" className="btn-primary">Yükle</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Media;
