/* Portal Penjaminan Mutu Fakultas Psikologi — aplikasi statis (tanpa server).
   Data disimpan di data.json pada repositori GitHub. Mode edit dilindungi kata sandi. */
(function () {
  'use strict';

  /* ================= Util ================= */
  const $ = (s, r = document) => r.querySelector(s);
  const uid = () => Math.random().toString(36).slice(2, 9);
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'style') e.style.cssText = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat(Infinity)) {
      if (c == null || c === false) continue;
      e.append(c.nodeType ? c : document.createTextNode(c));
    }
    return e;
  }
  const P = {
    grip: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3a9 9 0 100 18c1.6 0 2.2-1.1 1.6-2.2s-.1-2.3 1.4-2.3h2a3 3 0 003-3C20 7 16.5 3 12 3z"/><circle cx="7.5" cy="11" r="1" fill="currentColor"/><circle cx="10" cy="7.2" r="1" fill="currentColor"/><circle cx="14.5" cy="7.2" r="1" fill="currentColor"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
    save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 3h12l4 4v14H5z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/></svg>',
    folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 6h6l2 2h10v11H3z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5M9 7h6"/></svg>',
    building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6M9 11h.01M15 11h.01"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/></svg>'
  };
  const icon = (n) => h('span', { class: 'ic', html: P[n] || '' });
  const iconBtn = (n, title, fn, cls = '') => h('button', { class: 'ibtn ' + cls, type: 'button', title, 'aria-label': title, onclick: (e) => { e.preventDefault(); e.stopPropagation(); fn(); } }, icon(n));
  const textOn = (hex) => {
    const c = (hex || '#b71c1c').replace('#', '');
    const r = parseInt(c.slice(0, 2), 16), g = parseInt(c.slice(2, 4), 16), b = parseInt(c.slice(4, 6), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) > 165 ? '#2a1517' : '#ffffff';
  };
  const SWATCHES = ['#b71c1c', '#d32f2f', '#8e0000', '#e53935', '#c2185b', '#e64a19', '#ef6c00', '#f9a825',
    '#2e7d32', '#00796b', '#0277bd', '#283593', '#6a1b9a', '#4e342e', '#455a64', '#212121'];

  let toastT;
  function toast(msg, kind = '') {
    const t = $('#toast'); t.textContent = msg; t.className = 'show ' + kind;
    clearTimeout(toastT); toastT = setTimeout(() => (t.className = ''), 3800);
  }

  /* ================= Konfigurasi & status ================= */
  const CFG = Object.assign({ owner: null, repo: null, branch: null, path: 'data.json' }, window.PORTAL_CONFIG || {});
  try {
    const o = JSON.parse(localStorage.getItem('fpsi_repo') || 'null');
    if (o && o.owner && o.repo) { CFG.owner = o.owner; CFG.repo = o.repo; }
  } catch (e) { /* abaikan */ }
  if (!CFG.owner && /\.github\.io$/.test(location.hostname)) {
    CFG.owner = location.hostname.split('.')[0];
    CFG.repo = location.pathname.split('/')[1] || CFG.owner + '.github.io';
  }

  let data = null, baseUpdated = null;
  let editing = false, dirty = false, sessionPass = null, token = null, saving = false;

  /* ================= Kripto (kata sandi & token) ================= */
  const enc = new TextEncoder(), dec = new TextDecoder();
  const b64 = (u8) => { let s = ''; u8.forEach((x) => (s += String.fromCharCode(x))); return btoa(s); };
  const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  async function baseKey(pass) { return crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveBits', 'deriveKey']); }
  async function hashPass(pass, salt) {
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: unb64(salt), iterations: 150000, hash: 'SHA-256' }, await baseKey(pass), 256);
    return b64(new Uint8Array(bits));
  }
  async function aesKey(pass, salt) {
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: unb64(salt), iterations: 150000, hash: 'SHA-256' }, await baseKey(pass), { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function encrypt(text, pass, salt) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await aesKey(pass, salt), enc.encode(text)));
    return b64(iv) + '.' + b64(ct);
  }
  async function decrypt(blob, pass, salt) {
    const [iv, ct] = blob.split('.');
    return dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(iv) }, await aesKey(pass, salt), unb64(ct)));
  }
  const randSalt = () => b64(crypto.getRandomValues(new Uint8Array(16)));
  const toB64Utf8 = (s) => b64(enc.encode(s));
  const fromB64Utf8 = (s) => dec.decode(unb64(s.replace(/\s/g, '')));

  /* ================= Muat data ================= */
  async function loadData() {
    if (CFG.owner) {
      try {
        const url = `https://api.github.com/repos/${CFG.owner}/${CFG.repo}/contents/${CFG.path}` + (CFG.branch ? `?ref=${CFG.branch}` : '');
        const r = await fetch(url, { headers: { Accept: 'application/vnd.github.raw+json' }, cache: 'no-store' });
        if (r.ok) return await r.json();
      } catch (e) { /* jatuh ke data.json lokal */ }
    }
    const r = await fetch('data.json?v=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) throw new Error('data.json tidak ditemukan');
    return r.json();
  }
  async function init() {
    try { data = await loadData(); baseUpdated = data.updated || null; }
    catch (e) { $('#app').replaceChildren(h('div', { class: 'empty' }, 'Gagal memuat data: ' + e.message + '. Jalankan lewat GitHub Pages atau server lokal (bukan file://).')); return; }
    render();
  }

  /* ================= Helper data ================= */
  const dashOf = (id) => data.dashboards.find((d) => d.id === id);
  const nFiles = (x) => (x.bidang ? x.bidang.reduce((a, b) => a + b.files.length, 0) : x.files ? x.files.length : 0);
  const nDashFiles = (d) => d.jenis.reduce((a, j) => a + nFiles(j), 0);
  const nDashBidang = (d) => d.jenis.reduce((a, j) => a + j.bidang.length, 0);
  let curId = null;
  const cur = () => dashOf(curId);
  function find(kind, id) {
    for (const j of cur().jenis) {
      if (kind === 'jenis' && j.id === id) return { j, list: cur().jenis, item: j };
      for (const b of j.bidang) {
        if (kind === 'bidang' && b.id === id) return { j, b, list: j.bidang, item: b };
        for (const f of b.files) if (kind === 'file' && f.id === id) return { j, b, f, list: b.files, item: f };
      }
    }
  }
  function touch() { dirty = true; render(); }

  /* ================= Modal ================= */
  function openModal(title, body, buttons, cls = '') {
    return new Promise((resolve) => {
      const root = $('#modal-root');
      const done = (v) => { ov.remove(); document.removeEventListener('keydown', onKey); resolve(v); };
      const onKey = (e) => { if (e.key === 'Escape') done(null); };
      const foot = h('div', { class: 'm-foot' }, buttons.map((b) => h('button', { class: 'btn ' + (b.cls || ''), type: 'button', onclick: () => b.run(done) }, b.label)));
      const ov = h('div', { class: 'ov', onmousedown: (e) => { if (e.target === ov) done(null); } },
        h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' },
          h('div', { class: 'm-head ' + cls }, title), h('div', { class: 'm-body' }, body), foot));
      root.append(ov); document.addEventListener('keydown', onKey);
      const first = ov.querySelector('input,textarea'); if (first) setTimeout(() => first.focus(), 30);
    });
  }
  function formModal({ title, fields, okText = 'Simpan', intro }) {
    const inputs = {};
    const body = [intro && h('div', { class: 'note' }, intro)];
    fields.forEach((f) => {
      const inp = f.area ? h('textarea', { rows: 2 }) : h('input', { type: f.type || 'text', placeholder: f.placeholder || '', autocomplete: 'off' });
      inp.value = f.value || ''; inputs[f.key] = inp;
      body.push(h('div', { class: 'fld' }, h('label', {}, f.label), inp, f.hint && h('div', { class: 'hint' }, f.hint)));
    });
    return openModal(title, body, [
      { label: 'Batal', run: (d) => d(null) },
      { label: okText, cls: 'primary', run: (d) => {
        const out = {}; for (const k in inputs) out[k] = inputs[k].value.trim();
        const bad = fields.find((f) => f.required && !out[f.key]);
        if (bad) { inputs[bad.key].focus(); toast(bad.label + ' wajib diisi', 'err'); return; }
        d(out);
      } }
    ]).then((v) => v).finally(() => {});
  }
  function confirmModal({ title, message, okText = 'Ya, hapus', danger = true }) {
    return openModal(title, [].concat(message).map((m) => h('p', {}, m)), [
      { label: 'Batal', run: (d) => d(false) },
      { label: okText, cls: danger ? 'danger' : 'primary', run: (d) => d(true) }
    ], danger ? 'warn' : '').then((v) => v === true);
  }
  function colorModal(current) {
    let val = current;
    const cust = h('input', { type: 'color', value: current });
    const sw = h('div', { class: 'sw' });
    const paint = () => sw.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.c.toLowerCase() === val.toLowerCase()));
    SWATCHES.forEach((c) => sw.append(h('button', { type: 'button', 'data-c': c, style: 'background:' + c, title: c, onclick: () => { val = c; cust.value = c; paint(); } })));
    cust.addEventListener('input', () => { val = cust.value; paint(); });
    paint();
    return openModal('Ubah Warna', [sw, h('div', { class: 'cust' }, h('label', {}, 'Warna bebas:'), cust)], [
      { label: 'Batal', run: (d) => d(null) },
      { label: 'Terapkan', cls: 'primary', run: (d) => d(val) }
    ]);
  }

  /* ================= Aksi edit ================= */
  const nextColor = (n) => SWATCHES[n % 8];
  async function addJenis() {
    const r = await formModal({ title: 'Tambah Jenis Dokumen', okText: 'Tambah', fields: [{ key: 'name', label: 'Nama jenis dokumen', required: true, placeholder: 'mis. Standar Mutu' }] });
    if (!r) return;
    cur().jenis.push({ id: uid(), name: r.name, color: nextColor(cur().jenis.length), bidang: [] }); touch();
  }
  async function addBidang(jid) {
    const r = await formModal({ title: 'Tambah Bidang', okText: 'Tambah', fields: [{ key: 'name', label: 'Nama bidang', required: true, placeholder: 'mis. Akademik' }] });
    if (!r) return;
    const { j } = find('jenis', jid);
    j.bidang.push({ id: uid(), name: r.name, color: nextColor(j.bidang.length), files: [] }); touch();
  }
  async function fileForm(f) {
    return formModal({
      title: f ? 'Ubah File' : 'Tambah File', okText: f ? 'Simpan' : 'Tambah',
      fields: [
        { key: 'name', label: 'Nama file / dokumen', required: true, value: f && f.name },
        { key: 'url', label: 'Tautan (Google Drive, PDF, dsb.)', value: f && f.url, placeholder: 'https://…', hint: 'Boleh dikosongkan dan diisi nanti.' },
        { key: 'note', label: 'Keterangan singkat (opsional)', value: f && f.note, placeholder: 'mis. Rev. 2025' }
      ]
    });
  }
  async function addFile(bid) {
    const r = await fileForm(); if (!r) return;
    find('bidang', bid).b.files.push({ id: uid(), name: r.name, url: r.url, note: r.note }); touch();
  }
  async function editItem(kind, id) {
    const o = find(kind, id);
    if (kind === 'file') {
      const r = await fileForm(o.f); if (!r) return;
      Object.assign(o.f, { name: r.name, url: r.url, note: r.note }); touch();
    } else {
      const r = await formModal({ title: kind === 'jenis' ? 'Ubah Jenis Dokumen' : 'Ubah Bidang', fields: [{ key: 'name', label: 'Nama', value: o.item.name, required: true }] });
      if (!r) return; o.item.name = r.name; touch();
    }
  }
  async function recolor(kind, id) {
    const o = find(kind, id);
    const c = await colorModal(o.item.color || '#b71c1c'); if (!c) return;
    o.item.color = c; touch();
  }
  async function remove(kind, id) {
    const o = find(kind, id), it = o.item;
    const label = { jenis: 'Jenis Dokumen', bidang: 'Bidang', file: 'File' }[kind];
    let msg = [`Anda akan menghapus ${label} “${it.name}”.`];
    if (kind === 'jenis') msg.push(`Seluruh isinya ikut terhapus: ${it.bidang.length} bidang dan ${nFiles(it)} file.`);
    if (kind === 'bidang') msg.push(`Seluruh ${it.files.length} file di dalam bidang ini ikut terhapus.`);
    msg.push('Perubahan baru bersifat permanen setelah Anda menekan “Simpan”. Sebelum itu, “Batalkan” akan memulihkan data.');
    if (!(await confirmModal({ title: '⚠ Peringatan Penghapusan', message: msg }))) return;
    o.list.splice(o.list.indexOf(it), 1); touch();
  }

  /* ================= Drag & drop → sinkron ke data ================= */
  function syncFromDOM() {
    const d = cur(), J = {}, B = {}, F = {};
    d.jenis.forEach((j) => { J[j.id] = j; j.bidang.forEach((b) => { B[b.id] = b; b.files.forEach((f) => (F[f.id] = f)); }); });
    const out = [];
    document.querySelectorAll('.jgrid > .jenis').forEach((je) => {
      const j = J[je.dataset.id]; if (!j) return;
      const nb = [];
      je.querySelectorAll('.bidang-list > .bidang').forEach((be) => {
        const b = B[be.dataset.id]; if (!b) return;
        b.files = [...be.querySelectorAll('.files > .file')].map((fe) => F[fe.dataset.id]).filter(Boolean);
        nb.push(b);
      });
      j.bidang = nb; out.push(j);
    });
    d.jenis = out; dirty = true; render();
  }
  function enableSort() {
    const opt = { animation: 160, ghostClass: 'sortable-ghost', onEnd: syncFromDOM, forceFallback: false };
    const g = $('.jgrid'); if (g) Sortable.create(g, { ...opt, draggable: '.jenis', handle: '.h-jenis' });
    document.querySelectorAll('.bidang-list').forEach((el) => Sortable.create(el, { ...opt, group: 'bidang', draggable: '.bidang', handle: '.h-bidang' }));
    document.querySelectorAll('.files').forEach((el) => Sortable.create(el, { ...opt, group: 'files', draggable: '.file', handle: '.h-file' }));
  }

  /* ================= Autentikasi ================= */
  async function login() {
    const r = await formModal({ title: 'Masuk Mode Edit', okText: 'Masuk', fields: [{ key: 'pw', label: 'Kata sandi', type: 'password', required: true }] });
    if (!r) return;
    try {
      const latest = await loadData();
      if (!dirty) { data = latest; baseUpdated = data.updated || null; }
      if ((await hashPass(r.pw, latest.auth.salt)) !== latest.auth.hash) { toast('Kata sandi salah', 'err'); return; }
    } catch (e) { toast('Gagal memverifikasi: ' + e.message, 'err'); return; }
    sessionPass = r.pw; editing = true; token = null;
    if (data.auth.encToken) { try { token = await decrypt(data.auth.encToken, r.pw, data.auth.tokSalt); } catch (e) { token = null; } }
    toast(token ? 'Mode edit aktif — siap menyimpan ke GitHub' : 'Mode edit aktif — token GitHub belum diatur (lihat Pengaturan)', token ? 'ok' : '');
    render();
  }
  async function logout() {
    if (dirty && !(await confirmModal({ title: 'Perubahan belum disimpan', message: 'Jika keluar sekarang, perubahan yang belum disimpan akan hilang.', okText: 'Keluar tanpa menyimpan' }))) return;
    editing = false; dirty = false; sessionPass = null; token = null;
    data = await loadData(); baseUpdated = data.updated || null; render();
  }
  async function discard() {
    if (!dirty) return toast('Tidak ada perubahan');
    if (!(await confirmModal({ title: 'Batalkan perubahan?', message: 'Semua perubahan yang belum disimpan akan dikembalikan.', okText: 'Ya, batalkan' }))) return;
    data = await loadData(); baseUpdated = data.updated || null; dirty = false; render();
  }
  async function settings() {
    const hasRepo = CFG.owner && CFG.repo;
    const r = await formModal({
      title: 'Pengaturan Penyimpanan', okText: 'Terapkan',
      intro: 'Token GitHub dienkripsi dengan kata sandi edit lalu ikut disimpan di data.json, sehingga cukup memasukkan kata sandi dari perangkat mana pun. Gunakan kata sandi yang kuat.',
      fields: [
        { key: 'repo', label: 'Repositori (pemilik/nama-repo)', value: hasRepo ? CFG.owner + '/' + CFG.repo : '', placeholder: 'username/nama-repo', hint: 'Terisi otomatis di GitHub Pages.' },
        { key: 'token', label: 'Token GitHub (fine-grained, izin Contents: Read & write)', type: 'password', placeholder: token ? '•••••• (sudah tersimpan — kosongkan jika tidak diganti)' : 'github_pat_…' },
        { key: 'pw1', label: 'Kata sandi baru (opsional)', type: 'password' },
        { key: 'pw2', label: 'Ulangi kata sandi baru', type: 'password' }
      ]
    });
    if (!r) return;
    if (r.repo) {
      const m = r.repo.replace(/^https?:\/\/github\.com\//, '').split('/');
      if (m.length >= 2) { CFG.owner = m[0]; CFG.repo = m[1].replace(/\.git$/, ''); localStorage.setItem('fpsi_repo', JSON.stringify({ owner: CFG.owner, repo: CFG.repo })); }
    }
    if (r.token) { token = r.token; dirty = true; }
    if (r.pw1) {
      if (r.pw1.length < 8) return toast('Kata sandi minimal 8 karakter', 'err');
      if (r.pw1 !== r.pw2) return toast('Pengulangan kata sandi tidak sama', 'err');
      data.auth.salt = randSalt(); data.auth.tokSalt = randSalt();
      data.auth.hash = await hashPass(r.pw1, data.auth.salt);
      sessionPass = r.pw1; dirty = true; data.auth.encToken = null;
    }
    toast('Pengaturan diterapkan — tekan Simpan untuk menyimpan', 'ok'); render();
  }

  /* ================= Simpan ================= */
  function downloadText(name, text) {
    const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: name });
    document.body.append(a); a.click(); a.remove();
  }
  async function save() {
    if (saving) return;
    if (!dirty) return toast('Tidak ada perubahan untuk disimpan');
    saving = true; render();
    try {
      data.updated = new Date().toISOString();
      if (token) data.auth.encToken = await encrypt(token, sessionPass, data.auth.tokSalt);
      const text = JSON.stringify(data, null, 2) + '\n';
      if (!CFG.owner || !token) {
        downloadText('data.json', text);
        toast('Belum terhubung ke GitHub — data.json diunduh. Unggah manual ke repositori (atau isi token di Pengaturan).', 'err');
        return;
      }
      const api = `https://api.github.com/repos/${CFG.owner}/${CFG.repo}/contents/${CFG.path}`;
      const hd = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
      const g = await fetch(api + (CFG.branch ? `?ref=${CFG.branch}` : ''), { headers: hd, cache: 'no-store' });
      let sha;
      if (g.ok) {
        const j = await g.json(); sha = j.sha;
        let remote = {}; try { remote = JSON.parse(fromB64Utf8(j.content)); } catch (e) { /* abaikan */ }
        if (remote.updated && baseUpdated && remote.updated !== baseUpdated) {
          const ok = await confirmModal({ title: 'Data diubah orang lain', message: 'Seseorang menyimpan perubahan setelah Anda membuka halaman ini. Jika dilanjutkan, perubahan mereka akan tertimpa.', okText: 'Timpa & simpan' });
          if (!ok) return;
        }
      } else if (g.status === 401 || g.status === 403) throw new Error('Token ditolak GitHub (periksa token & izin Contents: Read and write).');
      else if (g.status !== 404) throw new Error('GitHub membalas ' + g.status);
      const body = { message: 'Update data dashboard — ' + new Date().toLocaleString('id-ID'), content: toB64Utf8(text), sha };
      if (CFG.branch) body.branch = CFG.branch;
      const p = await fetch(api, { method: 'PUT', headers: { ...hd, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (!p.ok) { const t = await p.json().catch(() => ({})); throw new Error('Gagal menyimpan (' + p.status + ') ' + (t.message || '')); }
      baseUpdated = data.updated; dirty = false;
      toast('Tersimpan ke GitHub — langsung terlihat oleh semua orang ✔', 'ok');
    } catch (e) { toast(e.message || String(e), 'err'); }
    finally { saving = false; render(); }
  }
  window.addEventListener('beforeunload', (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

  /* ================= Tampilan ================= */
  const DICON = { fpsi: 'book', untar: 'building', akreditasi: 'award' };

  function viewPortal() {
    return h('section', {},
      h('div', { class: 'hero' }, h('h1', {}, 'Selamat datang'), h('p', {}, 'Satu pintu untuk seluruh dokumen penjaminan mutu Fakultas Psikologi. Pilih dashboard di bawah ini.')),
      h('div', { class: 'pgrid' }, data.dashboards.map((d) =>
        h('a', { class: 'pcard', href: '#/' + d.id },
          h('div', { class: 'pic' }, icon(DICON[d.id] || 'folder')),
          h('span', { class: 'go' }, icon('arrow')),
          h('h2', {}, d.title), h('p', {}, d.desc),
          h('div', { class: 'stats' },
            h('div', {}, h('b', {}, d.jenis.length), 'jenis dokumen'),
            h('div', {}, h('b', {}, nDashBidang(d)), 'bidang'),
            h('div', {}, h('b', {}, nDashFiles(d)), 'file'))))));
  }

  function fileEl(f, b) {
    const name = f.url
      ? h('a', { class: 'f-name', href: f.url, target: '_blank', rel: 'noopener' }, f.name)
      : h('span', { class: 'f-name muted', title: 'Tautan belum diisi' }, f.name);
    return h('li', { class: 'file', 'data-id': f.id, style: '--c:' + (b.color || '#b71c1c') },
      h('span', { class: 'grip h-file', title: 'Geser file' }, icon('grip')),
      icon('file'), name, f.note && h('small', {}, f.note),
      h('span', { class: 'tools' },
        iconBtn('pencil', 'Ubah file', () => editItem('file', f.id)),
        iconBtn('x', 'Hapus file', () => remove('file', f.id), 'x')));
  }
  function bidangEl(b) {
    return h('div', { class: 'bidang', 'data-id': b.id, style: '--c:' + (b.color || '#b71c1c') },
      h('div', { class: 'b-head' },
        h('span', { class: 'grip h-bidang', title: 'Geser bidang' }, icon('grip')),
        h('h4', {}, b.name),
        h('span', { class: 'tools' },
          iconBtn('plus', 'Tambah file', () => addFile(b.id)),
          iconBtn('palette', 'Ubah warna', () => recolor('bidang', b.id)),
          iconBtn('pencil', 'Ubah nama', () => editItem('bidang', b.id)),
          iconBtn('x', 'Hapus bidang', () => remove('bidang', b.id), 'x'))),
      h('ul', { class: 'files' }, b.files.map((f) => fileEl(f, b))));
  }
  function jenisEl(j) {
    const col = j.color || '#b71c1c', fg = textOn(col);
    return h('article', { class: 'jenis', 'data-id': j.id },
      h('div', { class: 'j-head', style: `background:${col};color:${fg}` },
        h('span', { class: 'grip h-jenis', title: 'Geser jenis dokumen' }, icon('grip')),
        h('h3', {}, j.name),
        h('span', { class: 'badge', style: fg === '#fff' || fg === '#ffffff' ? '' : 'background:rgba(0,0,0,.12)' }, nFiles(j) + ' file'),
        h('span', { class: 'tools' },
          iconBtn('plus', 'Tambah bidang', () => addBidang(j.id)),
          iconBtn('palette', 'Ubah warna', () => recolor('jenis', j.id)),
          iconBtn('pencil', 'Ubah nama', () => editItem('jenis', j.id)),
          iconBtn('x', 'Hapus jenis dokumen', () => remove('jenis', j.id), 'x'))),
      h('div', { class: 'bidang-list' }, j.bidang.map(bidangEl)));
  }

  function applySearch(q) {
    q = q.trim().toLowerCase();
    document.querySelectorAll('.jenis').forEach((je) => {
      let any = false;
      je.querySelectorAll('.bidang').forEach((be) => {
        let bAny = false;
        be.querySelectorAll('.file').forEach((fe) => { const m = !q || fe.textContent.toLowerCase().includes(q); fe.classList.toggle('hide', !m); if (m) bAny = true; });
        const titleHit = q && be.querySelector('h4').textContent.toLowerCase().includes(q);
        if (titleHit) be.querySelectorAll('.file').forEach((fe) => fe.classList.remove('hide'));
        const show = !q || bAny || titleHit; be.classList.toggle('hide', !show); if (show) any = true;
      });
      const jHit = q && je.querySelector('h3').textContent.toLowerCase().includes(q);
      if (jHit) { je.querySelectorAll('.bidang,.file').forEach((x) => x.classList.remove('hide')); any = true; }
      je.classList.toggle('hide', !!q && !any);
    });
  }

  function viewDash(id) {
    const d = dashOf(id);
    const search = h('input', { type: 'search', placeholder: 'Cari jenis dokumen, bidang, atau file…', oninput: (e) => applySearch(e.target.value) });
    const bar = editing
      ? h('div', { class: 'bar editing' },
          h('span', { class: 'state' }, h('span', { class: 'dot' + (dirty ? ' dirty' : '') }), dirty ? 'Ada perubahan belum disimpan' : 'Mode edit aktif'),
          h('span', { style: 'flex:1' }),
          h('button', { class: 'btn', onclick: addJenis }, icon('plus'), 'Jenis Dokumen'),
          h('button', { class: 'btn', onclick: settings }, icon('gear'), 'Pengaturan'),
          h('button', { class: 'btn', onclick: discard }, 'Batalkan'),
          h('button', { class: 'btn primary', onclick: save, disabled: saving }, icon('save'), saving ? 'Menyimpan…' : 'Simpan'),
          h('button', { class: 'btn', onclick: logout }, icon('lock'), 'Keluar'))
      : h('div', { class: 'bar' },
          h('label', { class: 'search' }, icon('search'), search),
          h('button', { class: 'btn', onclick: login }, icon('lock'), 'Mode Edit'));
    return h('section', {},
      h('div', { class: 'crumb' }, h('a', { href: '#/' }, 'Portal'), h('span', {}, '›'), h('span', {}, d.title)),
      h('div', { class: 'tabs' }, data.dashboards.map((x) => h('a', { class: 'tab' + (x.id === id ? ' on' : ''), href: '#/' + x.id }, x.title))),
      h('div', { class: 'dh' }, h('div', {}, h('h1', {}, d.title), h('p', {}, d.desc))),
      bar,
      editing && h('div', { class: 'note', style: 'margin-top:-8px' }, 'Seret ikon ⋮⋮ untuk memindah jenis dokumen, bidang, atau file (file bisa dipindah antar bidang). Klik ✕ untuk menghapus, ikon palet untuk mengubah warna. Jangan lupa tekan “Simpan”.'),
      d.jenis.length ? h('div', { class: 'jgrid' }, d.jenis.map(jenisEl)) : h('div', { class: 'empty' }, 'Belum ada jenis dokumen.' + (editing ? ' Klik “+ Jenis Dokumen” untuk menambah.' : '')));
  }

  function render() {
    if (!data) return;
    const y = window.scrollY;
    const m = location.hash.match(/^#\/([\w-]+)/);
    curId = m && dashOf(m[1]) ? m[1] : null;
    document.body.classList.toggle('edit', editing && !!curId);
    const app = $('#app');
    app.replaceChildren(curId ? viewDash(curId) : viewPortal());
    document.title = (curId ? cur().title + ' — ' : '') + 'Portal Penjaminan Mutu Fakultas Psikologi';
    if (curId && editing) enableSort();
    window.scrollTo(0, y);
  }
  window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });

  init();
})();
