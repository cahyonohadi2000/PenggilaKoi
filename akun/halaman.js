// Halaman akun: masuk, profil, dan keluar. Sambungan ke Supabase memakai progres-koi/data.js.
(() => {
  const $ = (id) => document.getElementById(id);
  const KEMBALI = 'akun-kembali';
  const APLIKASI_LAIN = /Instagram|FBAN|FBAV|TikTok|musical_ly/i.test(navigator.userAgent); // Google menolak login dari sini
  const { siap, akun } = window.DataKoi || {};
  const salah = (teks) => document.querySelectorAll('.akun-salah').forEach((e) => { e.textContent = teks; });

  // Hanya alamat di website ini yang boleh jadi tujuan kembali
  function alamatAman(alamat) {
    try {
      const u = new URL(alamat, location.origin);
      return alamat && u.origin === location.origin && u.pathname !== '/akun/' ? u.pathname + u.search + u.hash : '';
    } catch { return ''; }
  }

  const tujuan = alamatAman(new URLSearchParams(location.search).get('kembali'));
  const gagal = /[?&#]error=/.test(location.search + location.hash);
  if (gagal) { sessionStorage.removeItem(KEMBALI); history.replaceState(null, '', location.pathname); }

  function tampil(user) {
    $('akun-muat').hidden = true;
    $('akun-tamu').hidden = !!user;
    $('akun-profil').hidden = !user;
    dispatchEvent(new Event('akun-berubah'));
    if (!user) return;
    const data = user.user_metadata || {}, nama = data.full_name || data.name || user.email;
    $('akun-nama').textContent = nama;
    $('akun-email').textContent = user.email;
    $('akun-foto').textContent = nama.charAt(0).toUpperCase();
    if (/^https:\/\//.test(data.avatar_url || '')) {
      const foto = new Image();
      foto.alt = '';
      foto.referrerPolicy = 'no-referrer';
      foto.onerror = () => foto.remove();
      foto.src = data.avatar_url;
      $('akun-foto').append(foto);
    }
  }

  $('akun-google').hidden = APLIKASI_LAIN;
  $('akun-aplikasi').hidden = !APLIKASI_LAIN;
  $('akun-google').onclick = async () => {
    salah('');
    $('akun-google').disabled = true;
    if (tujuan) sessionStorage.setItem(KEMBALI, tujuan); else sessionStorage.removeItem(KEMBALI);
    try { await akun.google(); } catch { salah('Login belum bisa dibuka. Periksa koneksi, lalu coba lagi.'); $('akun-google').disabled = false; }
  };
  addEventListener('pageshow', () => { $('akun-google').disabled = !siap; });
  $('akun-keluar').onclick = async () => {
    salah('');
    try { await akun.keluar(); } catch { salah('Belum bisa keluar. Periksa koneksi, lalu coba lagi.'); }
  };

  if (!siap) {
    tampil(null);
    salah('Login sedang tidak bisa dibuka. Muat ulang halaman ini.');
    return;
  }
  akun.pantau((user) => {
    const lanjut = user && alamatAman(sessionStorage.getItem(KEMBALI));
    if (user) sessionStorage.removeItem(KEMBALI);
    if (lanjut) { location.replace(lanjut); return; }
    tampil(user);
    if (gagal && !user) salah('Login Google dibatalkan atau gagal. Coba lagi.');
  });
})();
