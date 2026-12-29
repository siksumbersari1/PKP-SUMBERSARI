// ===== BLOK: CONFIG =====
const SESSION_DURATION_SEC = 21600;
const ITERASI_HASH = 2000;
const TAHUN_AKTIF = 2026;
const ARAH = ['Minimal (≥)', 'Maksimal (≤)'];
const TANDA = '[CONTOH]';
const SEMUA = ['Admin', 'Pegawai'];
const SHEETS = {
  PENGGUNA: { nama: 'Pengguna', prefix: 'USR', teks: ['ID', 'Username', 'Password', 'Role', 'Status'],
    kolom: ['ID', 'Dibuat', 'Username', 'Password', 'NamaLengkap', 'Role', 'Status'] },
  PEGAWAI: { nama: 'DataPegawai', prefix: 'PEG', tandai: 'Jabatan', teks: ['ID', 'NIP', 'Status'],
    kolom: ['ID', 'Dibuat', 'NIP', 'NamaLengkap', 'Jabatan', 'Status'] },
  PENUGASAN: { nama: 'Penugasan', prefix: 'TGS', tandai: 'NamaPenugasan', teks: ['ID', 'Jenis', 'Klaster', 'KodeSubKlaster', 'IDPegawai', 'Status'],
    kolom: ['ID', 'Dibuat', 'NamaPenugasan', 'Jenis', 'Klaster', 'KodeSubKlaster', 'IDPegawai', 'Status'] },
  INDIKATOR: { nama: 'DataIndikator', prefix: 'IND', tandai: 'SumberData', teks: ['ID', 'Klaster', 'KodeSubKlaster', 'KodeSubSubKlaster', 'Arah', 'Status'],
    kolom: ['ID', 'Dibuat', 'Urutan', 'Klaster', 'KodeSubKlaster', 'NamaSubKlaster', 'KodeSubSubKlaster', 'NamaSubSubKlaster', 'NamaKegiatan', 'NamaIndikator',
      'DefinisiOperasional', 'CaraPenghitungan', 'Arah', 'TargetTahun', 'SatuanSasaran', 'TotalSasaran', 'SumberData', 'Status', 'Keterangan', 'JenisTarget'] },
  TARGET: { nama: 'TargetBulanan', prefix: 'TGB', teks: ['ID', 'IDIndikator'],
    kolom: ['ID', 'Dibuat', 'IDIndikator', 'Tahun', 'Bulan', 'TargetSasaran'] },
  CAPAIAN: { nama: 'Capaian', prefix: 'CAP', tandai: 'Keterangan', teks: ['ID', 'IDIndikator', 'DiinputOleh'],
    kolom: ['ID', 'Dibuat', 'IDIndikator', 'Tahun', 'Bulan', 'CapaianAbsolut', 'Keterangan', 'DiinputOleh', 'DiubahPada'] },
  PERIODE: { nama: 'PeriodeKunci', prefix: 'PRD', teks: ['ID', 'Status'],
    kolom: ['ID', 'Dibuat', 'Tahun', 'Bulan', 'Status'] },
  RUK: { nama: 'RUK', prefix: 'RUK', tandai: 'Tujuan', teks: ['ID', 'Klaster', 'KodeSubKlaster', 'DiinputOleh', 'RincianAnggaran'],
    kolom: ['ID', 'Dibuat', 'Tahun', 'Klaster', 'KodeSubKlaster', 'NamaKegiatan', 'Tujuan', 'Sasaran', 'Volume', 'Satuan', 'AnggaranUsulan', 'DiinputOleh', 'JenisUpaya', 'TargetKegiatan', 'PJTeks', 'KebutuhanSumberDaya', 'RincianAnggaran', 'SumberAnggaran', 'LintasSektor', 'IndikatorOutput', 'IndikatorOutcome'] },
  RPKT: { nama: 'RPKTahunan', prefix: 'RPT', tandai: 'NamaKegiatan', teks: ['ID', 'Klaster', 'KodeSubKlaster', 'IDRUK', 'BulanPelaksanaan', 'PenanggungJawabKegiatan', 'DiinputOleh', 'RincianAnggaran'],
    kolom: ['ID', 'Dibuat', 'Tahun', 'Klaster', 'KodeSubKlaster', 'IDRUK', 'NamaKegiatan', 'BulanPelaksanaan', 'Volume', 'Satuan', 'Anggaran', 'PenanggungJawabKegiatan', 'DiinputOleh', 'JenisUpaya', 'TargetKegiatan', 'PJTeks', 'KebutuhanSumberDaya', 'RincianAnggaran', 'SumberAnggaran', 'LintasSektor', 'IndikatorOutput', 'IndikatorOutcome', 'Tujuan', 'Sasaran', 'WaktuTeks'] },
  RPKB: { nama: 'RPKBulanan', prefix: 'RPB', tandai: 'Keterangan', teks: ['ID', 'Klaster', 'KodeSubKlaster', 'IDRPKTahunan', 'TanggalRencana', 'Status', 'DiinputOleh'],
    kolom: ['ID', 'Dibuat', 'Tahun', 'Bulan', 'Klaster', 'KodeSubKlaster', 'IDRPKTahunan', 'NamaKegiatan', 'TanggalRencana', 'VolumeRencana', 'VolumeRealisasi', 'Status', 'Keterangan', 'DiinputOleh'] },
  MASALAH: { nama: 'IdentifikasiMasalah', prefix: 'MSL', tandai: 'Penyebab', teks: ['ID', 'Klaster', 'KodeSubKlaster', 'IDIndikator', 'Prioritas', 'DiinputOleh'],
    kolom: ['ID', 'Dibuat', 'Tahun', 'Bulan', 'Klaster', 'KodeSubKlaster', 'IDIndikator', 'Masalah', 'Penyebab', 'Prioritas', 'DiinputOleh'] },
  RTL: { nama: 'RTL', prefix: 'RTL', tandai: 'Keterangan', teks: ['ID', 'IDMasalah', 'PenanggungJawabRTL', 'BatasWaktu', 'Status', 'DiinputOleh'],
    kolom: ['ID', 'Dibuat', 'IDMasalah', 'RencanaTindakLanjut', 'PenanggungJawabRTL', 'BatasWaktu', 'Status', 'Keterangan', 'DiinputOleh'] },
  KOP: { nama: 'KopSurat', prefix: 'KOP', teks: ['ID', 'Mode', 'Utama', 'TTD1NIP', 'TTD2NIP', 'Gambar1', 'Gambar2', 'Gambar3', 'Gambar4'],
    kolom: ['ID', 'Dibuat', 'NamaKop', 'Mode', 'Baris1', 'Baris2', 'Baris3', 'NamaUnit', 'Alamat', 'Kontak', 'Utama', 'TTDTempat', 'TTD1Jabatan', 'TTD1Nama', 'TTD1NIP', 'TTD2Jabatan', 'TTD2Nama', 'TTD2NIP', 'Gambar1', 'Gambar2', 'Gambar3', 'Gambar4'] }
};
// ===== AKHIR BLOK: CONFIG =====

// ===== BLOK: HELPER =====
let SS_ = null;
function sheetDari_(cfg) {
  SS_ = SS_ || SpreadsheetApp.getActiveSpreadsheet();
  const sh = SS_.getSheetByName(cfg.nama);
  if (!sh) throw new Error('Sheet "' + cfg.nama + '" belum ada. Jalankan setupDatabase dari editor.');
  return sh;
}
function hapusCache_(cfg) { CacheService.getScriptCache().remove('DATA_' + cfg.nama); }

function bacaTabel_(cfg, pakaiCache) {
  const cache = CacheService.getScriptCache();
  const kunci = 'DATA_' + cfg.nama;
  if (pakaiCache) { const c = cache.get(kunci); if (c) return JSON.parse(c); }
  const v = sheetDari_(cfg).getDataRange().getValues();
  const head = v[0].map(String);
  const hasil = [];
  for (let r = 1; r < v.length; r++) {
    if (v[r][0] === '') continue;
    const o = {};
    head.forEach((h, c) => { if (h) o[h] = bersihSel_(v[r][c]); });
    hasil.push(o);
  }
  if (pakaiCache) { const j = JSON.stringify(hasil); if (j.length < 90000) cache.put(kunci, j, 600); }
  return hasil;
}

function buatId_(prefix, sheet) {
  const n = Math.max(sheet.getLastRow() - 1, 1);
  const pola = new RegExp('^' + prefix + '-(\\d+)$');
  let maks = 0;
  sheet.getRange(2, 1, n, 1).getValues().forEach(r => {
    const m = String(r[0]).match(pola);
    if (m) maks = Math.max(maks, Number(m[1]));
  });
  return prefix + '-' + String(maks + 1).padStart(3, '0');
}

function respon_(fn) {
  try { return { ok: true, data: fn() }; }
  catch (e) { return { ok: false, pesan: e.message, sesiHabis: !!e.sesiHabis }; }
}
function cekPemilik_() {
  const aktif = Session.getActiveUser().getEmail();
  if (!aktif || aktif !== Session.getEffectiveUser().getEmail()) {
    throw new Error('Fungsi ini hanya boleh dijalankan pemilik dari editor Apps Script.');
  }
}
function amanSel_(v) { return (typeof v === 'string' && /^[=+\-@\t\r]/.test(v)) ? "'" + v : v; }
function batasiLaju_(kunci, maks, detik) {
  const cache = CacheService.getScriptCache();
  const jendela = Math.floor(Date.now() / 1000 / detik);
  const k = 'LAJU_' + String(kunci).toLowerCase().slice(0, 80) + '_' + jendela;
  const n = Number(cache.get(k) || 0);
  if (n >= maks) throw new Error('Terlalu banyak permintaan. Coba lagi beberapa saat lagi.');
  cache.put(k, String(n + 1), detik + 5);
}
let KUNCI_DALAM_ = 0;
function denganKunci_(fn) {
  if (KUNCI_DALAM_ > 0) return fn();
  const kunci = LockService.getScriptLock();
  if (!kunci.tryLock(10000)) throw new Error('Server sedang sibuk. Coba lagi sebentar lagi.');
  KUNCI_DALAM_++;
  try { return fn(); } finally { KUNCI_DALAM_--; kunci.releaseLock(); }
}
function bersihSel_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss');
  return (typeof v === 'string' && /^'[=+\-@\t\r]/.test(v)) ? v.slice(1) : v;
}
function tambahBaris_(cfg, data) {
  return denganKunci_(() => {
    const sh = sheetDari_(cfg);
    const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
    const isi = Object.assign({}, data, { ID: buatId_(cfg.prefix, sh), Dibuat: new Date() });
    sh.appendRow(head.map(h => amanSel_(isi[h] === undefined ? '' : isi[h])));
    hapusCache_(cfg);
    const hasil = {};
    head.forEach(h => { if (h) hasil[h] = bersihSel_(isi[h] === undefined ? '' : isi[h]); });
    return hasil;
  });
}
function ubahBaris_(cfg, id, perubahan) {
  return denganKunci_(() => {
    const sh = sheetDari_(cfg);
    const data = sh.getDataRange().getValues();
    const head = data[0].map(String);
    const iId = head.indexOf('ID');
    const i = data.findIndex((r, n) => n > 0 && String(r[iId]) === String(id));
    if (i < 1) throw new Error('Data tidak ditemukan. Muat ulang halaman.');
    const baris = data[i].map((v, c) => {
      const h = head[c];
      const diubah = h !== 'ID' && h !== 'Dibuat' && Object.prototype.hasOwnProperty.call(perubahan, h);
      return amanSel_(diubah ? perubahan[h] : v);
    });
    sh.getRange(i + 1, 1, 1, baris.length).setValues([baris]);
    hapusCache_(cfg);
    const hasil = {};
    head.forEach((h, c) => { if (h) hasil[h] = bersihSel_(baris[c]); });
    return hasil;
  });
}
function hapusBaris_(cfg, id) {
  return denganKunci_(() => {
    const sh = sheetDari_(cfg);
    const v = sh.getDataRange().getValues();
    const iId = v[0].map(String).indexOf('ID');
    const i = v.findIndex((r, n) => n > 0 && String(r[iId]) === String(id));
    if (i < 1) throw new Error('Data tidak ditemukan. Muat ulang halaman.');
    sh.deleteRow(i + 1);
    hapusCache_(cfg);
    return true;
  });
}
// Tulis massal dalam SATU kali baca dan tulis: ubah = {ID: {kolom: nilai}}, baru = [objek], hapus = [ID].
function tulisBanyak_(cfg, ubah, baru, hapus) {
  return denganKunci_(() => {
    const sh = sheetDari_(cfg);
    const data = sh.getDataRange().getValues();
    const head = data[0].map(String);
    const iId = head.indexOf('ID');
    const pola = new RegExp('^' + cfg.prefix + '-(\\d+)$');
    const hps = {};
    (hapus || []).forEach(x => { hps[String(x)] = true; });
    let maks = 0;
    const keluar = [];
    for (let r = 1; r < data.length; r++) {
      const id = String(data[r][iId]);
      const m = id.match(pola);
      if (m) maks = Math.max(maks, Number(m[1]));
      if (hps[id]) continue;
      const p = ubah && ubah[id];
      keluar.push(data[r].map((v, c) => {
        const h = head[c];
        const d = p && h !== 'ID' && h !== 'Dibuat' && Object.prototype.hasOwnProperty.call(p, h);
        return amanSel_(d ? p[h] : v);
      }));
    }
    const dibuat = (baru || []).map(o => {
      maks++;
      return Object.assign({}, o, { ID: cfg.prefix + '-' + String(maks).padStart(3, '0'), Dibuat: new Date() });
    });
    dibuat.forEach(o => keluar.push(head.map(h => amanSel_(o[h] === undefined ? '' : o[h]))));
    const lama = data.length - 1;
    if (keluar.length) sh.getRange(2, 1, keluar.length, head.length).setValues(keluar);
    if (lama > keluar.length) sh.getRange(keluar.length + 2, 1, lama - keluar.length, head.length).clearContent();
    hapusCache_(cfg);
    return dibuat.map(o => { const h = {}; head.forEach(k => { if (k) h[k] = bersihSel_(o[k] === undefined ? '' : o[k]); }); return h; });
  });
}
function buatPasswordAcak_() {
  let p = '';
  while (!/[a-z]/.test(p) || !/\d/.test(p)) p = Utilities.getUuid().replace(/-/g, '').slice(0, 14);
  return p;
}
function hariIni_() { return Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd'); }
function sel_(v) { return String(v === null || v === undefined ? '' : v).trim(); }
function norm_(v) { return sel_(v).toLowerCase().replace(/[^a-z0-9≤]/g, ''); }
function teksValid_(v, nama, maks, wajib) {
  const s = sel_(v);
  if (wajib && !s) throw new Error(nama + ' wajib diisi.');
  if (s.length > maks) throw new Error(nama + ' maksimal ' + maks + ' karakter.');
  return s;
}
function angkaValid_(v, nama, min, max, wajib) {
  if (v === '' || v === null || v === undefined) { if (wajib) throw new Error(nama + ' wajib diisi.'); return ''; }
  const n = Number(String(v).replace(',', '.'));
  if (!isFinite(n) || n < min || n > max) throw new Error(nama + ' harus berupa angka ' + min + ' sampai ' + max + '.');
  return n;
}
function bulanValid_(v) {
  const n = angkaValid_(v, 'Bulan', 1, 12, true);
  if (Math.floor(n) !== n) throw new Error('Bulan harus bilangan bulat 1 sampai 12.');
  return n;
}
function pilihValid_(v, nama, daftar) {
  const s = sel_(v);
  if (daftar.indexOf(s) === -1) throw new Error(nama + ' tidak valid.');
  return s;
}
function tglValid_(v, nama, wajib) {
  const s = sel_(v);
  if (!s) { if (wajib) throw new Error(nama + ' wajib diisi.'); return ''; }
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const d = m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
  if (!d || d.getMonth() !== Number(m[2]) - 1 || d.getDate() !== Number(m[3])) throw new Error(nama + ' harus berformat tanggal yyyy-MM-dd yang sah.');
  return s;
}
function urutKode_(a, b) {
  const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d; }
  return 0;
}
function rata_(arr) {
  const a = arr.filter(x => x !== null && x !== undefined && isFinite(x));
  return a.length ? Math.round(a.reduce((s, x) => s + x, 0) / a.length * 100) / 100 : null;
}
function kat_(n) { return n === null || n === undefined ? '-' : n >= 80 ? 'BAIK' : n >= 60 ? 'CUKUP' : 'KURANG'; }
function bulat2_(x) { return Math.round(x * 100) / 100; }
function penggunaKeKlien_(u) {
  return { ID: String(u.ID), Dibuat: u.Dibuat, Username: String(u.Username), NamaLengkap: String(u.NamaLengkap), Role: String(u.Role), Status: String(u.Status || 'Aktif') };
}
function bersihkanCacheSemua() {
  cekPemilik_();
  Object.keys(SHEETS).forEach(k => hapusCache_(SHEETS[k]));
  Logger.log('Cache dibersihkan.');
}
// ===== AKHIR BLOK: HELPER =====

