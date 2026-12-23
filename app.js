// ==========================================
// 1. PENGATURAN SUARA & BINTANG (LOCALSTORAGE)
// ==========================================
let suaraAktif = true;
let totalBintang = parseInt(localStorage.getItem('taman_tk_bintang') || '0', 10);
let selesaiSet = new Set(JSON.parse(localStorage.getItem('taman_tk_selesai') || '[]'));
let hariAktif = null;

const elBintang = document.getElementById('total-bintang');
const elPreview = document.getElementById('preview');
const elGameArea = document.getElementById('game-area');
elBintang.textContent = totalBintang;

function toggleSuara() {
  suaraAktif = !suaraAktif;
  document.getElementById('btn-suara').textContent = suaraAktif ? '🔊' : '🔇';
}

function bicara(teks, setelahSelesai) {
  if (!suaraAktif) {
    if (setelahSelesai) setTimeout(setelahSelesai, 800);
    return;
  }

  if (audioAktif) {
    audioAktif.pause();
    audioAktif.currentTime = 0;
    audioAktif.onerror = null;
  }
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  const audio = new Audio(`https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=id&q=${encodeURIComponent(teks)}`);
  audioAktif = audio;
  let fallbackStarted = false;
  audio.onended = () => { if (setelahSelesai) setTimeout(setelahSelesai, 400); };
  audio.onerror = () => {
    if (fallbackStarted) return;
    fallbackStarted = true;
    audio.onerror = null;
    if (!('speechSynthesis' in window)) {
      if (setelahSelesai) setTimeout(setelahSelesai, 800);
      return;
    }
    const ucapan = new SpeechSynthesisUtterance(teks);
    ucapan.lang = 'id-ID';
    ucapan.rate = 0.88;
    ucapan.pitch = 1.08;
    ucapan.onend = () => { if (setelahSelesai) setTimeout(setelahSelesai, 400); };
    ucapan.onerror = ucapan.onend;
    window.speechSynthesis.speak(ucapan);
  };
  audio.play().catch(() => audio.onerror());
}

let audioAktif = null;

function putarAudio(pathFile, teksCadangan) {
  if (!suaraAktif) return;

  window.speechSynthesis.cancel();
  if (audioAktif) {
    audioAktif.pause();
    audioAktif.currentTime = 0;
  }

  audioAktif = new Audio(pathFile);
  audioAktif.play().catch(() => {
    if (teksCadangan) bicara(teksCadangan);
  });
}

// ==========================================
// 2. DATA MATERI (HARI 1 - 8)
// ==========================================
const dataHuruf = [
  { h: 'A', k: 'Apel', e: '🍎' }, { h: 'B', k: 'Bola', e: '⚽' },
  { h: 'C', k: 'Cicak', e: '🦎' }, { h: 'D', k: 'Donat', e: '🍩' },
  { h: 'E', k: 'Elang', e: '🦅' }, { h: 'F', k: 'Foto', e: '📸' },
  { h: 'G', k: 'Gajah', e: '🐘' }, { h: 'H', k: 'Hujan', e: '🌧️' },
  { h: 'I', k: 'Ikan', e: '🐟' }, { h: 'J', k: 'Jeruk', e: '🍊' },
  { h: 'K', k: 'Kucing', e: '🐱' }, { h: 'L', k: 'Lampu', e: '💡' },
  { h: 'M', k: 'Mobil', e: '🚗' }, { h: 'N', k: 'Nanas', e: '🍍' },
  { h: 'O', k: 'Obat', e: '💊' }, { h: 'P', k: 'Pisang', e: '🍌' },
  { h: 'Q', k: 'Quran', e: '📖' }, { h: 'R', k: 'Roda', e: '🛞' },
  { h: 'S', k: 'Sapi', e: '🐄' }, { h: 'T', k: 'Topi', e: '👒' },
  { h: 'U', k: 'Ular', e: '🐍' }, { h: 'V', k: 'Vas', e: '🏺' },
  { h: 'W', k: 'Wortel', e: '🥕' }, { h: 'X', k: 'Xilofon', e: '🎶' },
  { h: 'Y', k: 'Yoyo', e: '🪀' }, { h: 'Z', k: 'Zebra', e: '🦓' }
];

const dataAngka = [
  { a: 1, nama: 'Satu' }, { a: 2, nama: 'Dua' },
  { a: 3, nama: 'Tiga' }, { a: 4, nama: 'Empat' },
  { a: 5, nama: 'Lima' }, { a: 6, nama: 'Enam' },
  { a: 7, nama: 'Tujuh' }, { a: 8, nama: 'Delapan' },
  { a: 9, nama: 'Sembilan' }, { a: 10, nama: 'Sepuluh' }
];

const dataWarna = [
  { w: 'Merah', kode: '#ff4757' }, { w: 'Biru', kode: '#1e90ff' },
  { w: 'Kuning', kode: '#eccc68' }, { w: 'Hijau', kode: '#2ed573' },
  { w: 'Oranye', kode: '#ffa502' }, { w: 'Ungu', kode: '#9b59b6' },
  { w: 'Merah Muda', kode: '#ff9ff3' }, { w: 'Cokelat', kode: '#8d5524' }
];

const dataHewan = [
  { nama: 'Kucing', e: '🐱', suara: 'Meong, meong!', fileSuara: 'audio/audiokucing.mp3', warna: '#ff9ff3' },
  { nama: 'Anjing', e: '🐶', suara: 'Guk, guk, guk!', fileSuara: 'audio/audioanjing.mp3', warna: '#feca57' },
  { nama: 'Sapi', e: '🐄', suara: 'Mooo, mooo!', fileSuara: 'audio/audiosapi.mp3', warna: '#48dbfb' },
  { nama: 'Ayam', e: '🐔', suara: 'Kukuruyuuuk!', fileSuara: 'audio/audioayam.mp3', warna: '#ff6b6b' },
  { nama: 'Bebek', e: '🦆', suara: 'Kwek, kwek, kwek!', fileSuara: 'audio/audiobebek.mp3', warna: '#1dd1a1' },
  { nama: 'Kambing', e: '🐐', suara: 'Mbeeek, mbeeek!', fileSuara: 'audio/audiokambing.mp3', warna: '#c8d6e5' },
  { nama: 'Singa', e: '🦁', suara: 'Rooaarrr!', fileSuara: 'audio/audiosinga.mp3', warna: '#ff9f43' },
  { nama: 'Katak', e: '🐸', suara: 'Krok, krok, krok!', fileSuara: 'audio/audiokatak.mp3', warna: '#2ed573' },
  { nama: 'Burung', e: '🐦', suara: 'Cuit, cuit, cuit!', fileSuara: 'audio/audioburung.mp3', warna: '#54a0ff' },
  { nama: 'Gajah', e: '🐘', suara: 'Tuuut, tuuut!', fileSuara: 'audio/audiogajah.mp3', warna: '#a4b0be' },
  { nama: 'Ular', e: '🐍', suara: 'Sssst, sssst!', fileSuara: 'audio/audioular.mp3', warna: '#7bed9f' },
  { nama: 'Monyet', e: '🐒', suara: 'Uuu, aaa, uuu, aaa!', fileSuara: 'audio/audiomonyet.mp3', warna: '#eccc68' }
];

