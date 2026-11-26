import React from 'react';
import { FileBarChart2, Download, CheckCircle2 } from 'lucide-react';

const laporanBulanan = [
  { periode: 'November 2026', produksi: '31,0 Ton', efisiensiAir: '28%', bibitTersalur: '14.200 Unit', status: 'Terverifikasi' },
  { periode: 'Oktober 2026', produksi: '26,0 Ton', efisiensiAir: '25%', bibitTersalur: '11.800 Unit', status: 'Terverifikasi' },
  { periode: 'September 2026', produksi: '21,0 Ton', efisiensiAir: '22%', bibitTersalur: '9.500 Unit', status: 'Terverifikasi' },
];

export default function Laporan() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">
              <FileBarChart2 size={18} color="#15803d" /> Laporan & Analitik Koperasi JKMS
            </div>
            <div className="card-subtitle">
              Evaluasi dampak implementasi Smart Farming SEKATA Pringsewu
            </div>
          </div>
          <button className="btn btn-primary" onClick={handlePrint}>
            <Download size={15} /> Cetak / Simpan PDF
          </button>
        </div>

        <div className="grid-3" style={{ marginBottom: 18 }}>
          <div style={{ padding: 14, borderRadius: 12, background: '#f0fdf4', border: '1px solid #bbf7d0' }}>
            <div style={{ fontSize: 12, color: '#166534', fontWeight: 700 }}>Efisiensi Pengairan</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: '#14532d', marginTop: 4 }}>28% Lebih Hemat</div>
          </div>
          <div style={{ padding: 14, borderRadius: 12, background: '#f0f9ff', border: '1px solid #bae6fd' }}>
            <div style={{ fontSize: 12, color: '#0369a1', fontWeight: 700 }}>Kenaikan Pendapatan Anggota</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: '#0c4a6e', marginTop: 4 }}>+24,5%</div>
          </div>
          <div style={{ padding: 14, borderRadius: 12, background: '#fefce8', border: '1px solid #fde68a' }}>
            <div style={{ fontSize: 12, color: '#a16207', fontWeight: 700 }}>Kepatuhan SOP Smart Farming</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: '#713f12', marginTop: 4 }}>94,0%</div>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Periode Laporan</th>
                <th>Total Produksi</th>
                <th>Efisiensi Air</th>
                <th>Bibit Tersalur</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {laporanBulanan.map((l) => (
                <tr key={l.periode}>
                  <td><strong>{l.periode}</strong></td>
                  <td>{l.produksi}</td>
                  <td>{l.efisiensiAir}</td>
                  <td>{l.bibitTersalur}</td>
                  <td>
                    <span className="badge badge-green">
                      <CheckCircle2 size={12} /> {l.status}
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
