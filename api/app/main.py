from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.database import get_db
from app.models import Item, Kategori
from app.schemas import ItemIn, ItemOut, KategoriOut

app = FastAPI(title="API Portofolio Proyek UTS")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

DB = Annotated[Session, Depends(get_db)]


def _cari_kategori_id(db: Session, payload: ItemIn) -> int:
    if payload.kategori_id is not None:
        kat = db.get(Kategori, payload.kategori_id)
        if not kat:
            raise HTTPException(status_code=404, detail="Kategori tidak ditemukan")
        return kat.id
    if payload.kategori:
        kat = db.scalar(select(Kategori).where(Kategori.nama == payload.kategori))
        if not kat:
            raise HTTPException(status_code=404, detail=f"Kategori '{payload.kategori}' tidak ditemukan")
        return kat.id
    raise HTTPException(status_code=422, detail="Isi kategori_id atau nama kategori")


@app.get("/kategori", response_model=list[KategoriOut])
def daftar_kategori(db: DB):
    return db.scalars(select(Kategori).order_by(Kategori.id)).all()


@app.get("/items", response_model=list[ItemOut])
def daftar_items(kategori_id: int | None = None, db: DB = None):
    stmt = select(Item).options(selectinload(Item.kategori_rel)).order_by(Item.id)
    if kategori_id is not None:
        stmt = stmt.where(Item.kategori_id == kategori_id)
    return db.scalars(stmt).all()


@app.get("/items/{item_id}", response_model=ItemOut)
def detail_item(item_id: int, db: DB):
    stmt = select(Item).options(selectinload(Item.kategori_rel)).where(Item.id == item_id)
    item = db.scalar(stmt)
    if not item:
        raise HTTPException(status_code=404, detail="Proyek tidak ditemukan")
    return item


@app.post("/items", response_model=ItemOut, status_code=201)
def tambah_item(payload: ItemIn, db: DB):
    kat_id = _cari_kategori_id(db, payload)
    baru = Item(
        judul=payload.judul.strip(),
        kategori_id=kat_id,
        teknologi=payload.teknologi.strip() or "Belum Ada",
        tahun=payload.tahun,
        tautan=payload.tautan.strip() or "Belum Tersedia",
    )
    db.add(baru)
    db.commit()
    db.refresh(baru)
    return detail_item(baru.id, db)


@app.put("/items/{item_id}", response_model=ItemOut)
def ubah_item(item_id: int, payload: ItemIn, db: DB):
    item = db.get(Item, item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Proyek tidak ditemukan")
    kat_id = _cari_kategori_id(db, payload)
    item.judul = payload.judul.strip()
    item.kategori_id = kat_id
    item.teknologi = payload.teknologi.strip() or "Belum Ada"
    item.tahun = payload.tahun
    item.tautan = payload.tautan.strip() or "Belum Tersedia"
    db.commit()
    return detail_item(item_id, db)


@app.delete("/items/{item_id}", status_code=204)
def hapus_item(item_id: int, db: DB):
    item = db.get(Item, item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Proyek tidak ditemukan")
    db.delete(item)
    db.commit()