const dataBuah = [
  { nama: 'Apel', e: '🍎', warna: '#ff6b81', rasa: 'Manis & renyah' },
  { nama: 'Pisang', e: '🍌', warna: '#feca57', rasa: 'Manis & lembut' },
  { nama: 'Jeruk', e: '🍊', warna: '#ff9f43', rasa: 'Segar & manis' },
  { nama: 'Anggur', e: '🍇', warna: '#9b59b6', rasa: 'Manis & kecil' },
  { nama: 'Semangka', e: '🍉', warna: '#2ed573', rasa: 'Segar & berair' },
  { nama: 'Stroberi', e: '🍓', warna: '#ff4757', rasa: 'Manis & sedikit asam' },
  { nama: 'Mangga', e: '🥭', warna: '#ffa502', rasa: 'Harum & manis' },
  { nama: 'Nanas', e: '🍍', warna: '#eccc68', rasa: 'Segar & kuning' },
  { nama: 'Alpukat', e: '🥑', warna: '#7bed9f', rasa: 'Lembut & sehat' },
  { nama: 'Ceri', e: '🍒', warna: '#ff6b81', rasa: 'Merah & imut' }
];
const dataTubuh = [
  { nama: 'Mata', e: '👀', warna: '#1e90ff', fungsi: 'Untuk melihat' },
  { nama: 'Telinga', e: '👂', warna: '#ffa502', fungsi: 'Untuk mendengar' },
  { nama: 'Hidung', e: '👃', warna: '#ff6b81', fungsi: 'Untuk mencium bau' },
  { nama: 'Mulut', e: '👄', warna: '#ff4757', fungsi: 'Untuk berbicara & makan' },
  { nama: 'Gigi', e: '🦷', warna: '#70a1ff', fungsi: 'Untuk mengunyah makanan' },
  { nama: 'Lidah', e: '👅', warna: '#ff9ff3', fungsi: 'Untuk merasakan makanan' },
  { nama: 'Tangan', e: '✋', warna: '#2ed573', fungsi: 'Untuk memegang & menulis' },
  { nama: 'Kaki', e: '🦶', warna: '#9b59b6', fungsi: 'Untuk berjalan & berlari' }
];

// ==========================================
// 3. DAFTAR 30 MATERI & MINI-GAME
// ==========================================
const daftar30Hari = [
  { hari: 1, id: 'huruf', judul: 'Huruf A-Z', emoji: '🔤', warna: '#ff6b81', status: 'aktif', baru: false },
  { hari: 2, id: 'angka', judul: 'Angka 1-10', emoji: '🔢', warna: '#1e90ff', status: 'aktif', baru: false },
  { hari: 3, id: 'warna', judul: 'Mengenal Warna', emoji: '🎨', warna: '#2ed573', status: 'aktif', baru: false },
  { hari: 4, id: 'hewan', judul: 'Suara Hewan', emoji: '🦁', warna: '#ffa502', status: 'aktif', baru: false },
  { hari: 5, id: 'memori_hewan', judul: 'Game Memori', emoji: '🧠', warna: '#2ed573', status: 'aktif', baru: false },
  { hari: 6, id: 'game_warna', judul: 'Tebak Warna', emoji: '🎯', warna: '#ff4757', status: 'aktif', baru: false },
  { hari: 7, id: 'buah', judul: 'Buah Segar', emoji: '🍎', warna: '#ff9f43', status: 'aktif', baru: false },
  { hari: 8, id: 'hitung_buah', judul: 'Hitung Buah', emoji: '🍇', warna: '#2ed573', status: 'aktif', baru: false },
  { hari: 9, id: 'anggota_tubuh', judul: 'Anggota Tubuh', emoji: '🖐️', warna: '#ff9ff3', status: 'aktif', baru: false },
  { hari: 10, id: 'tebak_tubuh', judul: 'Tebak Tubuh', emoji: '👂', warna: '#ff6b81', status: 'aktif', baru: false },
  { hari: 11, id: 'memori_campur', judul: 'Memori Seru', emoji: '🧩', warna: '#9b59b6', status: 'aktif', baru: false },
  { hari: 12, id: 'hitung_buah_2', judul: 'Hitung Buah 2', emoji: '🧺', warna: '#ffa502', status: 'aktif' },
  { hari: 13, id: 'profesi', judul: 'Cita-cita & Profesi', emoji: '👩‍⚕️', warna: '#1e90ff', status: 'aktif' },
  { hari: 14, id: 'cuaca', judul: 'Cuaca & Alam', emoji: '🌈', warna: '#70a1ff', status: 'aktif' },
  { hari: 15, id: 'perlengkapan_cuaca', judul: 'Pilih Baju Sesuai Cuaca', emoji: '🌦️', warna: '#48dbfb', status: 'aktif' },
  { hari: 16, id: 'pola', judul: 'Pola Berulang', emoji: '🔺', warna: '#eccc68', status: 'aktif' },
  { hari: 17, id: 'urutkan_ukuran', judul: 'Urutkan Sedikit ke Banyak', emoji: '💧', warna: '#2786a6', status: 'aktif' },
  { hari: 18, id: 'pakaian', judul: 'Pakaian', emoji: '👕', warna: '#7bed9f', status: 'segera' },
  { hari: 19, id: 'musik', judul: 'Alat Musik', emoji: '🎸', warna: '#9b59b6', status: 'segera' },
  { hari: 20, id: 'game_warna_2', judul: 'Tebak Warna 2', emoji: '🪄', warna: '#ff4757', status: 'segera' },
  { hari: 21, id: 'hari', judul: 'Nama-nama Hari', emoji: '📅', warna: '#1e90ff', status: 'segera' },
  { hari: 22, id: 'bulan', judul: 'Nama-nama Bulan', emoji: '🗓️', warna: '#2ed573', status: 'segera' },
  { hari: 23, id: 'angka_20', judul: 'Angka 11-20', emoji: '💯', warna: '#ffa502', status: 'segera' },
  { hari: 24, id: 'lawan_kata', judul: 'Besar & Kecil', emoji: '🐘', warna: '#9b59b6', status: 'segera' },
  { hari: 25, id: 'suku_kata', judul: 'Suku Kata BA-BI', emoji: '📖', warna: '#ff6b81', status: 'segera' },
  { hari: 26, id: 'makanan', judul: 'Makanan Sehat', emoji: '🍚', warna: '#2ed573', status: 'segera' },
  { hari: 27, id: 'kebersihan', judul: 'Cuci Tangan', emoji: '🧼', warna: '#1e90ff', status: 'segera' },
  { hari: 28, id: 'planet', judul: 'Luar Angkasa', emoji: '🚀', warna: '#5352ed', status: 'segera' },
  { hari: 29, id: 'tambah', judul: 'Tambah Sederhana', emoji: '➕', warna: '#ffa502', status: 'segera' },
  { hari: 30, id: 'kuis_akhir', judul: 'Kuis Taman TK', emoji: '🏆', warna: '#ff4757', status: 'segera' }
];

// ==========================================
// 4. RENDER BERANDA 30 HARI
// ==========================================
function renderBeranda() {
  const grid = document.getElementById('grid-30');
  grid.innerHTML = '';

  daftar30Hari.forEach(item => {
    const card = document.createElement(item.status === 'aktif' ? 'button' : 'div');
    if (item.status === 'aktif') card.type = 'button';
    const sudahSelesai = selesaiSet.has(item.id);
    card.className = `card-hari ${item.status === 'segera' ? 'segera' : ''}`;
    if (item.status === 'aktif') card.style.borderColor = item.warna;

    card.innerHTML = `
      ${item.baru ? '<span class="badge-baru">BARU!</span>' : ''}
      <span class="badge-hari">Hari ${item.hari} ${sudahSelesai ? '✅' : ''}</span>
      <span class="hari-emoji">${item.status === 'segera' ? '🔒' : item.emoji}</span>
      <div class="hari-judul">${item.judul}</div>
    `;

    card.onclick = () => {
      if (item.status === 'aktif') {
        bukaMateri(item);
      } else {
        bicara(`Materi ${item.judul} segera hadir ya, Adik!`);
      }
    };

    grid.appendChild(card);
  });
}

