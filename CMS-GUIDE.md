# Panduan Control Panel Penggila Koi

Website menggunakan Pages CMS sebagai panel penyuntingan dan GitHub Pages sebagai penerbit website.

## Membuka panel

1. Kunjungi https://app.pagescms.org
2. Masuk menggunakan akun GitHub yang memiliki akses ke repositori `cahyonohadi2000/PenggilaKoi`.
3. Pilih repositori **PenggilaKoi** dan branch **main**.
4. Pilih menu **Artikel**, **Koi Farm**, atau **Koi Dijual**.

## Menerbitkan artikel

1. Klik **New Artikel**.
2. Isi judul dan slug. Slug memakai huruf kecil serta tanda hubung, misalnya `cara-memilih-kohaku`.
3. Isi kategori, ringkasan, pengantar, isi artikel, dan deskripsi SEO.
4. Aktifkan **Tampilkan di website** jika sudah siap.
5. Simpan. Pages CMS membuat commit ke GitHub dan GitHub Pages akan membangun ulang website.

## Menambahkan koi farm

1. Klik **New Koi Farm**.
2. Isi identitas, wilayah, alamat, ringkasan, dan profil farm.
3. Masukkan tautan Google Maps, Instagram, WhatsApp admin, dan grup lelang jika tersedia.
4. Unggah logo atau galeri resmi dan tambahkan prestasi yang sudah dikonfirmasi.
5. Pilih status profil, aktifkan **Tampilkan di website**, lalu simpan.

## Alur status

- Nonaktif: tersimpan di repositori tetapi tidak tampil di website.
- Aktif: muncul otomatis setelah proses GitHub Pages selesai.
- Profil awal, Terverifikasi, dan Partner Penggila Koi dipakai sebagai status profil farm.

Jangan menyimpan API key, password, atau credential lain di kolom konten maupun repositori.

## Koi Dijual (/koi-dijual/)

Isi lewat Pages CMS, menu **Koi Dijual**.

1. Klik **New Koi Dijual**.
2. Isi nama ikan, varietas, status, dan harga.
3. Unggah **Foto utama** (foto tegak tampak atas paling bagus). Foto lain bisa ditambahkan di **Foto tambahan**.
4. Video: tempel link YouTube, Instagram, TikTok, atau Google Drive di **Link video**. Video tidak diunggah ke website.
5. Lengkapi ukuran, umur, jenis kelamin, breeder, dan lokasi, lalu simpan. Website diperbarui dalam 1 sampai 2 menit.
6. Jika ikan laku, buka lagi datanya dan ubah **Status** menjadi **SOLD**. Ikan tetap tampil dengan cap SOLD.

Nomor WhatsApp untuk tombol Tanya diatur di menu **Pengaturan Koi Dijual** (format 62..., tanpa + dan spasi). Jika kosong, tombol mengarah ke Instagram.

File tersimpan di `_koi_dijual/`, foto di `assets/koi-dijual/`, pengaturan di `_data/koi_dijual.yml`.

## Penyakit Koi dan Obat Koi (/penyakit-koi/ dan /obat-koi/)

Menambahkan link affiliate Shopee:

1. Buka menu **Obat Koi (link Shopee)** dan pilih obatnya, misalnya Garam Ikan.
2. Pada **Produk Shopee (link affiliate)**, klik tambah.
3. Isi nama produk dan tempel link `https://s.shopee.co.id/...`, lalu simpan.

Tombol Shopee muncul di halaman obat dan di semua halaman penyakit yang memakai obat itu. Selama link kosong, tombol tidak ditampilkan.

Isi penyakit diatur di menu **Penyakit Koi**. Kode gejala ada di `_data/gejala_koi.yml`, dan kode obat adalah slug obat.

Jangan memasang link untuk produk yang mengandung malachite green, nitrofuran, metronidazol, trichlorfon, dichlorvos, atau kloramfenikol (dilarang, Kepmen KP No. 52 Tahun 2014).
