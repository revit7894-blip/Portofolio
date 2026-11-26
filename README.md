# Slide Interaktif — Pengenalan Building Information Modeling (BIM)

Presentasi web satu slide (*16:9 presentation slide*) yang menjelaskan konsep dasar **Building Information Modeling (BIM)** secara visual dan interaktif.

## Ringkasan Materi

- **Definisi BIM**: Representasi digital terpadu atas karakteristik fisik dan fungsional bangunan di sepanjang siklus hidup proyek (*ISO 19650*).
- **Tiga Pilar Konsep Inti**:
  1. **Objek Parametrik 3D** — Komponen relasional yang memperbarui seluruh tampak dan daftar volume secara otomatis.
  2. **Informasi Terstruktur (I)** — Metadata spesifikasi teknis, jadwal (4D), biaya (5D), performa energi (6D), dan operasional aset (7D).
  3. **Kolaborasi Terpusat (CDE)** — *Common Data Environment* sebagai satu sumber acuan data lintas disiplin.
- **Simulasi Model Federasi 3D**: Eksplorasi lapisan **Arsitektur**, **Struktur**, dan **MEP** lengkap dengan mode **Urai Lapisan 3D (*Exploded Axonometric*)** serta pembacaan parameter BIM.
- **Empat Manfaat Utama**: Deteksi Benturan Dini (*Clash Detection*), Akurasi Volume & Biaya (*5D QTO*), Kolaborasi Satu Sumber Data, dan Manajemen Siklus Hidup Gedung (*6D/7D*).

## Cara Menjalankan

Buka langsung berkas `index.html` di peramban modern, atau jalankan server statis lokal:

```bash
python3 -m http.server 8000
```

## Pintasan Keyboard Saat Presentasi

| Tombol | Fungsi |
| --- | --- |
| `1` – `4` | Filter lapisan: Terpadu (`1`), Arsitektur (`2`), Struktur (`3`), MEP (`4`) |
| `E` | Urai / satukan lapisan model 3D (*Exploded View*) |
| `T` | Ganti tema warna (Terang / Gelap) |
| `F` | Masuk / keluar mode presentasi layar penuh |