// ==========================================
// 5. BUKA MATERI & ISI KONTEN (VERSI BERSIH)
// ==========================================
function bukaMateri(item) {
  hariAktif = item;
  document.getElementById('view-beranda').classList.add('hidden');
  document.getElementById('view-game').classList.remove('hidden');
  document.getElementById('game-judul').textContent = `Hari ${item.hari}: ${item.judul}`;

  elGameArea.innerHTML = '';
  elGameArea.className = 'grid-konten';

  elPreview.innerHTML = `Yuk belajar <b>${item.judul}</b>!`;
  if (
   item.id !== 'game_warna' &&
    item.id !== 'memori_hewan' &&
    item.id !== 'hitung_buah' &&
    item.id !== 'tebak_tubuh' &&
    item.id !== 'memori_campur' &&
    item.id !== 'hitung_buah_2'
    ) 
     {
    bicara(`Yuk belajar ${item.judul}`);
  }

  if (item.id === 'huruf') renderHuruf();
  else if (item.id === 'angka') renderAngka();
  else if (item.id === 'warna') renderWarna();
  else if (item.id === 'hewan') renderHewan();
  else if (item.id === 'memori_hewan') renderMemori();
  else if (item.id === 'game_warna') renderTebakWarna();
  else if (item.id === 'buah') renderBuah();
  else if (item.id === 'hitung_buah') renderHitungBuah();
  else if (item.id === 'anggota_tubuh') renderTubuh();
  else if (item.id === 'tebak_tubuh') renderTebakTubuh();
  else if (item.id === 'memori_campur') renderMemoriCampur();
  else if (item.id === 'hitung_buah_2') renderHitungBuah2();
  else if (item.id === 'profesi') renderProfesi();
  else if (item.id === 'cuaca') renderCuaca();
  else if (item.id === 'perlengkapan_cuaca') renderPerlengkapanCuaca();
  else if (item.id === 'pola') renderPola();
  else if (item.id === 'urutkan_ukuran') renderUrutkanUkuran();
}

function renderHuruf() {
  dataHuruf.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<span class="big-text" style="color:#ff4757">${item.h}</span><span class="emoji">${item.e}</span><span class="label">${item.k}</span>`;
    card.onclick = () => {
      elPreview.innerHTML = `<span style="font-size:2.2rem">${item.e}</span> <b>${item.h}</b> untuk <b>${item.k}</b>`;
      bicara(`${item.h}, untuk ${item.k}`);
    };
    elGameArea.appendChild(card);
  });
}

function renderAngka() {
  dataAngka.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<span class="big-text" style="color:#1e90ff">${item.a}</span><span class="label">${item.nama}</span>`;
    card.onclick = () => {
      const bintang = '⭐'.repeat(item.a);
      elPreview.innerHTML = `<b>${item.a} (${item.nama})</b> — ${bintang}`;
      bicara(`${item.nama}`);
    };
    elGameArea.appendChild(card);
  });
}

function renderWarna() {
  dataWarna.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.backgroundColor = item.kode;
    card.style.color = '#fff';
    card.style.borderColor = '#fff';
    card.innerHTML = `<span class="big-text" style="font-size:1.3rem; margin:16px 0;">${item.w}</span>`;
    card.onclick = () => {
      elPreview.innerHTML = `Ini warna <b style="color:${item.kode}">${item.w}</b>`;
      bicara(`Warna ${item.w}`);
    };
    elGameArea.appendChild(card);
  });
}

function renderHewan() {
  dataHewan.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.borderColor = item.warna;
    card.innerHTML = `
      <span class="emoji" style="font-size:2.8rem">${item.e}</span>
      <span class="label" style="font-size:1.15rem; display:block; margin-top:6px;">${item.nama}</span>
    `;
    card.onclick = () => {
      elPreview.innerHTML = `<span style="font-size:2.4rem">${item.e}</span> <b>${item.nama}</b>: "${item.suara}"`;
      putarAudio(item.fileSuara, `Ini ${item.nama}. Suaranya, ${item.suara}`);
    };
    elGameArea.appendChild(card);
  });
}

// ==========================================
// MINI-GAME: MEMORI HEWAN (HARI 5)
// ==========================================
function renderMemori() {
  elGameArea.innerHTML = '';
  elGameArea.className = '';
  elPreview.innerHTML = 'Cari <b>2 gambar hewan</b> yang sama ya! 👇';
  bicara('Ayo cari dua gambar hewan yang sama!');

  const pilihan = dataHewan.slice(0, 6);
  const kartuAcak = [...pilihan, ...pilihan].sort(() => Math.random() - 0.5);

  let pertama = null;
  let kedua = null;
  let kunci = false;
  let pasangCocok = 0;

  const grid = document.createElement('div');
  grid.className = 'grid-memori';

  kartuAcak.forEach((hewan) => {
    const card = document.createElement('div');
    card.className = 'memori-card tutup';
    card.textContent = '❓';
    card.dataset.nama = hewan.nama;

    card.onclick = () => {
      if (kunci || card.classList.contains('buka') || card.classList.contains('cocok')) return;

      card.classList.remove('tutup');
      card.classList.add('buka');
      card.textContent = hewan.e;

      if (!pertama) {
        pertama = card;
        return;
      }

      kedua = card;
      kunci = true;

      if (pertama.dataset.nama === kedua.dataset.nama) {
        pertama.classList.add('cocok');
        kedua.classList.add('cocok');
        elPreview.innerHTML = `Hebat! Kamu menemukan pasangan <b>${hewan.nama}</b> ${hewan.e}`;
        bicara(`Hebat! ${hewan.nama}!`);
        pasangCocok++;

        pertama = null;
        kedua = null;
        kunci = false;

        if (pasangCocok === pilihan.length) {
          setTimeout(() => klaimBintang(), 600);
        }
      } else {
        elPreview.innerHTML = 'Belum sama nih, coba lagi ya! 😊';
        setTimeout(() => {
          pertama.classList.remove('buka');
          pertama.classList.add('tutup');
          pertama.textContent = '❓';

          kedua.classList.remove('buka');
          kedua.classList.add('tutup');
          kedua.textContent = '❓';

          pertama = null;
          kedua = null;
          kunci = false;
        }, 850);
      }
    };

    grid.appendChild(card);
  });

  elGameArea.appendChild(grid);

  const btnUlang = document.createElement('button');
  btnUlang.className = 'btn-ulang-memori';
  btnUlang.textContent = '🔄 Acak Ulang Kartu';
  btnUlang.onclick = () => renderMemori();
  elGameArea.appendChild(btnUlang);
}

// ==========================================
// MINI-GAME: TEBAK WARNA (HARI 6)
// ==========================================
function renderTebakWarna() {
  elGameArea.className = '';
  const totalRonde = 5;
  let ronde = 1;
  let skor = 0;

  function buatRonde() {
    elGameArea.innerHTML = '';

    const acak = [...dataWarna].sort(() => Math.random() - 0.5);
    const pilihan = acak.slice(0, 4);
    const jawaban = pilihan[Math.floor(Math.random() * pilihan.length)];

    elPreview.innerHTML = `Ronde <b>${ronde}/${totalRonde}</b> — Mana warna <b>${jawaban.w}</b>?`;
    bicara(`Yang mana warna ${jawaban.w}?`);

    const infoBox = document.createElement('div');
    infoBox.className = 'soal-warna-box';
    infoBox.innerHTML = `
      <div class="teks-soal">Klik warna <span style="color:${jawaban.kode}; text-decoration:underline;">${jawaban.w}</span>!</div>
      <div class="skor-mini">⭐ Benar: ${skor} / ${totalRonde}</div>
    `;
    elGameArea.appendChild(infoBox);

    const grid = document.createElement('div');
    grid.className = 'grid-tebak-warna';

    let kunci = false;
    pilihan.forEach(item => {
      const btn = document.createElement('button');
      btn.className = 'btn-pilih-warna';
      btn.style.backgroundColor = item.kode;
      btn.setAttribute('aria-label', item.w);

      btn.onclick = () => {
        if (kunci) return;

        if (item.w === jawaban.w) {
          kunci = true;
          skor++;
          btn.classList.add('benar');
          elPreview.innerHTML = `Yeay benar! Itu warna <b>${jawaban.w}</b>! 🎉`;
          bicara(`Benar! Itu warna ${jawaban.w}!`);

          setTimeout(() => {
            if (ronde < totalRonde) {
              ronde++;
              buatRonde();
            } else {
              klaimBintang();
            }
          }, 2000);
        } else {
          btn.classList.add('salah');
          elPreview.innerHTML = `Itu warna <b>${item.w}</b>, coba cari warna <b>${jawaban.w}</b> ya! 😊`;
          bicara(`Bukan, itu warna ${item.w}. Coba lagi ya!`);
        }
      };

      grid.appendChild(btn);
    });

    elGameArea.appendChild(grid);
  }

  buatRonde();
}