// ===== BLOK: SETUP =====
function setupDatabase() {
  cekPemilik_();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(SHEETS).forEach(k => {
    const cfg = SHEETS[k];
    let sh = ss.getSheetByName(cfg.nama);
    if (!sh) {
      sh = ss.insertSheet(cfg.nama);
      sh.getRange(1, 1, 1, cfg.kolom.length).setValues([cfg.kolom]);
      sh.setFrozenRows(1);
    } else {
      const h0 = sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), 1)).getValues()[0].map(String);
      cfg.kolom.filter(c => h0.indexOf(c) === -1).forEach(c => sh.getRange(1, sh.getLastColumn() + 1).setValue(c));
    }
    const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
    cfg.teks.forEach(c => { const i = head.indexOf(c); if (i >= 0) sh.getRange(2, i + 1, Math.max(sh.getMaxRows() - 1, 1), 1).setNumberFormat('@'); });
    ['TanggalRencana', 'BatasWaktu', 'BulanPelaksanaan'].forEach(c => { const i = head.indexOf(c); if (i >= 0) sh.getRange(2, i + 1, Math.max(sh.getMaxRows() - 1, 1), 1).setNumberFormat('@'); });
    hapusCache_(cfg);
  });
  if (!bacaTabel_(SHEETS.PENGGUNA, false).some(u => u.Role === 'Admin')) {
    const pw = buatPasswordAcak_();
    tambahBaris_(SHEETS.PENGGUNA, { Username: 'admin', Password: hashPassword_(pw), NamaLengkap: 'Administrator', Role: 'Admin', Status: 'Aktif' });
    Logger.log('Password Admin awal: ' + pw + ' (segera ganti setelah login)');
  } else {
    Logger.log('Akun Admin sudah ada. Tidak ada perubahan pada akun.');
  }
  Logger.log('setupDatabase selesai.');
}
// ===== AKHIR BLOK: SETUP =====

// ===== BLOK: AUTH =====
function heksa_(bytes) { return bytes.map(b => ('0' + (b & 0xff).toString(16)).slice(-2)).join(''); }
function hashPassword_(plain, salt, iterasi) {
  const g = salt || Utilities.getUuid().replace(/-/g, '');
  const n = iterasi || ITERASI_HASH;
  const kunci = Utilities.newBlob(String(plain)).getBytes();
  let h = Utilities.computeHmacSha256Signature(Utilities.newBlob(g).getBytes(), kunci);
  for (let i = 1; i < n; i++) h = Utilities.computeHmacSha256Signature(h, kunci);
  return 'v2$' + n + '$' + g + '$' + heksa_(h);
}
function hashLama_(plain, salt) {
  return salt + '$' + heksa_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + ':' + plain, Utilities.Charset.UTF_8));
}
function samaPersis_(a, b) {
  a = String(a); b = String(b);
  let beda = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) beda |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return beda === 0;
}
function cocokPassword_(plain, tersimpan) {
  const s = String(tersimpan || '');
  const p = s.split('$');
  if (p[0] === 'v2' && p.length === 4) {
    const n = Number(p[1]);
    if (!Number.isInteger(n) || n < 1 || n > 100000) return false;
    return samaPersis_(hashPassword_(plain, p[2], n), s);
  }
  if (p.length === 2 && p[0]) return samaPersis_(hashLama_(plain, p[0]), s);
  return false;
}
function perluHashUlang_(tersimpan) {
  const p = String(tersimpan || '').split('$');
  return !(p[0] === 'v2' && Number(p[1]) === ITERASI_HASH);
}
function validasiPassword_(password, username) {
  const p = String(password || '');
  if (p.length < 8 || p.length > 100) throw new Error('Password 8 sampai 100 karakter.');
  if (!/[A-Za-z]/.test(p) || !/\d/.test(p)) throw new Error('Password harus memuat huruf dan angka.');
  if (username && p.toLowerCase() === String(username).toLowerCase()) throw new Error('Password tidak boleh sama dengan username.');
  return p;
}
function versiSesi_() { return PropertiesService.getScriptProperties().getProperty('VERSI_SESI') || '1'; }
function sidikPassword_(hash) { return String(hash || '').slice(-12); }
function putusSemuaSesi() {
  cekPemilik_();
  PropertiesService.getScriptProperties().setProperty('VERSI_SESI', String(Number(versiSesi_()) + 1));
  Logger.log('Semua sesi diputus. Semua pengguna harus masuk ulang.');
}
function penugasanAktif_(idPegawai) {
  return bacaTabel_(SHEETS.PENUGASAN, true).filter(t => String(t.IDPegawai) === String(idPegawai) && String(t.Status || 'Aktif') === 'Aktif');
}
// Sidik pembanding sesi: Admin memakai hash password; Pegawai (tanpa password) memakai NIP.
function sidikSesi_(sesi) {
  if (sesi.role === 'Admin') {
    const u = bacaTabel_(SHEETS.PENGGUNA, true).find(x => String(x.ID) === sesi.id);
    return (u && String(u.Status || 'Aktif') === 'Aktif' && String(u.Role) === 'Admin') ? sidikPassword_(u.Password) : null;
  }
  const p = bacaTabel_(SHEETS.PEGAWAI, true).find(x => String(x.ID) === sesi.id);
  if (!p || !sel_(p.NIP) || String(p.Status || 'Aktif') !== 'Aktif' || !penugasanAktif_(p.ID).length) return null;
  return sidikPassword_(p.NIP);
}
function cekSesi_(token, roles) {
  const cache = CacheService.getScriptCache();
  const json = token ? cache.get('SESS_' + token) : null;
  const sesi = json ? JSON.parse(json) : null;
  const h = sesi && sesi.v === versiSesi_() ? sidikSesi_(sesi) : null;
  if (!h || h !== sesi.h) {
    if (token) cache.remove('SESS_' + token);
    const e = new Error('Sesi berakhir. Silakan masuk kembali.');
    e.sesiHabis = true;
    throw e;
  }
  cache.put('SESS_' + token, json, SESSION_DURATION_SEC);
  if (roles && roles.indexOf(sesi.role) === -1) throw new Error('Anda tidak memiliki akses ke fitur ini.');
  return sesi;
}
function login(username, password) {
  return respon_(() => {
    const salah = 'Username atau password salah.';
    const u = String(username || '').trim();
    const p = String(password || '');
    if (!u || !p || u.length > 50 || p.length > 100) throw new Error(salah);
    batasiLaju_('login_global', 60, 60);
    const cache = CacheService.getScriptCache();
    const kunciGagal = 'GAGAL_' + u.toLowerCase().slice(0, 60) + '_' + Math.floor(Date.now() / 300000);
    const gagal = Number(cache.get(kunciGagal) || 0);
    if (gagal >= 5) throw new Error('Terlalu banyak percobaan gagal. Coba lagi dalam beberapa menit.');
    const user = bacaTabel_(SHEETS.PENGGUNA, true).find(x => String(x.Username).toLowerCase() === u.toLowerCase());
    const cocok = cocokPassword_(p, user ? user.Password : 'v2$' + ITERASI_HASH + '$palsu$0') && !!user;
    if (!cocok) {
      cache.put(kunciGagal, String(gagal + 1), 360);
      throw new Error(salah);
    }
    const st = String(user.Status || 'Aktif');
    if (st === 'Menunggu') throw new Error('Akun Anda masih menunggu persetujuan Admin.');
    if (st !== 'Aktif') throw new Error('Akun ini dinonaktifkan. Hubungi Admin.');
    let hash = String(user.Password);
    if (perluHashUlang_(hash)) {
      hash = hashPassword_(p);
      ubahBaris_(SHEETS.PENGGUNA, String(user.ID), { Password: hash });
    }
    cache.remove(kunciGagal);
    const token = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
    const sesi = { id: String(user.ID), username: String(user.Username), nama: String(user.NamaLengkap),
      role: String(user.Role), v: versiSesi_(), h: sidikPassword_(hash) };
    cache.put('SESS_' + token, JSON.stringify(sesi), SESSION_DURATION_SEC);
    return { token: token, user: { id: sesi.id, username: sesi.username, nama: sesi.nama, role: sesi.role } };
  });
}
// Masuk PJ Klaster / Koordinator Pelayanan memakai NIP tanpa password (sesuai spesifikasi v6).
function loginPegawai(nip) {
  return respon_(() => {
    const salah = 'NIP tidak dikenali atau belum memiliki penugasan aktif.';
    const n = sel_(nip).replace(/\s+/g, '');
    if (!/^[0-9A-Za-z]{5,30}$/.test(n)) throw new Error(salah);
    batasiLaju_('login_global', 60, 60);
    const cache = CacheService.getScriptCache();
    const kunciGagal = 'GAGALP_' + n.toLowerCase() + '_' + Math.floor(Date.now() / 300000);
    const gagal = Number(cache.get(kunciGagal) || 0);
    if (gagal >= 5) throw new Error('Terlalu banyak percobaan gagal. Coba lagi dalam beberapa menit.');
    const p = bacaTabel_(SHEETS.PEGAWAI, true).find(x => sel_(x.NIP).replace(/\s+/g, '').toLowerCase() === n.toLowerCase());
    if (!p || String(p.Status || 'Aktif') !== 'Aktif' || !penugasanAktif_(p.ID).length) {
      cache.put(kunciGagal, String(gagal + 1), 360);
      throw new Error(salah);
    }
    cache.remove(kunciGagal);
    const token = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
    const sesi = { id: String(p.ID), username: String(p.NIP), nama: String(p.NamaLengkap), role: 'Pegawai', v: versiSesi_(), h: sidikPassword_(p.NIP) };
    cache.put('SESS_' + token, JSON.stringify(sesi), SESSION_DURATION_SEC);
    return { token: token, user: userKlien_(sesi) };
  });
}
function userKlien_(sesi) {
  const u = { id: sesi.id, username: sesi.role === 'Admin' ? sesi.username : '', nama: sesi.nama, role: sesi.role, penugasan: [] };
  if (sesi.role === 'Pegawai') u.penugasan = penugasanAktif_(sesi.id).map(t => ({ nama: String(t.NamaPenugasan), jenis: String(t.Jenis), klaster: String(t.Klaster), kodeSub: String(t.KodeSubKlaster) }));
  return u;
}
function keluar(token) {
  return respon_(() => { if (token) CacheService.getScriptCache().remove('SESS_' + token); return true; });
}
function gantiPasswordSaya(token, lama, baru) {
  return respon_(() => {
    const sesi = cekSesi_(token, ['Admin']);
    batasiLaju_('gantipw_' + sesi.id, 5, 300);
    const u = bacaTabel_(SHEETS.PENGGUNA, false).find(x => String(x.ID) === sesi.id);
    if (!u || !cocokPassword_(String(lama || ''), u.Password)) throw new Error('Password lama salah.');
    const pw = validasiPassword_(baru, u.Username);
    if (pw === String(lama)) throw new Error('Password baru harus berbeda dari password lama.');
    const hash = hashPassword_(pw);
    ubahBaris_(SHEETS.PENGGUNA, sesi.id, { Password: hash });
    sesi.h = sidikPassword_(hash);
    CacheService.getScriptCache().put('SESS_' + token, JSON.stringify(sesi), SESSION_DURATION_SEC);
    return true;
  });
}
function pulihkanAdmin() {
  cekPemilik_();
  const semua = bacaTabel_(SHEETS.PENGGUNA, false);
  const t = semua.find(u => String(u.Username).toLowerCase() === 'admin') || semua.find(u => u.Role === 'Admin');
  const pw = buatPasswordAcak_();
  if (t) ubahBaris_(SHEETS.PENGGUNA, String(t.ID), { Password: hashPassword_(pw), Role: 'Admin', Status: 'Aktif' });
  else tambahBaris_(SHEETS.PENGGUNA, { Username: 'admin', Password: hashPassword_(pw), NamaLengkap: 'Administrator', Role: 'Admin', Status: 'Aktif' });
  Logger.log('Akun ' + (t ? t.Username : 'admin') + ' dipulihkan. Password baru: ' + pw + ' (segera ganti setelah login)');
}
// ===== AKHIR BLOK: AUTH =====

// ===== BLOK: HITUNG =====
function lingkup_(sesi) {
  const L = { admin: sesi.role === 'Admin', klaster: {}, sub: {} };
  if (L.admin) return L;
  penugasanAktif_(sesi.id).forEach(t => {
    if (t.Jenis === 'PJ Klaster') L.klaster[String(t.Klaster)] = true;
    else if (sel_(t.KodeSubKlaster)) L.sub[String(t.KodeSubKlaster)] = true;
  });
  return L;
}
function boleh_(L, klaster, kodeSub) { return !!(L.admin || L.klaster[String(klaster)] || L.sub[String(kodeSub)]); }
function periodeBulan_(jenis, nilai) {
  const j = pilihValid_(jenis || 'bulan', 'Jenis periode', ['bulan', 'triwulan', 'tahun']);
  if (j === 'tahun') return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  if (j === 'bulan') return [bulanValid_(nilai)];
  const q = angkaValid_(nilai, 'Triwulan', 1, 4, true);
  if (Math.floor(q) !== q) throw new Error('Triwulan tidak valid.');
  return [q * 3 - 2, q * 3 - 1, q * 3];
}
function muatHitung_(L) {
  const ind = bacaTabel_(SHEETS.INDIKATOR, true)
    .filter(i => String(i.Status || 'Aktif') === 'Aktif' && boleh_(L, i.Klaster, i.KodeSubKlaster))
    .sort((a, b) => Number(a.Urutan || 0) - Number(b.Urutan || 0));
  const tb = {}, cap = {};
  bacaTabel_(SHEETS.TARGET, false).forEach(r => {
    if (Number(r.Tahun) === TAHUN_AKTIF && r.TargetSasaran !== '') tb[r.IDIndikator + '|' + Number(r.Bulan)] = Number(r.TargetSasaran);
  });
  bacaTabel_(SHEETS.CAPAIAN, false).forEach(r => {
    if (Number(r.Tahun) === TAHUN_AKTIF && r.CapaianAbsolut !== '') cap[r.IDIndikator + '|' + Number(r.Bulan)] = { nilai: Number(r.CapaianAbsolut), ket: String(r.Keterangan || '') };
  });
  return { ind: ind, tb: tb, cap: cap };
}
function targetBulan_(ctx, i, b) {
  const k = i.ID + '|' + b;
  if (ctx.tb[k] !== undefined) return ctx.tb[k];
  const t = Number(i.TargetTahun) * Number(i.TotalSasaran) / 12;
  return isFinite(t) ? t : 0;
}
function hasilIndikator_(arah, t, c) {
  const h = String(arah).indexOf('Maksimal') === 0 ? (c <= t ? 100 : Math.max(0, 100 - (c - t) / t * 100)) : Math.min(100, c / t * 100);
  return bulat2_(h);
}
function nilaiInd_(ctx, i, bl) {
  const hs = [], bt = [], bc = [];
  let tAll = 0;
  bl.forEach(b => {
    const t = targetBulan_(ctx, i, b);
    tAll += t;
    const c = ctx.cap[i.ID + '|' + b];
    if (t > 0 && c) { hs.push(hasilIndikator_(i.Arah, t, c.nilai)); bt.push(t); bc.push(c.nilai); }
  });
  const jml = a => a.reduce((x, y) => x + y, 0);
  return { target: bulat2_(bt.length ? jml(bt) : tAll), capaian: bc.length ? bulat2_(jml(bc)) : '', hasil: hs.length ? rata_(hs) : null, terisi: hs.length > 0 };
}
function bangunTree_(ctx, bl) {
  const km = {}, flat = [];
  ctx.ind.forEach(i => {
    const n = nilaiInd_(ctx, i, bl);
    const c = ctx.cap[i.ID + '|' + bl[0]];
    const b = { id: String(i.ID), klaster: String(i.Klaster), kodeSub: String(i.KodeSubKlaster), namaSub: String(i.NamaSubKlaster),
      kodeSubSub: String(i.KodeSubSubKlaster || ''), namaSubSub: String(i.NamaSubSubKlaster || ''), kegiatan: String(i.NamaKegiatan || ''),
      nama: String(i.NamaIndikator), arah: String(i.Arah || ''), targetTahun: i.TargetTahun === '' ? null : Number(i.TargetTahun), jenisTarget: String(i.JenisTarget || ''), satuan: String(i.SatuanSasaran || ''), total: Number(i.TotalSasaran),
      target: n.target, capaian: n.capaian, hasil: n.hasil, kat: kat_(n.hasil), terisi: n.terisi, ada: n.target > 0, ket: bl.length === 1 && c ? c.ket : '' };
    flat.push(b);
    const k = km[b.klaster] = km[b.klaster] || { subm: {} };
    const s = k.subm[b.kodeSub] = k.subm[b.kodeSub] || { kode: b.kodeSub, nama: b.namaSub, ssm: {}, langsung: [] };
    if (b.kodeSubSub) {
      const ss = s.ssm[b.kodeSubSub] = s.ssm[b.kodeSubSub] || { kode: b.kodeSubSub, nama: b.namaSubSub, indikator: [] };
      ss.indikator.push(b);
    } else s.langsung.push(b);
  });
  const klaster = Object.keys(km).sort(urutKode_).map(kk => {
    const k = km[kk];
    const subs = Object.keys(k.subm).sort(urutKode_).map(sk => {
      const s = k.subm[sk];
      const subsubs = Object.keys(s.ssm).sort(urutKode_).map(x => {
        const ss = s.ssm[x];
        ss.nilai = rata_(ss.indikator.map(r => r.hasil));
        ss.kat = kat_(ss.nilai);
        return ss;
      });
      const nilai = rata_(subsubs.map(x => x.nilai).concat(s.langsung.map(r => r.hasil)));
      return { kode: s.kode, nama: s.nama, nilai: nilai, kat: kat_(nilai), subsubs: subsubs, langsung: s.langsung };
    });
    const nilai = rata_(subs.map(s => s.nilai));
    return { klaster: kk, nilai: nilai, kat: kat_(nilai), subs: subs };
  });
  const akhir = rata_(klaster.map(k => k.nilai));
  return { klaster: klaster, akhir: akhir, kat: kat_(akhir), flat: flat };
}
function petaPegawai_() {
  const m = {};
  bacaTabel_(SHEETS.PEGAWAI, true).forEach(p => { m[String(p.ID)] = String(p.NamaLengkap); });
  return m;
}
function petaTugas_() {
  const peg = petaPegawai_(), koor = {}, pj = {};
  bacaTabel_(SHEETS.PENUGASAN, true).forEach(t => {
    const n = peg[String(t.IDPegawai)];
    if (String(t.Status || 'Aktif') !== 'Aktif' || !n) return;
    const m = t.Jenis === 'PJ Klaster' ? pj : koor;
    const k = t.Jenis === 'PJ Klaster' ? String(t.Klaster) : String(t.KodeSubKlaster);
    (m[k] = m[k] || []).push(n);
  });
  return { koor: koor, pj: pj };
}
function programSesi_(token, kodeSub) {
  const sesi = cekSesi_(token, SEMUA);
  const L = lingkup_(sesi);
  const kode = sel_(kodeSub);
  const i = bacaTabel_(SHEETS.INDIKATOR, true).find(x => String(x.KodeSubKlaster) === kode && String(x.Status || 'Aktif') === 'Aktif');
  if (!i || !boleh_(L, i.Klaster, kode)) throw new Error('Anda tidak memiliki akses ke program ini.');
  return { sesi: sesi, L: L, klaster: String(i.Klaster), kode: kode, nama: String(i.NamaSubKlaster) };
}
function cekKunci_(sesi, bulan) {
  if (sesi.role === 'Admin') return;
  const r = bacaTabel_(SHEETS.PERIODE, true).find(x => Number(x.Tahun) === TAHUN_AKTIF && Number(x.Bulan) === Number(bulan));
  if (r && String(r.Status) === 'Terkunci') throw new Error('Periode bulan ini sudah dikunci Admin.');
}
// ===== AKHIR BLOK: HITUNG =====

