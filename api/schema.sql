CREATE TABLE kategori (
  id SERIAL PRIMARY KEY,
  nama VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE item (
  id SERIAL PRIMARY KEY,
  judul VARCHAR(120) NOT NULL CHECK (char_length(trim(judul)) >= 3),
  kategori_id INT NOT NULL REFERENCES kategori(id) ON DELETE RESTRICT,
  teknologi VARCHAR(120) NOT NULL DEFAULT 'Belum Ada',
  tahun INT NOT NULL CHECK (tahun BETWEEN 2000 AND 2100),
  tautan TEXT NOT NULL DEFAULT 'Belum Tersedia'
);