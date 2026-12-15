# Drekz Peuy — Halaman Profil

Halaman profil statis (HTML + CSS + JS) dengan intro kartu kaca, pemutar musik, dan tautan sosial. Tanpa framework dan tanpa build, jadi bisa langsung dipasang di GitHub Pages.

## Struktur

```
.
├── index.html
├── css/style.css
├── js/main.js
├── assets/
│   ├── audio/cinderella.mp3
│   └── img/ (logo, background, cover, youtube, tiktok)
└── .nojekyll
```

## Pasang di GitHub Pages

1. Buat repository baru di GitHub (misalnya `profil`).
2. Upload semua isi folder ini (drag & drop lewat tombol **Add file → Upload files**). Pastikan `index.html` ada di paling luar, bukan di dalam folder lain.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Source: Deploy from a branch**, lalu **Branch: `main`** dan folder **`/ (root)`**, lalu **Save**.
5. Tunggu sekitar 1 sampai 2 menit. Alamatnya jadi `https://USERNAME.github.io/NAMA-REPO/`.

Lewat terminal:

```bash
git init
git add .
git commit -m "Halaman profil"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

## Cara mengubah

| Yang diubah | Caranya |
|---|---|
| Musik | Ganti file di `assets/audio/` (mp3), lalu samakan nama di tag `<audio id="au" ... src="assets/audio/...">` di `index.html` |
| Judul lagu | Edit teks di dalam `<b>Cinderella</b>` di `index.html` |
| Cover musik | Ganti `assets/img/cover.jpg` (disarankan kotak, sekitar 224 px) |
| Logo | Ganti `assets/img/logo.webp` |
| Latar halaman | Ganti `assets/img/background.jpg` |
| Link YouTube, TikTok, Discord | Cari `href="https://...` di `index.html` dan ganti alamatnya |
| Bio dan teks | Edit langsung di `index.html` |
| Warna dan tampilan intro | Edit `css/style.css` (bagian `.splash` dan `.sp-*`) |

Pemutar tidak bisa memakai link YouTube atau Spotify. Gunakan file mp3.

## Link preview

Agar muncul gambar saat link dibagikan (Discord, WhatsApp, dan lainnya), tambahkan baris ini di `<head>` setelah halamannya online. Alamat gambarnya harus lengkap (absolut):

```html
<meta property="og:image" content="https://USERNAME.github.io/NAMA-REPO/assets/img/logo.webp">
<meta property="og:url" content="https://USERNAME.github.io/NAMA-REPO/">
```

## Catatan

- Autoplay musik diblokir browser sampai pengunjung menyentuh halaman, jadi musik mulai saat tombol **MASUK** ditekan.
- Font dimuat dari Google Fonts, jadi perlu koneksi internet.
- Jumlah kunjungan di halaman disimpan di browser pengunjung (`localStorage`), jadi hanya menghitung kunjungan di perangkat itu sendiri.