// ===== BLOK: M1_DASHBOARD =====
function muatAwal(token) {
  return respon_(() => {
    const sesi = cekSesi_(token, SEMUA);
    const L = lingkup_(sesi);
    const sm = {};
    bacaTabel_(SHEETS.INDIKATOR, true).forEach(i => {
      if (String(i.Status || 'Aktif') !== 'Aktif' || !boleh_(L, i.Klaster, i.KodeSubKlaster)) return;
      const s = sm[i.KodeSubKlaster] = sm[i.KodeSubKlaster] || { klaster: String(i.Klaster), kode: String(i.KodeSubKlaster), nama: String(i.NamaSubKlaster), ss: {} };
      if (i.KodeSubSubKlaster) s.ss[i.KodeSubSubKlaster] = String(i.NamaSubSubKlaster);
    });
    const struktur = Object.keys(sm).sort(urutKode_).map(k => ({ klaster: sm[k].klaster, kode: sm[k].kode, nama: sm[k].nama,
      subsubs: Object.keys(sm[k].ss).sort(urutKode_).map(c => ({ kode: c, nama: sm[k].ss[c] })) }));
    const hari = hariIni_();
    return { user: userKlien_(sesi), hariIni: hari, tahun: TAHUN_AKTIF, bulanIni: Number(hari.slice(5, 7)), struktur: struktur,
      pegawai: bacaTabel_(SHEETS.PEGAWAI, true).map(p => ({ ID: String(p.ID), NamaLengkap: String(p.NamaLengkap), Status: String(p.Status || 'Aktif') })),
      terkunci: bacaTabel_(SHEETS.PERIODE, true).filter(r => Number(r.Tahun) === TAHUN_AKTIF && r.Status === 'Terkunci').map(r => Number(r.Bulan)) };
  });
}
function dashboard(token, bulan) {
  return respon_(() => {
    const sesi = cekSesi_(token, SEMUA);
    const b = bulanValid_(bulan);
    const L = lingkup_(sesi), ctx = muatHitung_(L), tree = bangunTree_(ctx, [b]), tugas = petaTugas_();
    const klasterKartu = tree.klaster.filter(k => L.admin || L.klaster[k.klaster])
      .map(k => ({ klaster: k.klaster, nilai: k.nilai, kat: k.kat, program: k.subs.length }));
    const programKartu = [];
    tree.klaster.forEach(k => {
      if (!L.admin && !L.klaster[k.klaster]) k.subs.forEach(s => programKartu.push({ kode: s.kode, nama: s.nama, klaster: k.klaster, nilai: s.nilai, kat: s.kat }));
    });
    const semuaSub = t => [].concat(...t.klaster.map(k => k.subs));
    const batang = L.admin ? klasterKartu.map(k => ({ label: k.klaster === '5' ? 'Lintas Klaster' : 'Klaster ' + k.klaster, nilai: k.nilai }))
      : semuaSub(tree).map(s => ({ label: s.kode, nilai: s.nilai }));
    const tren = [];
    for (let m = 1; m <= 12; m++) {
      const t = bangunTree_(ctx, [m]);
      tren.push(L.admin ? t.akhir : rata_(semuaSub(t).map(s => s.nilai)));
    }
    const hitung = tree.flat.filter(r => r.ada), belum = hitung.filter(r => !r.terisi), per = {};
    belum.forEach(r => {
      const nm = (tugas.koor[r.kodeSub] || tugas.pj[r.klaster] || ['(Belum ada penanggung jawab)']).join(', ');
      per[nm] = (per[nm] || 0) + 1;
    });
    return { puskesmas: L.admin ? { nilai: tree.akhir, kat: tree.kat } : null, klaster: klasterKartu, program: programKartu, batang: batang, tren: tren,
      belumDiisi: belum.length, totalIndikator: hitung.length,
      terendah: hitung.filter(r => r.hasil !== null).sort((x, y) => x.hasil - y.hasil).slice(0, 5)
        .map(r => ({ nama: r.nama, program: r.kodeSub + ' ' + r.namaSub, hasil: r.hasil, kat: r.kat })),
      belumPerPJ: Object.keys(per).map(k => ({ pj: k, jumlah: per[k] })).sort((x, y) => y.jumlah - x.jumlah) };
  });
}
// ===== AKHIR BLOK: M1_DASHBOARD =====

// ===== BLOK: M2_INDIKATOR =====
const FLAT_ = { klaster: 'Klaster', kodesubklaster: 'KodeSubKlaster', namasubklaster: 'NamaSubKlaster', kodesubsubklaster: 'KodeSubSubKlaster',
  namasubsubklaster: 'NamaSubSubKlaster', kegiatan: 'NamaKegiatan', namakegiatan: 'NamaKegiatan', indikatorkinerja: 'NamaIndikator', namaindikator: 'NamaIndikator',
  indikator: 'NamaIndikator', definisioperasional: 'DefinisiOperasional', carapenghitungan: 'CaraPenghitungan', arah: 'Arah', targettahun: 'TargetTahun',
  satuansasaran: 'SatuanSasaran', totalsasaran: 'TotalSasaran', sumberdata: 'SumberData', keterangan: 'Keterangan', jenistarget: 'JenisTarget' };
