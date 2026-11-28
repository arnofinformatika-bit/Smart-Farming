import React, { useState } from 'react';
import {
  Home,
  Activity,
  Sprout,
  PackageCheck,
  Store,
  Users,
  Map,
  FileBarChart2,
  Bell,
  User,
  X,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

import Beranda from './sidebar/beranda.js';
import MonitoringLahan from './sidebar/monitoring lahan.js';
import Pembibitan from './sidebar/pembibitan.js';
import Produksi from './sidebar/produksi.js';
import LayananKoperasi from './sidebar/layanan koperasi.js';
import DataAnggota from './sidebar/data anggota.js';
import Pemetaan from './sidebar/pemetaan.js';
import Laporan from './sidebar/laporan.js';
import { BottomTabBar } from './components/TabBar.js';

const sidebarMenus = [
  { id: 'beranda', label: 'Beranda', icon: Home, component: Beranda },
  { id: 'monitoring', label: 'Monitoring Lahan', icon: Activity, component: MonitoringLahan },
  { id: 'pembibitan', label: 'Pembibitan', icon: Sprout, component: Pembibitan },
  { id: 'produksi', label: 'Produksi & Panen', icon: PackageCheck, component: Produksi },
  { id: 'layanan', label: 'Layanan Koperasi', icon: Store, component: LayananKoperasi },
  { id: 'anggota', label: 'Data Anggota', icon: Users, component: DataAnggota },
  { id: 'pemetaan', label: 'Pemetaan (GIS)', icon: Map, component: Pemetaan },
  { id: 'laporan', label: 'Laporan', icon: FileBarChart2, component: Laporan },
];

function NotifikasiView({ onNavigate }) {
  const alerts = [
    {
      id: 1,
      judul: 'Kelembaban Lahan 3 Menurun (61%)',
      waktu: '10 menit lalu',
      tipe: 'warning',
      pesan: 'Blok Selatan membutuhkan penyiraman otomatis dan pemeriksaan bercak daun ringan.',
      target: 'monitoring',
    },
    {
      id: 2,
      judul: 'Batch Bibit NB-2026-01 Siap Tanam',
      waktu: '1 jam lalu',
      tipe: 'success',
      pesan: '12.500 unit bibit Cabai Rawit Unggul di Smart Nursery siap didistribusikan ke anggota.',
      target: 'pembibitan',
    },
  ];

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">
            <Bell size={18} color="#15803d" /> Pusat Notifikasi Sistem
          </div>
          <div className="card-subtitle">Peringatan sensor IoT & aktivitas Koperasi JKMS</div>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {alerts.map((a) => (
          <div
            key={a.id}
            style={{
              padding: 15,
              borderRadius: 12,
              background: a.tipe === 'warning' ? '#fffbeb' : '#f0fdf4',
              border: `1px solid ${a.tipe === 'warning' ? '#fde68a' : '#bbf7d0'}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 14,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              {a.tipe === 'warning' ? (
                <AlertTriangle size={20} color="#d97706" style={{ marginTop: 2 }} />
              ) : (
                <CheckCircle2 size={20} color="#16a34a" style={{ marginTop: 2 }} />
              )}
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{a.judul}</div>
                <div style={{ fontSize: 12.5, color: '#475569', marginTop: 3 }}>{a.pesan}</div>
                <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 4 }}>{a.waktu}</div>
              </div>
            </div>
            <button className="btn btn-outline" onClick={() => onNavigate(a.target)}>
              Tindak Lanjut
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfilView() {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">
          <ShieldCheck size={18} color="#15803d" /> Profil Koperasi & Pengelola
        </div>
      </div>
      <div style={{ display: 'grid', gap: 14, maxWidth: 620 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 16, borderRadius: 14, background: '#f0fdf4' }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: '#15803d',
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
              fontWeight: 800,
              fontSize: 20,
            }}
          >
            JK
          </div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 800, color: '#0d3b22' }}>
              Koperasi Jasa Karya Mandiri Sejahtera (JKMS)
            </div>
            <div style={{ fontSize: 13, color: '#475569' }}>
              Kabupaten Pringsewu, Lampung • Ekosistem SEKATA
            </div>
          </div>
        </div>
        <div style={{ fontSize: 13.5, color: '#334155', lineHeight: 1.6 }}>
          Platform <strong>SEKATA (Sinergi Koperasi, Akademisi, dan Tani)</strong> mengintegrasikan
          perangkat IoT lapangan, Smart Nursery, pemetaan GIS, dan layanan usaha digital koperasi
          untuk ketahanan pangan dan peningkatan kesejahteraan anggota.
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeId, setActiveId] = useState('beranda');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSelect = (id) => {
    setActiveId(id);
    setSidebarOpen(false);
  };

  const currentMenu = sidebarMenus.find((m) => m.id === activeId);
  const ActiveComponent = currentMenu ? currentMenu.component : null;

  const pageTitle =
    currentMenu?.label ||
    (activeId === 'notifikasi' ? 'Notifikasi' : activeId === 'profil' ? 'Profil Koperasi' : 'Beranda');

  return (
    <div className="app-shell">
      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-badge" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 36 36" fill="none">
              <path
                d="M7 25C11.5 19.5 17 17 29 17"
                stroke="#0d3b22"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M11 29C15.5 24.5 20.5 23 29 23"
                stroke="#16a34a"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M18 7L22.5 13.5H13.5L18 7Z"
                fill="#16a34a"
              />
              <circle cx="18" cy="13.5" r="2.2" fill="#0d3b22" />
            </svg>
          </div>
          <div>
            <div className="brand-title">Smart Farming</div>
            <div className="brand-sub">Koperasi JKMS Pringsewu</div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            style={{
              marginLeft: 'auto',
              background: 'transparent',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              display: sidebarOpen ? 'block' : 'none',
            }}
            aria-label="Tutup Sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Sidebar Menu">
          {sidebarMenus.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${activeId === item.id ? 'active' : ''}`}
                onClick={() => handleSelect(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <strong>SEKATA Ekosistem</strong>
          Sinergi Koperasi, Akademisi, dan Tani untuk Ketahanan Pangan.
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-wrapper">
        <header className="topbar">
          <div className="topbar-row">
            <div className="topbar-left">
              <div className="topbar-title">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                  <span className="sekata-pill">SEKATA • JKMS</span>
                  <h1>{pageTitle}</h1>
                </div>
                <p>Sistem Pertanian Cerdas Koperasi Jasa Karya Mandiri Sejahtera Pringsewu</p>
              </div>
            </div>

            <div className="topbar-actions">
              <button
                className="icon-btn"
                onClick={() => handleSelect('notifikasi')}
                title="Notifikasi"
              >
                <Bell size={18} />
                <span className="badge-count">2</span>
              </button>
              <button
                className="icon-btn"
                onClick={() => handleSelect('profil')}
                title="Profil Koperasi"
              >
                <User size={18} />
              </button>
            </div>
          </div>
        </header>

        <main className="content-area">
          {/* Persistent Minimalist Non-Blocking Development Notice */}
          <div className="dev-notice-float" role="status" aria-live="polite">
            <span className="dev-modal-dot" aria-hidden="true" />
            <div className="dev-notice-text">
              <strong>Website Smart Farming</strong>
              <span className="dev-notice-sep">·</span>
              <span>Koperasi JKMS Pringsewu Sedang Dalam Pengembangan Untuk Saat Ini</span>
            </div>
          </div>

          {ActiveComponent ? (
            <ActiveComponent onNavigate={handleSelect} />
          ) : activeId === 'notifikasi' ? (
            <NotifikasiView onNavigate={handleSelect} />
          ) : (
            <ProfilView />
          )}
        </main>
      </div>

      {/* Bottom Mobile / App Tab Bar */}
      <BottomTabBar
        activeId={activeId}
        onSelect={handleSelect}
        moreItems={sidebarMenus.slice(3)}
      />
    </div>
  );
}
