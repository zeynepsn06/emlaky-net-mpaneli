import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { Plus, Search, Filter, Edit, Trash2, Wand2, X } from 'lucide-react';
import toast from 'react-hot-toast';

const initialListings = [
  { id: 1, title: 'Kadıköy Merkezde 3+1 Lüks Daire', price: '3,500,000 ₺', type: 'Satılık', status: 'Aktif' },
  { id: 2, title: 'Beşiktaş Boğaz Manzaralı 2+1', price: '25,000 ₺', type: 'Kiralık', status: 'Aktif' },
  { id: 3, title: 'Şişli Plaza Ofis Katı', price: '12,000,000 ₺', type: 'Satılık', status: 'Pasif' },
];

const Listings = () => {
  const [generatingAI, setGeneratingAI] = useState(false);
  const [listings, setListings] = useState(initialListings);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newListing, setNewListing] = useState({ title: '', price: '', type: 'Satılık', status: 'Aktif' });

  const handleAIGenerate = () => {
    setGeneratingAI(true);
    const toastId = toast.loading('Yapay zeka ilan açıklaması oluşturuyor...');
    setTimeout(() => {
      toast.success('Harika bir ilan açıklaması oluşturuldu!', { id: toastId });
      setGeneratingAI(false);
    }, 1500);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newListing.title || !newListing.price) {
      toast.error('Lütfen başlık ve fiyat giriniz.');
      return;
    }
    const newItem = {
      ...newListing,
      id: listings.length > 0 ? Math.max(...listings.map(l => l.id)) + 1 : 1
    };
    setListings([newItem, ...listings]);
    setShowAddModal(false);
    setNewListing({ title: '', price: '', type: 'Satılık', status: 'Aktif' });
    toast.success('Yeni ilan başarıyla eklendi!');
  };

  const handleFilter = () => {
    toast('Gelişmiş filtreleme menüsü yakında!', { icon: '🔍' });
  };

  const handleEdit = (id) => {
    toast(`İlan #${id} düzenleme modunda açıldı.`, { icon: '✏️' });
  };

  const handleDelete = (id) => {
    if (window.confirm(`İlan #${id} silinecek. Emin misiniz?`)) {
      setListings(listings.filter(listing => listing.id !== id));
      toast.success(`İlan #${id} başarıyla silindi.`);
    }
  };

  const filteredListings = listings.filter(listing => 
    listing.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    listing.id.toString().includes(searchTerm)
  );

  return (
    <div className="page-animate">
      <PageHeader 
        title="İlan Yönetimi" 
        description="Tüm satılık ve kiralık portföyünüzü buradan yönetin."
      >
        <button className="btn-secondary" onClick={handleAIGenerate} disabled={generatingAI}>
          <Wand2 size={18} />
          {generatingAI ? 'Oluşturuluyor...' : 'AI ile İlan Yaz'}
        </button>
        <button className="btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} />
          Yeni İlan
        </button>
      </PageHeader>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              className="form-control" 
              placeholder="İlan başlığı veya ID ara..." 
              style={{ paddingLeft: '2.5rem' }} 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn-secondary" onClick={handleFilter}>
            <Filter size={18} />
            Filtrele
          </button>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>ID</th>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Başlık</th>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Fiyat</th>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Tür</th>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>Durum</th>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)' }}>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {filteredListings.length > 0 ? (
              filteredListings.map(listing => (
                <tr key={listing.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background var(--transition-fast)' }} className="table-row">
                  <td style={{ padding: '1rem' }}>#{listing.id}</td>
                  <td style={{ padding: '1rem', fontWeight: '500' }}>{listing.title}</td>
                  <td style={{ padding: '1rem' }}>{listing.price}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ padding: '4px 8px', borderRadius: '4px', background: 'var(--bg-surface-hover)', fontSize: '0.85rem' }}>{listing.type}</span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ 
                      padding: '4px 8px', 
                      borderRadius: '4px', 
                      background: listing.status === 'Aktif' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(113, 113, 122, 0.2)',
                      color: listing.status === 'Aktif' ? 'var(--success)' : 'var(--text-muted)',
                      fontSize: '0.85rem' 
                    }}>{listing.status}</span>
                  </td>
                  <td style={{ padding: '1rem', display: 'flex', gap: '0.5rem' }}>
                    <button className="icon-btn" style={{ width: '32px', height: '32px' }} onClick={() => handleEdit(listing.id)} title="Düzenle"><Edit size={16} /></button>
                    <button className="icon-btn" style={{ width: '32px', height: '32px', color: 'var(--danger)' }} onClick={() => handleDelete(listing.id)} title="Sil"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>Sonuç bulunamadı.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="glass-panel page-animate" style={{ width: '100%', maxWidth: '500px', padding: '2rem', position: 'relative' }}>
            <button 
              className="icon-btn" 
              onClick={() => setShowAddModal(false)} 
              style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}
            >
              <X size={20} />
            </button>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Yeni İlan Ekle</h3>
            
            <form onSubmit={handleAddSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Başlık <span style={{color:'var(--danger)'}}>*</span></label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={newListing.title} 
                  onChange={e => setNewListing({...newListing, title: e.target.value})} 
                  placeholder="Örn: Kadıköy Merkezde 3+1" 
                  autoFocus
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Fiyat <span style={{color:'var(--danger)'}}>*</span></label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={newListing.price} 
                  onChange={e => setNewListing({...newListing, price: e.target.value})} 
                  placeholder="Örn: 4,500,000 ₺" 
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>İlan Türü</label>
                  <select 
                    className="form-control" 
                    value={newListing.type} 
                    onChange={e => setNewListing({...newListing, type: e.target.value})}
                  >
                    <option value="Satılık">Satılık</option>
                    <option value="Kiralık">Kiralık</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Durum</label>
                  <select 
                    className="form-control" 
                    value={newListing.status} 
                    onChange={e => setNewListing({...newListing, status: e.target.value})}
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Pasif">Pasif</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>İptal</button>
                <button type="submit" className="btn-primary">İlanı Kaydet</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Listings;
