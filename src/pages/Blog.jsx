import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { Plus, X, Search, Filter } from 'lucide-react';
import toast from 'react-hot-toast';

const Blog = () => {
  const [showModal, setShowModal] = useState(false);
  const [blog, setBlog] = useState({ title: '', category: 'Haberler' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!blog.title) {
      toast.error('Lütfen blog başlığını giriniz.');
      return;
    }
    toast.success('Yeni blog yazısı taslağı oluşturuldu!');
    setShowModal(false);
    setBlog({ title: '', category: 'Haberler' });
  };

  const handleFilter = () => toast('Gelişmiş filtreleme yakında!', { icon: '🔍' });

  return (
    <div className="page-animate">
      <PageHeader 
        title="Blog Yönetimi" 
        description="Emlak rehberi ve ofis haberleri için blog içerikleri."
      >
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} />
          Yeni Yazı Ekle
        </button>
      </PageHeader>
      
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input type="text" className="form-control" placeholder="Yazı başlığı veya yazar ara..." style={{ paddingLeft: '2.5rem' }} />
          </div>
          <button className="btn-secondary" onClick={handleFilter}>
            <Filter size={18} />
            Filtrele
          </button>
        </div>
        <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>Blog yazıları listesi ve editör buraya gelecek.</p>
        </div>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="glass-panel page-animate" style={{ width: '100%', maxWidth: '500px', padding: '2rem', position: 'relative' }}>
            <button className="icon-btn" onClick={() => setShowModal(false)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}>
              <X size={20} />
            </button>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Yeni Blog Yazısı</h3>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Başlık</label>
                <input type="text" className="form-control" value={blog.title} onChange={e => setBlog({...blog, title: e.target.value})} autoFocus placeholder="Örn: 2024 Emlak Trendleri" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Kategori</label>
                <select className="form-control" value={blog.category} onChange={e => setBlog({...blog, category: e.target.value})}>
                  <option value="Haberler">Ofis Haberleri</option>
                  <option value="Rehber">Emlak Rehberi</option>
                  <option value="Yatirim">Yatırım Tavsiyeleri</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>İptal</button>
                <button type="submit" className="btn-primary">Oluştur ve Düzenle</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;
