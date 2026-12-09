import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useKoleksi from '../hooks/useKoleksi.js'
import './Tambah.css'

const AWAL = {
  judul: '',
  kategori: 'Website',
  teknologi: 'Belum Ada',
  tahun: '2026',
  tautan: 'Belum Tersedia'
}

const KATEGORI_OPSI = [
  'Website',
  'Aplikasi',
  'Data',
  'Sistem Informasi',
  'Desain'
]

export default function Tambah() {
  const { tambah } = useKoleksi()
  const navigate = useNavigate()
  const [form, setForm] = useState(AWAL)
  const [catatanAI, setCatatanAI] = useState('')
  const [memuatAI, setMemuatAI] = useState(false)
  const [galatAI, setGalatAI] = useState('')
  const [saranAI, setSaranAI] = useState(null)
  const [galat, setGalat] = useState('')
  const abortRef = useRef(null)

  const ubah = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (saranAI && (name === 'kategori' || name === 'teknologi')) {
      setSaranAI((prev) => ({ ...prev, [name]: value }))
    }
  }

  const mintaSaranAI = async () => {
    if (form.judul.trim().length < 3) {
      setGalatAI('Isi judul proyek minimal 3 karakter sebelum meminta saran AI.')
      return
    }

    const controller = new AbortController()
    abortRef.current = controller
    setMemuatAI(true)
    setGalatAI('')

    try {
      const apiUrl = 'http://127.0.0.1:8000'
      const res = await fetch(`${apiUrl}/ai/saran-proyek`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          judul: form.judul.trim(),
          catatan: catatanAI.trim()
        }),
        signal: controller.signal
      })

      const data = await res.json().catch(() => ({}))

      if (res.status === 502) {
        throw new Error(
          data.detail || 'Galat 502: Layanan AI gagal merespons atau keluaran tidak valid.'
        )
      }
      if (!res.ok) {
        const detail = Array.isArray(data.detail)
          ? data.detail.map((d) => d.msg).join(', ')
          : data.detail
        throw new Error(detail || `Gagal memuat saran AI (kode ${res.status}).`)
      }

      const kategoriTerpetakan = KATEGORI_OPSI.includes(data.kategori)
        ? data.kategori
        : data.kategori === 'Mobile'
          ? 'Aplikasi'
          : 'Website'

      const hasilNormal = {
        ...data,
        kategori: kategoriTerpetakan
      }

      setSaranAI(hasilNormal)
      setForm((prev) => ({
        ...prev,
        kategori: kategoriTerpetakan,
        teknologi: data.teknologi || prev.teknologi
      }))
    } catch (err) {
      if (err.name === 'AbortError') {
        setGalatAI('Permintaan saran AI dibatalkan oleh pengguna.')
      } else {
        setGalatAI(
          err.message || 'Gagal terhubung ke server AI. Pastikan backend FastAPI aktif.'
        )
      }
    } finally {
      setMemuatAI(false)
      abortRef.current = null
    }
  }

  const batalkanSaranAI = () => {
    if (abortRef.current) {
      abortRef.current.abort()
    }
  }

  const ubahFieldSaranAI = (field, value) => {
    setSaranAI((prev) => ({ ...prev, [field]: value }))
    if (field === 'kategori' || field === 'teknologi') {
      setForm((prev) => ({ ...prev, [field]: value }))
    }
  }

  const simpan = async (e) => {
    e.preventDefault()
    if (form.judul.trim().length < 3) {
      setGalat('Judul proyek wajib diisi, minimal 3 karakter.')
      return
    }

    try {
      setGalat('')
      await tambah({
        judul: form.judul.trim(),
        kategori: form.kategori,
        teknologi: form.teknologi.trim() || 'Belum Ada',
        tahun: Number(form.tahun),
        tautan: form.tautan.trim() || 'Belum Tersedia'
      })
      navigate('/koleksi')
    } catch (err) {
      setGalat(typeof err?.message === 'string' ? err.message : 'Gagal menyimpan proyek.')
    }
  }

  return (
    <form className="formulir" onSubmit={simpan} noValidate>
      <h1>Tambah Proyek</h1>
      <p>Tambahkan proyek baru ke dalam portofolio.</p>

      <label htmlFor="judul">Judul</label>
      <input
        id="judul"
        name="judul"
        value={form.judul}
        onChange={ubah}
        placeholder="Contoh: Sistem Informasi Perpustakaan Kampus"
      />
      {galat && <p role="alert">{galat}</p>}

      <label htmlFor="catatanAI">Deskripsi Singkat untuk Asisten AI (Opsional)</label>
      <textarea
        id="catatanAI"
        rows={3}
        value={catatanAI}
        onChange={(e) => setCatatanAI(e.target.value)}
        placeholder="Contoh: Aplikasi web untuk peminjaman buku menggunakan React dan FastAPI"
      />

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '0.5rem 0' }}>
        <button
          type="button"
          onClick={mintaSaranAI}
          disabled={memuatAI}
        >
          {memuatAI ? 'Membuat Saran AI...' : 'Isi Otomatis dengan AI'}
        </button>

        {memuatAI && (
          <button type="button" onClick={batalkanSaranAI}>
            Batalkan
          </button>
        )}
      </div>

      {memuatAI && (
        <p style={{ color: '#1d4ed8', fontSize: '0.9rem' }}>
          Sedang menganalisis proyek dengan AI... Perkiraan waktu: 2–5 detik.
        </p>
      )}

      {galatAI && (
        <div
          role="alert"
          style={{
            padding: '0.75rem',
            marginBottom: '0.75rem',
            backgroundColor: '#fee2e2',
            color: '#991b1b',
            borderRadius: '6px'
          }}
        >
          {galatAI}
        </div>
      )}

      {saranAI && (
        <section
          style={{
            padding: '0.9rem',
            marginBottom: '1rem',
            border: '1px solid #c7d2fe',
            backgroundColor: '#f8fafc',
            borderRadius: '8px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <strong>Rekomendasi Proyek (Dapat Diedit)</strong>
            <span
              style={{
                backgroundColor: '#e0e7ff',
                color: '#1e40af',
                padding: '0.15rem 0.6rem',
                borderRadius: '999px',
                fontSize: '0.8rem',
                fontWeight: 'bold'
              }}
            >
              Dibuat AI • Keyakinan {Math.round((saranAI.keyakinan || 0) * 100)}%
            </span>
          </div>

          <label htmlFor="ai-ringkasan" style={{ fontSize: '0.85rem' }}>
            Ringkasan AI (dapat disunting):
          </label>
          <textarea
            id="ai-ringkasan"
            rows={2}
            value={saranAI.ringkasan}
            onChange={(e) => ubahFieldSaranAI('ringkasan', e.target.value)}
            style={{ width: '100%', marginTop: '0.25rem' }}
          />
          <small style={{ color: '#475569' }}>
            Kategori dan teknologi di bawah telah diisi otomatis dan tetap dapat kamu ubah sebelum disimpan.
          </small>
        </section>
      )}

      <label htmlFor="kategori">Kategori</label>
      <select
        id="kategori"
        name="kategori"
        value={form.kategori}
        onChange={ubah}
      >
        <option value="Website">Website</option>
        <option value="Aplikasi">Aplikasi</option>
        <option value="Data">Data</option>
        <option value="Sistem Informasi">Sistem Informasi</option>
        <option value="Desain">Desain</option>
      </select>

      <label htmlFor="teknologi">Teknologi</label>
      <input
        id="teknologi"
        name="teknologi"
        value={form.teknologi}
        onChange={ubah}
        placeholder="Contoh: HTML, CSS, JavaScript"
      />

      <label htmlFor="tahun">Tahun</label>
      <input
        id="tahun"
        name="tahun"
        type="number"
        min="2000"
        max="2100"
        value={form.tahun}
        onChange={ubah}
      />

      <label htmlFor="tautan">Tautan</label>
      <input
        id="tautan"
        name="tautan"
        value={form.tautan}
        onChange={ubah}
        placeholder="Masukkan tautan"
      />

      <button type="submit">Simpan</button>
    </form>
  )
} 