// Tombol akun di menu utama semua halaman. Login-nya sama dengan Progres Koi.
// Di sini hanya membaca sesi yang tersimpan di browser untuk tampilan, jadi pustaka Supabase
// tidak perlu dimuat di setiap halaman. Login dan keluar diurus halaman /akun/.
(function () {
  // Nama simpanan ini mengikuti alamat proyek Supabase di progres-koi/konfig.js
  var SIMPANAN = 'sb-aqgslericgzmirhzeipp-auth-token';

  function pengguna() {
    try { return JSON.parse(localStorage.getItem(SIMPANAN)).user || null; } catch (e) { return null; }
  }

  function gambar(tautan) {
    var user = pengguna();
    tautan.textContent = '';
    tautan.className = user ? 'akun-tombol akun-masuk' : 'akun-tombol';
    if (!user) {
      tautan.href = '/akun/';
      tautan.textContent = 'Masuk';
      tautan.removeAttribute('aria-label');
      return;
    }
    var data = user.user_metadata || {};
    var nama = String(data.full_name || data.name || user.email || 'Akun');
    var inisial = document.createElement('span');
    inisial.className = 'akun-foto';
    inisial.textContent = nama.charAt(0).toUpperCase();
    if (/^https:\/\//.test(data.avatar_url || '')) {
      var foto = document.createElement('img');
      foto.alt = '';
      foto.referrerPolicy = 'no-referrer';
      foto.onerror = function () { foto.remove(); };
      foto.src = data.avatar_url;
      inisial.appendChild(foto);
    }
    var teks = document.createElement('span');
    teks.className = 'akun-nama';
    teks.textContent = nama.split(/[\s@]/)[0];
    tautan.href = '/akun/';
    tautan.setAttribute('aria-label', 'Akun ' + nama);
    tautan.append(inisial, teks);
  }

  function pasang() {
    var bar = document.querySelector('.topbar');
    if (!bar) return;
    var tautan = document.createElement('a');
    gambar(tautan);
    // Setelah masuk, pengunjung dikembalikan ke halaman yang sedang dibaca
    tautan.addEventListener('click', function () {
      if (!pengguna() && location.pathname !== '/akun/') {
        tautan.href = '/akun/?kembali=' + encodeURIComponent(location.pathname + location.search + location.hash);
      }
    });
    bar.appendChild(tautan);
    var segarkan = function () { gambar(tautan); };
    addEventListener('storage', segarkan);
    addEventListener('pageshow', segarkan);
    addEventListener('akun-berubah', segarkan);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang);
  else pasang();
})();
