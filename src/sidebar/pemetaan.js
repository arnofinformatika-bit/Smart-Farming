import React, { useState } from 'react';
import { MapPin, Layers, Navigation } from 'lucide-react';

const zones = [
  { id: 'L1', nama: 'Lahan 1 — Blok Timur', luas: '1,2 Ha', koordinat: '-5.3571° S, 104.9742° E', komoditas: 'Cabai Merah', sensor: 'Online (Normal)', color: '#16a34a' },
  { id: 'L2', nama: 'Lahan 2 — Blok Utara', luas: '0,9 Ha', koordinat: '-5.3548° S, 104.9760° E', komoditas: 'Tomat Hibrida', sensor: 'Online (Normal)', color: '#22c55e' },
  { id: 'L3', nama: 'Lahan 3 — Blok Selatan', luas: '1,8 Ha', koordinat: '-5.3602° S, 104.9728° E', komoditas: 'Padi Unggul', sensor: 'Kelembaban Rendah', color: '#eab308' },
  { id: 'L4', nama: 'Lahan 4 — Blok Barat', luas: '1,0 Ha', koordinat: '-5.3585° S, 104.9701° E', komoditas: 'Terong Ungu', sensor: 'Online (Normal)', color: '#15803d' },
  { id: 'SN', nama: 'Smart Nursery Center JKMS', luas: '0,4 Ha', koordinat: '-5.3560° S, 104.9735° E', komoditas: '32.500 Unit Bibit', sensor: 'Terkontrol Otomatis', color: '#0284c7' },
];

export default function Pemetaan() {
  const [activeZone, setActiveZone] = useState(zones[0]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">
                <Layers size={18} color="#15803d" /> Peta Spasial Lahan (GIS) Pringsewu
              </div>
              <div className="card-subtitle">Klik blok lahan untuk inspeksi koordinat & status IoT</div>
            </div>
          </div>

          <svg
            viewBox="0 0 500 300"
            style={{
              width: '100%',
              height: 300,
              borderRadius: 14,
              background: 'linear-gradient(135deg, #dcfce7, #bbf7d0)',
              border: '1px solid #86efac',
            }}
          >
            {/* Lahan Polygons */}
            <polygon
              points="30,30 210,30 200,130 30,130"
              fill={zones[0].color}
              opacity={activeZone.id === 'L1' ? 0.95 : 0.7}
              stroke="#fff"
              strokeWidth="3"
              style={{ cursor: 'pointer' }}
              onClick={() => setActiveZone(zones[0])}
            />
            <text x="85" y="85" fill="#fff" fontWeight="700" fontSize="14">Lahan 1</text>

            <polygon
              points="225,30 465,30 465,135 215,135"
              fill={zones[1].color}
              opacity={activeZone.id === 'L2' ? 0.95 : 0.7}
              stroke="#fff"
              strokeWidth="3"
              style={{ cursor: 'pointer' }}
              onClick={() => setActiveZone(zones[1])}
            />
            <text x="315" y="85" fill="#fff" fontWeight="700" fontSize="14">Lahan 2</text>

            <polygon
              points="30,148 240,148 240,270 30,270"
              fill={zones[2].color}
              opacity={activeZone.id === 'L3' ? 0.95 : 0.75}
              stroke="#fff"
              strokeWidth="3"
              style={{ cursor: 'pointer' }}
              onClick={() => setActiveZone(zones[2])}
            />
            <text x="105" y="215" fill="#0f172a" fontWeight="800" fontSize="14">Lahan 3 (!)</text>

            <polygon
              points="255,148 465,148 465,270 255,270"
              fill={zones[3].color}
              opacity={activeZone.id === 'L4' ? 0.95 : 0.7}
              stroke="#fff"
              strokeWidth="3"
              style={{ cursor: 'pointer' }}
              onClick={() => setActiveZone(zones[3])}
            />
            <text x="335" y="215" fill="#fff" fontWeight="700" fontSize="14">Lahan 4</text>

            {/* Smart Nursery Center */}
            <circle
              cx="235"
              cy="142"
              r="24"
              fill="#0284c7"
              stroke="#fff"
              strokeWidth="3"
              style={{ cursor: 'pointer' }}
              onClick={() => setActiveZone(zones[4])}
            />
            <text x="224" y="147" fill="#fff" fontWeight="800" fontSize="12">SN</text>
          </svg>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Navigation size={18} color="#0284c7" /> Detail Blok Terpilih
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ padding: 14, borderRadius: 12, background: '#f0fdf4', border: '1px solid #bbf7d0' }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#14532d' }}>{activeZone.nama}</div>
              <div style={{ fontSize: 12.5, color: '#475569', marginTop: 4 }}>Koordinat: {activeZone.koordinat}</div>
            </div>

            <div style={{ display: 'grid', gap: 10, fontSize: 13.5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f1f5f9' }}>
                <span style={{ color: '#64748b' }}>Luas Area</span>
                <strong>{activeZone.luas}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f1f5f9' }}>
                <span style={{ color: '#64748b' }}>Komoditas / Fungsi</span>
                <strong>{activeZone.komoditas}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
                <span style={{ color: '#64748b' }}>Status Sensor</span>
                <span className={`badge ${activeZone.id === 'L3' ? 'badge-amber' : 'badge-green'}`}>
                  <MapPin size={12} /> {activeZone.sensor}
                </span>
              </div>
            </div>

            <div style={{ marginTop: 6 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', marginBottom: 8 }}>Pilih Cepat Lokasi:</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {zones.map((z) => (
                  <button
                    key={z.id}
                    className={`btn ${activeZone.id === z.id ? 'btn-primary' : 'btn-outline'}`}
                    style={{ padding: '6px 11px', fontSize: 12 }}
                    onClick={() => setActiveZone(z)}
                  >
                    {z.id}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