function kunciInd_(x) {
  return [x.Klaster, x.KodeSubKlaster, x.KodeSubSubKlaster, x.NamaKegiatan, x.NamaIndikator].map(v => sel_(v).toLowerCase().replace(/\s+/g, ' ')).join('|');
}
// Kunci lama (tanpa kegiatan), hanya dipakai untuk mencocokkan indikator lama yang kolom kegiatannya kosong.
function kunciIndLama_(x) {
  return [x.Klaster, x.KodeSubKlaster, x.KodeSubSubKlaster, x.NamaIndikator].map(v => sel_(v).toLowerCase().replace(/\s+/g, ' ')).join('|');
}
function validasiIndikator_(d) {
  const kl = pilihValid_(sel_(d.Klaster), 'Klaster', ['1', '2', '3', '4', '5']);
  const ks = teksValid_(d.KodeSubKlaster, 'Kode sub klaster', 10, true);
  if (!/^\d{1,2}\.\d{1,2}$/.test(ks) || ks.split('.')[0] !== kl) throw new Error('Kode sub klaster harus berformat ' + kl + '.x (contoh ' + kl + '.1).');
  const kss = teksValid_(d.KodeSubSubKlaster, 'Kode sub-sub klaster', 12, false);
  if (kss && (!/^\d{1,2}\.\d{1,2}\.\d{1,2}$/.test(kss) || kss.indexOf(ks + '.') !== 0)) throw new Error('Kode sub-sub klaster harus berformat ' + ks + '.x.');
  const nss = teksValid_(d.NamaSubSubKlaster, 'Nama sub-sub klaster', 150, !!kss);
  return {
    Klaster: kl, KodeSubKlaster: ks, NamaSubKlaster: teksValid_(d.NamaSubKlaster, 'Nama sub klaster', 150, true),
    KodeSubSubKlaster: kss, NamaSubSubKlaster: kss ? nss : '', NamaKegiatan: teksValid_(d.NamaKegiatan, 'Kegiatan', 200, false),
    NamaIndikator: teksValid_(d.NamaIndikator, 'Indikator kinerja', 600, true),
    DefinisiOperasional: teksValid_(d.DefinisiOperasional, 'Definisi operasional', 12000, false),
    CaraPenghitungan: teksValid_(d.CaraPenghitungan, 'Cara penghitungan', 8000, false),
    Arah: sel_(d.Arah) ? pilihValid_(d.Arah, 'Arah', ARAH) : '',
    TargetTahun: angkaValid_(d.TargetTahun, 'Target tahun', 0, 1e9, true),
    JenisTarget: jenisTarget_(d),
    SatuanSasaran: teksValid_(d.SatuanSasaran, 'Satuan sasaran', 50, false),
    TotalSasaran: angkaValid_(d.TotalSasaran, 'Total sasaran', 0, 1e9, true),
    SumberData: teksValid_(d.SumberData, 'Sumber data', 300, false),
    Keterangan: teksValid_(d.Keterangan, 'Keterangan', 500, false)
  };
}
// Persen: target disimpan sebagai pecahan (0.9 = 90%, 1 = 100%). Angka: target satuan agregat (1 dokumen, 5 kegiatan).
function jenisTarget_(d) {
  const t = Number(String(d.TargetTahun).replace(',', '.')), j = sel_(d.JenisTarget).toLowerCase();
  const jenis = j === 'persen' ? 'Persen' : j === 'angka' ? 'Angka' : (isFinite(t) && t <= 1 ? 'Persen' : 'Angka');
  if (jenis === 'Persen' && isFinite(t) && t > 1) throw new Error('Target persen tidak boleh lebih dari 100%.');
  return jenis;
}
function angkaSel_(v) {
  if (typeof v === 'number') return isFinite(v) ? v : NaN;
  let s = sel_(v).replace(/[≤≥<>=\s]/g, '');
  if (!s) return NaN;
  const pct = /%$/.test(s);
  s = s.replace(/%$/, '');
  s = /^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s) ? s.replace(/\./g, '').replace(',', '.') : s.replace(',', '.');
  const n = Number(s);
  return isFinite(n) ? (pct ? n / 100 : n) : NaN;
}
function rapikanInd_(rec) {
  const r = Object.assign({}, rec);
  r.KodeSubKlaster = sel_(r.KodeSubKlaster).replace(/\.$/, '');
  r.KodeSubSubKlaster = sel_(r.KodeSubSubKlaster).replace(/\.$/, '');
  r.Klaster = sel_(r.Klaster) || r.KodeSubKlaster.split('.')[0];
  const ta = sel_(r.Arah) + ' ' + sel_(r.TargetTahun);
  r.Arah = /maks|≤|</i.test(ta) ? ARAH[1] : /min|≥|>/i.test(ta) ? ARAH[0] : '';
  r.TargetTahun = angkaSel_(r.TargetTahun);
  r.TotalSasaran = sel_(r.TotalSasaran) === '' ? 1 : angkaSel_(r.TotalSasaran);
  return r;
}
// Target dari lembar DO bisa berupa angka (0.9), teks dengan satuan ("1 dokumen"), persen ("60 %", "≥95%"), atau kata "Ada".
function targetDO_(v) {
  if (typeof v === 'number') return { n: v, sat: '', arah: '', jenis: v <= 1 ? 'Persen' : 'Angka' };
  let t = sel_(v).replace(/\s+/g, ' ');
  if (!t) return { n: NaN, sat: '', arah: '' };
  if (/^ada$/i.test(t)) return { n: 1, sat: 'Ada', arah: '', jenis: 'Angka' };
  const arah = /[<≤]|maks/i.test(t) ? ARAH[1] : /[≥>]|min/i.test(t) ? ARAH[0] : '';
  t = t.replace(/(\d)\s+([.,])\s*(\d)/g, '$1$2$3').replace(/%+/g, '%');
  const m = t.match(/(\d+(?:[.,]\d+)?)\s*(%)?\s*(.*)$/);
  if (!m) return { n: NaN, sat: '', arah: arah };
  const n = Number(m[1].replace(',', '.'));
  const sat = m[2] ? '' : m[3].replace(/^[^A-Za-z0-9]+/, '').slice(0, 50);
  return { n: m[2] ? n / 100 : n, sat: sat, arah: arah, jenis: m[2] || (!sat && n <= 1) ? 'Persen' : 'Angka' };
}
const KODE_BAGIAN_ = /^(\d+(?:\.\d+){1,2})\.?\s*(.*)$/;
function cariHeaderDO_(rows) {
  for (let i = 0; i < Math.min(rows.length, 20); i++) {
    const n = rows[i].map(norm_);
    if (n.indexOf('indikatorkinerja') >= 0 && n.some(x => x.indexOf('definisioperasional') === 0)) return i;
  }
  return -1;
}
// Satu lembar DO: judul bagian (1.1, 2.2.1, ...) di kolom No, lalu baris indikator. Kolom dicari dari teks judul kolom.
function bacaLembarDO_(rows, hd, namaLembar) {
  const idx = f => rows[hd].findIndex(c => f(norm_(c)));
  const iNo = Math.max(idx(x => x === 'no'), 0), iKeg = idx(x => x.indexOf('kegiatan') === 0), iInd = idx(x => x === 'indikatorkinerja');
  const iDO = idx(x => x.indexOf('definisioperasional') === 0), iCara = idx(x => x.indexOf('carapenghitungan') === 0);
  const iTgt = idx(x => x.indexOf('target') === 0), iSat = idx(x => x.indexOf('satuansasaran') === 0), iTot = idx(x => x.indexOf('totalsasaran') === 0);
  const iSum = idx(x => x.indexOf('sumberdata') === 0), iKet = idx(x => x === 'keterangan');
  const out = [], namaSub = {};
  let kode = '', nama = '', kss = '', nss = '', keg = '';
  for (let i = hd + 1; i < rows.length; i++) {
    const r = rows[i], a = sel_(r[iNo]), ind = sel_(r[iInd]);
    const sec = a.match(KODE_BAGIAN_);
    if (sec && !ind) {
      const seg = sec[1].split('.');
      const label = sec[2] || r.map((c, k) => k === iNo ? '' : sel_(c)).find(c => c) || '';
      keg = '';
      if (seg.length === 2) { kode = sec[1]; nama = label; namaSub[kode] = label; kss = ''; nss = ''; }
      else { kode = seg[0] + '.' + seg[1]; nama = namaSub[kode] || nama; kss = sec[1]; nss = label; }
      continue;
    }
    if (!ind || /^\(?-?\d+\)?$/.test(ind)) continue;
    if (!kode) { out.push({ baris: i + 1, lembar: namaLembar, rec: { _err: 'Indikator muncul sebelum baris judul sub klaster (contoh 1.1).' } }); continue; }
    if (iKeg >= 0) {
      for (let c = iKeg; c < iInd && c < iKeg + 3; c++) {
        const v = sel_(r[c]);
        if (v && !/^\d+\.?$/.test(v)) { keg = v; break; }
      }
    }
    const t = targetDO_(iTgt >= 0 ? r[iTgt] : '');
    const sat = iSat >= 0 && sel_(r[iSat]) ? sel_(r[iSat]) : t.sat;
    out.push({ baris: i + 1, lembar: namaLembar, adaTotal: iTot >= 0, rec: { KodeSubKlaster: kode, NamaSubKlaster: nama, KodeSubSubKlaster: kss, NamaSubSubKlaster: nss,
      NamaKegiatan: keg, NamaIndikator: ind, DefinisiOperasional: iDO >= 0 ? sel_(r[iDO]) : '', CaraPenghitungan: iCara >= 0 ? sel_(r[iCara]) : '',
      TargetTahun: isNaN(t.n) ? (sel_(iTgt >= 0 ? r[iTgt] : '') ? 'x' : '') : t.n, Arah: t.arah, JenisTarget: t.jenis || '', SatuanSasaran: sat, TotalSasaran: iTot >= 0 ? r[iTot] : '',
      SumberData: iSum >= 0 ? sel_(r[iSum]) : '', Keterangan: iKet >= 0 ? sel_(r[iKet]) : '' } });
  }
  return out;
}
// Pencocokan nama indikator yang sedikit berbeda penulisannya (di dalam sub klaster yang sama): kata bermakna yang sama minimal 75%, dan pemenang harus tunggal.
function katakunci_(t) {
  const o = {};
  sel_(t).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).forEach(w => { if (w.length >= 3 && ['yang', 'dan', 'pada', 'dari', 'untuk', 'dengan', 'persentase', 'cakupan', 'jumlah'].indexOf(w) < 0) o[w] = 1; });
  return Object.keys(o);
}
function miripInd_(nama, calon) {
  if (!calon || !calon.length) return null;
  const a = katakunci_(nama);
  if (a.length < 2) return null;
  let terbaik = null, skor = 0, seri = false;
  calon.forEach(c => {
    const b = katakunci_(c.NamaIndikator), sama = a.filter(w => b.indexOf(w) >= 0).length, n = sama / Math.min(a.length, b.length || 1);
    if (n > skor) { skor = n; terbaik = c; seri = false; } else if (n === skor) seri = true;
  });
  return skor >= 0.75 && !seri ? terbaik : null;
}
function parseLembar_(rows) {
  const daftar = [];
  let hf = -1;
  for (let i = 0; i < Math.min(rows.length, 15) && hf < 0; i++) {
    if (rows[i].some(c => norm_(c) === 'kodesubklaster') && rows[i].some(c => FLAT_[norm_(c)] === 'NamaIndikator')) hf = i;
  }
  if (hf >= 0) {
    const kol = rows[hf].map(c => FLAT_[norm_(c)] || '');
    for (let i = hf + 1; i < rows.length; i++) {
      const rec = {};
      kol.forEach((k, c) => { if (k) rec[k] = rows[i][c]; });
      if (!sel_(rec.NamaIndikator) && !sel_(rec.KodeSubKlaster)) continue;
      daftar.push({ baris: i + 1, rec: rapikanInd_(rec) });
    }
    return { format: 'datar', daftar: daftar };
  }
  const hd = cariHeaderDO_(rows);
  if (hd >= 0) return { format: 'DO', daftar: bacaLembarDO_(rows, hd, ''), hd: hd };
  let hi = -1;
  for (let i = 0; i < Math.min(rows.length, 20) && hi < 0; i++) if (rows[i].some(c => norm_(c) === 'indikatorkinerja')) hi = i;
  if (hi < 0) return null;
  const idx = f => rows[hi].findIndex(c => f(norm_(c)));
  const iNo = Math.max(idx(x => x === 'no'), 0), iKeg = idx(x => x.indexOf('kegiatan') === 0), iInd = idx(x => x === 'indikatorkinerja');
  const iTgt = idx(x => x.indexOf('targettahun') === 0), iSat = idx(x => x.indexOf('satuansasaran') === 0), iTot = idx(x => x.indexOf('totalsasaran') === 0);
  if (iTgt < 0 || iTot < 0) throw new Error('Kolom Target tahun dan Total Sasaran tidak ditemukan.');
  const namaSub = {};
  let kode = '', nama = '', kss = '', nss = '', keg = '';
  for (let i = hi + 1; i < rows.length; i++) {
    const r = rows[i], no = sel_(r[iNo]), ind = sel_(r[iInd]);
    if (/^\d+(\.\d+)+\.?$/.test(no) && !ind) {
      const seg = no.replace(/\.$/, '').split('.');
      const label = r.map((c, k) => k === iNo ? '' : sel_(c)).find(c => c) || '';
      keg = '';
      if (seg.length === 2) { kode = seg.join('.'); nama = label; namaSub[kode] = label; kss = ''; nss = ''; }
      else if (seg.length === 3) { kode = seg[0] + '.' + seg[1]; nama = namaSub[kode] || nama; kss = seg.join('.'); nss = label; }
      continue;
    }
    if (!ind) continue;
    if (!kode) { daftar.push({ baris: i + 1, rec: { _err: 'Indikator muncul sebelum baris judul sub klaster (contoh 1.1).' } }); continue; }
    if (iKeg >= 0 && sel_(r[iKeg])) keg = sel_(r[iKeg]);
    daftar.push({ baris: i + 1, rec: rapikanInd_({ KodeSubKlaster: kode, NamaSubKlaster: nama, KodeSubSubKlaster: kss, NamaSubSubKlaster: nss,
      NamaKegiatan: keg, NamaIndikator: ind, TargetTahun: r[iTgt], SatuanSasaran: iSat >= 0 ? r[iSat] : '', TotalSasaran: r[iTot] }) });
  }
  return { format: 'instrumen', daftar: daftar };
}
// Menerima satu matriks baris-kolom (template datar atau lembar instrumen), atau {lembar:[{nama, baris}]} dari seluruh lembar satu buku kerja DO.
function parseIndikator_(m) {
  let lembar;
  if (m && !Array.isArray(m) && Array.isArray(m.lembar)) {
    if (m.lembar.length > 12) throw new Error('Terlalu banyak lembar (maksimal 12).');
    lembar = m.lembar.map(l => ({ nama: sel_(l && l.nama).slice(0, 60), baris: l && l.baris }));
  } else lembar = [{ nama: '', baris: m }];
  let total = 0;
  const hasil = lembar.map(l => {
    if (!Array.isArray(l.baris) || l.baris.length > 1500) throw new Error('Lembar ' + (l.nama || '') + ' kosong atau lebih dari 1.500 baris.');
    total += l.baris.length;
    if (total > 4000) throw new Error('Total baris melebihi 4.000.');
    const p = parseLembar_(l.baris.map(r => (Array.isArray(r) ? r : []).slice(0, 40)));
    if (p) p.daftar.forEach(e => { e.lembar = l.nama; });
    return p;
  }).filter(p => p);
  if (!hasil.length || !hasil.some(p => p.daftar.length)) throw new Error('Format file tidak dikenali. Gunakan lembar DO (Definisi Operasional), template aplikasi, atau lembar instrumen.');
  const adaDO = hasil.some(p => p.format === 'DO' && p.daftar.some(e => !e.adaTotal));
  const utama = [], bantu = {}, bantuSub = {};
  let diperkaya = 0;
  hasil.forEach(p => {
    p.daftar.forEach(e => {
      if (p.format === 'DO' && adaDO && e.adaTotal) {
        if (!e.rec._err) { bantu[norm_(e.rec.KodeSubKlaster.split('.')[0] + e.rec.NamaIndikator)] = e.rec; (bantuSub[e.rec.KodeSubKlaster] = bantuSub[e.rec.KodeSubKlaster] || []).push(e.rec); }
      } else utama.push(e);
    });
  });
  utama.forEach(e => {
    if (e.rec._err || !e.adaTotal && e.adaTotal !== false) return;
    const rec = e.rec;
    if (typeof rec.TargetTahun === 'string' && rec.TargetTahun === 'x') return;
    const b = bantu[norm_(sel_(rec.KodeSubKlaster).split('.')[0] + rec.NamaIndikator)] || miripInd_(rec.NamaIndikator, bantuSub[sel_(rec.KodeSubKlaster)]);
    if (b) {
      if (sel_(rec.TotalSasaran) === '' && sel_(b.TotalSasaran) !== '') { rec.TotalSasaran = b.TotalSasaran; diperkaya++; }
      if (!sel_(rec.SatuanSasaran)) rec.SatuanSasaran = sel_(b.SatuanSasaran);
    }
  });
  utama.forEach(e => {
    if (e.rec._err || !e.adaTotal && e.adaTotal !== false) return;
    if (e.rec.TargetTahun === 'x') { e.rec = { _err: 'Target tidak terbaca: periksa kolom Target tahun.' }; return; }
    e.tanpaTotal = sel_(e.rec.TotalSasaran) === '';
    e.rec = rapikanInd_(e.rec);
  });
  const formats = hasil.map(p => p.format).filter((x, i, a) => a.indexOf(x) === i);
  return { format: formats.join('+'), daftar: utama, diperkaya: diperkaya, tanpaTotal: utama.filter(e => e.tanpaTotal).length, lembar: hasil.length };
}
function olahUnggahIndikator_(m) {
  const p = parseIndikator_(m), ada = {}, lihat = {}, baru = [], ubah = [], masalah = [];
  const adaLama = {};
  bacaTabel_(SHEETS.INDIKATOR, false).forEach(x => { ada[kunciInd_(x)] = x; if (!sel_(x.NamaKegiatan)) adaLama[kunciIndLama_(x)] = x; });
  p.daftar.forEach(e => {
    try {
      if (e.rec._err) throw new Error(e.rec._err);
      const data = validasiIndikator_(e.rec), k = kunciInd_(data);
      if (lihat[k]) throw new Error('Duplikat di dalam file (baris ' + lihat[k] + ').');
      lihat[k] = e.baris;
      const lamaAda = ada[k] || adaLama[kunciIndLama_(data)];
      if (lamaAda) ubah.push({ id: String(lamaAda.ID), data: data, tanpaTotal: !!e.tanpaTotal }); else baru.push(data);
    } catch (err) { masalah.push({ baris: e.baris, alasan: err.message }); }
  });
  return { format: p.format, baru: baru, ubah: ubah, masalah: masalah, diperkaya: p.diperkaya || 0, tanpaTotal: p.tanpaTotal || 0 };
}
function daftarIndikator(token) {
  return respon_(() => {
    cekSesi_(token, ['Admin']);
    const indikator = bacaTabel_(SHEETS.INDIKATOR, false).sort((a, b) => urutKode_(a.KodeSubKlaster, b.KodeSubKlaster) || Number(a.Urutan || 0) - Number(b.Urutan || 0));
    return { indikator: indikator, tugas: petaTugas_() };
  });
}
function simpanIndikator(token, d) {
  return respon_(() => {
    cekSesi_(token, ['Admin']);
    d = d || {};
    const data = validasiIndikator_(d);
    const status = pilihValid_(d.Status || 'Aktif', 'Status', ['Aktif', 'Nonaktif']);
    return denganKunci_(() => {
      const lain = bacaTabel_(SHEETS.INDIKATOR, false).filter(x => String(x.ID) !== sel_(d.ID));
      if (lain.some(x => kunciInd_(x) === kunciInd_(data))) throw new Error('Indikator yang sama sudah ada pada sub klaster ini.');
      if (lain.some(x => String(x.KodeSubKlaster) === data.KodeSubKlaster && String(x.Klaster) !== data.Klaster)) throw new Error('Kode sub klaster sudah dipakai klaster lain.');
      const baris = d.ID ? ubahBaris_(SHEETS.INDIKATOR, d.ID, Object.assign({}, data, { Status: status }))
        : tambahBaris_(SHEETS.INDIKATOR, Object.assign({}, data, { Urutan: lain.reduce((s, x) => Math.max(s, Number(x.Urutan || 0)), 0) + 1, Status: 'Aktif' }));
      const ubah = {};
      lain.forEach(x => {
        const p = {};
        if (String(x.KodeSubKlaster) === data.KodeSubKlaster && String(x.NamaSubKlaster) !== data.NamaSubKlaster) p.NamaSubKlaster = data.NamaSubKlaster;
        if (data.KodeSubSubKlaster && String(x.KodeSubSubKlaster) === data.KodeSubSubKlaster && String(x.NamaSubSubKlaster) !== data.NamaSubSubKlaster) p.NamaSubSubKlaster = data.NamaSubSubKlaster;
        if (Object.keys(p).length) ubah[String(x.ID)] = p;
      });
      if (Object.keys(ubah).length) tulisBanyak_(SHEETS.INDIKATOR, ubah, [], []);
      return baris;
    });
  });
}
function hapusIndikator(token, id) {
  return respon_(() => {
    cekSesi_(token, ['Admin']);
    const i = sel_(id);
    const cap = bacaTabel_(SHEETS.CAPAIAN, false).filter(x => String(x.IDIndikator) === i).length;
    const msl = bacaTabel_(SHEETS.MASALAH, false).filter(x => String(x.IDIndikator) === i).length;
    if (cap || msl) throw new Error('Indikator sudah dipakai ' + cap + ' capaian dan ' + msl + ' catatan masalah. Ubah statusnya menjadi Nonaktif.');
    const tg = bacaTabel_(SHEETS.TARGET, false).filter(x => String(x.IDIndikator) === i).map(x => String(x.ID));
    if (tg.length) tulisBanyak_(SHEETS.TARGET, null, [], tg);
    hapusBaris_(SHEETS.INDIKATOR, i);
    return true;
  });
}
function ambilTargetBulanan(token, id) {
  return respon_(() => {
    cekSesi_(token, ['Admin']);
    const i = bacaTabel_(SHEETS.INDIKATOR, false).find(x => String(x.ID) === sel_(id));
    if (!i) throw new Error('Indikator tidak ditemukan.');
    const arr = [];
    for (let b = 1; b <= 12; b++) arr.push('');
    bacaTabel_(SHEETS.TARGET, false).forEach(r => {
      if (String(r.IDIndikator) === String(i.ID) && Number(r.Tahun) === TAHUN_AKTIF && r.TargetSasaran !== '') arr[Number(r.Bulan) - 1] = Number(r.TargetSasaran);
    });
    return { nama: String(i.NamaIndikator), satuan: String(i.SatuanSasaran || ''), otomatis: bulat2_(Number(i.TargetTahun) * Number(i.TotalSasaran) / 12), target: arr };
  });
}
function simpanTargetBulanan(token, id, arr) {
  return respon_(() => {
    cekSesi_(token, ['Admin']);
    const i = sel_(id);
    if (!bacaTabel_(SHEETS.INDIKATOR, false).some(x => String(x.ID) === i)) throw new Error('Indikator tidak ditemukan.');
    if (!Array.isArray(arr) || arr.length !== 12) throw new Error('Target harus 12 bulan.');
    const ada = bacaTabel_(SHEETS.TARGET, false).filter(r => String(r.IDIndikator) === i && Number(r.Tahun) === TAHUN_AKTIF);
    const ubah = {}, baru = [], hapus = [];
    arr.forEach((x, k) => {
      const v = angkaValid_(x, 'Target bulan ' + (k + 1), 0, 1e9, false), r = ada.find(y => Number(y.Bulan) === k + 1);
      if (v === '') { if (r) hapus.push(String(r.ID)); }
      else if (r) ubah[String(r.ID)] = { TargetSasaran: v };
      else baru.push({ IDIndikator: i, Tahun: TAHUN_AKTIF, Bulan: k + 1, TargetSasaran: v });
    });
    tulisBanyak_(SHEETS.TARGET, ubah, baru, hapus);
    return true;
  });
}
function previewUnggahIndikator(token, matrix) {
  return respon_(() => {
    const sesi = cekSesi_(token, ['Admin']);
    batasiLaju_('unggah_' + sesi.id, 20, 60);
    const o = olahUnggahIndikator_(matrix);
    return { format: o.format, baru: o.baru.length, ada: o.ubah.length, total: o.baru.length + o.ubah.length + o.masalah.length,
      jumlahMasalah: o.masalah.length, masalah: o.masalah.slice(0, 100), contoh: o.baru.slice(0, 5), diperkaya: o.diperkaya, tanpaTotal: o.tanpaTotal };
  });
}
function simpanUnggahIndikator(token, matrix, mode) {
  return respon_(() => {
    const sesi = cekSesi_(token, ['Admin']);
    batasiLaju_('unggah_' + sesi.id, 10, 60);
    const md = pilihValid_(mode, 'Mode', ['baru', 'perbarui']);
    const o = olahUnggahIndikator_(matrix);
    return denganKunci_(() => {
      const maks = bacaTabel_(SHEETS.INDIKATOR, false).reduce((s, x) => Math.max(s, Number(x.Urutan || 0)), 0);
      const ubah = {};
      if (md === 'perbarui') {
        o.ubah.forEach(u => {
          const p = Object.assign({}, u.data);
          ['NamaKegiatan', 'DefinisiOperasional', 'CaraPenghitungan', 'SumberData', 'SatuanSasaran', 'Keterangan', 'Arah'].forEach(k => { if (p[k] === '') delete p[k]; });
          if (u.tanpaTotal) delete p.TotalSasaran;
          ubah[u.id] = p;
        });
      }
      const baru = o.baru.map((x, n) => Object.assign({}, x, { Urutan: maks + n + 1, Status: 'Aktif' }));
      tulisBanyak_(SHEETS.INDIKATOR, ubah, baru, []);
      return { ditambah: baru.length, diperbarui: md === 'perbarui' ? o.ubah.length : 0, dilewati: md === 'baru' ? o.ubah.length : 0,
        jumlahMasalah: o.masalah.length, masalah: o.masalah.slice(0, 100) };
    });
  });
}
// ===== AKHIR BLOK: M2_INDIKATOR =====

