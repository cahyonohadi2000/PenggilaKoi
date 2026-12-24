(()=>{'use strict';
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const JENIS=['Kohaku','Taisho Sanke','Showa Sanshoku','Shiro Utsuri','Hi Utsuri','Ki Utsuri','Asagi','Shusui','Chagoi','Karashigoi','Soragoi','Ochiba','Tancho Kohaku','Goshiki','Bekko','Goromo','Kujaku','Yamabuki Ogon','Platinum Ogon','Hariwake','Benigoi','Kikokuryu','Gin Rin Kohaku','Doitsu Kohaku'];
$('jenis').innerHTML=JENIS.map(j=>`<option value="${j}">`).join('');

// ---------- tanggal & angka ----------
const dt=s=>{const[a,b,c]=String(s).split('-').map(Number);return new Date(a,b-1,c,12)};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const kini=()=>iso(new Date());
const tgl=s=>dt(s).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
const tambah=(s,n)=>{const d=dt(s),h=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);d.setDate(Math.min(h,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return iso(d)};
const bulan=(a,b)=>(dt(b)-dt(a))/864e5/30.4375;
const num=(n,d=1)=>Number(n).toLocaleString('id-ID',{maximumFractionDigits:d});
const plus=n=>(n>0?'+':n<0?'−':'')+num(Math.abs(n));
const lama=(a,b)=>{const m=Math.round(bulan(a,b));if(m<1)return Math.round((dt(b)-dt(a))/864e5)+' hari';const t=Math.floor(m/12),s=m%12;return[t&&t+' tahun',s&&s+' bulan'].filter(Boolean).join(' ')};
const angka=s=>{const n=parseFloat(String(s).trim().replace(',','.'));return Math.round(n*10)/10};

// ---------- gambar koi (contoh & pengganti foto) ----------
const BADAN='M100 14C130 16 147 66 149 128C151 212 131 300 113 384L87 384C69 300 49 212 51 128C53 66 70 16 100 14Z';
const HI=['M62 60C80 34 128 38 140 66C150 98 120 122 98 116C70 124 52 92 62 60Z','M50 160C80 140 140 150 150 180C150 226 116 238 92 226C62 232 44 196 50 160Z','M66 270C90 254 126 262 128 286C122 322 98 330 82 318C68 306 60 288 66 270Z'];
const SUMI=['M120 120C140 118 146 140 134 150C120 152 112 132 120 120Z','M62 230C78 224 86 244 76 256C62 256 54 240 62 230Z','M100 330C116 326 118 346 108 354C96 352 92 338 100 330Z'];
const UTSU=['M50 90C90 96 100 130 150 110L150 170C120 176 96 160 50 176Z','M54 240C90 226 110 262 142 236L132 300C104 306 90 290 66 304Z','M80 340L122 336L114 384L86 384Z','M84 14L116 14L112 60L96 64Z'];
const p=(a,c)=>a.map(d=>`<path d="${d}" fill="${c}"/>`).join('');
function pola(j){j=(j||'').toLowerCase();const M='#e2391f',S='#191b20',P='#fbf6ee';
 if(/tancho/.test(j))return[P,'<circle cx="100" cy="56" r="25" fill="#e2391f"/>'];
 if(/shiro/.test(j))return[P,p(UTSU,S)];if(/hi utsuri/.test(j))return[M,p(UTSU,S)];if(/ki utsuri/.test(j))return['#f2b632',p(UTSU,S)];
 if(/showa/.test(j))return[P,p(HI,M)+p(UTSU,S)];if(/sanke|goshiki/.test(j))return[P,p(HI,M)+p(SUMI,S)];
 if(/bekko/.test(j))return[P,p(SUMI,S)];if(/asagi|shusui/.test(j))return['#7f9fb8','<path d="M48 120C60 200 74 300 90 384L40 384Z M152 120C140 200 126 300 110 384L160 384Z" fill="#e0532f"/>'];
 if(/chagoi/.test(j))return['#9a6a3c',''];if(/karashi|yamabuki/.test(j))return['#eebc45',''];if(/soragoi/.test(j))return['#8d99a3',''];
 if(/platinum/.test(j))return['#eef0f1',''];if(/ochiba/.test(j))return['#9fb0bb',p(HI,'#a5713f')];if(/benigoi/.test(j))return[M,''];
 if(/hariwake/.test(j))return[P,p(HI,'#f0b030')];return[P,p(HI,M)]}
let gid=0;
function koi(j){const[b,x]=pola(j),i='k'+(++gid),s='#ffffffb8';
 return`<defs><clipPath id="${i}"><path d="${BADAN}"/></clipPath></defs><g fill="${s}"><path d="M56 118C20 122 0 156 6 190C32 190 54 172 62 150Z"/><path d="M144 118C180 122 200 156 194 190C168 190 146 172 138 150Z"/><path d="M66 262C46 268 38 288 42 304C58 302 70 290 74 280Z"/><path d="M134 262C154 268 162 288 158 304C142 302 130 290 126 280Z"/><path d="M88 372C76 414 52 440 44 474C72 464 92 450 100 428C108 450 128 464 156 474C148 440 124 414 112 372Z"/></g><path d="${BADAN}" fill="${b}"/><g clip-path="url(#${i})">${x}<path d="M118 0C170 100 150 260 112 390L170 390L170 0Z" fill="#0a2a4a" opacity=".13"/></g><path d="M100 128C107 180 106 236 100 278C94 236 93 180 100 128Z" fill="#ffffff" opacity=".6"/><circle cx="70" cy="58" r="4.5" fill="#111"/><circle cx="130" cy="58" r="4.5" fill="#111"/><path d="M84 22C74 14 70 12 64 14M116 22C126 14 130 12 136 14" stroke="${b}" stroke-width="3" fill="none"/>`}
// koi di bak ukur: 1 cm = 11 px, bak 80 cm
function bak(j,cm,w=900,h=1125){const L=cm*11,k=L/460,top=(h-L)/2,x=w/2+70;let u='';
 for(let c=0;c<=80;c+=5){const y=top+c*11;if(y<h-90)u+=`<path d="M242 ${y}h${c%10?22:40}" stroke="#0f2231" stroke-width="4"/>`+(c%10?'':`<text x="292" y="${y+10}" font-size="28" font-family="sans-serif" fill="#0f2231">${c}</text>`)}
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#1b82d8"/><circle cx="${w/2}" cy="${h/2}" r="${h*.62}" fill="#2f97ea"/><circle cx="${w/2-60}" cy="${h/2-80}" r="${h*.42}" fill="#45a8f3"/><rect x="230" y="${top-16}" width="106" height="${h-90-top+26}" rx="8" fill="#fff"/>${u}<g transform="translate(${x-100*k+22} ${top-14*k+26}) scale(${k})" opacity=".22"><path d="${BADAN}" fill="#04203c"/></g><g transform="translate(${x-100*k} ${top-14*k}) scale(${k})">${koi(j)}</g></svg>`}
const uri=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
$('gambar').innerHTML=$('gambar-tamu').innerHTML=bak('Kohaku',62).replace(/ width="900" height="1125"/,' role="img" aria-label="Koi Kohaku di bak ukur"');

// ---------- data ----------
const{akun,foto}=DataKoi;let db=null,user=null,tahuAkun=!DataKoi.siap,atur=null,mode='daftar',terakhir=0,KOI=[],CEK=[],siapK=false,siapC=false,contoh=null,saring='semua',gagal='';
const bikinContoh=()=>{const h=kini(),k=(id,no,jenis,nama,breeder,kelamin,asal,mulai,interval,uk)=>({id,no,jenis,nama,breeder,kelamin,asal,tgl:tambah(h,-mulai),cm:uk[0],interval,media:[{src:uri(bak(jenis,uk[0])),t:'foto'}],uk,mulai});
 const K=[k('c1',1,'Kohaku','Beni','Farm A','Female','Import',19,3,[24,31,38,44,50,54,58]),k('c2',2,'Showa Sanshoku','','Farm B','Male','Lokal',12,2,[18,24,29,34,38,42]),k('c3',3,'Shiro Utsuri','Tsuki','Farm A','Belum diketahui','Import',5,1,[20,22,24.5,27,29,31])];
 return{K,C:K.flatMap(x=>x.uk.slice(1).map((cm,i)=>({id:x.id+'-'+i,koiId:x.id,tgl:tambah(x.tgl,(i+1)*x.interval),cm,catatan:i==2?'Warna makin tebal, nafsu makan bagus.':'',media:[{src:uri(bak(x.jenis,cm)),t:'foto'}]})))}};
const semua=()=>(contoh?contoh.K:KOI).slice().sort((a,b)=>(a.no||0)-(b.no||0));
const titik=k=>[{id:'awal',tgl:k.tgl,cm:k.cm,media:k.media||[],catatan:'',awal:true},...(contoh?contoh.C:CEK).filter(c=>c.koiId===k.id).sort((a,b)=>a.tgl<b.tgl?-1:a.tgl>b.tgl?1:0)];
const jatuh=k=>tambah(titik(k).at(-1).tgl,+k.interval||1),perlu=k=>jatuh(k)<=kini();
const judul=k=>k.nama||k.jenis,sub=k=>[k.nama&&k.jenis,k.breeder,k.asal,k.kelamin!=='Belum diketahui'&&k.kelamin].filter(Boolean).join(' · ');
const src=(m,k)=>m.src||foto.url(m.id,k);
const kecil=m=>`<img src="${esc(src(m,true))}" alt="" loading="lazy">`;
const gambarnya=m=>m.t==='foto'&&src(m)||null;
const nFoto=()=>[...KOI,...CEK].reduce((n,o)=>n+o.media.filter(m=>m.t==='foto').length,0);
const teksFoto=()=>`${nFoto()} dari ${DataKoi.BATAS_FOTO} foto terpakai.`;

let tT;function toast(s){$('toast').textContent=s;const o=$('toast');o.hidden=false;try{o.hidePopover();o.showPopover()}catch{}clearTimeout(tT);tT=setTimeout(()=>{try{o.hidePopover()}catch{}o.hidden=true},4500)}
const PESAN={invalid_credentials:'Email atau kata sandi salah.',user_already_exists:'Email ini sudah terdaftar. Pilih Masuk.',email_exists:'Email ini sudah terdaftar. Pilih Masuk.',weak_password:'Kata sandi terlalu mudah ditebak. Buat yang lebih panjang.',same_password:'Kata sandi baru harus berbeda dari yang lama.',email_not_confirmed:'Buka email konfirmasi dari kami dulu, lalu masuk lagi.',email_address_invalid:'Alamat email ini tidak bisa dipakai.',validation_failed:'Periksa lagi alamat emailnya.',signup_disabled:'Pendaftaran sedang ditutup.',over_request_rate_limit:'Terlalu banyak percobaan. Tunggu beberapa menit.',over_email_send_rate_limit:'Terlalu banyak email dikirim. Coba lagi satu jam lagi.',reauthentication_needed:'Keluar, masuk lagi, lalu ganti kata sandi.'};
const pesan=e=>{const t=e?.message||'';return e?.teks||PESAN[e?.code]||(/batas_data/.test(t)?'Batas data untuk satu akun sudah tercapai.':/row-level security/i.test(t)?`Batas ${DataKoi.BATAS_FOTO} foto per akun sudah tercapai. Hapus foto yang tidak dipakai.`:/jwt|token/i.test(t)?'Sesi habis. Muat ulang halaman, lalu masuk lagi.':'Belum berhasil. Periksa koneksi, lalu coba lagi.')};

// ---------- tampilan ----------
const rute=()=>location.hash.slice(1)||'kolam';
function tampil(){const tamu=!user&&!contoh;let r=rute();if(tamu&&r!=='simulasi')r='tamu';if(r==='akun'&&!user)r='kolam';const id=r.startsWith('koi-')?r.slice(4):null;
 $('n-tabel').hidden=tamu;$('n-kolam').textContent=tamu?'Masuk':'Kolam';$('n-akun').hidden=!user;if(user){const n=user.user_metadata?.full_name||user.user_metadata?.name||user.email||'Akun';$('n-akun').textContent=n.split(/[\s@]/)[0];$('n-akun').title='Masuk sebagai '+n;$('n-akun').setAttribute('aria-label','Akun '+n)}
 $('v-tamu').hidden=r!=='tamu'||!tahuAkun;$('v-akun').hidden=r!=='akun';$('v-kolam').hidden=!(r==='tamu'?!tahuAkun:!id&&!['tabel','simulasi','akun'].includes(r));$('v-simulasi').hidden=r!=='simulasi';if(r!=='simulasi')berhenti();$('v-koi').hidden=!id;$('v-tabel').hidden=r!=='tabel';
 document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')===(['tabel','simulasi','akun'].includes(r)?'#'+r:'#kolam')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(id)detail(id);else if(r==='tabel')tabel();else if(r==='simulasi')simulasi();else if(r==='akun'){$('akun-email').textContent=user.email;$('akun-foto').textContent=siapK?teksFoto():'';$('f-sandi').hidden=!user.identities?.some(i=>i.provider==='email')}else kolam()}
function kolam(){const K=semua(),siap=contoh||(siapK&&siapC);
 $('muat').hidden=!!siap;if(!siap)$('muat').firstElementChild.textContent=gagal||'Membuka data kolam…';
 $('kosong').hidden=!((siap&&!K.length)||(!siap&&gagal));$('kepala').hidden=$('daftar').hidden=!(siap&&K.length);$('info-contoh').hidden=!contoh;
 if(!siap)return;const n=K.filter(perlu).length;$('ringkas').textContent=`${K.length} ekor, ${n?n+' waktunya dicek':'semua sudah dicek sesuai jadwal'}`;grid()}
function grid(){const q=$('cari').value.trim().toLowerCase();
 const K=semua().filter(k=>(saring==='semua'||perlu(k))&&(!q||[k.no,k.nama,k.jenis,k.breeder,k.asal,k.kelamin].join(' ').toLowerCase().includes(q)));
 $('grid').innerHTML=K.map(k=>{const T=titik(k),a=T.at(-1),m=T.map(t=>t.media.find(gambarnya)).filter(Boolean).at(-1),d=a.cm-k.cm;
  return`<a class="koi" href="#koi-${esc(k.id)}"><figure>${m?kecil(m):`<img src="${uri(bak(k.jenis,Math.min(a.cm,80)))}" alt="">`}<figcaption>${num(a.cm)} cm</figcaption></figure><h3>${esc(k.no)}. ${esc(judul(k))}</h3><p>${esc(sub(k))}</p><p class="${perlu(k)?'due':''}">${perlu(k)?'Waktunya dicek':'Cek lagi '+tgl(jatuh(k))}${T.length>1?`, ${plus(d)} cm`:''}</p></a>`}).join('')||'<p class="mute">Tidak ada koi yang cocok.</p>'}

const lap={id:null,a:0,b:0,rasio:'feed',jenis:'ba'};
const fotoList=k=>titik(k).flatMap(t=>t.media.filter(gambarnya).map((m,i)=>({url:gambarnya(m),tgl:t.tgl,cm:t.cm,i})));
function detail(id){const k=semua().find(x=>x.id===id),v=$('v-koi');
 if(!k){v.innerHTML=`<div class="bak"><div class="w kepala"><p>${contoh||(siapK&&siapC)?'Koi ini tidak ada di kolam.':gagal||'Membuka data koi…'}</p><a class="tmb putih" href="#kolam">Ke kolam</a></div></div>`;return}
 const T=titik(k),z=T.at(-1),F=fotoList(k),d=z.cm-k.cm,m=bulan(k.tgl,z.tgl),akhir=Math.max(0,F.findIndex(f=>f.tgl===F.at(-1).tgl));
 if(lap.id!==id)Object.assign(lap,{id,a:0,b:akhir,n:F.length});else if(lap.n!==F.length){lap.a=Math.min(lap.a,Math.max(0,F.length-1));lap.b=akhir;lap.n=F.length}
 const opsi=s=>F.map((f,i)=>`<option value="${i}" ${i===s?'selected':''}>${num(f.cm)} cm, ${dt(f.tgl).toLocaleDateString('id-ID',{month:'short',year:'numeric'})}${f.i?` (${f.i+1})`:''}</option>`).join('');
 v.innerHTML=`<div class="bak"><div class="w"><div class="kepala"><div><h1>${esc(judul(k))}</h1><p>No ${esc(k.no)} · ${esc(sub(k))}</p></div><div class="baris"><button class="utama" data-a="cek-baru" data-id="${esc(id)}">Catat cek berkala</button><button class="putih" data-a="laporan" data-id="${esc(id)}">Buat laporan JPG</button><button class="garis" data-a="koi-ubah" data-id="${esc(id)}">Ubah data</button></div></div>
 <dl class="angka"><div><dt>Ukuran awal</dt><dd>${num(k.cm)} cm</dd></div><div><dt>Ukuran sekarang</dt><dd>${num(z.cm)} cm</dd></div><div><dt>Pertumbuhan</dt><dd>${T.length>1?plus(d)+' cm':'Belum ada'}</dd></div><div><dt>Rata-rata per bulan</dt><dd>${m>=.9?plus(d/m)+' cm':'Belum ada'}</dd></div></dl></div></div>
 <div class="w"><div class="dua"><section><h2>Gambar untuk konten</h2><div class="baris"><div class="seg" id="lj"><button data-j="ba" aria-pressed="${lap.jenis==='ba'}">Before after</button><button data-j="gr" aria-pressed="${lap.jenis==='gr'}">Grafik</button></div><div class="seg" id="lr"><button data-r="feed" aria-pressed="${lap.rasio==='feed'}">Feed 4:5</button><button data-r="story" aria-pressed="${lap.rasio==='story'}">Story 9:16</button></div></div>
 <div class="pilih" id="pilih" ${lap.jenis==='ba'&&F.length>1?'':'hidden'}><label>Before<select id="la">${opsi(lap.a)}</select></label><label>After<select id="lb">${opsi(lap.b)}</select></label></div>
 <canvas id="kanvas" role="img" aria-label="Pratinjau gambar laporan"></canvas><p class="mute" id="lk"></p><button class="utama" id="ls" data-a="simpan-gambar">Simpan gambar</button></section>
 <section><h2>Grafik pertumbuhan</h2><div class="grafik" id="grafik"><svg role="img" aria-label="Grafik panjang koi dari ${num(k.cm)} cm menjadi ${num(z.cm)} cm"></svg><div class="tip" hidden></div></div>
 <button data-a="sim-koi" data-id="${esc(id)}">Simulasikan ke depan</button><h2 style="margin-top:28px">Data koi</h2><dl class="data">${[['Jenis',k.jenis],['Breeder',k.breeder||'Belum diisi'],['Jenis kelamin',k.kelamin],['Asal',k.asal],['Mulai dicatat',tgl(k.tgl)],['Jadwal cek',`Setiap ${k.interval} bulan`],['Cek berikutnya',tgl(jatuh(k))]].map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join('')}</dl><button data-a="koi-hapus" data-id="${esc(id)}">Hapus koi</button></section></div>
 <h2 style="margin-bottom:14px">Riwayat pengecekan</h2><ul class="riwayat">${T.map((t,i)=>{const s=i?t.cm-T[i-1].cm:0;return`<li><div><strong>${num(t.cm)} cm</strong><span class="mute">${t.awal?'Ukuran awal':`${plus(s)||'0'} cm, bulan ke-${Math.round(bulan(k.tgl,t.tgl))}`}</span></div><div><p>${tgl(t.tgl)}</p>${t.catatan?`<p class="mute">${esc(t.catatan)}</p>`:''}<div class="media">${t.media.map((m,j)=>{const q=m.t==='tautan'&&bacaTautan(m.link);return m.t==='tautan'?(q?`<a class="taut" href="${esc(q.link)}" target="_blank" rel="noopener noreferrer">Tonton di ${q.situs}</a>`:''):`<button data-a="lihat" data-t="${esc(t.id)}" data-i="${j}" aria-label="Buka foto ${tgl(t.tgl)}">${kecil(m)}</button>`}).join('')||'<span class="mute">Belum ada foto atau video.</span>'}</div>${t.awal?`<button class="kecil" data-a="koi-ubah" data-id="${esc(id)}">Ubah</button>`:`<button class="kecil" data-a="cek-ubah" data-id="${esc(t.id)}">Ubah</button><button class="kecil" data-a="cek-hapus" data-id="${esc(t.id)}">Hapus</button>`}</div></li>`}).reverse().join('')}</ul></div>`;
 rg.disconnect();rg.observe($('grafik'));gambarLaporan()}

function skala(T){const lo=Math.min(...T.map(t=>t.cm)),hi=Math.max(...T.map(t=>t.cm)),r=Math.max(hi-lo,5),st=[1,2,5,10,20].find(s=>r/s<=5)||20;return{a:Math.max(0,Math.floor((lo-r*.2)/st)*st),b:Math.ceil((hi+r*.1)/st)*st,st}}
const rg=new ResizeObserver(()=>grafik());
function grafik(){const g=$('grafik'),k=semua().find(x=>x.id===lap.id);if(!g||!k)return;const s=g.firstElementChild,tip=g.lastElementChild,T=titik(k),W=g.clientWidth,H=290,L=34,R=26,B=30,A=26,{a,b,st}=skala(T);
 const mx=Math.max(1,bulan(k.tgl,T.at(-1).tgl)),X=t=>L+10+bulan(k.tgl,t.tgl)/mx*(W-L-R-10),Y=c=>A+(b-c)/(b-a)*(H-A-B);let h='';
 for(let c=a;c<=b+.01;c+=st)h+=`<path d="M${L} ${Y(c)}H${W}" stroke="var(--line)"/><text x="${L-8}" y="${Y(c)+5}" text-anchor="end" font-size="13" fill="var(--mute)">${c}</text>`;
 const sx=[1,2,3,6,12].find(s=>mx/s<=W/62)||12;for(let m=0;m<=mx+.05;m+=sx)h+=`<text x="${L+10+m/mx*(W-L-R-10)}" y="${H-6}" text-anchor="middle" font-size="13" fill="var(--mute)">${m?m+' bln':'Awal'}</text>`;
 h+=`<path id="gx" d="" stroke="var(--mute)"/>`+(T.length>1?`<path d="M${T.map(t=>X(t)+' '+Y(t.cm)).join('L')}" fill="none" stroke="var(--seri)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`:'')+T.map(t=>`<circle cx="${X(t)}" cy="${Y(t.cm)}" r="5" fill="var(--seri)" stroke="var(--bg)" stroke-width="2"/>`).join('');
 const e=(t,an)=>`<text x="${X(t)+(an==="start"?6:0)}" y="${Y(t.cm)+(an==="start"&&T[1]?.cm>=t.cm?22:-12)}" text-anchor="${an}" font-size="15" font-weight="700" fill="var(--ink)">${num(t.cm)} cm</text>`;h+=e(T[0],'start')+(T.length>1?e(T.at(-1),'end'):'');
 s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.innerHTML=h;
 s.onpointermove=s.onpointerdown=ev=>{const x=ev.clientX-s.getBoundingClientRect().left,t=T.reduce((p,c)=>Math.abs(X(c)-x)<Math.abs(X(p)-x)?c:p);s.querySelector('#gx').setAttribute('d',`M${X(t)} ${A}V${H-B}`);tip.textContent=`${tgl(t.tgl)}: ${num(t.cm)} cm`;tip.hidden=false;tip.style.left=Math.max(0,Math.min(W-tip.offsetWidth,X(t)-tip.offsetWidth/2))+'px';tip.style.top='-14px'};
 s.onpointerleave=()=>{tip.hidden=true;s.querySelector('#gx').setAttribute('d','')}}

// ---------- gambar laporan ----------
const simpananGbr=new Map();
function muatGbr(u){if(!simpananGbr.has(u)){const pr=(async()=>{let s=u;if(!u.startsWith('data:'))try{const r=await fetch(u);if(r.ok)s=URL.createObjectURL(await r.blob())}catch{}const i=new Image;i.src=s;await i.decode();return i})();pr.catch(()=>simpananGbr.delete(u));simpananGbr.set(u,pr);if(simpananGbr.size>14)simpananGbr.delete(simpananGbr.keys().next().value)}return simpananGbr.get(u)}
const FONT='"Zen Kaku Gothic New","Hiragino Sans",system-ui,sans-serif';
let giliran=0;
async function gambarLaporan(){const c=$('kanvas'),k=semua().find(x=>x.id===lap.id);if(!c||!k)return;const g=++giliran,F=fotoList(k),T=titik(k),W=1080,H=lap.rasio==='feed'?1350:1920,ba=lap.jenis==='ba',ok=ba?F.length>1:T.length>1;
 $('ls').disabled=!ok;$('lk').textContent=!ok?(ba?'Perlu minimal dua foto dari tanggal berbeda. Tambahkan foto lewat Catat cek berkala.':'Grafik muncul setelah ada minimal satu cek berkala.'):'';c.hidden=!ok;$('pilih').hidden=!ba||F.length<2;if(!ok)return;
 const A=F[lap.a]||F[0],Z=F[lap.b]||F.at(-1);let im=[];
 try{await Promise.all([document.fonts?.load('900 60px "Zen Kaku Gothic New"'),document.fonts?.load('500 30px "Zen Kaku Gothic New"')])}catch{}
 if(ba)try{im=await Promise.all([muatGbr(A.url),muatGbr(Z.url)])}catch{if(g===giliran)$('lk').textContent='Salah satu foto gagal dibuka.';return}
 if(g!==giliran||!$('kanvas'))return;c.width=W;c.height=H;const x=c.getContext('2d'),P=48,atas=lap.rasio==='feed'?0:110,kaki=lap.rasio==='feed'?0:150;
 const tx=(s,X,Y,z,w=900,al='left',cl='#fff',mx=W-2*P)=>{x.font=`${w} ${z}px ${FONT}`;while(x.measureText(s).width>mx&&z>20)x.font=`${w} ${z-=2}px ${FONT}`;x.textAlign=al;x.fillStyle=cl;x.fillText(s,X,Y)};
 x.fillStyle='#0d68bb';x.fillRect(0,0,W,H);tx(judul(k),P,atas+88,68);tx(sub(k),P,atas+134,32,500);
 const y0=atas+166,yk=H-kaki-150;x.fillStyle='#cf2a1b';x.fillRect(0,yk,W,kaki+150);
 const p=ba?A:T[0],q=ba?Z:T.at(-1);tx(`${plus(q.cm-p.cm)||'0'} cm dalam ${lama(p.tgl<q.tgl?p.tgl:q.tgl,p.tgl<q.tgl?q.tgl:p.tgl)}`,W/2,yk+98,70,900,'center');
 if(ba){const tumpuk=im.every(i=>i.naturalWidth>i.naturalHeight*1.15);
  [[im[0],A,'Before'],[im[1],Z,'After']].forEach(([i,f,l],n)=>{const w=tumpuk?W:(W-8)/2,h=tumpuk?(yk-y0-8)/2:yk-y0,X=tumpuk?0:n*(w+8),Y=tumpuk?y0+n*(h+8):y0,s=Math.max(w/i.naturalWidth,h/i.naturalHeight),sw=w/s,sh=h/s;
   x.drawImage(i,(i.naturalWidth-sw)/2,(i.naturalHeight-sh)/2,sw,sh,X,Y,w,h);const gr=x.createLinearGradient(0,Y+h-230,0,Y+h);gr.addColorStop(0,'#04121f00');gr.addColorStop(1,'#04121fe0');x.fillStyle=gr;x.fillRect(X,Y+h-230,w,230);
   tx(num(f.cm)+' cm',X+28,Y+h-66,76,900,'left','#fff',w-56);tx(`${l}, ${tgl(f.tgl)}`,X+28,Y+h-26,30,500,'left','#fff',w-56)})}
 else{x.fillStyle='#fff';x.fillRect(0,y0,W,yk-y0);lukisGrafik(x,tx,T,110,y0+110,W-90,yk-90)}
}
function lukisGrafik(x,tx,T,l,t,r,bw){const{a,b,st}=skala(T),mx=Math.max(1,bulan(T[0].tgl,T.at(-1).tgl)),X=m=>l+30+m/mx*(r-l-30),Y=v=>t+(b-v)/(b-a)*(bw-t);x.lineWidth=2;
 for(let v=a;v<=b+.01;v+=st){x.strokeStyle='#c9dcec';x.beginPath();x.moveTo(l,Y(v));x.lineTo(r+42,Y(v));x.stroke();tx(String(v),l-18,Y(v)+11,30,500,'right','#4d6172')}
 const sx=[1,2,3,6,12].find(s=>mx/s<=8)||12;for(let m=0;m<=mx+.05;m+=sx)tx(m?m+' bln':'Awal',X(m),bw+56,30,500,'center','#4d6172');
 const pt=T.map(q=>[X(bulan(T[0].tgl,q.tgl)),Y(q.cm)]);x.strokeStyle='#0d68bb';x.lineWidth=6;x.lineJoin='round';x.beginPath();pt.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke();
 pt.forEach(q=>{x.beginPath();x.arc(...q,13,0,7);x.fillStyle='#0d68bb';x.fill();x.strokeStyle='#fff';x.lineWidth=5;x.stroke()});tx(num(T[0].cm)+' cm',pt[0][0]+14,pt[0][1]+(T[1].cm>=T[0].cm?62:-34),46,900,'left','#0f2231');tx(num(T.at(-1).cm)+' cm',pt.at(-1)[0]+30,pt.at(-1)[1]-34,46,900,'right','#0f2231')}

// ---------- laporan JPG per koi ----------
const blnThn=s=>dt(s).toLocaleDateString('id-ID',{month:'short',year:'numeric'});
function review(k){const T=titik(k),a=T[0],z=T.at(-1),d=z.cm-a.cm,m=bulan(a.tgl,z.tgl),n=judul(k),K=[];
 if(T.length<2)return`${n} mulai dicatat pada ${tgl(a.tgl)} dengan ukuran ${num(a.cm)} cm. Review pertumbuhan muncul setelah ada cek berkala.`;
 K.push(d>0?`${n} tumbuh ${num(d)} cm dalam ${lama(a.tgl,z.tgl)}, dari ${num(a.cm)} cm menjadi ${num(z.cm)} cm${m>=.9?`, rata-rata ${num(d/m)} cm per bulan`:''}.`:`Ukuran ${n} belum bertambah dalam ${lama(a.tgl,z.tgl)}, dari ${num(a.cm)} cm menjadi ${num(z.cm)} cm.`);
 if(m>=2){const e=maju(SK.standar,a.cm,m),p=z.cm/e;K.push(p>1.05?`Hasil ini di atas perkiraan standar, sekitar ${num(e,0)} cm.`:p<.95?`Hasil ini di bawah perkiraan standar, sekitar ${num(e,0)} cm.`:`Hasil ini sesuai perkiraan standar, sekitar ${num(e,0)} cm.`)}
 const S=T.slice(1).map((t,i)=>({a:T[i],z:t,b:bulan(T[i].tgl,t.tgl)})).filter(s=>s.b>=.5).map(s=>({...s,l:(s.z.cm-s.a.cm)/s.b}));
 if(S.length>1&&d>0){const c=S.reduce((p,q)=>q.l>p.l?q:p);K.push(`Pertumbuhan tercepat terjadi pada ${blnThn(c.a.tgl)} sampai ${blnThn(c.z.tgl)}, ${num(c.l)} cm per bulan.`)}
 const u=S.at(-1),v=S.at(-2);if(u&&u.z===z){if(u.l<0)K.push('Cek terakhir tercatat lebih pendek dari sebelumnya, jadi ukur ulang untuk memastikan.');else if(u.l===0)K.push('Panjangnya tidak bertambah sejak cek sebelumnya. Periksa pakan, kualitas air, dan cara mengukurnya.');
  else if(v&&u.l<v.l*.85)K.push(`Laju terakhir melambat menjadi ${num(u.l)} cm per bulan. Koi memang tumbuh lebih lambat saat makin besar.`);else if(v&&v.l>0&&u.l>v.l*1.15)K.push(`Laju terakhir meningkat menjadi ${num(u.l)} cm per bulan.`);else if(v)K.push(`Laju terakhir stabil di ${num(u.l)} cm per bulan.`)}
 const c=d>0&&cocok(T);if(c&&!(u?.l<=0))K.push(`Jika polanya bertahan, ukurannya sekitar ${num(maju(c,z.cm,6),0)} cm enam bulan setelah cek terakhir.`);
 return K.join(' ')}
const lpr={id:null,teks:null};let glr=0,tL;
function bukaLaporan(id,teks=null){const k=semua().find(k=>k.id===id);if(!k)return;Object.assign(lpr,{id,teks});$('lap-review').value=teks??review(k);if(!$('d-lap').open)$('d-lap').showModal();lukisLaporan()}
async function lukisLaporan(){const k=semua().find(k=>k.id===lpr.id);if(!k)return;const g=++glr,T=titik(k),W=1080,P=54,c=$('lap-kanvas'),B=$('lap-simpan');B.disabled=true;$('lap-ket').textContent='Menyusun laporan…';
 // satu foto per cek, paling banyak enam, selalu termasuk yang pertama dan terakhir
 const semuaF=T.map(t=>({t,m:t.media.find(gambarnya)})).filter(f=>f.m),nF=Math.min(6,semuaF.length),F=Array.from({length:nF},(_,i)=>semuaF[nF<2?0:Math.round(i*(semuaF.length-1)/(nF-1))]);let gagalF=0;
 const im=await Promise.all(F.map(f=>muatGbr(gambarnya(f.m)).catch(()=>{gagalF++;return null})));
 try{await Promise.all([900,700,500].map(w=>document.fonts?.load(w+' 40px "Zen Kaku Gothic New"')))}catch{}
 if(g!==glr)return;const x=c.getContext('2d'),fo=(z,w)=>x.font=`${w} ${z}px ${FONT}`;
 const tx=(s,X,Y,z,w=900,al='left',cl='#fff',mx=W-2*P)=>{fo(z,w);while(x.measureText(s).width>mx&&z>20)fo(z-=2,w);x.textAlign=al;x.fillStyle=cl;x.fillText(s,X,Y)};
 fo(34,500);const baris=[];for(const par of $('lap-review').value.trim().split(/\n+/)){let b='';for(let w of par.split(/\s+/)){while(x.measureText(w).width>W-2*P){let n=w.length;while(x.measureText(w.slice(0,n)).width>W-2*P)n--;if(b)baris.push(b);baris.push(w.slice(0,n));b='';w=w.slice(n)}const q=b?b+' '+w:w;if(x.measureText(q).width>W-2*P){baris.push(b);b=w}else b=q}if(b)baris.push(b)}
 const susun=[[],[1],[2],[3],[2,2],[2,3],[3,3]][nF],tinggi=q=>q===3?430:q===2?560:680,hF=nF?susun.reduce((a,q)=>a+tinggi(q)+8,0)+92:0,hG=T.length>1?660:0,hR=baris.length?108+baris.length*50+44:0,kep=350;
 c.width=W;c.height=kep+hF+hG+hR+76;x.fillStyle='#fff';x.fillRect(0,0,W,c.height);x.fillStyle='#0d68bb';x.fillRect(0,0,W,kep);
 tx(judul(k),P,104,72);tx(`No ${k.no} · ${sub(k)}`,P,156,32,500);const z=T.at(-1),d=z.cm-k.cm,m=bulan(k.tgl,z.tgl);
 [['Ukuran awal',num(k.cm)+' cm'],['Sekarang',num(z.cm)+' cm'],['Pertumbuhan',T.length>1?(plus(d)||'0')+' cm':'Belum ada'],['Per bulan',m>=.9?(plus(d/m)||'0')+' cm':'Belum ada']].forEach(([a,b],i)=>{const X=P+i*(W-2*P)/4;tx(a,X,236,28,500);tx(b,X,292,50,900,'left','#fff',(W-2*P)/4-16)});
 let y=kep;if(nF){tx('Foto progres',P,y+62,40,900,'left','#0f2231');y+=92;let i=0;for(const q of susun){const h=tinggi(q),w=(W-8*(q-1))/q;for(let j=0;j<q;j++,i++){const X=j*(w+8),b=im[i],t=F[i].t;x.fillStyle='#1b82d8';x.fillRect(X,y,w,h);
   if(b){const s=Math.max(w/b.naturalWidth,h/b.naturalHeight),sw=w/s,sh=h/s;x.drawImage(b,(b.naturalWidth-sw)/2,(b.naturalHeight-sh)/2,sw,sh,X,y,w,h)}else tx('Foto gagal dibuka',X+w/2,y+h/2,28,500,'center','#fff',w-40);
   const gr=x.createLinearGradient(0,y+h-170,0,y+h);gr.addColorStop(0,'#04121f00');gr.addColorStop(1,'#04121fe0');x.fillStyle=gr;x.fillRect(X,y+h-170,w,170);tx(num(t.cm)+' cm',X+22,y+h-58,52,900,'left','#fff',w-44);tx(tgl(t.tgl),X+22,y+h-22,28,500,'left','#fff',w-44)}y+=h+8}}
 if(hG){tx('Grafik pertumbuhan',P,y+66,40,900,'left','#0f2231');lukisGrafik(x,tx,T,P+56,y+130,W-P-42,y+560);y+=hG}
 if(hR){x.fillStyle='#eaf4fd';x.fillRect(0,y,W,hR);tx('Review singkat',P,y+66,40,900,'left','#0f2231');baris.forEach((b,i)=>tx(b,P,y+122+i*50,34,500,'left','#0f2231'));y+=hR}
 x.fillStyle='#cf2a1b';x.fillRect(0,y,W,76);tx('Progres Koi',P,y+49,30);tx('Laporan '+tgl(kini()),W-P,y+49,28,500,'right');
 B.disabled=false;$('lap-ket').textContent=gagalF?`${gagalF} foto gagal dibuka. Periksa koneksi, lalu buka laporan lagi.`:!nF?'Belum ada foto. Tambahkan foto agar progresnya terlihat di laporan.':semuaF.length>nF?`Laporan memuat ${nF} dari ${semuaF.length} foto, dari yang pertama sampai yang terbaru.`:''}
$('lap-review').oninput=e=>{lpr.teks=e.target.value;$('lap-simpan').disabled=true;clearTimeout(tL);tL=setTimeout(lukisLaporan,350)};
$('lap-ulang').onclick=()=>bukaLaporan(lpr.id);
$('d-lap').addEventListener('close',()=>{lpr.id=null;glr++});
$('lap-simpan').onclick=()=>{const k=semua().find(k=>k.id===lpr.id);if(!k)return;try{$('lap-kanvas').toBlob(b=>b?simpanFile(`laporan-${slug(judul(k))}-${kini()}.jpg`,b):toast('Laporan gagal dibuat.'),'image/jpeg',.92)}catch{toast('Laporan gagal dibuat.')}};
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'koi';
// iPhone menyimpan gambar ke galeri lewat menu Bagikan; perangkat lain langsung mengunduh
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
async function simpanFile(nama,data){const f=new File([data],nama,{type:data.type||'text/csv'});
 if(IOS&&navigator.canShare?.({files:[f]}))try{return await navigator.share({files:[f]})}catch(e){if(e?.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=nama;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);toast('File disimpan.')}

// ---------- tabel ----------
function isiTabel(){const K=semua(),R=K.map(k=>{const m={};titik(k).slice(1).forEach(t=>m[Math.max(1,Math.round(bulan(k.tgl,t.tgl)))]=t.cm);return{k,m}}),B=[...new Set(R.flatMap(r=>Object.keys(r.m).map(Number)))].sort((a,b)=>a-b);return{R,B}}
function tabel(){const{R,B}=isiTabel();
 $('tabel').innerHTML=R.length?`<table><thead><tr><th class="n">No</th><th>Koi</th><th>Jenis</th><th>Breeder</th><th>Kelamin</th><th>Asal</th><th>Jadwal</th><th class="n">Awal</th>${B.map(b=>`<th class="n">Bulan ${b}</th>`).join('')}</tr></thead><tbody>${R.map(({k,m})=>`<tr><td class="n">${esc(k.no)}</td><td><a href="#koi-${esc(k.id)}">${esc(judul(k))}</a></td><td>${esc(k.jenis)}</td><td>${esc(k.breeder)}</td><td>${esc(k.kelamin)}</td><td>${esc(k.asal)}</td><td>${esc(k.interval)} bulanan</td><td class="n">${num(k.cm)}</td>${B.map(b=>`<td class="n">${m[b]==null?'':num(m[b])}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'<p>Belum ada koi. Tambahkan dari halaman Kolam.</p>';
 $('kuota').textContent=contoh?'':teksFoto()}
function csv(){const{R,B}=isiTabel(),q=v=>{v=String(v??'');if(/^[=+\-@]/.test(v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'},n=v=>v==null?'':String(v).replace('.',',');
 return'\ufeff'+[['No','Nama','Jenis koi','Asal breeder','Jenis kelamin','Import/lokal','Tanggal awal','Jadwal cek (bulan)','Ukuran awal (cm)',...B.map(b=>`Bulan ${b} (cm)`)].map(q),...R.map(({k,m})=>[k.no,q(k.nama),q(k.jenis),q(k.breeder),q(k.kelamin),q(k.asal),k.tgl,k.interval,n(k.cm),...B.map(b=>n(m[b]))])].map(r=>r.join(';')).join('\r\n')}

// ---------- simulasi ----------
// L(t) = M - (M - L0) * e^(-k t), t dalam tahun. M = ukuran maksimum (cm), k = laju per tahun.
const SK={lambat:{n:'Lambat',M:60,k:.3},standar:{n:'Standar',M:71,k:.435},cepat:{n:'Cepat',M:90,k:.42}};
const sim={koi:'',dur:24,sk:'standar',bl:24};let putarId=0;
const maju=(c,L0,m)=>{const M=Math.max(c.M,L0);return M-(M-L0)*Math.exp(-c.k*m/12)};
// laju dari riwayat asli: k yang paling cocok (kuadrat terkecil) dengan M skenario standar atau lebih besar bila perlu
function cocok(T){if(T.length<2||bulan(T[0].tgl,T.at(-1).tgl)<2)return null;const M=Math.max(71,T.at(-1).cm*1.15);let b=null;
 for(let k=0;k<=3;k+=.005){const e=T.reduce((a,t)=>a+(maju({M,k},T[0].cm,bulan(T[0].tgl,t.tgl))-t.cm)**2,0);if(!b||e<b.e)b={e,k}}return{n:'Riwayat',M,k:b.k}}
function dataSim(){const k=semua().find(x=>x.id===sim.koi),T=k?titik(k):[],L0=k?T.at(-1).cm:angka($('s-cm').value),S={...SK},c=k&&cocok(T);if(c)S.riwayat=c;if(!S[sim.sk])sim.sk='standar';return{k,T,L0,S,ok:L0>0&&L0<=150,mulai:k?T.at(-1).tgl:kini()}}
function simulasi(){const K=semua();if(sim.koi&&!K.some(k=>k.id===sim.koi)&&(contoh||(siapK&&siapC)))sim.koi='';
 $('s-koi2').innerHTML='<option value="">Isi ukuran sendiri</option>'+K.map(k=>`<option value="${esc(k.id)}">${esc(k.no)}. ${esc(judul(k))}</option>`).join('');$('s-koi2').value=sim.koi;hitungSim()}
function hitungSim(){const D=dataSim();$('s-cm').disabled=!!D.k;if(D.k)$('s-cm').value=String(D.L0).replace('.',',');
 for(const b of $('s-dur').children)b.setAttribute('aria-pressed',+b.dataset.d===sim.dur);
 $('s-sk').innerHTML=Object.entries(D.S).map(([i,c])=>`<button data-k="${i}" aria-pressed="${i===sim.sk}">${c.n}</button>`).join('');
 $('s-bulan').max=sim.dur;sim.bl=Math.min(sim.bl,sim.dur);$('s-bulan').value=sim.bl;$('s-main').disabled=!D.ok;
 const B=[3,6,12,18,24,30,36].filter(m=>m<=sim.dur);
 $('s-tabel').innerHTML=D.ok?`<table><thead><tr><th>Waktu</th>${Object.values(D.S).map(c=>`<th class="n">${c.n}</th>`).join('')}</tr></thead><tbody>${B.map(m=>`<tr><td>${m} bulan</td>${Object.values(D.S).map(c=>`<td class="n">${num(maju(c,D.L0,m),0)} cm</td>`).join('')}</tr>`).join('')}</tbody></table>`:'<p>Isi ukuran koi antara 1 dan 150 cm.</p>';
 rs.disconnect();rs.observe($('s-graf'));gambarSim()}
const rs=new ResizeObserver(()=>gambarSim());
function gambarSim(){const D=dataSim(),s=$('s-graf').firstElementChild,W=$('s-graf').clientWidth;if(!W)return;if(!D.ok){s.innerHTML='';$('s-hasil').textContent='Isi ukuran koi dulu.';$('s-ket').textContent='';$('sg').innerHTML='';return}
 const{T,L0,S,mulai}=D,H=340,L=34,R=74,B=30,A=16,lalu=T.length?bulan(T[0].tgl,mulai):0,mx=lalu+sim.dur,X=m=>L+8+(m+lalu)/mx*(W-L-R-8),tg=angka($('s-target').value),adaT=tg>0&&tg<=150;
 const ak=Object.entries(S).map(([i,c])=>({i,c,v:maju(c,L0,sim.dur)})),lo=Math.min(L0,...T.map(t=>t.cm)),hi=Math.max(...ak.map(a=>a.v),...T.map(t=>t.cm),adaT?tg:0),st=[2,5,10,20,50].find(q=>(hi-lo)/q<=6)||50,a=Math.max(0,Math.floor((lo-1)/st)*st),b=Math.ceil((hi+1)/st)*st,Y=v=>A+(b-v)/(b-a)*(H-A-B);
 let h='';for(let v=a;v<=b+.01;v+=st)h+=`<path d="M${L} ${Y(v)}H${W-R}" stroke="var(--line)"/><text x="${L-8}" y="${Y(v)+5}" text-anchor="end" font-size="13" fill="var(--mute)">${v}</text>`;
 const sx=[1,2,3,6,12].find(q=>mx/q<=(W-L-R)/64)||12;for(let m=0;m<=sim.dur;m+=sx)h+=`<text x="${X(m)}" y="${H-6}" text-anchor="middle" font-size="13" fill="var(--mute)">${m?'+'+m+' bln':D.k?'Cek akhir':'Kini'}</text>`;
 const jalur=c=>Array.from({length:sim.dur+1},(_,m)=>`${X(m).toFixed(1)} ${Y(maju(c,L0,m)).toFixed(1)}`);
 h+=`<path d="M${jalur(S.cepat).join('L')}L${jalur(S.lambat).reverse().join('L')}Z" fill="var(--seri)" opacity=".1"/>`;
 if(adaT)h+=`<path d="M${L} ${Y(tg)}H${W-R}" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${L+6}" y="${Y(tg)-6}" font-size="13" fill="var(--ink)">Target ${num(tg)} cm</text>`;
 for(const{i,c}of ak)if(i!==sim.sk)h+=`<path d="M${jalur(c).join('L')}" fill="none" stroke="var(--mute)" stroke-width="1.5" opacity=".65"/>`;
 h+=`<path d="M${jalur(S[sim.sk]).join('L')}" fill="none" stroke="var(--seri)" stroke-width="3" stroke-linecap="round"/>`;
 if(T.length>1)h+=`<path d="M${T.map(t=>X(-bulan(t.tgl,mulai))+' '+Y(t.cm)).join('L')}" fill="none" stroke="var(--ink)" stroke-width="2"/>`+T.map(t=>`<circle cx="${X(-bulan(t.tgl,mulai))}" cy="${Y(t.cm)}" r="4" fill="var(--ink)" stroke="var(--bg)" stroke-width="2"/>`).join('');
 let py=1e9;for(const q of ak.sort((p,q)=>p.v-q.v)){const y=Math.min(Y(q.v)+5,py-17);py=y;h+=`<text x="${W-R+12}" y="${y}" font-size="14" font-weight="${q.i===sim.sk?900:500}" fill="var(--ink)">${q.c.n}</text>`}
 const v=maju(S[sim.sk],L0,sim.bl);h+=`<path d="M${X(sim.bl)} ${A}V${H-B}" stroke="var(--merah)"/><circle cx="${X(sim.bl)}" cy="${Y(v)}" r="7" fill="var(--merah)" stroke="var(--bg)" stroke-width="2"/>`;
 s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.innerHTML=h;
 s.onpointerdown=s.onpointermove=e=>{if(e.type==='pointermove'&&!e.buttons&&e.pointerType!=='mouse')return;const m=Math.round((e.clientX-s.getBoundingClientRect().left-L-8)/(W-L-R-8)*mx-lalu);berhenti();sim.bl=Math.max(0,Math.min(sim.dur,m));$('s-bulan').value=sim.bl;gambarSim()};
 $('s-hasil').textContent=sim.bl?`${sim.bl} bulan ${D.k?'setelah cek terakhir':'lagi'}: sekitar ${num(v,0)} cm`:`${D.k?'Cek terakhir':'Sekarang'}: ${num(L0)} cm`;
 let ket=sim.bl?`${dt(tambah(mulai,sim.bl)).toLocaleDateString('id-ID',{month:'long',year:'numeric'})}, ${plus(Math.round(v-L0))||'0'} cm dari ${num(L0)} cm. `:'';
 if(adaT){let m=0;while(m<=36&&maju(S[sim.sk],L0,m)<tg)m++;ket+=L0>=tg?`Target ${num(tg)} cm sudah tercapai.`:m>36?`Target ${num(tg)} cm belum tercapai dalam 3 tahun.`:`Target ${num(tg)} cm tercapai sekitar ${dt(tambah(mulai,m)).toLocaleDateString('id-ID',{month:'long',year:'numeric'})} (${m} bulan).`}
 if(sim.sk==='riwayat')ket+=' Laju ini dihitung dari hasil cek koi ini.';$('s-ket').textContent=ket;
 const jenis=D.k?.jenis||'Kohaku';$('sg').innerHTML=bak(jenis,Math.min(v,80)).replace(/^<svg[^>]*>|<\/svg>$/g,'')}
function berhenti(){if(putarId){clearInterval(putarId);putarId=0}$('s-main').textContent='Putar'}
$('s-main').onclick=()=>{if(putarId)return berhenti();if(sim.bl>=sim.dur)sim.bl=0;$('s-main').textContent='Jeda';putarId=setInterval(()=>{sim.bl++;$('s-bulan').value=sim.bl;if(sim.bl>=sim.dur)berhenti();gambarSim()},Math.max(120,3600/sim.dur))};
$('s-bulan').oninput=e=>{berhenti();sim.bl=+e.target.value;gambarSim()};
$('s-cm').oninput=$('s-target').oninput=hitungSim;
$('s-koi2').onchange=e=>{berhenti();sim.koi=e.target.value;sim.sk='standar';if(dataSim().S.riwayat)sim.sk='riwayat';hitungSim()};

// ---------- foto & video ----------
const jpeg=(el,w,h,mx,ql)=>new Promise((ya,no)=>{const s=Math.min(1,mx/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);c.getContext('2d').drawImage(el,0,0,c.width,c.height);c.toBlob(b=>b?ya(b):no(new Error('jpeg')),'image/jpeg',ql)});
async function siapFoto(f){const u=URL.createObjectURL(f);try{const i=new Image;i.src=u;await i.decode();const w=i.naturalWidth,h=i.naturalHeight;return{besar:await jpeg(i,w,h,1600,.82),kecil:await jpeg(i,w,h,480,.75)}}catch{throw{teks:`Foto ${f.name} tidak bisa dibuka. Pakai format JPG atau PNG.`}}finally{URL.revokeObjectURL(u)}}
// Video disimpan di media sosial, aplikasi hanya menyimpan tautannya.
const SITUS=[['YouTube',/(^|\.)(youtube\.com|youtu\.be)$/],['Instagram',/(^|\.)instagram\.com$/],['Facebook',/(^|\.)(facebook\.com|fb\.watch|fb\.com)$/],['TikTok',/(^|\.)tiktok\.com$/]];
function bacaTautan(x){let t=String(x??'').trim();const m=t.match(/https?:\/\/\S+/i);t=m?m[0]:'https://'+t;try{const u=new URL(t.replace(/^http:/i,'https:')),s=SITUS.find(([,r])=>r.test(u.hostname));return s&&u.protocol==='https:'&&!u.username&&!u.port&&(u.pathname.length>1||u.search)?{link:u.href,situs:s[0]}:null}catch{return null}}

let form=null; // {jenis:'koi'|'cek', id, koiId, media:[{t,id}|{t,file,url}|{t,link}], buang:[], baru:[]}
function gambarMedia(){const box=$('m-'+form.jenis);
 box.innerHTML=`<div class="baris"><label class="tmb">Tambah foto<input class="up-foto" type="file" accept="image/*" multiple hidden></label></div>`+`<label>Tautan video <small>(YouTube, Instagram, Facebook, atau TikTok)</small><input class="in-taut" type="url" inputmode="url" maxlength="600" placeholder="Tempel tautan video"></label><button type="button" data-a="taut" style="margin-top:8px">Tambah tautan</button>`+`<div class="media">${form.media.map((m,i)=>m.t==='tautan'?`<button type="button" class="cabut" data-a="buang" data-i="${i}">Video ${esc(bacaTautan(m.link)?.situs)}, hapus</button>`:`<button type="button" data-a="buang" data-i="${i}" aria-label="Hapus foto ini">${m.url?`<img src="${m.url}" alt="">`:kecil(m)}<span>Foto, hapus</span></button>`).join('')}</div>`;
 const ketik=form.ketik||'';box.querySelector('.in-taut').value=ketik;box.querySelector('.in-taut').oninput=e=>form.ketik=e.target.value;box.querySelector('.in-taut').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();tambahTautan()}};
 box.querySelector('.up-foto')?.addEventListener('change',e=>{for(const f of e.target.files)form.media.push({t:'foto',file:f,url:URL.createObjectURL(f)});gambarMedia()})}
function tambahTautan(){const E=$('e-'+form.jenis),x=(form.ketik||'').trim();E.textContent='';if(!x)return true;const t=bacaTautan(x);if(!t){E.textContent='Tautan video belum dikenali. Pakai tautan dari YouTube, Instagram, Facebook, atau TikTok.';return false}form.ketik='';if(!form.media.some(m=>m.link===t.link))form.media.push({t:'tautan',link:t.link});gambarMedia();return true}
function isi(o){for(const[i,v]of Object.entries(o))$(i).value=v}
function bukaKoi(k){if(contoh)return tutupContoh('koi');if(!db)return;form={jenis:'koi',id:k?.id,media:(k?.media||[]).map(m=>({...m})),buang:[],baru:[]};
 isi({'k-no':k?.no??Math.max(0,...KOI.map(x=>+x.no||0))+1,'k-nama':k?.nama??'','k-jenis':k?.jenis??'','k-breeder':k?.breeder??'','k-kelamin':k?.kelamin??'Belum diketahui','k-asal':k?.asal??'Lokal','k-tgl':k?.tgl??kini(),'k-cm':k?String(k.cm).replace('.',','):'','k-interval':k?.interval??1});
 $('jd-koi').textContent=k?'Ubah data koi':'Tambah koi';buka()}
function bukaCek(koiId,c){if(contoh)return tutupContoh();const k=KOI.find(x=>x.id===koiId);if(!k)return;form={jenis:'cek',id:c?.id,koiId,media:(c?.media||[]).map(m=>({...m})),buang:[],baru:[]};
 const z=titik(k).at(-1);$('c-info').textContent=`${judul(k)}, terakhir ${num(z.cm)} cm pada ${tgl(z.tgl)}`;$('jd-cek').textContent=c?'Ubah cek berkala':'Catat cek berkala';
 isi({'c-tgl':c?.tgl??kini(),'c-cm':c?String(c.cm).replace('.',','):'','c-catatan':c?.catatan??''});buka()}
function buka(){$('e-'+form.jenis).textContent='';gambarMedia();$('d-'+form.jenis).showModal()}
function tutupContoh(x){contoh=null;location.hash='kolam';tampil();toast(user?'Contoh ditutup.':'Contoh ditutup. Daftar dulu untuk mencatat koi Anda.');if(x==='koi')bukaKoi()}
function tutupForm(){if(!form||form.sibuk)return;form.media.forEach(m=>m.url&&URL.revokeObjectURL(m.url));buangAset(form.baru);$('d-'+form.jenis).close();$('m-'+form.jenis).replaceChildren();form=null}
const buangAset=ids=>ids.filter(Boolean).forEach(i=>foto.hapus(i).catch(()=>{}));
async function kirim(ev){ev.preventDefault();const f=form,j=f.jenis,E=$('e-'+j),B=$('s-'+j);if(f.sibuk||!tambahTautan())return;E.textContent='';let d;
 if(!db){E.textContent=gagal||'Data belum terhubung. Tunggu sebentar, lalu coba lagi.';return}
 if(j==='koi'){d={no:+$('k-no').value||1,nama:$('k-nama').value.trim(),jenis:$('k-jenis').value.trim(),breeder:$('k-breeder').value.trim(),kelamin:$('k-kelamin').value,asal:$('k-asal').value,tgl:$('k-tgl').value,cm:angka($('k-cm').value),interval:+$('k-interval').value};if(!d.jenis)return E.textContent='Isi jenis koi dulu.'}
 else d={koiId:f.koiId,tgl:$('c-tgl').value,cm:angka($('c-cm').value),catatan:$('c-catatan').value.trim()};
 if(!d.tgl)return E.textContent='Isi tanggal dulu.';if(d.tgl>kini())return E.textContent='Tanggal tidak boleh lewat dari hari ini.';if(!(d.cm>0&&d.cm<=150))return E.textContent='Isi panjang koi dalam cm, misalnya 32,5.';
 if(j==='cek'){const k=KOI.find(x=>x.id===f.koiId);if(k&&d.tgl<k.tgl)return E.textContent=`Tanggal cek harus setelah tanggal awal, ${tgl(k.tgl)}.`}
 else if(f.id&&CEK.some(c=>c.koiId===f.id&&c.tgl<d.tgl))return E.textContent='Tanggal awal tidak boleh setelah cek berkala pertama.';
 f.sibuk=true;B.disabled=true;const teks=B.textContent;
 try{let n=0;const N=f.media.filter(m=>m.file).length;for(const m of f.media)if(m.file){n++;const l=`foto ${n} dari ${N}`;B.textContent=`Mengunggah ${l}…`;const r=await foto.unggah(await siapFoto(m.file));f.baru.push(r.id);m.id=r.id;delete m.file}
  B.textContent='Menyimpan…';d.media=f.media.map(m=>m.t==='tautan'?{t:m.t,link:m.link}:({t:m.t,id:m.id}));
  if(!f.doc)f.doc=f.id?db.dok(j,f.id):db.baru(j);await f.doc.set(d);f.baru=[];await segarkan();buangAset(f.buang);f.sibuk=false;tutupForm();toast(j==='koi'?'Data koi tersimpan.':'Cek berkala tersimpan.');if(j==='koi'&&!f.id)location.hash='koi-'+f.doc.id}
 catch(e){E.textContent=pesan(e)}finally{f.sibuk=false;B.disabled=false;B.textContent=teks}}
$('f-koi').onsubmit=$('f-cek').onsubmit=kirim;
for(const i of['d-koi','d-cek'])$(i).addEventListener('cancel',e=>{e.preventDefault();tutupForm()});

let hapusFn=null;function tanya(t,fn){$('h-teks').textContent=t;hapusFn=fn;$('d-hapus').showModal()}
$('h-ya').onclick=async()=>{$('h-ya').disabled=true;try{await hapusFn();$('d-hapus').close();toast('Sudah dihapus.')}catch(e){$('h-teks').textContent=pesan(e)}$('h-ya').disabled=false};
const aset=o=>(o.media||[]).map(m=>m.id);
let buka1=null;
function lihat(m,k,t){buka1={m,k,t};const e=document.createElement('img');e.src=src(m);e.alt=`${judul(k)}, ${tgl(t.tgl)}`;$('l-isi').replaceChildren(e);$('l-teks').textContent=`${tgl(t.tgl)}, ${num(t.cm)} cm`;$('l-simpan').hidden=!!contoh;$('lihat').showModal()}
$('lihat').addEventListener('close',()=>$('l-isi').replaceChildren());
$('l-simpan').onclick=async()=>{try{const b=await(await fetch(src(buka1.m))).blob();simpanFile(`${slug(judul(buka1.k))}-${buka1.t.tgl}.jpg`,b)}catch{toast('File gagal dibuka.')}};

const AKSI={'koi-baru':()=>bukaKoi(),'koi-ubah':b=>bukaKoi(KOI.find(k=>k.id===b.dataset.id)),'cek-baru':b=>bukaCek(b.dataset.id),
 'cek-ubah':b=>{const c=CEK.find(c=>c.id===b.dataset.id);bukaCek(c?.koiId,c)},laporan:b=>bukaLaporan(b.dataset.id),batal:tutupForm,taut:()=>tambahTautan(),tutup:b=>b.closest('dialog').close(),
 contoh:()=>{contoh=contoh?null:bikinContoh();location.hash='kolam';tampil()},
 'koi-hapus':b=>{if(contoh)return toast('Ini data contoh.');const k=KOI.find(k=>k.id===b.dataset.id),C=CEK.filter(c=>c.koiId===k.id);tanya(`${judul(k)} beserta ${C.length} cek berkala, foto, dan tautan videonya akan hilang selamanya.`,async()=>{await db.dok('koi',k.id).delete();buangAset([k,...C].flatMap(aset));location.hash='kolam';await segarkan()})},
 'cek-hapus':b=>{if(contoh)return toast('Ini data contoh.');const c=CEK.find(c=>c.id===b.dataset.id);tanya(`Cek ${tgl(c.tgl)} (${num(c.cm)} cm) beserta foto dan tautan videonya akan hilang selamanya.`,async()=>{await db.dok('cek',c.id).delete();buangAset(aset(c));await segarkan()})},
 buang:b=>{if(form.sibuk)return;const[m]=form.media.splice(+b.dataset.i,1);if(m.url)URL.revokeObjectURL(m.url);if(m.id){if(form.baru.includes(m.id)){form.baru=form.baru.filter(i=>i!==m.id);buangAset([m.id])}else form.buang.push(m.id)}gambarMedia()},
 lihat:b=>{const k=semua().find(k=>k.id===lap.id),t=titik(k).find(t=>t.id===b.dataset.t);lihat(t.media[+b.dataset.i],k,t)},
 'sim-koi':b=>{sim.koi=b.dataset.id;sim.sk='standar';if(dataSim().S.riwayat)sim.sk='riwayat';location.hash='simulasi'},
 csv:()=>simpanFile('progres-koi.csv',new Blob([csv()],{type:'text/csv'})),
 keluar:async()=>{try{await akun.keluar();toast('Anda sudah keluar.')}catch(e){toast(pesan(e))}},
 'akun-hapus':()=>tanya(`Akun ${user.email} beserta ${KOI.length} koi dan ${nFoto()} foto akan hilang selamanya.`,()=>akun.hapus()),
 'simpan-gambar':()=>{const k=semua().find(k=>k.id===lap.id);try{$('kanvas').toBlob(b=>b?simpanFile(`${lap.jenis==='ba'?'before-after':'grafik'}-${slug(judul(k))}-${lap.rasio}.jpg`,b):toast('Gambar gagal dibuat.'),'image/jpeg',.93)}catch{toast('Gambar gagal dibuat.')}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)return AKSI[b.dataset.a](b);
 const s=e.target.closest('.seg button');if(!s)return;for(const o of s.parentNode.children)o.setAttribute('aria-pressed',o===s);
 if(s.dataset.m){mode=s.dataset.m;gambarMasuk()}else if(s.dataset.d){berhenti();sim.dur=sim.bl=+s.dataset.d;hitungSim()}else if(s.dataset.k){sim.sk=s.dataset.k;hitungSim()}else if(s.dataset.s){saring=s.dataset.s;grid()}else{if(s.dataset.j)lap.jenis=s.dataset.j;else lap.rasio=s.dataset.r;gambarLaporan()}});
$('v-koi').addEventListener('change',e=>{if(e.target.id==='la')lap.a=+e.target.value;else if(e.target.id==='lb')lap.b=+e.target.value;else return;gambarLaporan()});
$('cari').oninput=grid;
addEventListener('hashchange',()=>{tampil();scrollTo(0,0)});

// ---------- akun ----------
const APLIKASI_LAIN=/Instagram|FBAN|FBAV|TikTok|musical_ly/i.test(navigator.userAgent); // Google menolak login dari sini
function gambarMasuk(){const d=mode==='daftar',L=mode==='lupa';for(const b of $('mode').children)b.setAttribute('aria-pressed',b.dataset.m===mode);
 $('b-masuk').textContent=L?'Kirim tautan ganti sandi':d?'Buat akun gratis':'Masuk';$('l-sandi').hidden=L;$('s-sandi').hidden=!d;$('a-sandi').autocomplete=d?'new-password':'current-password';
 const muat=DataKoi.siap&&!atur,tutupEmail=muat||atur?.email===false;$('muat-masuk').hidden=!muat;$('mode').hidden=tutupEmail;$('b-google').className=atur?.email===false?'utama':'google';
 $('b-google').hidden=!atur?.google||APLIKASI_LAIN||L;$('ket-google').hidden=!atur?.google||!APLIKASI_LAIN;$('b-lupa').hidden=tutupEmail||!atur?.emailAktif||mode!=='masuk';
 $('ket-sandi').hidden=!d||!atur||atur.emailAktif||!atur.email;$('isi-email').hidden=$('b-masuk').hidden=tutupEmail;$('e-masuk').textContent=d&&atur?.tutup?PESAN.signup_disabled:'';$('ok-masuk').hidden=true;
 if(!DataKoi.siap){$('b-masuk').disabled=true;$('e-masuk').textContent='Pendaftaran segera dibuka. Sementara ini, lihat dulu contohnya.'}}
const kabar=t=>{$('ok-masuk').textContent=t;$('ok-masuk').hidden=false};
$('f-masuk').onsubmit=async ev=>{ev.preventDefault();const E=$('e-masuk'),B=$('b-masuk'),email=$('a-email').value.trim(),sandi=$('a-sandi').value;E.textContent='';$('ok-masuk').hidden=true;
 if(!/^\S+@\S+\.\S+$/.test(email))return E.textContent='Isi alamat email dengan lengkap.';if(mode!=='lupa'&&!sandi)return E.textContent='Isi kata sandi.';if(mode==='daftar'&&sandi.length<8)return E.textContent='Kata sandi minimal 8 karakter.';
 B.disabled=true;try{if(mode==='lupa'){await akun.lupa(email);kabar('Jika email ini terdaftar, tautannya sudah dikirim. Buka di perangkat ini.')}else if(mode==='masuk')await akun.masuk(email,sandi);
  else{const h=await akun.daftar(email,sandi);if(h==='cek-email')kabar(`Buka email ${email} dan klik tautan konfirmasinya untuk mulai.`);else if(h==='terdaftar')E.textContent=PESAN.email_exists}}
 catch(e){E.textContent=pesan(e)}finally{B.disabled=false}};
$('b-google').onclick=async()=>{try{await akun.google()}catch(e){$('e-masuk').textContent=pesan(e)}};
$('b-lupa').onclick=()=>{mode='lupa';gambarMasuk();$('a-email').focus()};
$('f-sandi').onsubmit=async ev=>{ev.preventDefault();const s=$('sandi-baru').value,E=$('e-sandi');E.textContent='';if(s.length<8)return E.textContent='Kata sandi minimal 8 karakter.';
 $('b-sandi').disabled=true;try{await akun.gantiSandi(s);$('sandi-baru').value='';toast('Kata sandi diganti.')}catch(e){E.textContent=pesan(e)}$('b-sandi').disabled=false};

// ---------- mulai ----------
async function segarkan(){const saya=user?.id;if(!saya)return;try{const d=await DataKoi.muat();if(user?.id!==saya)return;KOI=d.koi;CEK=d.cek;siapK=siapC=true;gagal='';terakhir=Date.now()}
 catch(e){if(user?.id!==saya)return;if(siapK)toast('Data terbaru belum bisa diambil. Periksa koneksi.');else gagal='Data kolam belum bisa dibuka. Periksa koneksi, lalu muat ulang halaman.'}tampil()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&user&&!form&&!document.querySelector('dialog[open]')&&Date.now()-terakhir>60000)segarkan()});
const gagalGoogle=/[?&#]error=/.test(location.search+location.hash);if(gagalGoogle)history.replaceState(null,'',location.pathname);
gambarMasuk();tampil();
if(DataKoi.siap){akun.pengaturan().then(a=>{atur=a;gambarMasuk();if(gagalGoogle)$('e-masuk').textContent='Login Google dibatalkan atau gagal. Coba lagi.'}).catch(()=>{atur={email:true,google:true,emailAktif:false};gambarMasuk()});
 akun.pantau((u,kejadian)=>{if(u?.id!==user?.id){for(const d of document.querySelectorAll('dialog[open]'))d.close();form=null;KOI=[];CEK=[];siapK=siapC=false;gagal='';simpananGbr.clear();sim.koi='';$('a-sandi').value=''}
  user=u;db=u?DataKoi.db:null;tahuAkun=true;if(u)contoh=null;if(kejadian==='PASSWORD_RECOVERY'){location.hash='akun';toast('Buat kata sandi baru Anda.')}else if(!u&&rute()!=='simulasi')location.hash='';tampil();segarkan()})}
})();
