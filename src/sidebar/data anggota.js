import React, { useState } from 'react';
import { Users, Search, UserCheck } from 'lucide-react';

const anggotaData = [
  { id: 'JKMS-001', nama: 'Bpk. Sutrisno', kelompok: 'Poktan Karya Mandiri', lahan: 'Lahan 1 - Blok Timur', komoditas: 'Cabai Merah', luas: '1,2 Ha', status: 'Aktif' },
  { id: 'JKMS-002', nama: 'Ibu Siti Aminah', kelompok: 'Poktan Sejahtera', lahan: 'Lahan 2 - Blok Utara', komoditas: 'Tomat Hibrida', luas: '0,9 Ha', status: 'Aktif' },
  { id: 'JKMS-003', nama: 'Bpk. Hendra Wijaya', kelompok: 'Poktan Tani Makmur', lahan: 'Lahan 3 - Blok Selatan', komoditas: 'Padi Unggul', luas: '1,8 Ha', status: 'Aktif' },
  { id: 'JKMS-004', nama: 'Bpk. Rahmat Hidayat', kelompok: 'Poktan Karya Mandiri', lahan: 'Lahan 4 - Blok Barat', komoditas: 'Terong Ungu', luas: '1,0 Ha', status: 'Aktif' },
  { id: 'JKMS-005', nama: 'Ibu Dewi Lestari', kelompok: 'Poktan Muda Pringsewu', lahan: 'Smart Nursery Unit A', komoditas: 'Pembibitan Cabai', luas: '0,4 Ha', status: 'Aktif' },
];

export default function DataAnggota() {
  const [query, setQuery] = useState('');

  const filtered = anggotaData.filter(
    (a) =>
      a.nama.toLowerCase().includes(query.toLowerCase()) ||
      a.kelompok.toLowerCase().includes(query.toLowerCase()) ||
      a.komoditas.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">
              <Users size={18} color="#15803d" /> Data Anggota Koperasi JKMS Pringsewu
            </div>
            <div className="card-subtitle">
              Total {anggotaData.length} perwakilan kelompok tani aktif dalam ekosistem SEKATA
            </div>
          </div>

          <div style={{ position: 'relative', minWidth: 250 }}>
            <Search
              size={16}
              color="#64748b"
              style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              placeholder="Cari nama, poktan, komoditas..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '9px 12px 9px 34px',
                borderRadius: 10,
                border: '1px solid #cbd5e1',
                fontFamily: 'inherit',
                fontSize: 13,
              }}
            />
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID Anggota</th>
                <th>Nama Anggota</th>
                <th>Kelompok Tani</th>
                <th>Lokasi Lahan</th>
                <th>Komoditas Utama</th>
                <th>Luas</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.id}>
                  <td><strong>{a.id}</strong></td>
                  <td>{a.nama}</td>
                  <td>{a.kelompok}</td>
                  <td>{a.lahan}</td>
                  <td>{a.komoditas}</td>
                  <td>{a.luas}</td>
                  <td>
                    <span className="badge badge-green">
                      <UserCheck size={12} /> {a.status}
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