// ==========================================
// MATERI: BUAH SEGAR (HARI 7)
// ==========================================
function renderBuah() {
  elGameArea.innerHTML = '';
  elGameArea.className = '';
  elPreview.innerHTML = 'Ayo klik semua buah untuk tahu nama & rasanya! 😋';

  const grid = document.createElement('div');
  grid.className = 'grid-buah';

  const sudahDiklik = new Set();

  dataBuah.forEach(buah => {
    const card = document.createElement('div');
    card.className = 'buah-card';
    card.style.setProperty('--warna-buah', buah.warna);
    card.innerHTML = `
      <span class="emoji-buah">${buah.e}</span>
      <div class="teks-buah">
        <div class="nama-buah">${buah.nama}</div>
        <div class="info-buah" style="background:${buah.warna}25; color:#2f3542;">${buah.rasa}</div>
      </div>
    `;

    card.onclick = () => {
      card.classList.remove('diklik');
      void card.offsetWidth;
      card.classList.add('diklik');

      elPreview.innerHTML = `${buah.e} Ini buah <b>${buah.nama}</b> — rasanya ${buah.rasa.toLowerCase()}!`;
      bicara(`Ini buah ${buah.nama}. Rasanya ${buah.rasa}`);
      sudahDiklik.add(buah.nama);
    };

    grid.appendChild(card);
  });

  elGameArea.appendChild(grid);
}

// ==========================================
// MINI-GAME: HITUNG BUAH (HARI 8)
// ==========================================
function renderHitungBuah() {
  elGameArea.className = '';
  const totalRonde = 5;
  let ronde = 1;
  let skor = 0;

  function buatRonde() {
    elGameArea.innerHTML = '';

    const buah = dataBuah[Math.floor(Math.random() * dataBuah.length)];
    const jumlahBenar = Math.floor(Math.random() * 10) + 1;

    const setPilihan = new Set([jumlahBenar]);
    while (setPilihan.size < 3) {
      const selisih = Math.floor(Math.random() * 5) - 2;
      const kandidat = jumlahBenar + selisih;
      if (kandidat >= 1 && kandidat <= 10) {
        setPilihan.add(kandidat);
      }
    }
    const pilihanAngka = [...setPilihan].sort(() => Math.random() - 0.5);

    const bintangPenuh = '⭐'.repeat(skor);
    const bintangKosong = '⚪'.repeat(totalRonde - skor);

    elPreview.innerHTML = `Ronde <b>${ronde}/${totalRonde}</b> — Klik buahnya untuk menghitung bersama!`;
    bicara(`Ada berapa buah ${buah.nama}? Ayo kita hitung bersama!`);

    const infoBox = document.createElement('div');
    infoBox.className = 'soal-hitung-box';
    infoBox.innerHTML = `
      <div class="bar-bintang-ronde">${bintangPenuh}${bintangKosong}</div>
      <div class="teks-soal">Ada berapa buah <b>${buah.nama}</b> di bawah ini?</div>
      <button class="btn-dengar-lagi" id="btn-ulang-hitung">🔊 Dengar Lagi</button>
    `;
    elGameArea.appendChild(infoBox);

    infoBox.querySelector('#btn-ulang-hitung').onclick = () => {
      bicara(`Ada berapa buah ${buah.nama}?`);
    };

    const areaBuah = document.createElement('div');
    areaBuah.className = 'area-buah-hitung';
    let hitunganSaatIni = 0;

    for (let i = 0; i < jumlahBenar; i++) {
      const span = document.createElement('span');
      span.className = 'item-buah-hitung';
      span.style.animationDelay = `${i * 0.06}s`;
      span.textContent = buah.e;

      span.onclick = () => {
        if (!span.classList.contains('sudah-dihitung')) {
          hitunganSaatIni++;
          span.classList.add('sudah-dihitung');
          span.setAttribute('data-urutan', hitunganSaatIni);
          bicara(`${hitunganSaatIni}`);
        } else {
          const angkaUrutan = span.getAttribute('data-urutan');
          bicara(`${angkaUrutan}`);
        }
      };

      areaBuah.appendChild(span);
    }
    elGameArea.appendChild(areaBuah);

    const gridAngka = document.createElement('div');
    gridAngka.className = 'grid-pilihan-angka';

    let kunci = false;
    pilihanAngka.forEach(angka => {
      const btn = document.createElement('button');
      btn.className = 'btn-angka-hitung';
      btn.textContent = angka;

      btn.onclick = () => {
        if (kunci) return;

        if (angka === jumlahBenar) {
          kunci = true;
          skor++;
          btn.classList.add('benar');
          elPreview.innerHTML = `Yeay benar! Ada <b>${jumlahBenar}</b> buah ${buah.nama}! 🎉`;
          bicara(`Hebat! Ada ${jumlahBenar} buah ${buah.nama}!`);

          setTimeout(() => {
            if (ronde < totalRonde) {
              ronde++;
              buatRonde();
            } else {
              klaimBintang();
            }
          }, 2000);
        } else {
          btn.classList.remove('salah');
          void btn.offsetWidth;
          btn.classList.add('salah');
          elPreview.innerHTML = `Belum tepat, coba klik buahnya satu per satu ya! 😊`;
          bicara(`Belum tepat, ayo hitung lagi ya!`);
        }
      };

      gridAngka.appendChild(btn);
    });

    elGameArea.appendChild(gridAngka);
  }

  buatRonde();
}
// ==========================================
// MATERI: ANGGOTA TUBUH (HARI 9)
// ==========================================
function renderTubuh() {
  elGameArea.innerHTML = '';
  elGameArea.className = '';
  elPreview.innerHTML = 'Ayo klik anggota tubuhnya untuk tahu fungsinya! 😊';

  const grid = document.createElement('div');
  grid.className = 'grid-tubuh';

  const sudahDiklik = new Set();

  dataTubuh.forEach(item => {
    const card = document.createElement('div');
    card.className = 'tubuh-card';
    card.style.setProperty('--warna-tubuh', item.warna);
    card.innerHTML = `
      <span class="emoji-tubuh">${item.e}</span>
      <div class="teks-tubuh">
        <div class="nama-tubuh">${item.nama}</div>
        <div class="fungsi-tubuh" style="background:${item.warna}25; color:#2f3542;">${item.fungsi}</div>
      </div>
    `;

    card.onclick = () => {
      card.classList.remove('diklik');
      void card.offsetWidth;
      card.classList.add('diklik');

      elPreview.innerHTML = `${item.e} Ini <b>${item.nama}</b> — ${item.fungsi.toLowerCase()}!`;
      bicara(`Ini ${item.nama}. ${item.fungsi}`);
      sudahDiklik.add(item.nama);

    };

    grid.appendChild(card);
  });

  elGameArea.appendChild(grid);
}

