import React, { useState } from 'react';
import {
  Thermometer,
  Droplets,
  Sun,
  FlaskConical,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Camera,
} from 'lucide-react';

const initialSensors = [
  { id: 1, nama: 'Lahan 1 — Blok Timur', suhu: 27.4, kelembaban: 80, ph: 6.5, cahaya: 740, hama: 'Aman (Sehat)', status: 'Normal' },
  { id: 2, nama: 'Lahan 2 — Blok Utara', suhu: 28.1, kelembaban: 79, ph: 6.4, cahaya: 780, hama: 'Aman (Sehat)', status: 'Normal' },
  { id: 3, nama: 'Lahan 3 — Blok Selatan', suhu: 31.2, kelembaban: 61, ph: 5.9, cahaya: 890, hama: 'Terdeteksi Bercak Daun Ringan', status: 'Perlu Perhatian' },
  { id: 4, nama: 'Lahan 4 — Blok Barat', suhu: 27.0, kelembaban: 82, ph: 6.6, cahaya: 710, hama: 'Aman (Sehat)', status: 'Normal' },
];

export default function MonitoringLahan() {
  const [sensors, setSensors] = useState(initialSensors);
  const [filter, setFilter] = useState('Semua');
  const [lastSync, setLastSync] = useState('Baru saja');

  const handleRefresh = () => {
    setSensors((prev) =>
      prev.map((s) => ({
        ...s,
        suhu: +(s.suhu + (Math.random() * 0.6 - 0.3)).toFixed(1),
        kelembaban: Math.min(95, Math.max(55, s.kelembaban + Math.round(Math.random() * 4 - 2))),
      }))
    );
    setLastSync(new Date().toLocaleTimeString('id-ID'));
  };

  const filtered = filter === 'Semua' ? sensors : sensors.filter((s) => s.status === filter);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Monitoring Lahan Real-Time (IoT & Citra AI)</div>
            <div className="card-subtitle">Pembaruan terakhir: {lastSync} • Node Sensor Koperasi JKMS</div>
          </div>
          <div className="segmented-control" role="tablist" aria-label="Filter Monitoring Lahan">
            {['Semua', 'Normal', 'Perlu Perhatian'].map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={filter === tab}
                className={`segmented-btn ${filter === tab ? 'active' : ''}`}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
            <button className="segmented-btn" onClick={handleRefresh}>
              <RefreshCw size={14} /> Refresh Sensor
            </button>
          </div>
        </div>

        <div className="grid-equal">
          {filtered.map((item) => (
            <div
              key={item.id}
              style={{
                border: item.status === 'Normal' ? '1px solid #e2e8f0' : '1px solid #fcd34d',
                background: item.status === 'Normal' ? '#ffffff' : '#fffbeb',
                borderRadius: 14,
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: 15, color: '#0f172a' }}>{item.nama}</strong>
                <span className={`badge ${item.status === 'Normal' ? 'badge-green' : 'badge-amber'}`}>
                  {item.status === 'Normal' ? <CheckCircle2 size={13} /> : <AlertTriangle size={13} />}
                  {item.status}
                </span>
              </div>

              <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                <div style={{ background: '#f8fafc', padding: 10, borderRadius: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Thermometer size={18} color="#dc2626" />
                  <div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>Suhu Udara</div>
                    <div style={{ fontWeight: 700 }}>{item.suhu}°C</div>
                  </div>
                </div>
                <div style={{ background: '#f8fafc', padding: 10, borderRadius: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Droplets size={18} color="#0284c7" />
                  <div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>Kelembaban Tanah</div>
                    <div style={{ fontWeight: 700 }}>{item.kelembaban}%</div>
                  </div>
                </div>
                <div style={{ background: '#f8fafc', padding: 10, borderRadius: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FlaskConical size={18} color="#7c3aed" />
                  <div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>pH Tanah</div>
                    <div style={{ fontWeight: 700 }}>{item.ph}</div>
                  </div>
                </div>
                <div style={{ background: '#f8fafc', padding: 10, borderRadius: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Sun size={18} color="#d97706" />
                  <div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>Intensitas Cahaya</div>
                    <div style={{ fontWeight: 700 }}>{item.cahaya} lux</div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 12.5,
                  padding: '8px 10px',
                  borderRadius: 8,
                  background: '#f1f5f9',
                  color: '#334155',
                }}
              >
                <Camera size={15} color="#15803d" />
                <span>
                  <strong>Deteksi AI Citra:</strong> {item.hama}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