// ===== BLOK: M3_INPUT =====
function daftarInput(token, klaster, kodeSub, kodeSubSub, bulan) {
  return respon_(() => {
    const sesi = cekSesi_(token, SEMUA), L = lingkup_(sesi), b = bulanValid_(bulan);
    const kl = sel_(klaster), ks = sel_(kodeSub), ss = sel_(kodeSubSub);
    if (!boleh_(L, kl, ks)) throw new Error('Anda tidak memiliki akses ke program ini.');
    const ctx = muatHitung_(L);
    const sempit = { ind: ctx.ind.filter(i => String(i.Klaster) === kl && String(i.KodeSubKlaster) === ks && (!ss || String(i.KodeSubSubKlaster) === ss)), tb: ctx.tb, cap: ctx.cap };
    const baris = bangunTree_(sempit, [b]).flat;
    const nilai = rata_(baris.map(r => r.hasil));
    let terkunci = false;
    try { cekKunci_(sesi, b); } catch (e) { terkunci = true; }
    return { baris: baris, nilai: nilai, kat: kat_(nilai), terkunci: terkunci };
  });
}
function simpanCapaian(token, bulan, items) {
  return respon_(() => {
    const sesi = cekSesi_(token, SEMUA), L = lingkup_(sesi), b = bulanValid_(bulan);
    batasiLaju_('capaian_' + sesi.id, 30, 60);
    cekKunci_(sesi, b);
    if (!Array.isArray(items) || !items.length || items.length > 300) throw new Error('Data capaian tidak valid.');
    const ctx = muatHitung_(L), peta = {}, ada = {};
    ctx.ind.forEach(i => { peta[String(i.ID)] = i; });
    bacaTabel_(SHEETS.CAPAIAN, false).forEach(r => { if (Number(r.Tahun) === TAHUN_AKTIF && Number(r.Bulan) === b) ada[String(r.IDIndikator)] = r; });
    const ubah = {}, baru = [], hapus = [], hasil = [];
    items.forEach(it => {
      const id = sel_(it && it.id), i = peta[id];
      if (!i) throw new Error('Indikator tidak ditemukan atau di luar lingkup Anda.');
      const c = angkaValid_(it.capaian, 'Capaian', 0, 1e9, false), ket = teksValid_(it.ket, 'Keterangan', 300, false), lama = ada[id];
      if (c === '') { if (lama) hapus.push(String(lama.ID)); }
      else if (lama) ubah[String(lama.ID)] = { CapaianAbsolut: c, Keterangan: ket, DiinputOleh: sesi.id, DiubahPada: new Date() };
      else baru.push({ IDIndikator: id, Tahun: TAHUN_AKTIF, Bulan: b, CapaianAbsolut: c, Keterangan: ket, DiinputOleh: sesi.id, DiubahPada: new Date() });
      const t = targetBulan_(ctx, i, b), h = (c !== '' && t > 0) ? hasilIndikator_(i.Arah, t, c) : null;
      hasil.push({ id: id, target: bulat2_(t), capaian: c, ket: ket, hasil: h, kat: kat_(h) });
    });
    tulisBanyak_(SHEETS.CAPAIAN, ubah, baru, hapus);
    return hasil;
  });
}
// ===== AKHIR BLOK: M3_INPUT =====

// ===== BLOK: M5_LAPORAN =====
function laporanKinerja(token, jenis, nilai, klaster) {
  return respon_(() => {
    const sesi = cekSesi_(token, SEMUA), L = lingkup_(sesi), bl = periodeBulan_(jenis, nilai);
    const tree = bangunTree_(muatHitung_(L), bl), kl = sel_(klaster);
    return { klaster: kl ? tree.klaster.filter(k => k.klaster === kl) : tree.klaster, akhir: L.admin ? { nilai: tree.akhir, kat: tree.kat } : null, periode: bl };
  });
}
// ===== AKHIR BLOK: M5_LAPORAN =====

// ===== BLOK: M6_PENGATURAN =====
function dipakaiPegawai_(id) {
  const ref = [[SHEETS.PENUGASAN, 'IDPegawai'], [SHEETS.RPKT, 'PenanggungJawabKegiatan'], [SHEETS.RTL, 'PenanggungJawabRTL'], [SHEETS.CAPAIAN, 'DiinputOleh'],
    [SHEETS.RUK, 'DiinputOleh'], [SHEETS.RPKT, 'DiinputOleh'], [SHEETS.RPKB, 'DiinputOleh'], [SHEETS.MASALAH, 'DiinputOleh'], [SHEETS.RTL, 'DiinputOleh']];
  return ref.some(r => bacaTabel_(r[0], false).some(x => String(x[r[1]]) === String(id)));
}
function daftarPegawai(token) {
  return respon_(() => {
    cekSesi_(token, ['Admin']);
    const n = {};
    bacaTabel_(SHEETS.PENUGASAN, false).forEach(t => { if (String(t.Status || 'Aktif') === 'Aktif') n[String(t.IDPegawai)] = (n[String(t.IDPegawai)] || 0) + 1; });
    return bacaTabel_(SHEETS.PEGAWAI, false).map(p => Object.assign({}, p, { penugasanAktif: n[String(p.ID)] || 0 }));
  });
}
function simpanPegawai(token, d) {
  return respon_(() => {
    cekSesi_(token, ['Admin']);
    d = d || {};
    const nip = sel_(d.NIP).replace(/\s+/g, '');
    if (nip && !/^[0-9A-Za-z]{5,30}$/.test(nip)) throw new Error('NIP 5 sampai 30 karakter huruf atau angka.');
    const data = { NIP: nip, NamaLengkap: teksValid_(d.NamaLengkap, 'Nama lengkap', 100, true), Jabatan: teksValid_(d.Jabatan, 'Jabatan', 100, false),
      Status: pilihValid_(d.Status || 'Aktif', 'Status', ['Aktif', 'Nonaktif']) };
    return denganKunci_(() => {
      const lain = bacaTabel_(SHEETS.PEGAWAI, false).filter(x => String(x.ID) !== sel_(d.ID));
      if (nip && lain.some(x => sel_(x.NIP).toLowerCase() === nip.toLowerCase())) throw new Error('NIP sudah dipakai pegawai lain.');
      return d.ID ? ubahBaris_(SHEETS.PEGAWAI, d.ID, data) : tambahBaris_(SHEETS.PEGAWAI, data);
    });
  });
}
function hapusPegawai(token, id) {
  return respon_(() => {
    cekSesi_(token, ['Admin']);
    if (penugasanAktif_(id).length) throw new Error('Pegawai masih memegang penugasan Aktif. Nonaktifkan penugasannya dahulu.');
    if (dipakaiPegawai_(id)) throw new Error('Pegawai sudah punya riwayat data. Nonaktifkan pegawai ini.');
    hapusBaris_(SHEETS.PEGAWAI, id);
    return true;
  });
}
function olahUnggahPegawai_(m) {
  if (!Array.isArray(m) || !m.length || m.length > 1500) throw new Error('File kosong atau lebih dari 1.500 baris.');
  const rows = m.map(r => (Array.isArray(r) ? r : []).slice(0, 10));
  const P = { nip: 'NIP', nama: 'NamaLengkap', namalengkap: 'NamaLengkap', namapegawai: 'NamaLengkap', jabatan: 'Jabatan' };
  let hf = -1;
  for (let i = 0; i < Math.min(rows.length, 5) && hf < 0; i++) if (rows[i].some(c => P[norm_(c)])) hf = i;
  const kol = hf >= 0 ? rows[hf].map(c => P[norm_(c)] || '') : [];
  const nipAda = {}, namaAda = {}, baru = [], masalah = [];
  let dilewati = 0;
  bacaTabel_(SHEETS.PEGAWAI, false).forEach(p => {
    if (sel_(p.NIP)) nipAda[sel_(p.NIP).toLowerCase()] = 1; else namaAda[sel_(p.NamaLengkap).toLowerCase()] = 1;
  });
  for (let i = hf + 1; i < rows.length; i++) {
    const r = rows[i], rec = {};
    if (hf >= 0) kol.forEach((k, c) => { if (k) rec[k] = r[c]; }); else rec.NamaLengkap = r.map(sel_).find(c => c) || '';
    if (!sel_(rec.NamaLengkap) && !sel_(rec.NIP)) continue;
    try {
      const nip = sel_(rec.NIP).replace(/\s+/g, ''), nama = teksValid_(rec.NamaLengkap, 'Nama lengkap', 100, true);
      if (nip && !/^[0-9A-Za-z]{5,30}$/.test(nip)) throw new Error('NIP tidak valid.');
      const kn = nip.toLowerCase(), kb = nama.toLowerCase();
      if (nip ? nipAda[kn] : namaAda[kb]) { dilewati++; continue; }
      if (nip) nipAda[kn] = 1; else namaAda[kb] = 1;
      baru.push({ NIP: nip, NamaLengkap: nama, Jabatan: teksValid_(rec.Jabatan, 'Jabatan', 100, false), Status: 'Aktif' });
    } catch (e) { masalah.push({ baris: i + 1, alasan: e.message }); }
  }
  return { baru: baru, dilewati: dilewati, masalah: masalah };
}
function previewUnggahPegawai(token, matrix) {
  return respon_(() => {
    const sesi = cekSesi_(token, ['Admin']);
    batasiLaju_('unggah_' + sesi.id, 20, 60);
    const o = olahUnggahPegawai_(matrix);
    return { baru: o.baru.length, dilewati: o.dilewati, jumlahMasalah: o.masalah.length, masalah: o.masalah.slice(0, 100), contoh: o.baru.slice(0, 5),
      tanpaNip: o.baru.filter(x => !x.NIP).length };
  });
}
function simpanUnggahPegawai(token, matrix) {
  return respon_(() => {
    const sesi = cekSesi_(token, ['Admin']);
    batasiLaju_('unggah_' + sesi.id, 10, 60);
    const o = olahUnggahPegawai_(matrix);
    tulisBanyak_(SHEETS.PEGAWAI, null, o.baru, []);
    return { ditambah: o.baru.length, dilewati: o.dilewati, jumlahMasalah: o.masalah.length, masalah: o.masalah.slice(0, 100) };
  });
}
function daftarPenugasan(token) {
  return respon_(() => {
    cekSesi_(token, ['Admin']);
    const peg = petaPegawai_();
    return bacaTabel_(SHEETS.PENUGASAN, false).map(t => Object.assign({}, t, { NamaPegawai: peg[String(t.IDPegawai)] || '(pegawai dihapus)' }));
  });
}
function simpanPenugasan(token, d) {
  return respon_(() => {
    cekSesi_(token, ['Admin']);
    d = d || {};
    const jenis = pilihValid_(d.Jenis, 'Jenis', ['PJ Klaster', 'Koordinator Pelayanan']);
    const kl = pilihValid_(sel_(d.Klaster), 'Klaster', ['1', '2', '3', '4', '5']);
    const ks = jenis === 'Koordinator Pelayanan' ? teksValid_(d.KodeSubKlaster, 'Sub klaster', 10, true) : '';
    const st = pilihValid_(d.Status || 'Aktif', 'Status', ['Aktif', 'Nonaktif']);
    const data = { NamaPenugasan: teksValid_(d.NamaPenugasan, 'Nama penugasan', 80, true), Jenis: jenis, Klaster: kl, KodeSubKlaster: ks, IDPegawai: sel_(d.IDPegawai), Status: st };
    return denganKunci_(() => {
      const p = bacaTabel_(SHEETS.PEGAWAI, false).find(x => String(x.ID) === data.IDPegawai);
      if (!p) throw new Error('Pilih pegawai dari Data Pegawai.');
      if (st === 'Aktif' && (String(p.Status || 'Aktif') !== 'Aktif' || !sel_(p.NIP))) throw new Error('Pegawai harus Aktif dan sudah memiliki NIP.');
      if (ks && !bacaTabel_(SHEETS.INDIKATOR, false).some(i => String(i.Klaster) === kl && String(i.KodeSubKlaster) === ks)) throw new Error('Sub klaster tidak ditemukan pada klaster ini.');
      const dup = bacaTabel_(SHEETS.PENUGASAN, false).some(t => String(t.ID) !== sel_(d.ID) && t.Jenis === jenis && String(t.Klaster) === kl
        && String(t.KodeSubKlaster) === ks && String(t.IDPegawai) === data.IDPegawai && String(t.Status || 'Aktif') === 'Aktif');
      if (st === 'Aktif' && dup) throw new Error('Penugasan yang sama untuk pegawai ini sudah aktif.');
      return d.ID ? ubahBaris_(SHEETS.PENUGASAN, d.ID, data) : tambahBaris_(SHEETS.PENUGASAN, data);
    });
  });
}
function hapusPenugasan(token, id) {
  return respon_(() => { cekSesi_(token, ['Admin']); hapusBaris_(SHEETS.PENUGASAN, id); return true; });
}
function daftarAdmin(token) {
  return respon_(() => { cekSesi_(token, ['Admin']); return bacaTabel_(SHEETS.PENGGUNA, false).map(penggunaKeKlien_); });
}
function tambahAdmin(token, d) {
  return respon_(() => {
    cekSesi_(token, ['Admin']);
    d = d || {};
    const un = sel_(d.Username);
    if (!/^[A-Za-z0-9_.-]{3,30}$/.test(un)) throw new Error('Username 3 sampai 30 karakter (huruf, angka, titik, garis).');
    const hash = hashPassword_(validasiPassword_(d.Password, un));
    const nama = teksValid_(d.NamaLengkap, 'Nama lengkap', 100, true);
    return denganKunci_(() => {
      if (bacaTabel_(SHEETS.PENGGUNA, false).some(x => String(x.Username).toLowerCase() === un.toLowerCase())) throw new Error('Username sudah dipakai.');
      return penggunaKeKlien_(tambahBaris_(SHEETS.PENGGUNA, { Username: un, Password: hash, NamaLengkap: nama, Role: 'Admin', Status: 'Aktif' }));
    });
  });
}
function resetPasswordPengguna(token, id, baru) {
  return respon_(() => {
    const sesi = cekSesi_(token, ['Admin']);
    if (String(id) === sesi.id) throw new Error('Gunakan tombol Ganti Password untuk akun Anda sendiri.');
    const u = bacaTabel_(SHEETS.PENGGUNA, false).find(x => String(x.ID) === sel_(id));
    if (!u) throw new Error('Akun tidak ditemukan.');
    ubahBaris_(SHEETS.PENGGUNA, String(u.ID), { Password: hashPassword_(validasiPassword_(baru, u.Username)) });
    return true;
  });
}
function ubahStatusPengguna(token, id, status) {
  return respon_(() => {
    const sesi = cekSesi_(token, ['Admin']);
    const st = pilihValid_(status, 'Status', ['Aktif', 'Nonaktif']);
    if (String(id) === sesi.id) throw new Error('Anda tidak dapat mengubah status akun sendiri.');
    return denganKunci_(() => {
      const semua = bacaTabel_(SHEETS.PENGGUNA, false), u = semua.find(x => String(x.ID) === sel_(id));
      if (!u) throw new Error('Akun tidak ditemukan.');
      if (st === 'Nonaktif' && !semua.some(x => String(x.ID) !== String(u.ID) && x.Role === 'Admin' && String(x.Status || 'Aktif') === 'Aktif')) throw new Error('Minimal harus tersisa satu Admin Aktif.');
      return penggunaKeKlien_(ubahBaris_(SHEETS.PENGGUNA, String(u.ID), { Status: st }));
    });
  });
}
function daftarPeriode(token) {
  return respon_(() => {
    cekSesi_(token, ['Admin']);
    const hasil = [];
    for (let b = 1; b <= 12; b++) {
      const r = bacaTabel_(SHEETS.PERIODE, false).find(x => Number(x.Tahun) === TAHUN_AKTIF && Number(x.Bulan) === b);
      hasil.push({ bulan: b, status: r ? String(r.Status) : 'Terbuka' });
    }
    return hasil;
  });
}
function ubahPeriode(token, bulan, status) {
  return respon_(() => {
    cekSesi_(token, ['Admin']);
    const b = bulanValid_(bulan), st = pilihValid_(status, 'Status', ['Terbuka', 'Terkunci']);
    return denganKunci_(() => {
      const r = bacaTabel_(SHEETS.PERIODE, false).find(x => Number(x.Tahun) === TAHUN_AKTIF && Number(x.Bulan) === b);
      if (r) ubahBaris_(SHEETS.PERIODE, String(r.ID), { Status: st });
      else tambahBaris_(SHEETS.PERIODE, { Tahun: TAHUN_AKTIF, Bulan: b, Status: st });
      return { bulan: b, status: st };
    });
  });
}
// ===== AKHIR BLOK: M6_PENGATURAN =====

