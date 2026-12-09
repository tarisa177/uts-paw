import { Link, useNavigate, useParams } from 'react-router-dom'
import useKoleksi from '../hooks/useKoleksi.js'
import Informasi from '../components/Informasi.jsx'

export default function Detail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { items, loading, hapus } = useKoleksi()
  const item = items.find((i) => String(i.id) === id)

  if (loading) return <p>Memuat data...</p>
  if (!item) {
    return (
      <section>
        <h1>Item tidak ditemukan</h1>
        <Link to="/koleksi">Kembali ke koleksi</Link>
      </section>
    )
  }

  const konfirmasiHapus = async () => {
    if (window.confirm(`Hapus "${item.judul}"?`)) {
      try {
        await hapus(item.id)
        navigate('/koleksi')
      } catch (err) {
        alert(err.message)
      }
    }
  }

  return (
    <section>
      <h1>{item.judul}</h1>
      <dl>
        <dt>Kategori</dt>
        <dd>{item.kategori}</dd>
        <dt>Teknologi</dt>
        <dd>{item.teknologi}</dd>
        <dt>Tahun</dt>
        <dd>{item.tahun}</dd>
        <dt>Tautan</dt>
        <dd>{item.tautan}</dd>
        
        <Informasi item={item}/>
      </dl>
      <div className="aksi">
        <button type="button" onClick={konfirmasiHapus}>
          Hapus
        </button>
        <Link to="/koleksi">Kembali</Link>
      </div>
    </section>
  )
}