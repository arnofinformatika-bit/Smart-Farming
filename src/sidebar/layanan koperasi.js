import React, { useState } from 'react';
import { Store, Sprout, Truck, Package, CheckCircle2, Send } from 'lucide-react';

const layananList = [
  {
    id: 'bibit',
    nama: 'Pemesanan Bibit Smart Nursery',
    deskripsi: 'Distribusi bibit unggul bersertifikat dengan harga khusus anggota Koperasi JKMS.',
    stok: '32.500 Unit Tersedia',
    icon: Sprout,
    warna: '#15803d',
  },
  {
    id: 'saprodi',
    nama: 'Sarana Produksi (Saprodi)',
    deskripsi: 'Penyediaan pupuk organik, NPK berimbang, mulsa, dan kit sensor IoT lahan.',
    stok: 'Siap Distribusi',
    icon: Package,
    warna: '#0284c7',
  },
  {
    id: 'pemasaran',
    nama: 'Pemasaran & Off-taker Panen',
    deskripsi: 'Penyerapan hasil panen anggota dengan harga transparan ke pasar modern Lampung & Jawa.',
    stok: 'Kemitraan Aktif',
    icon: Truck,
    warna: '#d97706',
  },
];

export default function LayananKoperasi() {
  const [selectedService, setSelectedService] = useState('Pemesanan Bibit Smart Nursery');
  const [anggota, setAnggota] = useState('');
  const [catatan, setCatatan] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!anggota.trim()) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setAnggota('');
    setCatatan('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="grid-3">
        {layananList.map((l) => {
          const Icon = l.icon;
          return (
            <div key={l.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 11,
                    background: '#f0fdf4',
                    color: l.warna,
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <Icon size={22} />
                </div>
                <span className="badge badge-green">{l.stok}</span>
              </div>
              <strong style={{ fontSize: 15, color: '#0f172a' }}>{l.nama}</strong>
              <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.5, flex: 1 }}>{l.deskripsi}</p>
              <button
                className="btn btn-outline"
                onClick={() => setSelectedService(l.nama)}
              >
                Pilih Layanan Ini
              </button>
            </div>
          );
        })}
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">
              <Store size={18} color="#15803d" /> Pengajuan Layanan Digital Anggota
            </div>
            <div className="card-subtitle">Layanan cepat Koperasi Jasa Karya Mandiri Sejahtera (JKMS)</div>
          </div>
        </div>

        {submitted && (
          <div
            style={{
              marginBottom: 14,
              padding: '10px 14px',
              borderRadius: 10,
              background: '#dcfce7',
              color: '#14532d',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            <CheckCircle2 size={16} /> Pengajuan berhasil dikirim ke pengurus Koperasi JKMS!
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
          <div className="grid-equal">
            <div>
              <label style={{ display: 'block', fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                Jenis Layanan
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: '1px solid #cbd5e1',
                  fontFamily: 'inherit',
                }}
              >
                {layananList.map((l) => (
                  <option key={l.id} value={l.nama}>
                    {l.nama}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                Nama Anggota / Kelompok Tani
              </label>
              <input
                type="text"
                placeholder="Contoh: Bpk. Ahmad — Poktan Maju Jaya"
                value={anggota}
                onChange={(e) => setAnggota(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: '1px solid #cbd5e1',
                  fontFamily: 'inherit',
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
              Kebutuhan / Catatan Tambahan
            </label>
            <textarea
              rows="2"
              placeholder="Contoh: Kebutuhan 2.500 bibit cabai rawit untuk blok lahan timur..."
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 10,
                border: '1px solid #cbd5e1',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <div>
            <button type="submit" className="btn btn-primary">
              <Send size={15} /> Kirim Pengajuan Layanan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