// ==========================================
// MINI-GAME: TEBAK ANGGOTA TUBUH (HARI 10)
// ==========================================
function renderTebakTubuh() {
  elGameArea.className = '';
  const totalRonde = 5;
  let ronde = 1;
  let skor = 0;

  // Acak urutan soal agar tidak muncul berulang dalam satu sesi
  const urutanSoal = [...dataTubuh].sort(() => Math.random() - 0.5).slice(0, totalRonde);

  function buatRonde() {
    elGameArea.innerHTML = '';

    const jawaban = urutanSoal[ronde - 1];

    // Ambil 2 pengecoh selain jawaban benar
    const pengecoh = dataTubuh
      .filter(item => item.nama !== jawaban.nama)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);

    const pilihan = [jawaban, ...pengecoh].sort(() => Math.random() - 0.5);

    const bintangPenuh = '⭐'.repeat(skor);
    const bintangKosong = '⚪'.repeat(totalRonde - skor);

    const teksTanya = `Mana anggota tubuh yang gunanya ${jawaban.fungsi.toLowerCase()}?`;
    elPreview.innerHTML = `Ronde <b>${ronde}/${totalRonde}</b> — Pilih gambar yang tepat ya! 😊`;
    bicara(teksTanya);

    const infoBox = document.createElement('div');
    infoBox.className = 'soal-tubuh-box';
    infoBox.innerHTML = `
      <div class="bar-bintang-ronde">${bintangPenuh}${bintangKosong}</div>
      <div class="teks-soal">Mana yang gunanya <b>${jawaban.fungsi.toLowerCase()}</b>?</div>
      <button class="btn-dengar-lagi" id="btn-ulang-tubuh">🔊 Dengar Lagi</button>
    `;
    elGameArea.appendChild(infoBox);

    infoBox.querySelector('#btn-ulang-tubuh').onclick = () => {
      bicara(teksTanya);
    };

    const grid = document.createElement('div');
    grid.className = 'grid-tebak-tubuh';

    let kunci = false;
    pilihan.forEach(item => {
      const btn = document.createElement('button');
      btn.className = 'btn-tebak-tubuh';
      btn.style.setProperty('--warna-tubuh', item.warna);
      btn.innerHTML = `
        <span class="emoji-pilihan">${item.e}</span>
        <span class="nama-pilihan">${item.nama}</span>
      `;

      btn.onclick = () => {
        if (kunci) return;

        if (item.nama === jawaban.nama) {
          kunci = true;
          skor++;
          btn.classList.add('benar');
          elPreview.innerHTML = `Hebat! <b>${jawaban.nama}</b> gunanya ${jawaban.fungsi.toLowerCase()}! 🎉`;
          bicara(`Hebat! ${jawaban.nama}, ${jawaban.fungsi}!`);

          setTimeout(() => {
            if (ronde < totalRonde) {
              ronde++;
              buatRonde();
            } else {
              klaimBintang();
            }
          }, 2200);
        } else {
          btn.classList.remove('salah');
          void btn.offsetWidth;
          btn.classList.add('salah');
          elPreview.innerHTML = `Itu <b>${item.nama}</b> (${item.fungsi.toLowerCase()}), coba lagi ya! 😊`;
          bicara(`Bukan, itu ${item.nama}. Coba cari yang ${jawaban.fungsi}!`);
        }
      };

      grid.appendChild(btn);
    });

    elGameArea.appendChild(grid);
  }

  buatRonde();
}

// ==========================================
// MINI-GAME: MEMORI CAMPUR BUAH & TUBUH (HARI 11 - 16 KARTU)
// ==========================================
function renderMemoriCampur() {
  elGameArea.innerHTML = '';
  elGameArea.className = '';
  elPreview.innerHTML = 'Cari <b>8 pasang gambar</b> buah & anggota tubuh yang sama ya! 👇';
  bicara('Ayo cari pasangan gambar buah dan anggota tubuh yang sama!');

  // Ambil 4 buah acak + 4 anggota tubuh acak = 8 pasang (16 kartu)
  const acakBuah = [...dataBuah].sort(() => Math.random() - 0.5).slice(0, 4);
  const acakTubuh = [...dataTubuh].sort(() => Math.random() - 0.5).slice(0, 4);
  const pilihan = [...acakBuah, ...acakTubuh];
  const kartuAcak = [...pilihan, ...pilihan].sort(() => Math.random() - 0.5);

  let pertama = null;
  let kedua = null;
  let kunci = false;
  let pasangCocok = 0;

  // Indikator progres pasangan
  const infoProgres = document.createElement('div');
  infoProgres.className = 'info-progres-memori';
  infoProgres.innerHTML = `⭐ Pasangan Ketemu: <b>0</b> / ${pilihan.length}`;
  elGameArea.appendChild(infoProgres);

  const grid = document.createElement('div');
  grid.className = 'grid-memori-besar';

  kartuAcak.forEach(item => {
    const card = document.createElement('div');
    card.className = 'memori-card-besar tutup';
    card.textContent = '❓';
    card.dataset.nama = item.nama;

    card.onclick = () => {
      if (kunci || card.classList.contains('buka') || card.classList.contains('cocok')) return;

      card.classList.remove('tutup');
      card.classList.add('buka');
      card.innerHTML = `<span>${item.e}</span><span class="label-memori">${item.nama}</span>`;

      if (!pertama) {
        pertama = card;
        return;
      }

      kedua = card;
      kunci = true;

      if (pertama.dataset.nama === kedua.dataset.nama) {
        pertama.classList.add('cocok');
        kedua.classList.add('cocok');
        pasangCocok++;
        infoProgres.innerHTML = `⭐ Pasangan Ketemu: <b>${pasangCocok}</b> / ${pilihan.length}`;
        elPreview.innerHTML = `Hebat! Kamu menemukan pasangan <b>${item.nama}</b> ${item.e}`;
        bicara(`Hebat! ${item.nama}!`);

        pertama = null;
        kedua = null;
        kunci = false;

        if (pasangCocok === pilihan.length) {
          setTimeout(() => klaimBintang(), 800);
        }
      } else {
        elPreview.innerHTML = 'Belum sama nih, coba lagi ya! 😊';
        setTimeout(() => {
          pertama.classList.remove('buka');
          pertama.classList.add('tutup');
          pertama.textContent = '❓';

          kedua.classList.remove('buka');
          kedua.classList.add('tutup');
          kedua.textContent = '❓';

          pertama = null;
          kedua = null;
          kunci = false;
        }, 900);
      }
    };

    grid.appendChild(card);
  });

  elGameArea.appendChild(grid);

  const btnUlang = document.createElement('button');
  btnUlang.className = 'btn-ulang-memori';
  btnUlang.textContent = '🔄 Acak Ulang Kartu';
  btnUlang.onclick = () => renderMemoriCampur();
  elGameArea.appendChild(btnUlang);
}
// ==========================================
// MINI-GAME: HITUNG BUAH 2 - BANDINGKAN JUMLAH (HARI 12)
// ==========================================
// Pengenalan profesi Hari 13, mengikuti pola materi Hari 9.
function renderProfesi() {
  const profesi = [
    { nama: 'Dokter', emoji: '👩‍⚕️', alat: 'stetoskop', tugas: 'memeriksa dan merawat orang sakit' },
    { nama: 'Guru', emoji: '👩‍🏫', alat: 'buku', tugas: 'membantu anak belajar' },
    { nama: 'Pemadam kebakaran', emoji: '👨‍🚒', alat: 'selang air', tugas: 'memadamkan api dan menolong orang' },
    { nama: 'Petani', emoji: '👩‍🌾', alat: 'cangkul', tugas: 'menanam tanaman dan menghasilkan makanan' },
    { nama: 'Koki', emoji: '👨‍🍳', alat: 'panci', tugas: 'memasak makanan' },
    { nama: 'Pilot', emoji: '👩‍✈️', alat: 'pesawat', tugas: 'menerbangkan pesawat' },
    { nama: 'Polisi', emoji: '👮', alat: 'peluit dan seragam', tugas: 'menjaga keamanan dan membantu masyarakat' },
    { nama: 'Dokter hewan', emoji: '🐾', alat: 'alat pemeriksa', tugas: 'merawat hewan yang sakit' },
    { nama: 'Dokter gigi', emoji: '🦷', alat: 'sikat dan kaca gigi', tugas: 'memeriksa dan merawat gigi' },
    { nama: 'Nelayan', emoji: '🎣', alat: 'jala atau pancing', tugas: 'menangkap ikan di laut atau sungai' },
    { nama: 'Tukang kebun', emoji: '🪴', alat: 'sekop dan penyiram', tugas: 'merawat tanaman agar tumbuh subur' },
    { nama: 'Pustakawan', emoji: '📚', alat: 'buku', tugas: 'merapikan buku dan membantu orang menemukan bacaan' }
  ];

  elGameArea.replaceChildren();
  elGameArea.className = 'grid-konten';
  elPreview.textContent = 'Yuk kenali cita-cita dan pekerjaan mereka. Klik kartu untuk mendengar!';

  profesi.forEach(item => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card profesi-kartu';
    card.setAttribute('aria-label', `Pelajari profesi ${item.nama}`);
    card.innerHTML = `<span class="emoji" aria-hidden="true">${item.emoji}</span><span class="label">${item.nama}</span><span class="profesi-detail">Memakai ${item.alat}. ${item.tugas}.</span>`;
    card.addEventListener('click', () => {
      elPreview.textContent = `${item.nama} memakai ${item.alat}. Tugasnya ${item.tugas}.`;
      bicara(`${item.nama}. Memakai ${item.alat}. Tugasnya ${item.tugas}.`);
    });
    elGameArea.appendChild(card);
  });
}