// ===== BLOK: M7_PROGRAM =====
function daftarProgram(token, klaster, bulan) {
  return respon_(() => {
    const sesi = cekSesi_(token, SEMUA), L = lingkup_(sesi), b = bulanValid_(bulan), kl = sel_(klaster);
    const tree = bangunTree_(muatHitung_(L), [b]), tugas = petaTugas_();
    const k = tree.klaster.find(x => x.klaster === kl);
    if (!k) return { klaster: kl, nilai: null, kat: '-', pj: '', program: [] };
    const pj = (tugas.pj[kl] || []).join(', ');
    return { klaster: kl, nilai: k.nilai, kat: k.kat, pj: pj,
      program: k.subs.map(s => ({ kode: s.kode, nama: s.nama, koordinator: (tugas.koor[s.kode] || []).join(', '), pj: pj,
        jumlahIndikator: s.subsubs.reduce((n, x) => n + x.indikator.length, s.langsung.length), nilai: s.nilai, kat: s.kat })) };
  });
}
function detailProgram(token, kodeSub, bulan) { return respon_(() => detailProgram_(token, kodeSub, bulan)); }
function detailProgram_(token, kodeSub, bulan) {
  return (() => {
    const p = programSesi_(token, kodeSub), b = bulanValid_(bulan), tugas = petaTugas_();
    const sub = bangunTree_(muatHitung_(p.L), [b]).klaster.find(k => k.klaster === p.klaster).subs.find(s => s.kode === p.kode);
    const ini = r => String(r.KodeSubKlaster) === p.kode && Number(r.Tahun) === TAHUN_AKTIF;
    const semuaM = bacaTabel_(SHEETS.MASALAH, false).filter(ini);
    const masalah = semuaM.filter(r => Number(r.Bulan) === b), idM = {}, adaM = {}, teksM = {};
    masalah.forEach(r => { idM[String(r.ID)] = 1; if (r.IDIndikator) adaM[String(r.IDIndikator)] = 1; });
    semuaM.forEach(r => { teksM[String(r.ID)] = { bulan: Number(r.Bulan), masalah: String(r.Masalah) }; });
    const rtl = bacaTabel_(SHEETS.RTL, false).filter(r => idM[String(r.IDMasalah)] || (teksM[String(r.IDMasalah)] && teksM[String(r.IDMasalah)].bulan < b && String(r.Status) !== 'Selesai'))
      .map(r => Object.assign({}, r, { ingatkan: !idM[String(r.IDMasalah)], masalahTeks: teksM[String(r.IDMasalah)].masalah }));
    const flat = [].concat(sub.langsung, ...sub.subsubs.map(x => x.indikator));
    let terkunci = false;
    try { cekKunci_(p.sesi, b); } catch (e) { terkunci = true; }
    return { klaster: p.klaster, kode: p.kode, nama: p.nama, koordinator: (tugas.koor[p.kode] || []).join(', '), pj: (tugas.pj[p.klaster] || []).join(', '),
      nilai: sub.nilai, kat: sub.kat, subsubs: sub.subsubs, langsung: sub.langsung, terkunci: terkunci,
      ruk: bacaTabel_(SHEETS.RUK, false).filter(ini), rpkt: bacaTabel_(SHEETS.RPKT, false).filter(ini),
      rpkb: bacaTabel_(SHEETS.RPKB, false).filter(r => ini(r) && Number(r.Bulan) === b), masalah: masalah, rtl: rtl,
      calon: flat.filter(r => r.hasil !== null && r.hasil < 80 && !adaM[r.id]).map(r => ({ id: r.id, nama: r.nama, hasil: r.hasil, kat: r.kat })) };
  })();
}
function detailBanyak(token, kodes, bulan) {
  return respon_(() => {
    const sesi = cekSesi_(token, SEMUA);
    batasiLaju_('detailbanyak_' + sesi.id, 12, 60);
    if (!Array.isArray(kodes) || !kodes.length || kodes.length > 8) throw new Error('Pilih 1 sampai 8 program per permintaan.');
    const b = bulanValid_(bulan);
    return kodes.map(k => detailProgram_(token, sel_(k), b));
  });
}
const PROG_ = { RUK: SHEETS.RUK, RPKT: SHEETS.RPKT, RPKB: SHEETS.RPKB, MASALAH: SHEETS.MASALAH, RTL: SHEETS.RTL };
// Menentukan program (dan hak aksesnya) dari data lama; RTL mengikuti program masalah induknya.
function konteks_(token, jenis, d) {
  const cfg = PROG_[jenis];
  const lama = d.ID ? bacaTabel_(cfg, false).find(x => String(x.ID) === sel_(d.ID)) : null;
  if (d.ID && !lama) throw new Error('Data tidak ditemukan. Muat ulang halaman.');
  let kode = d.KodeSubKlaster, induk = null;
  if (jenis === 'RTL') {
    induk = bacaTabel_(SHEETS.MASALAH, false).find(x => String(x.ID) === sel_(lama ? lama.IDMasalah : d.IDMasalah));
    if (!induk) throw new Error('Masalah tidak ditemukan.');
    kode = induk.KodeSubKlaster;
  } else if (lama) kode = lama.KodeSubKlaster;
  return { p: programSesi_(token, kode), cfg: cfg, lama: lama, induk: induk };
}
function pegawaiValid_(id, nama, wajib) {
  const s = sel_(id);
  if (!s) { if (wajib) throw new Error(nama + ' wajib dipilih dari Data Pegawai.'); return ''; }
  if (!bacaTabel_(SHEETS.PEGAWAI, true).some(x => String(x.ID) === s && String(x.Status || 'Aktif') === 'Aktif')) throw new Error(nama + ' tidak valid.');
  return s;
}
function bulanList_(v) {
  const a = sel_(v) ? sel_(v).split(',').map(x => Number(x)) : [];
  a.forEach(x => { if (!Number.isInteger(x) || x < 1 || x > 12) throw new Error('Bulan pelaksanaan tidak valid.'); });
  return a.filter((x, i) => a.indexOf(x) === i).sort((x, y) => x - y).join(',');
}
const PUNYA_ = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
// Rincian anggaran: daftar baris {u: uraian, v1,s1,v2,s2,v3,s3: jumlah dan satuan, t: harga satuan}. Total dihitung di server.
function rincianValid_(v) {
  let arr = v;
  if (typeof v === 'string') { try { arr = v ? JSON.parse(v) : []; } catch (e) { throw new Error('Rincian anggaran tidak valid.'); } }
  if (arr === null || arr === undefined || arr === '') arr = [];
  if (!Array.isArray(arr) || arr.length > 30) throw new Error('Rincian anggaran maksimal 30 baris.');
  let total = 0;
  const baris = arr.map((b, n) => {
    b = b || {};
    const u = teksValid_(b.u, 'Uraian rincian baris ' + (n + 1), 150, true);
    const x = { u: u };
    let kali = 1;
    ['1', '2', '3'].forEach(i => {
      const jml = angkaValid_(b['v' + i], 'Jumlah baris ' + (n + 1), 0, 1e9, false);
      x['v' + i] = jml === '' ? '' : jml;
      x['s' + i] = teksValid_(b['s' + i], 'Satuan baris ' + (n + 1), 30, false);
      if (jml !== '') kali *= jml;
    });
    const t = angkaValid_(b.t, 'Harga satuan baris ' + (n + 1), 0, 1e12, true);
    x.t = t;
    total += kali * t;
    return x;
  });
  return { json: baris.length ? JSON.stringify(baris) : '', total: Math.round(total), ada: baris.length > 0 };
}
// Kolom tambahan RUK dan RPK Tahunan (format dokumen). Hanya kolom yang dikirim yang ditulis, agar data lama tidak terhapus.
function kolomTambahan_(d, lama, jenis) {
  const o = {}, kolomAnggaran = jenis === 'RUK' ? 'AnggaranUsulan' : 'Anggaran';
  const teks = [['JenisUpaya', 'Jenis upaya', 200], ['TargetKegiatan', 'Target', 500], ['PJTeks', 'Penanggung jawab', 200], ['KebutuhanSumberDaya', 'Kebutuhan sumber daya', 800],
    ['SumberAnggaran', 'Sumber anggaran', 150], ['LintasSektor', 'Lintas sektor', 300], ['IndikatorOutput', 'Indikator output', 500], ['IndikatorOutcome', 'Indikator outcome', 500]];
  if (jenis === 'RPKT') teks.push(['Tujuan', 'Tujuan', 500], ['Sasaran', 'Sasaran', 500], ['WaktuTeks', 'Waktu', 200]);
  teks.forEach(t => { if (PUNYA_(d, t[0])) o[t[0]] = teksValid_(d[t[0]], t[1], t[2], false); });
  if (PUNYA_(d, 'RincianAnggaran')) {
    const r = rincianValid_(d.RincianAnggaran);
    o.RincianAnggaran = r.json;
    if (r.ada) o[kolomAnggaran] = r.total;
    else if (PUNYA_(d, kolomAnggaran) && sel_(d[kolomAnggaran]) !== '') o[kolomAnggaran] = angkaValid_(d[kolomAnggaran], 'Anggaran', 0, 1e13, false);
    else if (!lama) o[kolomAnggaran] = 0;
  } else if (PUNYA_(d, kolomAnggaran) && sel_(d[kolomAnggaran]) !== '') o[kolomAnggaran] = angkaValid_(d[kolomAnggaran], 'Anggaran', 0, 1e13, false);
  else if (!lama) o[kolomAnggaran] = 0;
  if (PUNYA_(d, 'Volume')) { o.Volume = angkaValid_(d.Volume, 'Volume', 0, 1e9, false); }
  if (PUNYA_(d, 'Satuan')) { o.Satuan = teksValid_(d.Satuan, 'Satuan', 50, false); }
  return o;
}
function simpanProgram_(token, jenis, d) {
  d = d || {};
  const k = konteks_(token, jenis, d), p = k.p, lama = k.lama, sesi = p.sesi;
  batasiLaju_('tulis_' + sesi.id, 60, 60);
  let bulan = null;
  if (jenis === 'RPKB' || jenis === 'MASALAH') bulan = lama ? Number(lama.Bulan) : bulanValid_(d.Bulan);
  if (jenis === 'RTL') bulan = bulanValid_(d.Bulan);
  if (bulan) cekKunci_(sesi, bulan);
  const thn = () => angkaValid_(d.Tahun || TAHUN_AKTIF, 'Tahun', 2024, 2100, true);
  const keg = () => teksValid_(d.NamaKegiatan, 'Kegiatan', 200, true);
  let data;
  if (jenis === 'RUK') {
    data = Object.assign({ Tahun: thn(), NamaKegiatan: keg(), Tujuan: teksValid_(d.Tujuan, 'Tujuan', 500, false), Sasaran: teksValid_(d.Sasaran, 'Sasaran', 500, false) }, kolomTambahan_(d, lama, 'RUK'));
  } else if (jenis === 'RPKT') {
    data = Object.assign({ Tahun: thn(), NamaKegiatan: keg(), BulanPelaksanaan: bulanList_(d.BulanPelaksanaan),
      PenanggungJawabKegiatan: pegawaiValid_(d.PenanggungJawabKegiatan, 'Penanggung jawab', false) }, kolomTambahan_(d, lama, 'RPKT'));
  } else if (jenis === 'RPKB') {
    data = { NamaKegiatan: keg(), TanggalRencana: tglValid_(d.TanggalRencana, 'Tanggal rencana', false), VolumeRencana: angkaValid_(d.VolumeRencana, 'Volume rencana', 0, 1e9, false),
      VolumeRealisasi: angkaValid_(d.VolumeRealisasi, 'Volume realisasi', 0, 1e9, false), Status: pilihValid_(d.Status || 'Direncanakan', 'Status', ['Direncanakan', 'Terlaksana', 'Tidak Terlaksana']),
      Keterangan: teksValid_(d.Keterangan, 'Keterangan', 300, false) };
  } else if (jenis === 'MASALAH') {
    const idi = sel_(d.IDIndikator);
    if (idi && !bacaTabel_(SHEETS.INDIKATOR, true).some(i => String(i.ID) === idi && String(i.KodeSubKlaster) === p.kode)) throw new Error('Indikator tidak termasuk program ini.');
    data = { IDIndikator: idi, Masalah: teksValid_(d.Masalah, 'Masalah', 1000, true), Penyebab: teksValid_(d.Penyebab, 'Penyebab', 1000, false),
      Prioritas: pilihValid_(d.Prioritas || 'Sedang', 'Prioritas', ['Tinggi', 'Sedang', 'Rendah']) };
  } else {
    data = { RencanaTindakLanjut: teksValid_(d.RencanaTindakLanjut, 'Rencana tindak lanjut', 1000, true), PenanggungJawabRTL: pegawaiValid_(d.PenanggungJawabRTL, 'Penanggung jawab', true),
      BatasWaktu: tglValid_(d.BatasWaktu, 'Batas waktu', false), Status: pilihValid_(d.Status || 'Belum', 'Status', ['Belum', 'Proses', 'Selesai']),
      Keterangan: teksValid_(d.Keterangan, 'Keterangan', 500, false) };
  }
  if (lama) return ubahBaris_(k.cfg, d.ID, data);
  const baru = Object.assign({}, data, jenis === 'RTL' ? { IDMasalah: k.induk.ID } : { Klaster: p.klaster, KodeSubKlaster: p.kode }, { DiinputOleh: sesi.id });
  if (jenis === 'RPKB' || jenis === 'MASALAH') { baru.Tahun = TAHUN_AKTIF; baru.Bulan = bulan; }
  return tambahBaris_(k.cfg, baru);
}
function hapusProgram_(token, jenis, id, bulan) {
  const k = konteks_(token, jenis, { ID: id }), sesi = k.p.sesi;
  if (jenis === 'RPKB' || jenis === 'MASALAH') cekKunci_(sesi, k.lama.Bulan);
  if (jenis === 'RTL') cekKunci_(sesi, bulanValid_(bulan));
  if (jenis === 'RUK' && bacaTabel_(SHEETS.RPKT, false).some(x => String(x.IDRUK) === String(id))) throw new Error('RUK sudah dijadikan RPK Tahunan. Hapus RPK Tahunan-nya dahulu.');
  if (jenis === 'RPKT' && bacaTabel_(SHEETS.RPKB, false).some(x => String(x.IDRPKTahunan) === String(id))) throw new Error('RPK Tahunan sudah dipakai di RPK Bulanan. Hapus RPK Bulanan-nya dahulu.');
  if (jenis === 'MASALAH') {
    const n = bacaTabel_(SHEETS.RTL, false).filter(x => String(x.IDMasalah) === String(id)).length;
    if (n) throw new Error('Masalah masih punya ' + n + ' RTL. Hapus RTL-nya dahulu.');
  }
  hapusBaris_(k.cfg, id);
  return true;
}
function simpanRUK(token, d) { return respon_(() => simpanProgram_(token, 'RUK', d)); }
function hapusRUK(token, id) { return respon_(() => hapusProgram_(token, 'RUK', id)); }
function simpanRPKT(token, d) { return respon_(() => simpanProgram_(token, 'RPKT', d)); }
function hapusRPKT(token, id) { return respon_(() => hapusProgram_(token, 'RPKT', id)); }
function simpanRPKB(token, d) { return respon_(() => simpanProgram_(token, 'RPKB', d)); }
function hapusRPKB(token, id) { return respon_(() => hapusProgram_(token, 'RPKB', id)); }
function simpanMasalah(token, d) { return respon_(() => simpanProgram_(token, 'MASALAH', d)); }
function hapusMasalah(token, id) { return respon_(() => hapusProgram_(token, 'MASALAH', id)); }
function simpanRTL(token, d) { return respon_(() => simpanProgram_(token, 'RTL', d)); }
function hapusRTL(token, id, bulan) { return respon_(() => hapusProgram_(token, 'RTL', id, bulan)); }
function jadikanRPK(token, id) {
  return respon_(() => {
    const k = konteks_(token, 'RUK', { ID: id }), r = k.lama;
    return denganKunci_(() => {
      if (bacaTabel_(SHEETS.RPKT, false).some(x => String(x.IDRUK) === String(r.ID))) throw new Error('RUK ini sudah dijadikan RPK Tahunan.');
      return tambahBaris_(SHEETS.RPKT, { Tahun: r.Tahun, Klaster: r.Klaster, KodeSubKlaster: r.KodeSubKlaster, IDRUK: r.ID, NamaKegiatan: r.NamaKegiatan,
        BulanPelaksanaan: '', Volume: r.Volume, Satuan: r.Satuan, Anggaran: r.AnggaranUsulan, PenanggungJawabKegiatan: '', DiinputOleh: k.p.sesi.id,
        Tujuan: r.Tujuan, Sasaran: r.Sasaran, JenisUpaya: r.JenisUpaya, TargetKegiatan: r.TargetKegiatan, PJTeks: r.PJTeks, KebutuhanSumberDaya: r.KebutuhanSumberDaya,
        RincianAnggaran: r.RincianAnggaran, SumberAnggaran: r.SumberAnggaran, LintasSektor: r.LintasSektor, IndikatorOutput: r.IndikatorOutput, IndikatorOutcome: r.IndikatorOutcome });
    });
  });
}
function buatRPKBulanan(token, idRPKT, bulan) {
  return respon_(() => {
    const b = bulanValid_(bulan), k = konteks_(token, 'RPKT', { ID: idRPKT }), r = k.lama;
    cekKunci_(k.p.sesi, b);
    return denganKunci_(() => {
      if (bacaTabel_(SHEETS.RPKB, false).some(x => String(x.IDRPKTahunan) === String(r.ID) && Number(x.Bulan) === b && Number(x.Tahun) === TAHUN_AKTIF)) throw new Error('Kegiatan ini sudah ada di RPK Bulanan bulan tersebut.');
      const n = Math.max(1, sel_(r.BulanPelaksanaan).split(',').filter(x => x).length);
      return tambahBaris_(SHEETS.RPKB, { Tahun: TAHUN_AKTIF, Bulan: b, Klaster: r.Klaster, KodeSubKlaster: r.KodeSubKlaster, IDRPKTahunan: r.ID, NamaKegiatan: r.NamaKegiatan,
        TanggalRencana: '', VolumeRencana: bulat2_(Number(r.Volume || 0) / n), VolumeRealisasi: '', Status: 'Direncanakan', Keterangan: '', DiinputOleh: k.p.sesi.id });
    });
  });
}
// ===== AKHIR BLOK: M7_PROGRAM =====

