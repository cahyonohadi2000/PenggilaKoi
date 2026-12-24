// Penghubung aplikasi ke Supabase: akun, data koi, dan foto.
window.DataKoi = (() => {
  const { url, kunci } = window.KONFIG_KOI || {};
  const siap = !!(url && kunci && window.supabase);
  const sb = siap ? window.supabase.createClient(url, kunci, { auth: { flowType: 'pkce' } }) : null;
  const TABEL = { koi: 'koi', cek: 'cek' };
  const HARI = 864e5;
  const halaman = () => location.origin + location.pathname;
  let uid = null;
  let tautan = {}; // id foto -> { b: url besar, k: url kecil, e: kedaluwarsa }

  const periksa = ({ data, error }) => { if (error) throw error; return data; };
  const kunciTautan = () => 'progres-koi-foto-' + uid;
  const kecilnya = (id) => id.replace(/\.jpg$/, '-k.jpg');

  // ---------- akun ----------
  // Tombol yang tampil mengikuti pengaturan di Supabase, jadi tidak perlu mengubah kode.
  async function pengaturan() {
    const r = await fetch(url + '/auth/v1/settings', { headers: { apikey: kunci } });
    if (!r.ok) throw new Error('settings');
    const s = await r.json();
    return { google: !!s.external?.google, email: s.external?.email !== false, emailAktif: !s.mailer_autoconfirm, tutup: !!s.disable_signup };
  }

  function pantau(fn) {
    let lama;
    sb.auth.onAuthStateChange((kejadian, sesi) => {
      const user = sesi?.user || null;
      const berubah = lama !== (user?.id || null);
      lama = user?.id || null;
      if (berubah) {
        uid = lama;
        tautan = {};
        if (uid) try { tautan = JSON.parse(localStorage.getItem(kunciTautan())) || {}; } catch {}
      }
      // supabase-js tidak boleh dipanggil dari dalam kejadian ini, jadi ditunda dulu
      if (berubah || kejadian === 'PASSWORD_RECOVERY') setTimeout(() => fn(user, kejadian), 0);
    });
  }

  const akun = {
    pengaturan, pantau,
    masuk: async (email, password) => periksa(await sb.auth.signInWithPassword({ email, password })),
    // hasil: 'masuk' | 'cek-email' | 'terdaftar'
    daftar: async (email, password) => {
      const d = periksa(await sb.auth.signUp({ email, password, options: { emailRedirectTo: halaman() } }));
      return d.session ? 'masuk' : d.user?.identities?.length === 0 ? 'terdaftar' : 'cek-email';
    },
    google: async () => periksa(await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: halaman() } })),
    lupa: async (email) => periksa(await sb.auth.resetPasswordForEmail(email, { redirectTo: halaman() })),
    gantiSandi: async (password) => periksa(await sb.auth.updateUser({ password })),
    keluar: async () => {
      const k = kunciTautan();
      periksa(await sb.auth.signOut({ scope: 'local' }));
      localStorage.removeItem(k);
    },
    hapus: async () => {
      for (;;) {
        const isi = periksa(await sb.storage.from('foto').list(uid, { limit: 100 }));
        if (!isi.length) break;
        const terhapus = periksa(await sb.storage.from('foto').remove(isi.map((f) => uid + '/' + f.name)));
        if (!terhapus.length) throw new Error('foto');
      }
      periksa(await sb.rpc('hapus_akun'));
      await akun.keluar();
    },
  };

  // ---------- artikel khusus member ----------
  // null berarti artikelnya belum terbit
  const artikelMember = async (slug) =>
    periksa(await sb.from('artikel_member').select('isi').eq('slug', slug).maybeSingle())?.isi || null;

  // ---------- data ----------
  const keBaris = (n, d) => n === 'koi'
    ? { no: d.no, nama: d.nama, jenis: d.jenis, breeder: d.breeder, kelamin: d.kelamin, asal: d.asal, tgl: d.tgl, cm: d.cm, jadwal: d.interval, media: d.media }
    : { koi_id: d.koiId, tgl: d.tgl, cm: d.cm, catatan: d.catatan, media: d.media };
  const dariBaris = (n, { user_id, jadwal, koi_id, ...r }) => n === 'koi' ? { ...r, cm: +r.cm, interval: jadwal } : { ...r, cm: +r.cm, koiId: koi_id };

  function dok(n, id, baru) {
    const t = sb.from(TABEL[n]);
    return {
      id,
      set: async (d) => {
        // data baru memakai upsert supaya aman saat dicoba ulang setelah koneksi putus
        const r = periksa(baru
          ? await t.upsert({ id, ...keBaris(n, d) }).select('id')
          : await t.update(keBaris(n, d)).eq('id', id).select('id'));
        if (!r.length) throw { teks: 'Data ini sudah dihapus dari perangkat lain. Muat ulang halaman.' };
      },
      delete: async () => { periksa(await t.delete().eq('id', id)); },
    };
  }
  const db = {
    baru: (n) => dok(n, crypto.randomUUID(), true),
    dok: (n, id) => dok(n, id, false),
  };

  async function semuaBaris(n) {
    const hasil = [];
    for (let i = 0; ; i += 1000) { // Supabase mengirim paling banyak 1000 baris sekali ambil
      const d = periksa(await sb.from(TABEL[n]).select('*').order('id').range(i, i + 999));
      hasil.push(...d.map((r) => dariBaris(n, r)));
      if (d.length < 1000) return hasil;
    }
  }

  // Foto tersimpan tertutup. Tautan sementaranya dipakai ulang beberapa hari agar foto tidak diunduh berulang.
  async function siapkanTautan(ids) {
    const saya = uid, perlu = ids.filter((i) => !(tautan[i]?.e > Date.now() + HARI));
    const baru = {};
    for (let i = 0; i < perlu.length; i += 100) {
      const blok = perlu.slice(i, i + 100);
      const r = periksa(await sb.storage.from('foto').createSignedUrls([...blok, ...blok.map(kecilnya)], 7 * 86400));
      blok.forEach((id, j) => {
        const b = r[j]?.signedUrl;
        if (b) baru[id] = { b, k: r[j + blok.length]?.signedUrl || b, e: Date.now() + 7 * HARI };
      });
    }
    if (saya !== uid) return;
    tautan = Object.fromEntries(ids.map((i) => [i, baru[i] || tautan[i]]).filter(([, t]) => t));
    try { localStorage.setItem(kunciTautan(), JSON.stringify(tautan)); } catch {}
  }

  async function muat() {
    const [koi, cek] = await Promise.all([semuaBaris('koi'), semuaBaris('cek')]);
    await siapkanTautan([...koi, ...cek].flatMap((o) => o.media.map((m) => m.id)).filter(Boolean)).catch(() => {});
    return { koi, cek };
  }

  const foto = {
    unggah: async ({ besar, kecil }) => {
      const id = `${uid}/${crypto.randomUUID()}.jpg`, o = { contentType: 'image/jpeg', cacheControl: '31536000' };
      periksa(await sb.storage.from('foto').upload(kecilnya(id), kecil, o));
      try { periksa(await sb.storage.from('foto').upload(id, besar, o)); } catch (e) { foto.hapus(id).catch(() => {}); throw e; }
      return { id };
    },
    hapus: async (id) => { periksa(await sb.storage.from('foto').remove([id, kecilnya(id)])); },
    url: (id, kecil) => tautan[id]?.[kecil ? 'k' : 'b'] || '',
  };

  return { siap, akun, artikelMember, db, foto, muat, BATAS_FOTO: 200 };
})();