function renderPerlengkapanCuaca() {
  const soal = [
    { cuaca: 'Hujan turun deras. Kamu mau pergi ke luar.', gambarCuaca: '🌧️', gambarAdegan: '🚶🌧️', pilihan: [{teks:'Payung', emoji:'☂️'}, {teks:'Kacamata renang', emoji:'🥽'}, {teks:'Kipas', emoji:'🪭'}], benar: 0, alasan: 'Payung membantu melindungimu dari air hujan.' },
    { cuaca: 'Matahari bersinar terik.', gambarCuaca: '☀️', gambarAdegan: '🧒☀️', pilihan: [{teks:'Jas hujan', emoji:'🧥'}, {teks:'Topi', emoji:'🧢'}, {teks:'Sarung tangan tebal', emoji:'🧤'}], benar: 1, alasan: 'Topi membantu melindungi kepala dari sinar matahari.' },
    { cuaca: 'Udara terasa dingin dan berangin.', gambarCuaca: '🌬️', gambarAdegan: '🧒🍃', pilihan: [{teks:'Jaket', emoji:'🧥'}, {teks:'Baju renang', emoji:'🩱'}, {teks:'Sandal pantai', emoji:'🩴'}], benar: 0, alasan: 'Jaket membantu tubuh tetap hangat saat udara dingin.' },
    { cuaca: 'Langit mendung dan hujan mungkin turun.', gambarCuaca: '🌧️', gambarAdegan: '☁️🏃', pilihan: [{teks:'Jas hujan', emoji:'🧥'}, {teks:'Kacamata hitam', emoji:'🕶️'}, {teks:'Topi pesta', emoji:'🥳'}], benar: 0, alasan: 'Jas hujan membantu menjaga baju tetap kering.' },
    { cuaca: 'Hari cerah. Kamu bermain di luar.', gambarCuaca: '🌤️', gambarAdegan: '🧒🌳☀️', pilihan: [{teks:'Topi dan baju nyaman', emoji:'👕'}, {teks:'Jaket sangat tebal', emoji:'🧥'}, {teks:'Sepatu salju', emoji:'🥾'}], benar: 0, alasan: 'Topi dan baju nyaman cocok dipakai saat bermain di hari cerah.' }
  ];
  let ronde = 0;
  let skor = 0;

  function tampilkanSoal() {
    const item = soal[ronde];
    elGameArea.replaceChildren();
    elPreview.textContent = `Pilih perlengkapan yang cocok dengan cuaca pada gambar.`;
    bicara(`${item.cuaca} Perlengkapan apa yang tepat?`);

    const prompt = document.createElement('div');
    prompt.className = 'card cuaca-pertanyaan';
    prompt.innerHTML = `<span class="emoji" aria-hidden="true">${item.gambarCuaca}</span><span class="cuaca-adegan" aria-hidden="true">${item.gambarAdegan}</span><span class="label">${item.cuaca}</span>`;
    elGameArea.appendChild(prompt);

    const pilihanArea = document.createElement('div');
    pilihanArea.className = 'cuaca-pilihan';
    elGameArea.appendChild(pilihanArea);
    item.pilihan.forEach((pilihan, index) => {
      const tombol = document.createElement('button');
      tombol.type = 'button';
      tombol.className = 'card';
      tombol.setAttribute('aria-label', pilihan.teks);
      tombol.innerHTML = `<span class="emoji" aria-hidden="true">${pilihan.emoji}</span><span class="label">${pilihan.teks}</span>`;
      tombol.addEventListener('click', () => {
        elGameArea.querySelectorAll('button').forEach(b => { b.disabled = true; });
        const benar = index === item.benar;
        if (benar) skor++;
        const pesan = benar ? `Hebat! Betul. ${item.alasan}` : `Belum tepat. Jawaban yang cocok adalah ${item.pilihan[item.benar].teks}. ${item.alasan}`;
        elPreview.textContent = pesan;
        bicara(pesan);
        const lanjut = document.createElement('button');
        lanjut.type = 'button';
        lanjut.className = 'btn-aksi bg-biru';
        lanjut.textContent = ronde + 1 === soal.length ? 'Lihat Hasil' : 'Lanjut';
        lanjut.addEventListener('click', () => {
          ronde++;
          if (ronde < soal.length) tampilkanSoal();
          else {
            elGameArea.replaceChildren();
            const hasil = `Permainan selesai! Kamu menjawab benar ${skor} dari ${soal.length} soal.`;
            elPreview.textContent = hasil;
            bicara(hasil);
          }
        });
        elGameArea.appendChild(lanjut);
      });
      pilihanArea.appendChild(tombol);
    });
  }

  elGameArea.className = 'grid-konten cuaca-game';
  tampilkanSoal();
}

function renderPola() {
  const soal = [
    { pola: ['🔴', '🔵', '🔴', '🔵'], jawaban: '🔴', pilihan: ['🔴', '🟢', '⭐'] },
    { pola: ['⭐', '⭐', '🌙', '⭐', '⭐'], jawaban: '🌙', pilihan: ['☀️', '🌙', '⭐'] },
    { pola: ['🍎', '🍌', '🍇', '🍎', '🍌'], jawaban: '🍇', pilihan: ['🍇', '🍎', '🍌'] },
    { pola: ['🐱', '🐶', '🐶', '🐱', '🐶', '🐶'], jawaban: '🐱', pilihan: ['🐶', '🐱', '🐰'] },
    { pola: ['🟩', '🟨', '🟨', '🟩', '🟨', '🟨'], jawaban: '🟩', pilihan: ['🟨', '🟩', '🟦'] }
  ];
  let ronde = 0;
  let skor = 0;

  function tampilkanSoal() {
    const item = soal[ronde];
    elGameArea.replaceChildren();
    elPreview.textContent = 'Perhatikan polanya. Pilih gambar yang melanjutkan pola.';
    const prompt = document.createElement('div');
    prompt.className = 'card pola-pertanyaan';
    prompt.innerHTML = `<span class="label">Apa gambar berikutnya?</span><span class="pola-urutan" aria-label="Urutan pola">${item.pola.map(g => `<span aria-hidden="true">${g}</span>`).join('')}<span class="pola-kosong" aria-label="Tanda tanya">❓</span></span>`;
    elGameArea.appendChild(prompt);

    const pilihanArea = document.createElement('div');
    pilihanArea.className = 'pola-pilihan';
    elGameArea.appendChild(pilihanArea);
    item.pilihan.forEach(pilihan => {
      const tombol = document.createElement('button');
      tombol.type = 'button';
      tombol.className = 'card';
      tombol.setAttribute('aria-label', `Pilih ${pilihan}`);
      tombol.innerHTML = `<span class="pola-jawaban" aria-hidden="true">${pilihan}</span>`;
      tombol.addEventListener('click', () => {
        if (pilihan !== item.jawaban) {
          elPreview.textContent = 'Coba lagi. Perhatikan urutan gambarnya.';
          bicara('Coba lagi. Perhatikan urutan gambarnya.');
          return;
        }
        skor++;
        pilihanArea.querySelectorAll('button').forEach(b => { b.disabled = true; });
        const pesan = `Benar! Polanya dilanjutkan dengan ${pilihan}.`;
        elPreview.textContent = pesan;
        bicara(pesan);
        ronde++;
        if (ronde < soal.length) {
          setTimeout(tampilkanSoal, 700);
        } else {
          const hasil = `Hebat! Kamu menyelesaikan semua ${soal.length} pola.`;
          elPreview.textContent = hasil;
          bicara(hasil);
        }
      });
      pilihanArea.appendChild(tombol);
    });
  }

  elGameArea.className = 'grid-konten pola-game';
  tampilkanSoal();
}