// ===== BLOK: M8_REKAP =====
function rekapProgram(token, jenis, nilai) {
  return respon_(() => {
    const sesi = cekSesi_(token, SEMUA), L = lingkup_(sesi), bl = periodeBulan_(jenis, nilai);
    const tree = bangunTree_(muatHitung_(L), bl), tugas = petaTugas_(), peg = petaPegawai_(), prog = {};
    tree.klaster.forEach(k => k.subs.forEach(s => { prog[s.kode] = { klaster: k.klaster, sub: s }; }));
    const dalam = r => !!prog[String(r.KodeSubKlaster)] && Number(r.Tahun) === TAHUN_AKTIF;
    const nm = r => prog[String(r.KodeSubKlaster)].sub.nama;
    const ruk = bacaTabel_(SHEETS.RUK, false).filter(dalam).map(r => Object.assign({}, r, { NamaProgram: nm(r) }));
    const rpkt = bacaTabel_(SHEETS.RPKT, false).filter(dalam).map(r => Object.assign({}, r, { NamaProgram: nm(r), NamaPJ: peg[String(r.PenanggungJawabKegiatan)] || '' }));
    const rpkb = bacaTabel_(SHEETS.RPKB, false).filter(r => dalam(r) && bl.indexOf(Number(r.Bulan)) >= 0);
    const mas = bacaTabel_(SHEETS.MASALAH, false).filter(r => dalam(r) && bl.indexOf(Number(r.Bulan)) >= 0);
    const mk = {};
    mas.forEach(r => { mk[String(r.ID)] = String(r.KodeSubKlaster); });
    const rtl = bacaTabel_(SHEETS.RTL, false).filter(r => mk[String(r.IDMasalah)]);
    const hit = (arr, kode) => arr.filter(r => String(r.KodeSubKlaster) === kode);
    const program = Object.keys(prog).sort(urutKode_).map(kode => {
      const s = prog[kode].sub, kl = prog[kode].klaster, fl = tree.flat.filter(r => r.kodeSub === kode && r.ada);
      const nr = hit(ruk, kode).length, nt = hit(rpkt, kode).length, pb = hit(rpkb, kode), tr = pb.filter(r => r.Status === 'Terlaksana').length;
      const rt = rtl.filter(r => mk[String(r.IDMasalah)] === kode), rs = rt.filter(r => r.Status === 'Selesai').length;
      const terisi = fl.filter(r => r.terisi).length, kurang = [];
      if (!nr) kurang.push('RUK belum diisi');
      if (!nt) kurang.push('RPK Tahunan belum diisi');
      if (!pb.length) kurang.push('RPK Bulanan belum diisi');
      if (terisi < fl.length) kurang.push('Capaian belum lengkap');
      const inti = kurang.length;
      if (rt.length > rs) kurang.push('RTL belum selesai');
      return { kode: kode, klaster: kl, nama: s.nama, koordinator: (tugas.koor[kode] || []).join(', '), pj: (tugas.pj[kl] || []).join(', '),
        nilai: s.nilai, kat: s.kat, ruk: nr, rpkt: nt, rpkb: pb.length, rpkbTerlaksana: tr, persen: pb.length ? bulat2_(tr / pb.length * 100) : null,
        masalah: mas.filter(r => String(r.KodeSubKlaster) === kode).length, rtlSelesai: rs, rtlTotal: rt.length, terisi: terisi, total: fl.length, kurang: kurang,
        status: (!nr && !nt && !pb.length && !terisi) ? 'merah' : inti === 0 ? 'hijau' : 'kuning' };
    });
    return { ruk: ruk, rpkt: rpkt, program: program, admin: L.admin, periode: bl };
  });
}
// ===== AKHIR BLOK: M8_REKAP =====

// ===== BLOK: M9_KOP =====
const KOP_MAKS_GAMBAR = 175000, KOP_POTONG = 45000, KOP_MAKS_PROFIL = 10;
function gambarKop_(r) { return [r.Gambar1, r.Gambar2, r.Gambar3, r.Gambar4].map(x => String(x || '')).join(''); }
function kopKeKlien_(r, denganGambar) {
  const g = gambarKop_(r);
  const o = { ID: String(r.ID), NamaKop: String(r.NamaKop), Mode: String(r.Mode || 'Teks'), Baris1: String(r.Baris1 || ''), Baris2: String(r.Baris2 || ''), Baris3: String(r.Baris3 || ''),
    NamaUnit: String(r.NamaUnit || ''), Alamat: String(r.Alamat || ''), Kontak: String(r.Kontak || ''),
    TTDTempat: String(r.TTDTempat || ''), TTD1Jabatan: String(r.TTD1Jabatan || ''), TTD1Nama: String(r.TTD1Nama || ''), TTD1NIP: String(r.TTD1NIP || ''),
    TTD2Jabatan: String(r.TTD2Jabatan || ''), TTD2Nama: String(r.TTD2Nama || ''), TTD2NIP: String(r.TTD2NIP || ''), Utama: String(r.Utama) === 'Ya', AdaGambar: !!g };
  if (denganGambar) o.Gambar = g;
  return o;
}
function daftarKop(token) {
  return respon_(() => {
    cekSesi_(token, SEMUA);
    return bacaTabel_(SHEETS.KOP, false).map(r => kopKeKlien_(r, false));
  });
}
function ambilKop(token, id) {
  return respon_(() => {
    const sesi = cekSesi_(token, SEMUA);
    batasiLaju_('kopbaca_' + sesi.id, 60, 60);
    const r = bacaTabel_(SHEETS.KOP, false).find(x => String(x.ID) === sel_(id));
    if (!r) throw new Error('KOP tidak ditemukan. Muat ulang halaman.');
    return kopKeKlien_(r, true);
  });
}
function simpanKop(token, d) {
  return respon_(() => {
    const sesi = cekSesi_(token, ['Admin']);
    batasiLaju_('kop_' + sesi.id, 20, 60);
    d = d || {};
    const mode = pilihValid_(d.Mode, 'Jenis KOP', ['Teks', 'Gambar']);
    const data = { NamaKop: teksValid_(d.NamaKop, 'Nama KOP', 60, true), Mode: mode, Baris1: teksValid_(d.Baris1, 'Baris 1', 100, false), Baris2: teksValid_(d.Baris2, 'Baris 2', 100, false),
      Baris3: teksValid_(d.Baris3, 'Baris 3', 100, false), NamaUnit: teksValid_(d.NamaUnit, 'Nama unit', 100, false), Alamat: teksValid_(d.Alamat, 'Alamat', 200, false), Kontak: teksValid_(d.Kontak, 'Telepon dan email', 150, false),
      TTDTempat: teksValid_(d.TTDTempat, 'Kota atau tempat', 60, false), TTD1Jabatan: teksValid_(d.TTD1Jabatan, 'Jabatan penandatangan kiri', 100, false), TTD1Nama: teksValid_(d.TTD1Nama, 'Nama penandatangan kiri', 100, false),
      TTD1NIP: teksValid_(d.TTD1NIP, 'NIP penandatangan kiri', 40, false), TTD2Jabatan: teksValid_(d.TTD2Jabatan, 'Jabatan penandatangan kanan', 100, false),
      TTD2Nama: teksValid_(d.TTD2Nama, 'Nama penandatangan kanan', 100, false), TTD2NIP: teksValid_(d.TTD2NIP, 'NIP penandatangan kanan', 40, false) };
    if (mode === 'Teks' && !data.NamaUnit) throw new Error('Nama unit wajib diisi pada KOP jenis teks.');
    return denganKunci_(() => {
      const semua = bacaTabel_(SHEETS.KOP, false), id = sel_(d.ID);
      const lama = id ? semua.find(x => String(x.ID) === id) : null;
      if (id && !lama) throw new Error('KOP tidak ditemukan. Muat ulang halaman.');
      if (semua.some(x => String(x.ID) !== id && norm_(x.NamaKop) === norm_(data.NamaKop))) throw new Error('Nama KOP sudah dipakai. Gunakan nama lain.');
      if (!lama && semua.length >= KOP_MAKS_PROFIL) throw new Error('Maksimal ' + KOP_MAKS_PROFIL + ' KOP. Hapus KOP yang tidak dipakai.');
      let gambar = lama ? gambarKop_(lama) : '';
      if (d.Gambar !== undefined && d.Gambar !== null) {
        gambar = String(d.Gambar);
        if (gambar && (gambar.length > KOP_MAKS_GAMBAR || !/^data:image\/(png|jpeg);base64,[A-Za-z0-9+\/]+=*$/.test(gambar))) throw new Error('Gambar tidak valid atau terlalu besar. Gunakan PNG atau JPG yang lebih kecil.');
      }
      if (mode === 'Gambar' && !gambar) throw new Error('Gambar KOP wajib diunggah.');
      for (let i = 1; i <= 4; i++) data['Gambar' + i] = gambar.slice((i - 1) * KOP_POTONG, i * KOP_POTONG);
      if (lama) return kopKeKlien_(ubahBaris_(SHEETS.KOP, id, data), false);
      data.Utama = semua.length ? '' : 'Ya';
      return kopKeKlien_(tambahBaris_(SHEETS.KOP, data), false);
    });
  });
}
function jadikanKopUtama(token, id) {
  return respon_(() => {
    const sesi = cekSesi_(token, ['Admin']);
    batasiLaju_('kop_' + sesi.id, 20, 60);
    return denganKunci_(() => {
      const semua = bacaTabel_(SHEETS.KOP, false);
      if (!semua.some(x => String(x.ID) === sel_(id))) throw new Error('KOP tidak ditemukan. Muat ulang halaman.');
      semua.forEach(x => {
        const mau = String(x.ID) === sel_(id) ? 'Ya' : '';
        if (String(x.Utama || '') !== mau) ubahBaris_(SHEETS.KOP, String(x.ID), { Utama: mau });
      });
      return true;
    });
  });
}
function hapusKop(token, id) {
  return respon_(() => {
    const sesi = cekSesi_(token, ['Admin']);
    batasiLaju_('kop_' + sesi.id, 20, 60);
    return denganKunci_(() => {
      const semua = bacaTabel_(SHEETS.KOP, false), k = semua.find(x => String(x.ID) === sel_(id));
      if (!k) throw new Error('KOP tidak ditemukan. Muat ulang halaman.');
      hapusBaris_(SHEETS.KOP, String(k.ID));
      const sisa = semua.filter(x => String(x.ID) !== String(k.ID));
      if (String(k.Utama) === 'Ya' && sisa.length) ubahBaris_(SHEETS.KOP, String(sisa[0].ID), { Utama: 'Ya' });
      return true;
    });
  });
}
// ===== AKHIR BLOK: M9_KOP =====

// ===== BLOK: M10_GRAFIK_TTD =====
function trenKinerja(token) {
  return respon_(() => {
    const sesi = cekSesi_(token, SEMUA), L = lingkup_(sesi);
    batasiLaju_('tren_' + sesi.id, 20, 60);
    const ctx = muatHitung_(L), seri = {}, urut = [], akhir = [];
    const taruh = (kunci, info, b, v) => {
      if (!seri[kunci]) { seri[kunci] = Object.assign({ nilai: [null, null, null, null, null, null, null, null, null, null, null, null] }, info); urut.push(kunci); }
      seri[kunci].nilai[b - 1] = v;
    };
    for (let b = 1; b <= 12; b++) {
      const t = bangunTree_(ctx, [b]);
      akhir.push(t.akhir);
      t.klaster.forEach(k => {
        taruh('K' + k.klaster, { tingkat: 'klaster', kode: k.klaster, nama: '', klaster: k.klaster, sub: '' }, b, k.nilai);
        k.subs.forEach(s => {
          taruh('S' + s.kode, { tingkat: 'sub', kode: s.kode, nama: s.nama, klaster: k.klaster, sub: '' }, b, s.nilai);
          s.subsubs.forEach(x => taruh('SS' + x.kode, { tingkat: 'subsub', kode: x.kode, nama: x.nama, klaster: k.klaster, sub: s.kode }, b, x.nilai));
        });
      });
    }
    return { akhir: L.admin ? akhir : null, seri: urut.map(k => seri[k]) };
  });
}
// Mengembalikan nama dan NIP PJ Klaster dan Koordinator untuk program yang boleh diakses pemanggil, dipakai hanya untuk blok tanda tangan dokumen cetak.
function penandatanganProgram(token, kodes) {
  return respon_(() => {
    const sesi = cekSesi_(token, SEMUA);
    batasiLaju_('ttd_' + sesi.id, 20, 60);
    if (!Array.isArray(kodes) || !kodes.length || kodes.length > 60) throw new Error('Pilih 1 sampai 60 program.');
    const peg = {};
    bacaTabel_(SHEETS.PEGAWAI, true).forEach(p => { if (String(p.Status || 'Aktif') === 'Aktif') peg[String(p.ID)] = { nama: String(p.NamaLengkap), nip: String(p.NIP || '') }; });
    const tgs = bacaTabel_(SHEETS.PENUGASAN, true).filter(t => String(t.Status || 'Aktif') === 'Aktif' && peg[String(t.IDPegawai)]);
    const hasil = {};
    kodes.forEach(k => {
      const p = programSesi_(token, k);
      hasil[p.kode] = {
        pj: tgs.filter(t => t.Jenis === 'PJ Klaster' && String(t.Klaster) === p.klaster).map(t => peg[String(t.IDPegawai)]),
        koor: tgs.filter(t => t.Jenis !== 'PJ Klaster' && String(t.KodeSubKlaster) === p.kode).map(t => peg[String(t.IDPegawai)])
      };
    });
    return hasil;
  });
}
// ===== AKHIR BLOK: M10_GRAFIK_TTD =====

