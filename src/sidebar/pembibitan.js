import React, { useState } from 'react';
import { Sprout, Droplets, Thermometer, Power, CheckCircle2 } from 'lucide-react';

const batches = [
  { kode: 'NB-2026-01', jenis: 'Cabai Rawit Unggul', jumlah: '12.500 unit', umur: '18 Hari', kesiapan: '92%', status: 'Siap Tanam' },
  { kode: 'NB-2026-02', jenis: 'Tomat Hibrida Servo', jumlah: '8.000 unit', umur: '14 Hari', kesiapan: '78%', status: 'Perawatan' },
  { kode: 'NB-2026-03', jenis: 'Terong Ungu F1', jumlah: '7.000 unit', umur: '11 Hari', kesiapan: '64%', status: 'Perawatan' },
  { kode: 'NB-2026-04', jenis: 'Padi Inpari 32', jumlah: '5.000 unit', umur: '20 Hari', kesiapan: '96%', status: 'Siap Tanam' },
];

export default function Pembibitan() {
  const [mistOn, setMistOn] = useState(true);
  const [growLightOn, setGrowLightOn] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: '#dcfce7', color: '#15803d' }}>
            <Sprout size={24} />
          </div>
          <div>
            <div className="kpi-value">32.500</div>
            <div className="kpi-label">Total Bibit Smart Nursery</div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: '#e0f2fe', color: '#0284c7' }}>
            <Droplets size={24} />
          </div>
          <div>
            <div className="kpi-value">82%</div>
            <div className="kpi-label">Kelembaban Greenhouse</div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: '#fef3c7', color: '#d97706' }}>
            <Thermometer size={24} />
          </div>
          <div>
            <div className="kpi-value">26.5°C</div>
            <div className="kpi-label">Suhu Terkontrol</div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: '#dcfce7', color: '#16a34a' }}>
            <CheckCircle2 size={24} />
          </div>
          <div>
            <div className="kpi-value">96,4%</div>
            <div className="kpi-label">Tingkat Keberhasilan Tumbuh</div>
          </div>
        </div>
      </div>

      {/* Kontrol Otomatis Smart Nursery */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Kontrol Otomatis Smart Nursery (Pembibitan Cerdas)</div>
            <div className="card-subtitle">Panel kendali mikroklimat rumah kaca Koperasi JKMS</div>
          </div>
        </div>
        <div className="grid-equal">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: 16,
              borderRadius: 12,
              background: mistOn ? '#f0fdf4' : '#f8fafc',
              border: '1px solid #e2e8f0',
            }}
          >
            <div>
              <strong>Irigasi Kabut (Mist Sprayer)</strong>
              <p style={{ fontSize: 12.5, color: '#64748b', marginTop: 3 }}>
                Menjaga kelembaban optimal 80–85% di area persemaian
              </p>
            </div>
            <button
              className={`btn ${mistOn ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setMistOn(!mistOn)}
            >
              <Power size={15} /> {mistOn ? 'Aktif' : 'Nonaktif'}
            </button>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: 16,
              borderRadius: 12,
              background: growLightOn ? '#fefce8' : '#f8fafc',
              border: '1px solid #e2e8f0',
            }}
          >
            <div>
              <strong>Lampu Grow Light UV</strong>
              <p style={{ fontSize: 12.5, color: '#64748b', marginTop: 3 }}>
                Suplemen cahaya otomatis saat kondisi mendung/hujan
              </p>
            </div>
            <button
              className={`btn ${growLightOn ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setGrowLightOn(!growLightOn)}
            >
              <Power size={15} /> {growLightOn ? 'Aktif' : 'Nonaktif'}
            </button>
          </div>
        </div>
      </div>

      {/* Tabel Batch Bibit */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">Daftar Batch Pembibitan Aktif</div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Kode Batch</th>
                <th>Komoditas Bibit</th>
                <th>Jumlah</th>
                <th>Umur Semai</th>
                <th>Kesiapan</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {batches.map((b) => (
                <tr key={b.kode}>
                  <td><strong>{b.kode}</strong></td>
                  <td>{b.jenis}</td>
                  <td>{b.jumlah}</td>
                  <td>{b.umur}</td>
                  <td>{b.kesiapan}</td>
                  <td>
                    <span className={`badge ${b.status === 'Siap Tanam' ? 'badge-green' : 'badge-blue'}`}>
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