function renderUrutkanUkuran() {
  window.urutkanUkuranSelesai = false;
  const tahap = 5;
  let ronde = 0;
  let berikutnya = 0;
  let level = [];
  let urutanBenar = [];
  let pilihanSoal = [];
  let menaik = true;
  let dipilih = null;
  const gambar = [
    { emoji: '💧', nama: 'tetes hujan' }, { emoji: '🍎', nama: 'apel' },
    { emoji: '🐟', nama: 'ikan' }, { emoji: '🌼', nama: 'bunga' }, { emoji: '⭐', nama: 'bintang' }
  ];
  elGameArea.className = 'grid-konten urutkan-game';

  const judul = document.createElement('p');
  judul.className = 'urutkan-judul';
  const tanya = document.createElement('p');
  tanya.className = 'urutkan-pertanyaan';
  const sumber = document.createElement('div');
  sumber.className = 'urutkan-sumber';
  sumber.setAttribute('aria-label', 'Kartu tetes untuk diurutkan');
  const jalur = document.createElement('div');
  jalur.className = 'urutkan-jalur';
  jalur.setAttribute('aria-label', 'Urutan dari paling sedikit ke paling banyak');
  elGameArea.append(judul, tanya, sumber, jalur);

  function mulaiRonde() {
    ronde++;
    berikutnya = 0;
    dipilih = null;
    const awal = ronde * 2;
    level = [awal, awal + 2 + Math.floor(Math.random() * 2), awal + 5 + Math.floor(Math.random() * 3)].map(nilai => ({ nilai }));
    menaik = Math.random() < 0.5;
    urutanBenar = menaik ? [...level] : [...level].reverse();
    const benda = gambar[Math.floor(Math.random() * gambar.length)];
    level = level.map(item => ({ ...item, emoji: benda.emoji, nama: benda.nama }));
    pilihanSoal = [...level].sort(() => Math.random() - 0.5);
    judul.textContent = `Tahap ${ronde} dari ${tahap}`;
    tanya.textContent = `Soal: Urutkan ${benda.nama} dari ${menaik ? 'paling sedikit ke paling banyak' : 'paling banyak ke paling sedikit'}.`;
    sumber.replaceChildren();
    jalur.replaceChildren();
    jalur.setAttribute('aria-label', menaik ? 'Jawaban: dari paling sedikit ke paling banyak' : 'Jawaban: dari paling banyak ke paling sedikit');
    jalur.dataset.arah = menaik ? 'naik' : 'turun';
    jalur.dataset.menaik = String(menaik);
    urutanBenar = menaik ? [...level] : [...level].reverse();
    elPreview.textContent = 'Seret kartu tetes ke kotak urutan yang benar.';
    sumber.replaceChildren();
    jalur.replaceChildren();

    for (let posisi = 0; posisi < level.length; posisi++) {
      const tempat = document.createElement('button');
      tempat.type = 'button';
      tempat.className = 'urutkan-tempat';
      tempat.setAttribute('aria-label', `Jawaban urutan ${posisi + 1}`);
      tempat.innerHTML = `<span class="urutkan-label">${posisi + 1}. ${menaik ? 'Sedikit' : 'Banyak'} → ?</span>`;
      tempat.addEventListener('dragover', event => event.preventDefault());
      tempat.addEventListener('drop', event => {
        event.preventDefault();
        pasang(posisi, Number(event.dataTransfer?.getData('text/plain')));
      });
      tempat.addEventListener('click', () => { if (dipilih !== null) pasang(posisi, dipilih); });
      jalur.appendChild(tempat);
    }

    pilihanSoal.forEach(soal => {
      const kartu = document.createElement('button');
      kartu.type = 'button';
      kartu.className = 'urutkan-kartu';
      kartu.draggable = true;
      kartu.dataset.nilai = soal.nilai;
      kartu.setAttribute('aria-label', `${soal.nilai} tetes hujan`);
      kartu.setAttribute('aria-label', `${soal.nilai} ${soal.nama}`);
      kartu.innerHTML = `<span class="urutkan-tetes" aria-hidden="true">${soal.emoji.repeat(soal.nilai)}</span><span>${soal.nilai} ${soal.nama}</span>`;
      kartu.addEventListener('dragstart', event => event.dataTransfer.setData('text/plain', String(soal.nilai)));
      kartu.addEventListener('click', () => {
          dipilih = soal.nilai;
          elPreview.textContent = `Dipilih ${soal.nilai} ${soal.nama}. Sentuh kotak jawaban urutan ${berikutnya + 1}.`;
        });
      sumber.appendChild(kartu);
    });
  }

  function pasang(posisi, nilai) {
    if (posisi !== berikutnya || nilai !== urutanBenar[berikutnya]?.nilai) {
      const menaik = jalur.dataset.menaik === 'true';
      const arahCari = berikutnya === 0 ? (menaik ? 'paling sedikit' : 'paling banyak') : (menaik ? 'lebih banyak' : 'lebih sedikit');
      elPreview.textContent = `Belum tepat. Cari ${arahCari} ${level[0].nama}.`;
      bicara(elPreview.textContent);
      return;
    }
    const kartu = sumber.querySelector(`[data-nilai="${nilai}"]`);
    jalur.children[posisi].replaceChildren(kartu);
    jalur.children[posisi].classList.add('terisi');
    berikutnya++;
    dipilih = null;
    if (berikutnya < level.length) {
      elPreview.textContent = `Benar! Sekarang cari ${level[berikutnya].nilai} tetes.`;
      bicara(elPreview.textContent);
    } else if (ronde < tahap) {
      elPreview.textContent = `Tahap ${ronde} selesai! Jawabannya sudah terlihat. Tekan Lanjut tahap.`;
      bicara(elPreview.textContent);
      elGameArea.querySelectorAll('.urutkan-lanjut').forEach(tombol => tombol.remove());
      const tombolLanjut = document.createElement('button');
      tombolLanjut.type = 'button';
      tombolLanjut.className = 'btn-aksi bg-biru urutkan-lanjut';
      tombolLanjut.textContent = 'Lanjut tahap';
      tombolLanjut.addEventListener('click', mulaiRonde, { once: true });
      elGameArea.appendChild(tombolLanjut);
    } else {
      window.urutkanUkuranSelesai = true;
      elPreview.textContent = 'Semua tahap selesai! Tekan Selesai untuk mendapat bintang.';
      bicara(elPreview.textContent);
    }
  }

  mulaiRonde();
}



