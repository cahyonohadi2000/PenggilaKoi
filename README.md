# Penggila Koi Tools

Web aplikasi sederhana untuk membantu koi keeper melakukan perhitungan teknis dengan lebih tepat.

## Fitur MVP 1.0

- Dashboard responsif untuk desktop dan HP
- Kalkulator volume kolam persegi
- Kalkulator volume kolam bulat
- Estimasi kapasitas minimum pompa berdasarkan sirkulasi 1x per jam
- Kalkulator pakan yang mengestimasi biomassa dari panjang dan jumlah koi
- Kurva panjang-bobot 10–70 cm dengan interpolasi antartitik
- Panduan cepat amonia, nitrit, dan nitrat
- Kalkulator volume bak karantina persegi dan bulat
- Kalkulator garam berdasarkan selisih kadar awal dan target
- Kalkulator obat bubuk berdasarkan mg/L
- Kalkulator obat cair berdasarkan aturan mL per volume air
- Katalog 16 varietas/pola koi dengan pencarian dan filter kelompok
- Ciri pembeda, fokus memilih kualitas, dan varietas yang sering tertukar
- Halaman indeks artikel dengan tautan yang dapat dibagikan
- Tiga artikel awal tentang kualitas air, pakan, dan karantina
- Kalkulator dan artikel tidak memerlukan login dan tidak mengirim data pengguna ke server
- Progres Koi (`/progres-koi/`): catatan pertumbuhan koi per akun, dengan data di Supabase. Lihat `_supabase/PANDUAN.md`

## Menjalankan secara lokal

Buka `index.html` langsung di browser. Untuk pengembangan, proyek juga dapat dijalankan dengan ekstensi Live Server di VS Code.

## Publikasi dengan GitHub Pages

1. Buka **Settings** pada repository.
2. Pilih **Pages**.
3. Pada **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch **main** dan folder **/(root)**.
5. Klik **Save**.

Setelah deployment selesai, aplikasi tersedia di:

`https://cahyonohadi2000.github.io/PenggilaKoi/`

## Catatan keamanan

Progres Koi memakai Supabase dengan kunci publik saja. Data tiap akun dijaga Row Level Security di `_supabase/skema.sql`. Jangan menaruh password, API key, service-role key, maupun token asli di repository.


## Mengelola konten

Artikel dan profil koi farm dapat disunting melalui Pages CMS. Panduan langkah demi langkah tersedia di `CMS-GUIDE.md`.