// ===== BLOK: UJI =====
function isiDataContoh() {
  cekPemilik_();
  const isi = (cfg, baris) => bacaTabel_(cfg, false).length === 0 ? tulisBanyak_(cfg, null, baris, []) : bacaTabel_(cfg, false);
  const peg = isi(SHEETS.PEGAWAI, [
    { NIP: '198501012010011001', NamaLengkap: 'Siti Aminah, S.Kep', Jabatan: TANDA, Status: 'Aktif' },
    { NIP: '198803152012012002', NamaLengkap: 'Budi Santoso, S.KM', Jabatan: TANDA, Status: 'Aktif' },
    { NIP: '199002202015012003', NamaLengkap: 'Dewi Lestari, Amd.Keb', Jabatan: TANDA, Status: 'Aktif' },
    { NIP: '198206102008011004', NamaLengkap: 'Agus Prasetyo, Apt', Jabatan: TANDA, Status: 'Aktif' }]);
  const pid = i => String(peg[i % peg.length].ID);
  const mk = (kl, ks, ns, kss, nss, keg, ind, arah, t, sat, tot) => ({ Klaster: kl, KodeSubKlaster: ks, NamaSubKlaster: ns, KodeSubSubKlaster: kss, NamaSubSubKlaster: nss,
    NamaKegiatan: keg, NamaIndikator: ind, DefinisiOperasional: '', CaraPenghitungan: '', Arah: arah, TargetTahun: t, SatuanSasaran: sat, TotalSasaran: tot, SumberData: TANDA, Status: 'Aktif' });
  const ind = isi(SHEETS.INDIKATOR, [
    mk('1', '1.1', 'Manajemen Inti Puskesmas', '', '', 'Perencanaan', 'Mini lokakarya bulanan terlaksana', ARAH[0], 1, 'kegiatan', 12),
    mk('1', '1.1', 'Manajemen Inti Puskesmas', '', '', 'Pelaporan', 'Laporan bulanan tepat waktu', ARAH[0], 1, 'laporan', 12),
    mk('2', '2.2', 'Kesehatan Ibu dan Anak', '2.2.1', 'Ibu Hamil', 'Pelayanan ANC', 'Ibu hamil mendapat ANC sesuai standar', ARAH[0], 0.85, 'bumil', 240),
    mk('2', '2.2', 'Kesehatan Ibu dan Anak', '2.2.2', 'Balita', 'Pemantauan tumbuh kembang', 'Balita ditimbang setiap bulan', ARAH[0], 0.9, 'balita', 1200),
    mk('2', '2.3', 'Kefarmasian', '', '', 'Penggunaan obat rasional', 'Peresepan antibiotik pada ISPA non-pneumonia', ARAH[1], 0.2, 'resep', 600),
    mk('3', '3.1', 'Kesehatan Lingkungan', '', '', 'Inspeksi sanitasi', 'Sarana air minum diinspeksi', ARAH[0], 0.8, 'sarana', 120)]
    .map((r, i) => Object.assign(r, { Urutan: i + 1 })));
  isi(SHEETS.PENUGASAN, [
    { NamaPenugasan: 'PJ Klaster 1 ' + TANDA, Jenis: 'PJ Klaster', Klaster: '1', KodeSubKlaster: '', IDPegawai: pid(0), Status: 'Aktif' },
    { NamaPenugasan: 'Koordinator Kesehatan Ibu dan Anak ' + TANDA, Jenis: 'Koordinator Pelayanan', Klaster: '2', KodeSubKlaster: '2.2', IDPegawai: pid(2), Status: 'Aktif' }]);
  isi(SHEETS.CAPAIAN, [].concat(...[1, 2].map(b => ind.map((r, i) => {
    const t = Number(r.TargetTahun) * Number(r.TotalSasaran) / 12;
    return { IDIndikator: String(r.ID), Tahun: TAHUN_AKTIF, Bulan: b, CapaianAbsolut: bulat2_(t * (r.Arah === ARAH[1] ? 1.3 : 0.7 + 0.1 * (i % 4))), Keterangan: TANDA, DiinputOleh: pid(0), DiubahPada: new Date() };
  }))));
  const ruk = isi(SHEETS.RUK, [
    { Tahun: TAHUN_AKTIF, Klaster: '2', KodeSubKlaster: '2.2', NamaKegiatan: 'Kelas ibu hamil', Tujuan: TANDA, Sasaran: 'Ibu hamil', Volume: 12, Satuan: 'kali', AnggaranUsulan: 6000000, DiinputOleh: pid(2) },
    { Tahun: TAHUN_AKTIF, Klaster: '2', KodeSubKlaster: '2.2', NamaKegiatan: 'Penimbangan serentak balita', Tujuan: TANDA, Sasaran: 'Balita', Volume: 6, Satuan: 'kali', AnggaranUsulan: 4500000, DiinputOleh: pid(2) }]);
  const rpt = isi(SHEETS.RPKT, [
    { Tahun: TAHUN_AKTIF, Klaster: '2', KodeSubKlaster: '2.2', IDRUK: String(ruk[0].ID), NamaKegiatan: '[CONTOH] Kelas ibu hamil', BulanPelaksanaan: '1,2,3', Volume: 12, Satuan: 'kali', Anggaran: 6000000, PenanggungJawabKegiatan: pid(2), DiinputOleh: pid(2) },
    { Tahun: TAHUN_AKTIF, Klaster: '2', KodeSubKlaster: '2.2', IDRUK: '', NamaKegiatan: '[CONTOH] Penimbangan serentak balita', BulanPelaksanaan: '2,8', Volume: 2, Satuan: 'kali', Anggaran: 1500000, PenanggungJawabKegiatan: pid(1), DiinputOleh: pid(2) }]);
  isi(SHEETS.RPKB, [{ Tahun: TAHUN_AKTIF, Bulan: 1, Klaster: '2', KodeSubKlaster: '2.2', IDRPKTahunan: String(rpt[0].ID), NamaKegiatan: 'Kelas ibu hamil', TanggalRencana: TAHUN_AKTIF + '-01-20',
    VolumeRencana: 4, VolumeRealisasi: 3, Status: 'Terlaksana', Keterangan: TANDA, DiinputOleh: pid(2) }]);
  const msl = isi(SHEETS.MASALAH, [{ Tahun: TAHUN_AKTIF, Bulan: 1, Klaster: '2', KodeSubKlaster: '2.2', IDIndikator: String(ind[2].ID), Masalah: 'Kunjungan ANC K6 belum mencapai target',
    Penyebab: TANDA, Prioritas: 'Tinggi', DiinputOleh: pid(2) }]);
  isi(SHEETS.RTL, [{ IDMasalah: String(msl[0].ID), RencanaTindakLanjut: 'Kunjungan rumah bagi ibu hamil yang belum K6', PenanggungJawabRTL: pid(2), BatasWaktu: TAHUN_AKTIF + '-02-28',
    Status: 'Proses', Keterangan: TANDA, DiinputOleh: pid(2) }]);
  Logger.log('Data contoh terisi pada sheet yang masih kosong.');
}
function hapusDataContoh() {
  cekPemilik_();
  Object.keys(SHEETS).forEach(k => {
    const cfg = SHEETS[k];
    if (!cfg.tandai) return;
    const ids = bacaTabel_(cfg, false).filter(r => String(r[cfg.tandai]).indexOf(TANDA) >= 0).map(r => String(r.ID));
    if (ids.length) { tulisBanyak_(cfg, null, [], ids); Logger.log(cfg.nama + ': ' + ids.length + ' baris contoh dihapus.'); }
  });
}
function ujiSistem() {
  cekPemilik_();
  const log = [], sisa = [];
  const uji = (n, fn) => { try { log.push((fn() === false ? 'GAGAL: ' : 'LULUS: ') + n); } catch (e) { log.push('GAGAL: ' + n + ' → ' + e.message); } };
  const tambah = (cfg, d) => { const r = tambahBaris_(cfg, d); sisa.push([cfg, String(r.ID)]); return r; };
  const pw = buatPasswordAcak_();
  try {
    uji('Sheet dan header sesuai CONFIG', () => {
      Object.keys(SHEETS).forEach(k => {
        const sh = sheetDari_(SHEETS[k]), h = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
        const kurang = SHEETS[k].kolom.filter(c => h.indexOf(c) < 0);
        if (kurang.length) throw new Error(SHEETS[k].nama + ' kurang kolom ' + kurang.join(', '));
      });
    });
    const adm = tambah(SHEETS.PENGGUNA, { Username: 'uji_sistem_tmp', Password: hashPassword_(pw), NamaLengkap: 'Akun Uji', Role: 'Admin', Status: 'Aktif' });
    let tok = '';
    uji('Login akun uji', () => { const r = login('uji_sistem_tmp', pw); if (!r.ok) throw new Error(r.pesan); tok = r.data.token; });
    uji('Endpoint menolak token kosong', () => { const r = dashboard('', 1); return !r.ok && r.sesiHabis === true; });
    uji('validasiPassword_ menolak password lemah', () => {
      let n = 0;
      ['abcdefgh', '12345678'].forEach(x => { try { validasiPassword_(x, 'u'); } catch (e) { n++; } });
      return n === 2;
    });
    uji('Waktu hash', () => {
      const t = Date.now(); hashPassword_('Uji12345'); const ms = Date.now() - t;
      log.push('  info: satu hash ' + ms + ' ms' + (ms > 1500 ? ' (turunkan ITERASI_HASH)' : ms < 200 ? ' (boleh naikkan ITERASI_HASH)' : ''));
      return ms < 1500;
    });
    uji('Ganti password akun uji', () => {
      const baru = buatPasswordAcak_(), r = gantiPasswordSaya(tok, pw, baru);
      if (!r.ok) throw new Error(r.pesan);
      const l = login('uji_sistem_tmp', baru);
      if (!l.ok) throw new Error(l.pesan);
      tok = l.data.token;
    });
    uji('Formula injection tidak menjadi rumus', () => {
      const r = tambah(SHEETS.PEGAWAI, { NIP: 'UJI0001', NamaLengkap: '=1+1', Jabatan: TANDA, Status: 'Nonaktif' });
      ubahBaris_(SHEETS.PEGAWAI, r.ID, { Jabatan: TANDA + ' x' });
      const sh = sheetDari_(SHEETS.PEGAWAI), v = sh.getDataRange().getValues(), h = v[0].map(String);
      const i = v.findIndex((x, n) => n > 0 && String(x[0]) === String(r.ID));
      return sh.getRange(i + 1, h.indexOf('NamaLengkap') + 1).getFormula() === '';
    });
    uji('Lingkup data Koordinator Pelayanan', () => {
      const pg = tambah(SHEETS.PEGAWAI, { NIP: 'UJI0002', NamaLengkap: 'Uji Koordinator', Jabatan: TANDA, Status: 'Aktif' });
      const mk = (kl, ks) => tambah(SHEETS.INDIKATOR, { Urutan: 9990, Klaster: kl, KodeSubKlaster: ks, NamaSubKlaster: 'Uji ' + ks, KodeSubSubKlaster: '', NamaSubSubKlaster: '',
        NamaKegiatan: 'Uji', NamaIndikator: 'Indikator uji ' + ks, Arah: ARAH[0], TargetTahun: 1, SatuanSasaran: 'x', TotalSasaran: 12, SumberData: TANDA, Status: 'Aktif' });
      mk('1', '1.98'); mk('2', '2.98');
      tambah(SHEETS.PENUGASAN, { NamaPenugasan: 'Uji ' + TANDA, Jenis: 'Koordinator Pelayanan', Klaster: '1', KodeSubKlaster: '1.98', IDPegawai: pg.ID, Status: 'Aktif' });
      const l = loginPegawai('UJI0002');
      if (!l.ok) throw new Error(l.pesan);
      const t = l.data.token, dalam = daftarInput(t, '1', '1.98', '', 1), luar = daftarInput(t, '2', '2.98', '', 1);
      if (!dalam.ok || dalam.data.baris.length !== 1) throw new Error('Program sendiri tidak terbaca');
      if (luar.ok) throw new Error('Program di luar lingkup terbaca');
      if (detailProgram(t, '2.98', 1).ok) throw new Error('Detail program di luar lingkup terbaca');
      if (daftarPegawai(t).ok) throw new Error('Endpoint Admin terbuka untuk Koordinator');
      const d = dashboard(t, 1), r = rekapProgram(t, 'bulan', 1);
      if (!d.ok || !r.ok) throw new Error('Dashboard atau rekap gagal');
      return d.data.klaster.length === 0 && d.data.program.length === 1 && r.data.program.length === 1;
    });
    uji('Siklus tambah-baca-ubah-hapus tiap sheet data', () => {
      Object.keys(SHEETS).filter(k => k !== 'PENGGUNA').forEach(k => {
        const cfg = SHEETS[k], r = tambahBaris_(cfg, {});
        if (!bacaTabel_(cfg, false).some(x => String(x.ID) === String(r.ID))) throw new Error(cfg.nama + ': baris tidak terbaca');
        ubahBaris_(cfg, r.ID, { [cfg.kolom[2]]: 'uji' });
        hapusBaris_(cfg, r.ID);
      });
    });
    uji('Endpoint baca menu Admin', () => {
      [() => muatAwal(tok), () => dashboard(tok, 1), () => daftarIndikator(tok), () => laporanKinerja(tok, 'bulan', 1, ''), () => rekapProgram(tok, 'tahun', 1),
        () => daftarProgram(tok, '1', 1), () => daftarPegawai(tok), () => daftarPenugasan(tok), () => daftarAdmin(tok), () => daftarPeriode(tok), () => daftarKop(tok), () => trenKinerja(tok)]
        .forEach(f => { const r = f(); if (!r.ok) throw new Error(r.pesan); });
    });
    uji('KOP menolak gambar yang bukan PNG atau JPG', () => {
      const r = simpanKop(tok, { NamaKop: 'uji_kop', Mode: 'Gambar', Gambar: 'data:text/html;base64,AAAA' });
      return !r.ok;
    });
    uji('Akun Nonaktif langsung ditolak', () => {
      ubahBaris_(SHEETS.PENGGUNA, adm.ID, { Status: 'Nonaktif' });
      const r = dashboard(tok, 1);
      return !r.ok && r.sesiHabis === true;
    });
  } finally {
    sisa.reverse().forEach(x => { try { hapusBaris_(x[0], x[1]); } catch (e) { log.push('PERINGATAN: gagal menghapus ' + x[0].nama + ' ' + x[1]); } });
    Logger.log(log.join('\n'));
  }
}
// ===== AKHIR BLOK: UJI =====

// ===== BLOK: DOGET =====
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index').setTitle('PKP ILP 2026')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT);
}
// ===== AKHIR BLOK: DOGET =====

// ===== BLOK: API_LUAR =====
// Jalur untuk Index.html yang dihosting di luar Apps Script (GitHub Pages, Netlify, dsb).
// Hanya fungsi bersesi pada daftar ini yang bisa dipanggil; fungsi editor (setup, pulihkan, dsb) tidak ada di sini.
const API_LUAR_ = {
  muatAwal: muatAwal, dashboard: dashboard, login: login, loginPegawai: loginPegawai, keluar: keluar,
  gantiPasswordSaya: gantiPasswordSaya, daftarIndikator: daftarIndikator, simpanIndikator: simpanIndikator,
  hapusIndikator: hapusIndikator, ambilTargetBulanan: ambilTargetBulanan, simpanTargetBulanan: simpanTargetBulanan,
  previewUnggahIndikator: previewUnggahIndikator, simpanUnggahIndikator: simpanUnggahIndikator,
  daftarInput: daftarInput, simpanCapaian: simpanCapaian, laporanKinerja: laporanKinerja,
  daftarPegawai: daftarPegawai, simpanPegawai: simpanPegawai, hapusPegawai: hapusPegawai,
  previewUnggahPegawai: previewUnggahPegawai, simpanUnggahPegawai: simpanUnggahPegawai,
  daftarPenugasan: daftarPenugasan, simpanPenugasan: simpanPenugasan, hapusPenugasan: hapusPenugasan,
  daftarAdmin: daftarAdmin, tambahAdmin: tambahAdmin, resetPasswordPengguna: resetPasswordPengguna,
  ubahStatusPengguna: ubahStatusPengguna, daftarPeriode: daftarPeriode, ubahPeriode: ubahPeriode,
  daftarProgram: daftarProgram, detailBanyak: detailBanyak, jadikanRPK: jadikanRPK,
  buatRPKBulanan: buatRPKBulanan, rekapProgram: rekapProgram, daftarKop: daftarKop, ambilKop: ambilKop,
  simpanKop: simpanKop, jadikanKopUtama: jadikanKopUtama, hapusKop: hapusKop, trenKinerja: trenKinerja,
  penandatanganProgram: penandatanganProgram,
  simpanRUK: simpanRUK, hapusRUK: hapusRUK, simpanRPKT: simpanRPKT, hapusRPKT: hapusRPKT,
  simpanRPKB: simpanRPKB, hapusRPKB: hapusRPKB, simpanMasalah: simpanMasalah, hapusMasalah: hapusMasalah,
  simpanRTL: simpanRTL, hapusRTL: hapusRTL
};

function doPost(e) {
  let hasil;
  try {
    batasiLaju_('api_luar', 600, 60);
    const isi = (e && e.postData && e.postData.contents) || '';
    if (isi.length > 30000000) throw new Error('Permintaan terlalu besar.');
    const m = JSON.parse(isi || '{}');
    const nama = String(m.fn || '');
    if (!Object.prototype.hasOwnProperty.call(API_LUAR_, nama)) throw new Error('Fungsi tidak dikenal.');
    hasil = API_LUAR_[nama].apply(null, Array.isArray(m.args) ? m.args : []);
  } catch (err) {
    hasil = { ok: false, pesan: err.message, sesiHabis: false };
  }
  return ContentService.createTextOutput(JSON.stringify(hasil)).setMimeType(ContentService.MimeType.JSON);
}
// ===== AKHIR BLOK: API_LUAR =====
