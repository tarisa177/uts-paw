import { useEffect, useState } from 'react'
import { KoleksiContext } from './koleksiContext.js'

const API_URL = 'http://localhost:8000'

export function KoleksiProvider({ children }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function muat() {
      try {
        const res = await fetch(`${API_URL}/items`)
        if (!res.ok) throw new Error(`Gagal memuat data (status ${res.status})`)
        const data = await res.json()
        setItems(data.map((d) => ({ ...d, id: String(d.id) })))
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    muat()
  }, [])

  const tambah = async (itemBaru) => {
    const res = await fetch(`${API_URL}/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(itemBaru),
    })
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}))
      throw new Error(errData.detail || `Gagal menyimpan proyek (status ${res.status})`)
    }
    const tersimpan = await res.json()
    const normalized = { ...tersimpan, id: String(tersimpan.id) }
    setItems((lama) => [...lama, normalized])
    return normalized
  }

  const ubah = async (id, itemUpdate) => {
    const res = await fetch(`${API_URL}/items/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(itemUpdate),
    })
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}))
      throw new Error(errData.detail || `Gagal memperbarui proyek (status ${res.status})`)
    }
    const diperbarui = await res.json()
    const normalized = { ...diperbarui, id: String(diperbarui.id) }
    setItems((lama) => lama.map((item) => (item.id === String(id) ? normalized : item)))
    return normalized
  }

  const hapus = async (id) => {
    const res = await fetch(`${API_URL}/items/${id}`, {
      method: 'DELETE',
    })
    if (!res.ok) {
      throw new Error(`Gagal menghapus proyek (status ${res.status})`)
    }
    setItems((lama) => lama.filter((item) => item.id !== String(id)))
  }

  return (
    <KoleksiContext.Provider value={{ items, loading, error, tambah, ubah, hapus }}>
      {children}
    </KoleksiContext.Provider>
  )
}