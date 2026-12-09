from pydantic import BaseModel, ConfigDict, Field


class KategoriOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    nama: str


class ItemIn(BaseModel):
    judul: str
    deskripsi: str | None = None
    tahun: int | None = None
    tautan: str | None = None
    kategori_id: int


class ItemOut(ItemIn):
    model_config = ConfigDict(from_attributes=True)

    id: int
    kategori: KategoriOut | None = None


class SaranAIIn(BaseModel):
    judul: str = Field(min_length=3, max_length=120)
    catatan: str = Field(default="", max_length=1000)


class SaranAIOut(BaseModel):
    kategori: str
    teknologi: str
    ringkasan: str
    keyakinan: float = Field(ge=0.0, le=1.0)