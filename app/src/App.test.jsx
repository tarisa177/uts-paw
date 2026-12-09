import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, test } from 'vitest'
import App from './App.jsx'
import Kategori from './components/Kategori.jsx'
import Informasi from './components/Informasi.jsx'
import KartuItem from './components/KartuItem.jsx'

// Test 1: rute tidak dikenal menampilkan halaman 404
test('rute tidak dikenal menampilkan 404', () => {
  render(
    <MemoryRouter initialEntries={['/tidak-ada']}>
      <App />
    </MemoryRouter>,
  )
  expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument()
})

// Test 2: komponen Kategori menampilkan nama kategori
test('Tampilan Kategori', () => {
  render(<Kategori kategori="Aplikasi" />)
  expect(screen.getByText('Aplikasi')).toBeInTheDocument()
})

// Test 3: komponen Informasi menampilkan nilai teknologi dan tahun
test('tampilan teknologi dan tahun', () => {
  const item = {
    teknologi: 'React dan JavaScript',
    tahun: 2026,
    tautan: 'https://react.dev/learn',
  }

  render(<Informasi item={item} />)

  expect(screen.getByText('React dan JavaScript')).toBeInTheDocument()
  expect(screen.getByText('2026')).toBeInTheDocument()
})

// Test 4: komponen Informasi menampilkan label Teknologi dan Tahun
test('tampilan label informasi', () => {
  const item = {
    teknologi: 'React dan JavaScript',
    tahun: 2026,
    tautan: 'https://react.dev/learn',
  }

  render(<Informasi item={item} />)

  expect(screen.getByText('Teknologi')).toBeInTheDocument()
  expect(screen.getByText('Tahun')).toBeInTheDocument()
})

// Test 5: komponen KartuItem menampilkan judul proyek sebagai tautan
test('tampilkan judul', () => {
  const item = {
    id: '8',
    judul: 'Pengingat Tugas Kuliah',
    kategori: 'Aplikasi',
    teknologi: 'React dan JavaScript',
    tahun: 2026,
  }

  render(
    <MemoryRouter>
      <KartuItem item={item} />
    </MemoryRouter>,
  )

  expect(
    screen.getByRole('link', { name: 'Pengingat Tugas Kuliah' }),
  ).toBeInTheDocument()
})