from pydantic import BaseModel, ConfigDict, Field


class KategoriOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    nama: str


class ItemIn(BaseModel):
    judul: str = Field(min_length=3, max_length=120)
    kategori_id: int | None = Field(default=None, ge=1)
    kategori: str | None = Field(default=None, min_length=2, max_length=50)
    teknologi: str = Field(default="Belum Ada", min_length=1, max_length=120)
    tahun: int = Field(ge=2000, le=2100)
    tautan: str = Field(default="Belum Tersedia", min_length=1)


class ItemOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    judul: str
    kategori_id: int
    kategori: str
    teknologi: str
    tahun: int
    tautan: str
    class SaranAIIn(BaseModel):
    judul: str = Field(min_length=3, max_length=120)
    catatan: str = Field(default="", max_length=1000)


class SaranAIOut(BaseModel):
    kategori: str
    teknologi: str
    ringkasan: str
    keyakinan: float = Field(ge=0.0, le=1.0)