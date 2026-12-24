// Artikel khusus member: isinya diambil dari Supabase hanya setelah pengunjung masuk.
// Penguncinya aturan di _supabase/artikel-member.sql, bukan tampilan halaman ini.
(() => {
  const $ = (id) => document.getElementById(id);
  const wadah = $('member-artikel');
  const { siap, akun, artikelMember } = window.DataKoi || {};
  let giliran = 0;
  let isi = null;

  function tampil(bagian) {
    ['muat', 'kunci', 'gagal'].forEach((b) => { $('member-' + b).hidden = b !== bagian; });
    if (isi) { isi.remove(); isi = null; }
  }

  function gagal(pesan) {
    tampil('gagal');
    $('member-pesan').textContent = pesan;
  }

  async function buka(user) {
    const ini = ++giliran;
    if (!user) { tampil('kunci'); return; }
    tampil('muat');
    try {
      const html = await artikelMember(wadah.dataset.slug);
      if (ini !== giliran) return; // akun sudah berganti saat artikel dimuat
      if (!html) { gagal('Isi artikel ini belum tersedia. Coba lagi beberapa saat lagi.'); return; }
      tampil('');
      isi = document.createElement('div');
      isi.innerHTML = html; // hanya pengelola website yang bisa menulis ke tabel ini
      isi.querySelectorAll('table').forEach((t) => {
        const bungkus = document.createElement('div');
        bungkus.className = 'member-tabel';
        t.replaceWith(bungkus);
        bungkus.append(t);
      });
      wadah.append(isi);
    } catch {
      if (ini === giliran) gagal('Periksa koneksi internet, lalu coba lagi.');
    }
  }

  $('member-ulang').onclick = () => location.reload();
  if (!siap) { gagal('Login sedang tidak bisa dibuka. Muat ulang halaman ini.'); return; }
  akun.pantau(buka);
})();
