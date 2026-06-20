import React from 'react';
import PageHeader from '../components/PageHeader';
import { Search, Filter } from 'lucide-react';
import toast from 'react-hot-toast';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Oca', satis: 4000, kiralik: 2400 },
  { name: 'Şub', satis: 3000, kiralik: 1398 },
  { name: 'Mar', satis: 2000, kiralik: 9800 },
  { name: 'Nis', satis: 2780, kiralik: 3908 },
  { name: 'May', satis: 1890, kiralik: 4800 },
  { name: 'Haz', satis: 2390, kiralik: 3800 },
];

const Dashboard = () => {
  const handleFilter = () => toast('Gelişmiş filtreleme yakında!', { icon: '🔍' });

  return (
    <div className="page-animate">
      <PageHeader 
        title="Ana Sayfa" 
        description="Emlak ofisinizin genel durumu ve istatistikleri." 
      />

      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input type="text" className="form-control" placeholder="İlan, müşteri veya görev ara..." style={{ paddingLeft: '2.5rem' }} />
          </div>
          <button className="btn-secondary" onClick={handleFilter}>
            <Filter size={18} />
            Filtrele
          </button>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Aktif İlanlar</h3>
          <div style={{ fontSize: '2rem', fontWeight: '700' }}>124</div>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Bu Ayki Satışlar</h3>
          <div style={{ fontSize: '2rem', fontWeight: '700' }}>12</div>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Yeni Müşteri (CRM)</h3>
          <div style={{ fontSize: '2rem', fontWeight: '700' }}>48</div>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Bekleyen Talepler</h3>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--warning)' }}>7</div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem', height: '400px' }}>
        <h3 style={{ marginBottom: '1.5rem' }}>Performans Grafiği (Son 6 Ay)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorSatis" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="name" stroke="var(--text-muted)" />
            <YAxis stroke="var(--text-muted)" />
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
            <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)', borderRadius: '8px' }} />
            <Area type="monotone" dataKey="satis" stroke="var(--primary)" fillOpacity={1} fill="url(#colorSatis)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
