import React, { useState } from 'react';
import {
  MapPin,
  Sprout,
  Droplets,
  Thermometer,
  CheckCircle2,
  AlertTriangle,
  Cpu,
  Camera,
  Warehouse,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';

const lahanList = [
  { id: 1, nama: 'Lahan 1 - Blok Timur', komoditas: 'Cabai Merah', kelembaban: '80%', suhu: '27°C', status: 'Normal', x: 26, y: 34 },
  { id: 2, nama: 'Lahan 2 - Blok Utara', komoditas: 'Tomat Hibrida', kelembaban: '79%', suhu: '28°C', status: 'Normal', x: 64, y: 28 },
  { id: 3, nama: 'Lahan 3 - Blok Selatan', komoditas: 'Padi Unggul', kelembaban: '61%', suhu: '31°C', status: 'Perlu Perhatian', x: 48, y: 66 },
  { id: 4, nama: 'Lahan 4 - Blok Barat', komoditas: 'Terong Ungu', kelembaban: '82%', suhu: '27°C', status: 'Normal', x: 76, y: 58 },
];

export default function Beranda({ onNavigate }) {
  const [selectedPin, setSelectedPin] = useState(lahanList[0]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Hero Banner */}
      <div className="hero-banner">
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <span
              style={{
                display: 'inline-block',
                background: 'rgba(255,255,255,0.16)',
                padding: '4px 12px',
                borderRadius: 999,
                fontSize: 11.5,
                fontWeight: 700,
              }}
            >
              Inovasi Pengembangan Koperasi • SEKATA Pringsewu
            </span>
            <span className="status-chip">
              <span className="pulse-dot" />
              IoT Online (4 Node)
            </span>
          </div>
          <h2>Smart Farming Cooperative — Koperasi JKMS</h2>
          <p>
            Sistem pertanian cerdas yang terintegrasi dengan informasi koperasi untuk
            meningkatkan produktivitas, efisiensi pembibitan, monitoring lahan real-time,
            dan layanan usaha digital bagi anggota Koperasi Jasa Karya Mandiri Sejahtera.
          </p>
        </div>
        <button
          className="btn"
          style={{ background: '#fff', color: '#0d3b22', flexShrink: 0 }}
          onClick={() => onNavigate('monitoring')}
        >
          Buka Monitoring <ArrowRight size={16} />
        </button>
      </div>

      {/* 4 KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: '#dcfce7', color: '#15803d' }}>
            <MapPin size={24} />
          </div>
          <div>
            <div className="kpi-value">4</div>
            <div className="kpi-label">Lahan Aktif</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: '#ecfccb', color: '#4d7c0f' }}>
            <Sprout size={24} />
          </div>
          <div>
            <div className="kpi-value">32.500</div>
            <div className="kpi-label">Bibit (Unit)</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: '#e0f2fe', color: '#0284c7' }}>
            <Droplets size={24} />
          </div>
          <div>
            <div className="kpi-value">78%</div>
            <div className="kpi-label">Kelembaban</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: '#fee2e2', color: '#dc2626' }}>
            <Thermometer size={24} />
          </div>
          <div>
            <div className="kpi-value">28°C</div>
            <div className="kpi-label">Suhu Rata-rata</div>
          </div>
        </div>
      </div>

      {/* Map Preview + Trend & Status */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">
                <MapPin size={18} color="#15803d" /> Pemetaan Lahan & Titik Sensor (GIS)
              </div>
              <div className="card-subtitle">Klik pin lokasi untuk melihat ringkasan sensor lahan</div>
            </div>
            <button className="btn btn-outline" onClick={() => onNavigate('pemetaan')}>
              Lihat Peta Penuh
            </button>
          </div>

          <div
            style={{
              position: 'relative',
              height: 245,
              borderRadius: 14,
              overflow: 'hidden',
              background:
                'linear-gradient(135deg, #bbf7d0 0%, #86efac 32%, #4ade80 65%, #22c55e 100%)',
              border: '1px solid #86efac',
            }}
          >
            {/* Grid petak sawah/lahan */}
            <svg width="100%" height="100%" viewBox="0 0 400 220" preserveAspectRatio="none">
              <rect x="20" y="18" width="115" height="82" rx="8" fill="#16a34a" opacity="0.65" stroke="#fff" strokeWidth="2" />
              <rect x="145" y="18" width="115" height="82" rx="8" fill="#22c55e" opacity="0.7" stroke="#fff" strokeWidth="2" />
              <rect x="270" y="18" width="110" height="82" rx="8" fill="#15803d" opacity="0.65" stroke="#fff" strokeWidth="2" />
              <rect x="20" y="110" width="150" height="90" rx="8" fill="#facc15" opacity="0.75" stroke="#fff" strokeWidth="2" />
              <rect x="180" y="110" width="200" height="90" rx="8" fill="#16a34a" opacity="0.72" stroke="#fff" strokeWidth="2" />
            </svg>

            {lahanList.map((lahan) => {
              const isAlert = lahan.status !== 'Normal';
              const isSelected = selectedPin.id === lahan.id;
              return (
                <button
                  key={lahan.id}
                  onClick={() => setSelectedPin(lahan)}
                  style={{
                    position: 'absolute',
                    left: `${lahan.x}%`,
                    top: `${lahan.y}%`,
                    transform: 'translate(-50%, -50%)',
                    background: isAlert ? '#dc2626' : '#0f172a',
                    color: '#fff',
                    border: isSelected ? '3px solid #facc15' : '2px solid #fff',
                    borderRadius: 999,
                    padding: '4px 10px',
                    fontSize: 11,
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    boxShadow: '0 4px 10px rgba(0,0,0,0.25)',
                  }}
                >
                  <MapPin size={12} /> Lahan {lahan.id}
                </button>
              );
            })}

            {/* Selected info overlay */}
            <div
              style={{
                position: 'absolute',
                bottom: 10,
                left: 10,
                right: 10,
                background: 'rgba(255,255,255,0.94)',
                borderRadius: 10,
                padding: '9px 12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 6,
                fontSize: 12,
              }}
            >
              <div>
                <strong>{selectedPin.nama}</strong> • {selectedPin.komoditas}
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span>💧 {selectedPin.kelembaban}</span>
                <span>🌡️ {selectedPin.suhu}</span>
                <span className={`badge ${selectedPin.status === 'Normal' ? 'badge-green' : 'badge-amber'}`}>
                  {selectedPin.status}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tren Kelembaban & Status Lahan */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div className="card-header" style={{ marginBottom: 8 }}>
              <div className="card-title">
                <TrendingUp size={18} color="#0284c7" /> Tren Kelembaban (%)
              </div>
              <span className="badge badge-blue">24 Jam</span>
            </div>
            <svg width="100%" height="90" viewBox="0 0 320 90">
              <defs>
                <linearGradient id="humGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0284c7" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <path
                d="M10,68 L60,60 L110,64 L160,48 L210,42 L260,30 L310,22 L310,85 L10,85 Z"
                fill="url(#humGrad)"
              />
              <polyline
                fill="none"
                stroke="#0284c7"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="10,68 60,60 110,64 160,48 210,42 260,30 310,22"
              />
              {[68, 60, 64, 48, 42, 30, 22].map((y, idx) => (
                <circle key={idx} cx={10 + idx * 50} cy={y} r="4" fill="#0284c7" stroke="#fff" strokeWidth="1.5" />
              ))}
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#64748b' }}>
              <span>06:00</span>
              <span>09:00</span>
              <span>12:00</span>
              <span>15:00</span>
              <span>18:00</span>
              <span>21:00</span>
              <span>Sekarang</span>
            </div>
          </div>

          <div className="card">
            <div className="card-header" style={{ marginBottom: 10 }}>
              <div className="card-title">Status Lahan</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {lahanList.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '7px 10px',
                    borderRadius: 9,
                    background: '#f8fafc',
                    fontSize: 13,
                  }}
                >
                  <span style={{ fontWeight: 600 }}>Lahan {item.id}</span>
                  {item.status === 'Normal' ? (
                    <span className="badge badge-green">
                      <CheckCircle2 size={13} /> Normal
                    </span>
                  ) : (
                    <span className="badge badge-amber">
                      <AlertTriangle size={13} /> Perlu Perhatian
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Arsitektur Sistem Ringkas */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">Arsitektur Platform Smart Farming Koperasi JKMS</div>
          <span className="badge badge-green">Terintegrasi IoT & AI</span>
        </div>
        <div className="grid-3">
          <div style={{ padding: 14, borderRadius: 12, background: '#f0fdf4', border: '1px solid #bbf7d0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: '#14532d', marginBottom: 6 }}>
              <Cpu size={18} /> Sensor Lahan & Lingkungan
            </div>
            <p style={{ fontSize: 12.5, color: '#475569', lineHeight: 1.5 }}>
              Pemantauan suhu, kelembaban tanah, pH tanah, dan intensitas cahaya secara real-time di seluruh blok lahan.
            </p>
          </div>
          <div style={{ padding: 14, borderRadius: 12, background: '#f0f9ff', border: '1px solid #bae6fd' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: '#0369a1', marginBottom: 6 }}>
              <Camera size={18} /> Citra Lahan & Deteksi AI
            </div>
            <p style={{ fontSize: 12.5, color: '#475569', lineHeight: 1.5 }}>
              Analisis pertumbuhan tanaman serta deteksi dini serangan hama atau penyakit berbasis kamera lapangan.
            </p>
          </div>
          <div style={{ padding: 14, borderRadius: 12, background: '#fefce8', border: '1px solid #fde68a' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: '#a16207', marginBottom: 6 }}>
              <Warehouse size={18} /> Smart Nursery & Usaha Koperasi
            </div>
            <p style={{ fontSize: 12.5, color: '#475569', lineHeight: 1.5 }}>
              Pembibitan terkontrol dan pengelolaan layanan saprodi serta pemasaran hasil panen anggota koperasi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
