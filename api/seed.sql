INSERT INTO kategori (nama) VALUES
  ('Website'),
  ('Aplikasi'),
  ('Desain'),
  ('Mobile'),
  ('Lainnya')
ON CONFLICT (nama) DO NOTHING;

INSERT INTO item (judul, kategori_id, teknologi, tahun, tautan) VALUES
  ('Sistem Informasi Akademik Kampus', 1, 'React, FastAPI, PostgreSQL', 2025, 'https://github.com/tarisa177/siakad'),
  ('Website Portofolio Pribadi', 1, 'HTML, CSS, JavaScript', 2024, 'https://github.com/tarisa177/portofolio'),
  ('Portal Berita Mahasiswa ITERA', 1, 'Next.js, Tailwind CSS', 2025, 'https://github.com/tarisa177/portal-berita'),
  ('E-Commerce UMKM Lampung', 1, 'React, Node.js, PostgreSQL', 2026, 'https://github.com/tarisa177/umkm-lampung'),
  ('Pengingat Tugas Kuliah', 2, 'React dan JavaScript', 2026, 'https://github.com/tarisa177/pengingat-tugas'),
  ('Aplikasi Kasir Toko Kelontong', 2, 'Python, FastAPI, SQLite', 2025, 'https://github.com/tarisa177/kasir-app'),
  ('Pencatat Keuangan Harian', 2, 'React Native, Firebase', 2025, 'https://github.com/tarisa177/keuangan-app'),
  ('Absensi QR Code Kelas', 2, 'Flutter, REST API', 2026, 'https://github.com/tarisa177/absensi-qr'),
  ('Redesign UI Aplikasi Perpustakaan', 3, 'Figma, Design System', 2024, 'https://figma.com/@tarisa177/perpus'),
  ('Prototipe Dashboard Monitoring Energi', 3, 'Figma, Wireframing', 2026, 'https://figma.com/@tarisa177/energi');