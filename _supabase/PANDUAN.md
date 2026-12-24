# Panduan Progres Koi

- Halaman: `progres-koi/` (tayang di https://penggilakoi.my.id/progres-koi/)
- Database dan foto: proyek Supabase `progres-koi`
- Rancangan database: `skema.sql`, sudah terpasang. Jalankan lagi hanya di proyek Supabase baru yang masih kosong.

Folder ini diawali garis bawah, jadi tidak ikut tayang di situs.

## Pengaturan login

Login memakai akun Google. Halaman masuk mengikuti pengaturan di Supabase, jadi kodenya tidak perlu diubah.

1. [Google Auth Platform](https://console.cloud.google.com/auth/overview): buat proyek, pilih audience **External**, lalu isi Branding.
   - Homepage: `https://penggilakoi.my.id/progres-koi/`
   - Privacy policy: `https://penggilakoi.my.id/progres-koi/privasi/`
2. **Clients > Create client > Web application**:
   - Authorized JavaScript origins: `https://penggilakoi.my.id`
   - Authorized redirect URIs: `https://aqgslericgzmirhzeipp.supabase.co/auth/v1/callback`
3. **Audience > Publish app**, supaya semua akun Google bisa masuk.
4. Supabase, **Authentication > Sign In / Providers > Google**: tempel Client ID dan Client Secret, lalu aktifkan.
5. Supabase, **Authentication > URL Configuration**: Site URL `https://penggilakoi.my.id/progres-koi/`.
6. Supabase, **Sign In / Providers > Email**: matikan.

Jangan menyalakan login email dengan Confirm email mati bersamaan dengan Google. Tanpa konfirmasi, orang bisa mendaftar memakai email milik orang lain, dan akunnya dapat tersambung ke login Google pemilik email itu. Kalau login email dibutuhkan, pasang SMTP dulu dan biarkan Confirm email menyala.

Client Secret hanya ditempel di dashboard Supabase, jangan di repository ini.

## Batas paket gratis

- Foto 1 GB untuk semua pengguna. Foto dikecilkan dulu sebelum diunggah.
- Per akun: 100 koi, 200 foto, 3000 cek. Angkanya ada di `skema.sql`.
- Proyek dijeda bila tidak ada aktivitas selama 1 minggu. Buka dashboard Supabase dan pilih Restore untuk menyalakannya lagi.
- Paket gratis tidak menyertakan cadangan otomatis.

## Keamanan

Kunci di `progres-koi/konfig.js` adalah kunci publik dan aman terlihat. Jangan menaruh secret key atau service_role key di repository ini.
