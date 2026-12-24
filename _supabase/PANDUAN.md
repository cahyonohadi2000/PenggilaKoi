# Panduan Progres Koi

- Halaman: `progres-koi/` (tayang di https://penggilakoi.my.id/progres-koi/)
- Database dan foto: proyek Supabase `progres-koi`
- Rancangan database: `skema.sql`, sudah terpasang. Jalankan lagi hanya di proyek Supabase baru yang masih kosong.

Folder ini diawali garis bawah, jadi tidak ikut tayang di situs.

## Pengaturan login (dashboard Supabase)

1. **Authentication > URL Configuration**: isi Site URL dengan `https://penggilakoi.my.id/progres-koi/`.
2. **Authentication > Sign In / Providers > Email**: matikan **Confirm email**, lalu simpan. Email bawaan Supabase hanya terkirim ke anggota tim proyek, jadi penghobi tidak akan menerima email konfirmasi.

Selama Confirm email mati, kata sandi yang lupa tidak bisa dipulihkan lewat email. Ada dua jalan keluar:

- **Login Google**: buat OAuth client di Google Cloud, lalu aktifkan di Sign In / Providers > Google. Tombolnya muncul sendiri di halaman.
- **Layanan email sendiri**: isi SMTP (misalnya Resend atau Brevo) di pengaturan Authentication, lalu nyalakan lagi Confirm email. Tombol "Lupa kata sandi" muncul sendiri.

## Batas paket gratis

- Foto 1 GB untuk semua pengguna. Foto dikecilkan dulu sebelum diunggah.
- Per akun: 100 koi, 200 foto, 3000 cek. Angkanya ada di `skema.sql`.
- Proyek dijeda bila tidak ada aktivitas selama 1 minggu. Buka dashboard Supabase dan pilih Restore untuk menyalakannya lagi.
- Paket gratis tidak menyertakan cadangan otomatis.

## Keamanan

Kunci di `progres-koi/konfig.js` adalah kunci publik dan aman terlihat. Jangan menaruh secret key atau service_role key di repository ini.
