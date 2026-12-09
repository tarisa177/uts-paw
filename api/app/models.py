from sqlalchemy import CheckConstraint, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Kategori(Base):
    __tablename__ = "kategori"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    nama: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)

    items: Mapped[list["Item"]] = relationship(back_populates="kategori_rel")


class Item(Base):
    __tablename__ = "item"
    __table_args__ = (
        CheckConstraint("char_length(trim(judul)) >= 3", name="item_judul_check"),
        CheckConstraint("tahun BETWEEN 2000 AND 2100", name="item_tahun_check"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    judul: Mapped[str] = mapped_column(String(120), nullable=False)
    kategori_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("kategori.id", ondelete="RESTRICT"), nullable=False
    )
    teknologi: Mapped[str] = mapped_column(String(120), nullable=False, default="Belum Ada")
    tahun: Mapped[int] = mapped_column(Integer, nullable=False)
    tautan: Mapped[str] = mapped_column(Text, nullable=False, default="Belum Tersedia")

    kategori_rel: Mapped["Kategori"] = relationship(back_populates="items")

    @property
    def kategori(self) -> str:
        return self.kategori_rel.nama if self.kategori_rel else ""