function renderCuaca() {
  const topik = [
    { nama: 'Cerah', emoji: '☀️', penjelasan: 'Matahari bersinar terang. Kita bisa bermain di luar, tetapi jangan lupa memakai topi.' },
    { nama: 'Berawan', emoji: '☁️', penjelasan: 'Awan berkumpul di langit. Kadang matahari masih terlihat di balik awan.' },
    { nama: 'Hujan', emoji: '🌧️', penjelasan: 'Air turun dari awan. Gunakan payung atau jas hujan, dan bermainlah di tempat aman.' },
    { nama: 'Angin', emoji: '💨', penjelasan: 'Udara bergerak dan membuat daun bergoyang. Pegang topi agar tidak terbang.' },
    { nama: 'Pelangi', emoji: '🌈', penjelasan: 'Pelangi dapat terlihat saat cahaya matahari bertemu titik-titik air.' },
    { nama: 'Gunung', emoji: '⛰️', penjelasan: 'Gunung adalah bagian alam yang tinggi. Banyak tumbuhan dan hewan hidup di sekitarnya.' },
    { nama: 'Sungai', emoji: '🏞️', penjelasan: 'Sungai adalah aliran air. Kita menjaga sungai dengan tidak membuang sampah ke dalamnya.' },
    { nama: 'Pohon', emoji: '🌳', penjelasan: 'Pohon memberi tempat berteduh dan menjadi rumah bagi banyak hewan.' }
  ];

  elGameArea.replaceChildren();
  elGameArea.className = 'grid-konten';
  elPreview.textContent = 'Yuk amati cuaca dan alam! Pilih gambar untuk belajar.';
  topik.forEach(item => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card';
    card.setAttribute('aria-label', `Pelajari ${item.nama}`);
    card.innerHTML = `<span class="emoji" aria-hidden="true">${item.emoji}</span><span class="label">${item.nama}</span>`;
    card.addEventListener('click', () => {
      elPreview.textContent = item.penjelasan;
      bicara(`${item.nama}. ${item.penjelasan}`);
    });
    elGameArea.appendChild(card);
  });
}

function renderHitungBuah2() {
  elGameArea.className = '';
  const totalRonde = 5;
  let ronde = 1;
  let skor = 0;

  function buatRonde() {
    elGameArea.innerHTML = '';

    // Pilih buah acak
    const buah = dataBuah[Math.floor(Math.random() * dataBuah.length)];

    // Buat dua jumlah yang PASTI berbeda (1 sampai 8)
    const jumlahA = Math.floor(Math.random() * 8) + 1;
    let jumlahB = Math.floor(Math.random() * 8) + 1;
    while (jumlahB === jumlahA) {
      jumlahB = Math.floor(Math.random() * 8) + 1;
    }

    // Acak pertanyaan: lebih banyak atau lebih sedikit
    const tanyaBanyak = Math.random() < 0.5;
    const jawabanBenar = tanyaBanyak
      ? (jumlahA > jumlahB ? 'A' : 'B')
      : (jumlahA < jumlahB ? 'A' : 'B');

    const kataKunci = tanyaBanyak ? 'LEBIH BANYAK' : 'LEBIH SEDIKIT';
    const kelasBadge = tanyaBanyak ? 'highlight-banyak' : 'highlight-sedikit';
    const teksTanya = `Keranjang mana yang buah ${buah.nama}-nya ${kataKunci.toLowerCase()}?`;

    const bintangPenuh = '⭐'.repeat(skor);
    const bintangKosong = '⚪'.repeat(totalRonde - skor);

    elPreview.innerHTML = `Ronde <b>${ronde}/${totalRonde}</b> — Klik buahnya kalau mau bantu hitung ya! 😊`;
    bicara(teksTanya);

    // Kotak soal
    const infoBox = document.createElement('div');
    infoBox.className = 'soal-banding-box';
    infoBox.innerHTML = `
      <div class="bar-bintang-ronde">${bintangPenuh}${bintangKosong}</div>
      <div class="teks-soal">
        Keranjang mana yang buah <b>${buah.nama}</b>-nya<br>
        <span class="highlight-lebih ${kelasBadge}">${kataKunci}</span> ?
      </div>
      <button class="btn-dengar-lagi" id="btn-ulang-banding">🔊 Dengar Lagi</button>
    `;
    elGameArea.appendChild(infoBox);

    infoBox.querySelector('#btn-ulang-banding').onclick = () => bicara(teksTanya);

    // Grid 2 keranjang
    const grid = document.createElement('div');
    grid.className = 'grid-keranjang';

    let kunci = false;

    const dataKeranjang = [
      { kode: 'A', jumlah: jumlahA },
      { kode: 'B', jumlah: jumlahB }
    ];

    dataKeranjang.forEach(kr => {
      const kartu = document.createElement('div');
      kartu.className = 'kartu-keranjang';

      const label = document.createElement('div');
      label.className = 'label-keranjang';
      label.textContent = `🧺 Keranjang ${kr.kode}`;
      kartu.appendChild(label);

      const isi = document.createElement('div');
      isi.className = 'isi-keranjang';
      let hitungan = 0;

      for (let i = 0; i < kr.jumlah; i++) {
        const span = document.createElement('span');
        span.className = 'buah-di-keranjang';
        span.textContent = buah.e;
        span.onclick = () => {
          if (!span.classList.contains('sudah-dihitung')) {
            hitungan++;
            span.classList.add('sudah-dihitung');
            span.setAttribute('data-urutan', hitungan);
            bicara(`${hitungan}`);
          } else {
            bicara(`${span.getAttribute('data-urutan')}`);
          }
        };
        isi.appendChild(span);
      }
      kartu.appendChild(isi);

      const btnPilih = document.createElement('button');
      btnPilih.className = 'btn-pilih-keranjang';
      btnPilih.textContent = `Pilih Keranjang ${kr.kode}`;
      btnPilih.onclick = () => {
        if (kunci) return;

        if (kr.kode === jawabanBenar) {
          kunci = true;
          skor++;
          kartu.classList.add('benar');
          elPreview.innerHTML = `Hebat! Keranjang <b>${kr.kode}</b> isinya <b>${kr.jumlah}</b> ${buah.e} — ${kataKunci.toLowerCase()}! 🎉`;
          bicara(`Hebat! Keranjang ${kr.kode} isinya ${kr.jumlah}, memang ${kataKunci.toLowerCase()}!`);

          setTimeout(() => {
            if (ronde < totalRonde) {
              ronde++;
              buatRonde();
            } else {
              klaimBintang();
            }
          }, 2400);
        } else {
          kartu.classList.remove('salah');
          void kartu.offsetWidth;
          kartu.classList.add('salah');
          elPreview.innerHTML = `Coba bandingkan lagi ya, klik buahnya satu per satu! 😊`;
          bicara(`Belum tepat. Ayo hitung lagi isi kedua keranjang ya!`);
        }
      };
      kartu.appendChild(btnPilih);

      grid.appendChild(kartu);
    });

    elGameArea.appendChild(grid);
  }

  buatRonde();
}


// ==========================================
// 6. NAVIGASI & POPUP BINTANG
// ==========================================
function kembaliKeBeranda() {
  document.getElementById('view-game').classList.add('hidden');
  document.getElementById('view-beranda').classList.remove('hidden');
  renderBeranda();
  if (audioAktif) {
    audioAktif.pause();
    audioAktif.currentTime = 0;
  }
}

function klaimBintang() {
  if (!hariAktif) return;
  if (hariAktif.id === 'urutkan_ukuran' && !window.urutkanUkuranSelesai) {
    elPreview.textContent = 'Selesaikan semua tahap urutan dulu.';
    return;
  }
  if (!selesaiSet.has(hariAktif.id)) {
    selesaiSet.add(hariAktif.id);
    totalBintang += 1;
    localStorage.setItem('taman_tk_bintang', totalBintang);
    localStorage.setItem('taman_tk_selesai', JSON.stringify([...selesaiSet]));
    elBintang.textContent = totalBintang;
  }
  document.getElementById('popup-pesan').textContent = `Kamu sudah menyelesaikan ${hariAktif.judul}!`;
  document.getElementById('popup-menang').classList.remove('hidden');
  bicara('Hebat sekali! Kamu dapat bintang!');
}

function tutupPopup() {
  document.getElementById('popup-menang').classList.add('hidden');
}

// Jalankan pertama kali
renderBeranda();
