import React from 'react';
import { PackageCheck, TrendingUp, Calendar, Award } from 'lucide-react';

const panenData = [
  { bulan: 'Jul', ton: 14 },
  { bulan: 'Agu', ton: 18 },
  { bulan: 'Sep', ton: 21 },
  { bulan: 'Okt', ton: 26 },
  { bulan: 'Nov', ton: 31 },
];

const riwayatPanen = [
  { tanggal: '22 Nov 2026', lahan: 'Lahan 1 - Blok Timur', komoditas: 'Cabai Merah', hasil: '2,4 Ton', grade: 'Grade A' },
  { tanggal: '18 Nov 2026', lahan: 'Lahan 2 - Blok Utara', komoditas: 'Tomat Hibrida', hasil: '3,1 Ton', grade: 'Grade A' },
  { tanggal: '12 Nov 2026', lahan: 'Lahan 4 - Blok Barat', komoditas: 'Terong Ungu', hasil: '1,9 Ton', grade: 'Grade A-' },
  { tanggal: '05 Nov 2026', lahan: 'Lahan 3 - Blok Selatan', komoditas: 'Padi Unggul', hasil: '4,8 Ton', grade: 'Grade A' },
];

export default function Produksi() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: '#dcfce7', color: '#15803d' }}>
            <PackageCheck size={24} />
          </div>
          <div>
            <div className="kpi-value">31,0 Ton</div>
            <div className="kpi-label">Total Panen Bulan Ini</div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: '#e0f2fe', color: '#0284c7' }}>
            <TrendingUp size={24} />
          </div>
          <div>
            <div className="kpi-value">+19,2%</div>
            <div className="kpi-label">Peningkatan Produktivitas</div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: '#fef3c7', color: '#d97706' }}>
            <Award size={24} />
          </div>
          <div>
            <div className="kpi-value">89%</div>
            <div className="kpi-label">Hasil Panen Grade A</div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon" style={{ background: '#f3e8ff', color: '#7e22ce' }}>
            <Calendar size={24} />
          </div>
          <div>
            <div className="kpi-value">4 Hari</div>
            <div className="kpi-label">Panen Terdekat Berikutnya</div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Grafik Produksi Panen Bulanan (Ton)</div>
            <span className="badge badge-green">Semester 2</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 18, height: 190, paddingTop: 20 }}>
            {panenData.map((d) => (
              <div key={d.bulan} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#14532d' }}>{d.ton}t</span>
                <div
                  style={{
                    width: '100%',
                    maxWidth: 52,
                    height: `${d.ton * 4.5}px`,
                    background: 'linear-gradient(180deg, #22c55e 0%, #15803d 100%)',
                    borderRadius: '10px 10px 4px 4px',
                  }}
                />
                <span style={{ fontSize: 12.5, color: '#64748b', fontWeight: 600 }}>{d.bulan}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Riwayat & Kualitas Panen</div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Komoditas</th>
                  <th>Hasil</th>
                  <th>Kualitas</th>
                </tr>
              </thead>
              <tbody>
                {riwayatPanen.map((r, i) => (
                  <tr key={i}>
                    <td>{r.tanggal}</td>
                    <td><strong>{r.komoditas}</strong></td>
                    <td>{r.hasil}</td>
                    <td><span className="badge badge-green">{r.grade}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
