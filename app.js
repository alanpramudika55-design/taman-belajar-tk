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
  if (!('speechSynthesis' in window)) {
    if (setelahSelesai) setTimeout(setelahSelesai, 800);
    return;
  }

  window.speechSynthesis.cancel();
  const ucapan = new SpeechSynthesisUtterance(teks);
  const pilihSuara = () => {
    const suara = window.speechSynthesis.getVoices();
    ucapan.voice = suara.find(v => /^id(?:-|_)/i.test(v.lang) && /female|perempuan|wanita|google.*indonesia/i.test(v.name))
      || suara.find(v => /^id(?:-|_)/i.test(v.lang))
      || null;
  };
  pilihSuara();
  ucapan.lang = 'id-ID';
  ucapan.rate = 0.82;
  ucapan.pitch = 1.2;
  ucapan.onend = () => { if (setelahSelesai) setTimeout(setelahSelesai, 400); };
  ucapan.onerror = () => { if (setelahSelesai) setTimeout(setelahSelesai, 400); };
  window.speechSynthesis.speak(ucapan);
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
  { hari: 18, id: 'hari', judul: 'Nama-nama Hari', emoji: '📅', warna: '#1e90ff', status: 'aktif' },
  { hari: 19, id: 'bulan', judul: 'Nama-nama Bulan', emoji: '🗓️', warna: '#2ed573', status: 'aktif' },
  { hari: 20, id: 'musik', judul: 'Alat Musik', emoji: '🎸', warna: '#9b59b6', status: 'aktif' },
  { hari: 21, id: 'keluarga', judul: 'Mengenal Keluarga', emoji: '👨‍👩‍👧‍👦', warna: '#ff9f43', status: 'aktif' },
  { hari: 22, id: 'puzzle_hari', judul: 'Puzzle Huruf & Tebak Hari', emoji: '🧩', warna: '#ff4757', status: 'aktif' },
  { hari: 23, id: 'transportasi', judul: 'Mengenal Alat Transportasi', emoji: '🚗', warna: '#ffa502', status: 'aktif' },
  { hari: 24, id: 'tebak_siluet', judul: 'Tebak Gambar Siluet', emoji: '🕵️', warna: '#9b59b6', status: 'aktif' },
  { hari: 25, id: 'puzzle_empat', judul: 'Puzzle 4 Bagian', emoji: '🧩', warna: '#ff6b81', status: 'aktif' },
  { hari: 26, id: 'hewan_berbahaya', judul: 'Waspada Hewan Berbahaya', emoji: '⚠️', warna: '#e74c3c', status: 'aktif' },
  { hari: 27, id: 'petualangan_adik', judul: 'Pulang Aman!', emoji: '🏡', warna: '#1e90ff', status: 'aktif' },
  { hari: 28, id: 'planet', judul: 'Petualangan ke Luar Angkasa', emoji: '🚀', warna: '#5352ed', status: 'aktif' },
  { hari: 29, id: 'maze_bintang', judul: 'Labirin Cari Bintang', emoji: '🧩', warna: '#ffa502', status: 'aktif' },
  { hari: 30, id: 'kuis_akhir', judul: 'Kuis Semua Materi', emoji: '🏆', warna: '#ff4757', status: 'aktif' }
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
    card.className = `card-hari ${item.status === 'segera' ? 'segera' : ''} ${item.id === 'transportasi' ? 'kartu-profesional' : ''}`;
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
  else if (item.id === 'hari') renderHari();
  else if (item.id === 'bulan') renderBulan();
  else if (item.id === 'musik') renderMusik();
  else if (item.id === 'keluarga') renderKeluarga();
  else if (item.id === 'puzzle_hari') renderPuzzleHari();
  else if (item.id === 'transportasi') renderTransportasi();
  else if (item.id === 'tebak_siluet') renderTebakSiluet();
  else if (item.id === 'puzzle_empat') renderPuzzleEmpat();
  else if (item.id === 'hewan_berbahaya') renderHewanBerbahaya();
  else if (item.id === 'petualangan_adik') renderPetualanganAdik();
  else if (item.id === 'planet') renderPlanet();
  else if (item.id === 'maze_bintang') renderMazeBintang();
  else if (item.id === 'kuis_akhir') renderKuisAkhir();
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
function renderHitungBuah2() {
  const rondeTotal = 5;
  let ronde = 0;
  let skor = 0;
  const buahTersedia = dataBuah.slice(0, 8);

  function tampilkanRonde() {
    elGameArea.replaceChildren();
    const buah = buahTersedia[Math.floor(Math.random() * buahTersedia.length)];
    ronde++;
    const lebihSedikit = ronde % 2 === 0;
    const targetHubungan = lebihSedikit ? 'lebih sedikit' : 'lebih banyak';
    const jawaban = ronde % 2 === 1 ? 'kiri' : 'kanan';
    const jumlahSedikit = Math.floor(Math.random() * 4) + 1;
    const jumlahBanyak = Math.floor(Math.random() * (5 - jumlahSedikit)) + jumlahSedikit + 1;
    const jumlahKiri = jawaban === 'kiri'
      ? (lebihSedikit ? jumlahSedikit : jumlahBanyak)
      : (lebihSedikit ? jumlahBanyak : jumlahSedikit);
    const jumlahKanan = jawaban === 'kanan'
      ? (lebihSedikit ? jumlahSedikit : jumlahBanyak)
      : (lebihSedikit ? jumlahBanyak : jumlahSedikit);
    const penjelasan = `Kelompok ${jawaban} memiliki ${jumlahKiri > jumlahKanan ? Math.max(jumlahKiri, jumlahKanan) : Math.min(jumlahKiri, jumlahKanan)} buah dan merupakan kelompok yang ${targetHubungan}.`;
    
    elPreview.textContent = `Ronde ${ronde} dari ${rondeTotal}. Pilih kelompok yang jumlahnya ${targetHubungan}.`;
    const pertanyaan = document.createElement('p');
    pertanyaan.className = 'profesi-petunjuk';
    pertanyaan.style.gridColumn = '1 / -1';
    pertanyaan.textContent = `Ronde ${ronde}/${rondeTotal} — Mana yang ${targetHubungan}?`;
    elGameArea.appendChild(pertanyaan);

    const kelompok = document.createElement('div');
    kelompok.className = 'hitung-buah-2-kelompok';
    [['kiri', jumlahKiri], ['kanan', jumlahKanan]].forEach(([sisi, jumlah]) => {
      const tombol = document.createElement('button');
      tombol.type = 'button';
      tombol.className = 'hitung-buah-2-pilihan';
      tombol.setAttribute('aria-label', `Kelompok ${sisi}: ${jumlah} ${buah.nama}`);
      tombol.innerHTML = `<span class="hitung-buah-2-buah" aria-hidden="true">${buah.e.repeat(jumlah)}</span><span class="label">Kelompok ${sisi}</span>`;
      tombol.addEventListener('click', () => {
        kelompok.querySelectorAll('button').forEach(item => { item.disabled = true; });
        if (sisi === jawaban) {
          skor++;
          tombol.classList.add('benar');
          elPreview.textContent = `Benar! ${penjelasan}`;
          bicara(`Benar! ${penjelasan}`);
        } else {
          tombol.classList.add('salah');
          elPreview.textContent = `Belum tepat. ${penjelasan}`;
          bicara(`Belum tepat. ${penjelasan}`);
          kelompok.querySelectorAll('button').forEach(item => {
            if (item.getAttribute('aria-label').includes(`Kelompok ${jawaban}:`)) item.classList.add('benar');
          });
        }
        const lanjut = document.createElement('button');
        lanjut.type = 'button';
        lanjut.className = 'btn-aksi bg-hijau';
        lanjut.textContent = ronde < rondeTotal ? 'Lanjut' : 'Lihat Hasil';
        lanjut.addEventListener('click', () => {
          if (ronde < rondeTotal) tampilkanRonde();
          else {
            elGameArea.replaceChildren();
            const hasil = `Selesai! Kamu mendapat ${skor} dari ${rondeTotal} jawaban benar.`;
            elPreview.textContent = hasil;
            bicara(hasil, klaimBintang);
          }
        }, { once: true });
        elGameArea.appendChild(lanjut);
      }, { once: true });
      kelompok.appendChild(tombol);
    });
    elGameArea.appendChild(kelompok);
  }

  elGameArea.className = 'grid-konten hitung-buah-2-game';
  elPreview.textContent = 'Bandingkan jumlah buah. Ketuk kelompok yang lebih banyak atau lebih sedikit sesuai pertanyaan.';
  tampilkanRonde();
}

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

function renderCuaca() {
  const materi = [
    { nama: 'Cerah', emoji: '☀️', penjelasan: 'Matahari bersinar terang. Kita tetap minum air dan berteduh jika terasa panas.' },
    { nama: 'Berawan', emoji: '☁️', penjelasan: 'Awan terlihat di langit. Awan dapat bergerak mengikuti angin.' },
    { nama: 'Hujan', emoji: '🌧️', penjelasan: 'Air turun dari awan. Saat hujan deras, bermainlah di dalam rumah bersama orang dewasa.' },
    { nama: 'Berangin', emoji: '🍃', penjelasan: 'Angin membuat daun bergerak. Jauhi pohon atau benda yang tampak akan jatuh.' },
    { nama: 'Pelangi', emoji: '🌈', penjelasan: 'Pelangi kadang terlihat saat matahari bersinar setelah hujan.' },
    { nama: 'Bunga', emoji: '🌼', penjelasan: 'Bunga tumbuh dari tanaman. Kita dapat merawatnya dengan air dan cahaya matahari.' },
    { nama: 'Pohon', emoji: '🌳', penjelasan: 'Pohon memberi tempat teduh dan menjadi rumah bagi beberapa hewan.' },
    { nama: 'Petir', emoji: '⚡', penjelasan: 'Petir muncul saat badai. Segera masuk ke bangunan bersama orang dewasa dan jauhi tempat terbuka.' }
  ];
  elGameArea.replaceChildren();
  elGameArea.className = 'grid-konten';
  elPreview.textContent = 'Kenali cuaca dan alam. Ketuk kartu untuk mendengar penjelasannya.';

  materi.forEach(item => {
    const kartu = document.createElement('button');
    kartu.type = 'button';
    kartu.className = 'card';
    kartu.setAttribute('aria-label', `${item.nama}. ${item.penjelasan}`);
    kartu.innerHTML = `<span class="emoji" aria-hidden="true">${item.emoji}</span><span class="label">${item.nama}</span>`;
    kartu.addEventListener('click', () => {
      elPreview.textContent = `${item.nama}: ${item.penjelasan}`;
      bicara(`${item.nama}. ${item.penjelasan}`);
    });
    elGameArea.appendChild(kartu);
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

function renderHari() {
  elGameArea.innerHTML = '';
  elGameArea.className = 'grid-konten';
  const hari = [
    { nama: 'Senin', emoji: '🎒', warna: '#54a0ff', kegiatan: 'Kita mulai sekolah dan belajar.' },
    { nama: 'Selasa', emoji: '🧩', warna: '#ff9f43', kegiatan: 'Kita belajar dan bermain.' },
    { nama: 'Rabu', emoji: '🎨', warna: '#a55eea', kegiatan: 'Kita berkreasi dan menggambar.' },
    { nama: 'Kamis', emoji: '⚽', warna: '#26de81', kegiatan: 'Kita bergerak dan berolahraga.' },
    { nama: 'Jumat', emoji: '🌼', warna: '#fed330', kegiatan: 'Kita belajar bersama teman.' },
    { nama: 'Sabtu', emoji: '🛝', warna: '#fd79a8', kegiatan: 'Biasanya waktu bermain dan bersama keluarga.' },
    { nama: 'Minggu', emoji: '🏡', warna: '#20bf6b', kegiatan: 'Waktu beristirahat dan bersama keluarga.' }
  ];
  elPreview.innerHTML = 'Dalam satu minggu ada <b>7 hari</b>. Ketuk kartu untuk mengenal namanya!';
  hari.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.borderColor = item.warna;
    card.style.setProperty('background', `linear-gradient(145deg, ${item.warna} 0%, ${item.warna}cc 100%)`, 'important');
    card.style.boxShadow = '0 6px 0 rgba(35, 48, 75, 0.16)';
    card.style.transform = `translateY(${i % 2 ? 5 : 0}px)`;
    card.innerHTML = `<span class="big-text" style="color:#fff;font-size:1.55rem;text-shadow:0 2px 2px #3338">${item.nama}</span><span class="emoji" style="font-size:2.6rem">${item.emoji}</span><span class="label" style="color:#fff;text-shadow:0 1px 2px #3338">Hari ke-${i + 1}</span>`;
    card.onclick = () => {
      elPreview.innerHTML = `<span style="font-size:2rem">${item.emoji}</span> <b>${item.nama}</b> — ${item.kegiatan}`;
      bicara(`${item.nama}. ${item.kegiatan}`);
    };
    elGameArea.appendChild(card);
  });
}

function renderBulan() {
  elGameArea.innerHTML = '';
  elGameArea.className = 'grid-konten';
  const bulan = [
    { nama: 'Januari', emoji: '🎆', warna: '#e74c3c', kegiatan: 'Bulan pertama dalam setahun.' },
    { nama: 'Februari', emoji: '💌', warna: '#e84393', kegiatan: 'Bulan kedua dalam setahun.' },
    { nama: 'Maret', emoji: '🌱', warna: '#27ae60', kegiatan: 'Bulan ketiga dalam setahun.' },
    { nama: 'April', emoji: '🌦️', warna: '#16a085', kegiatan: 'Bulan keempat dalam setahun.' },
    { nama: 'Mei', emoji: '🌸', warna: '#d35400', kegiatan: 'Bulan kelima dalam setahun.' },
    { nama: 'Juni', emoji: '☀️', warna: '#f39c12', kegiatan: 'Bulan keenam dalam setahun.' },
    { nama: 'Juli', emoji: '🏖️', warna: '#2980b9', kegiatan: 'Bulan ketujuh dalam setahun.' },
    { nama: 'Agustus', emoji: '🇮🇩', warna: '#c0392b', kegiatan: 'Bulan kedelapan dalam setahun.' },
    { nama: 'September', emoji: '📚', warna: '#8e44ad', kegiatan: 'Bulan kesembilan dalam setahun.' },
    { nama: 'Oktober', emoji: '🎃', warna: '#d35400', kegiatan: 'Bulan kesepuluh dalam setahun.' },
    { nama: 'November', emoji: '🍂', warna: '#795548', kegiatan: 'Bulan kesebelas dalam setahun.' },
    { nama: 'Desember', emoji: '🎄', warna: '#16a085', kegiatan: 'Bulan kedua belas dalam setahun.' }
  ];
  elPreview.innerHTML = 'Dalam satu tahun ada <b>12 bulan</b>. Ketuk kartu untuk mengenal namanya!';
  bulan.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.borderColor = item.warna;
    card.style.setProperty('background', `linear-gradient(145deg, ${item.warna} 0%, ${item.warna}cc 100%)`, 'important');
    card.style.boxShadow = '0 6px 0 rgba(35, 48, 75, 0.16)';
    card.style.transform = `translateY(${i % 2 ? 5 : 0}px)`;
    card.innerHTML = `<span class="big-text" style="color:#fff;font-size:1.4rem;text-shadow:0 2px 2px #3338">${item.nama}</span><span class="emoji" style="font-size:2.5rem">${item.emoji}</span><span class="label" style="color:#fff;text-shadow:0 1px 2px #3338">Bulan ke-${i + 1}</span>`;
    card.onclick = () => {
      elPreview.innerHTML = `<span style="font-size:2rem">${item.emoji}</span> <b>${item.nama}</b>, ${item.kegiatan}`;
      bicara(`${item.nama}. ${item.kegiatan}`);
    };
    elGameArea.appendChild(card);
  });
}

function renderMusik() {
  elGameArea.innerHTML = '';
  elGameArea.className = 'grid-konten';
  const alat = [
    { nama: 'Gitar', emoji: '🎸', warna: '#9b59b6', cara: 'Dipetik dengan jari.' },
    { nama: 'Piano', emoji: '🎹', warna: '#2980b9', cara: 'Tutsnya ditekan.' },
    { nama: 'Drum', emoji: '🥁', warna: '#e74c3c', cara: 'Dipukul dengan stik atau tangan.' },
    { nama: 'Seruling', emoji: '🪈', warna: '#16a085', cara: 'Ditiup agar berbunyi.' },
    { nama: 'Biola', emoji: '🎻', warna: '#d35400', cara: 'Dimainkan dengan cara digesek.' },
    { nama: 'Terompet', emoji: '🎺', warna: '#f39c12', cara: 'Ditiup agar berbunyi.' },
    { nama: 'Simbal', emoji: '🎶', warna: '#8e44ad', cara: 'Dua kepingnya dibenturkan.' },
    { nama: 'Marakas', emoji: '🪇', warna: '#27ae60', cara: 'Digoyangkan.' }
  ];
  elPreview.innerHTML = 'Alat musik menghasilkan bunyi dengan cara berbeda. Ketuk kartu untuk mengenalnya!';
  alat.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.borderColor = item.warna;
    card.style.setProperty('background', `linear-gradient(145deg, ${item.warna} 0%, ${item.warna}cc 100%)`, 'important');
    card.style.boxShadow = '0 6px 0 rgba(35, 48, 75, 0.16)';
    card.innerHTML = `<span class="big-text" style="color:#fff;font-size:1.4rem;text-shadow:0 2px 2px #3338">${item.nama}</span><span class="emoji" style="font-size:2.5rem">${item.emoji}</span><span class="label" style="color:#fff;text-shadow:0 1px 2px #3338">${item.cara}</span>`;
    card.onclick = () => {
      elPreview.innerHTML = `<span style="font-size:2rem">${item.emoji}</span> <b>${item.nama}</b>: ${item.cara}`;
      bicara(`${item.nama}. ${item.cara}`);
    };
    elGameArea.appendChild(card);
  });
}

function renderKeluarga() {
  elGameArea.innerHTML = '';
  elGameArea.className = 'grid-konten';
  const anggota = [
    { nama: 'Kakek', gambar: 'kakek.png', panggilan: 'Eyang Kakung', warna: '#27ae60', peran: 'Kakek adalah ayah dari Ayah atau Ibu.' },
    { nama: 'Nenek', gambar: 'nenek.png', panggilan: 'Eyang Putri', warna: '#d35400', peran: 'Nenek adalah ibu dari Ayah atau Ibu.' },
    { nama: 'Ayah', gambar: 'ayah.png', panggilan: 'Papa', warna: '#2980b9', peran: 'Ayah adalah orang tua yang menyayangi dan menjaga kita.' },
    { nama: 'Ibu', gambar: 'ibu.png', panggilan: 'Mama', warna: '#e84393', peran: 'Ibu adalah orang tua yang menyayangi dan menjaga kita.' },
    { nama: 'Kakak', gambar: 'kakak.png', panggilan: 'Kak', warna: '#8e44ad', peran: 'Kakak adalah saudara yang lebih tua.' },
    { nama: 'Adik', gambar: 'adik.png', panggilan: 'Dik', warna: '#16a085', peran: 'Adik adalah saudara yang lebih muda.' },
    { nama: 'Aku', gambar: 'aku.png', panggilan: 'Diriku', warna: '#e67e22', peran: 'Aku juga anggota keluarga yang disayangi.' }
  ];
  elPreview.innerHTML = 'Keluarga setiap anak bisa berbeda. Ketuk satu kartu, atau bacakan semuanya bersama-sama.';
  const bacaSemua = document.createElement('button');
  bacaSemua.type = 'button';
  bacaSemua.className = 'card';
  bacaSemua.style.gridColumn = '1 / -1';
  bacaSemua.style.setProperty('background', 'linear-gradient(145deg, #176b87, #239b8e)', 'important');
  bacaSemua.style.color = '#fff';
  bacaSemua.style.fontWeight = '700';
  bacaSemua.textContent = '🔊 Dengarkan semua anggota keluarga';
  bacaSemua.setAttribute('aria-label', 'Bacakan semua anggota keluarga secara berurutan');
  bacaSemua.onclick = () => {
    const urutan = anggota.map(item => `${item.nama}, ${item.panggilan}. ${item.peran}`).join(' ');
    elPreview.textContent = 'Mari kita sebutkan bersama-sama: ' + anggota.map(item => item.nama).join(', ') + '.';
    bicara(`Mari mengenal anggota keluarga. ${urutan}`);
  };
  elGameArea.appendChild(bacaSemua);
  anggota.forEach(item => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card';
    card.setAttribute('aria-label', `Dengarkan tentang ${item.nama}, panggilan sayang ${item.panggilan}`);
    card.style.borderColor = item.warna;
    card.style.setProperty('background', `linear-gradient(145deg, ${item.warna} 0%, ${item.warna}cc 100%)`, 'important');
    card.style.boxShadow = '0 6px 0 rgba(35, 48, 75, 0.16)';
    card.innerHTML = `<span class="big-text" style="color:#fff;font-size:1.4rem;text-shadow:0 2px 2px #3338">${item.nama}</span><img src="gambar/${item.gambar}" alt="Ilustrasi ${item.nama}" loading="lazy" style="width:100%;height:160px;object-fit:contain"><span class="label" style="color:#fff;text-shadow:0 1px 2px #3338">Contoh panggilan: ${item.panggilan}</span>`;
    card.onclick = () => {
      elPreview.innerHTML = `<img src="gambar/${item.gambar}" alt="Ilustrasi ${item.nama}" style="width:72px;height:72px;object-fit:contain;vertical-align:middle"> <b>${item.nama}</b>, bisa dipanggil <b>${item.panggilan}</b>. ${item.peran}`;
      bicara(`${item.nama}, bisa dipanggil ${item.panggilan}. ${item.peran}`);
    };
    elGameArea.appendChild(card);
  });
}

function renderTebakSiluet() {
  const gambar = [
    { nama: 'Kakek', file: 'kakek.png' }, { nama: 'Nenek', file: 'nenek.png' },
    { nama: 'Ayah', file: 'ayah.png' }, { nama: 'Ibu', file: 'ibu.png' },
    { nama: 'Kakak', file: 'kakak.png' }, { nama: 'Adik', file: 'adik.png' },
    { nama: 'Aku', file: 'aku.png' }
  ];
  const jumlahRonde = 5;
  let ronde = 0;
  const dipakai = new Set();
  elGameArea.replaceChildren();
  elGameArea.className = 'grid-konten';

  function mulaiRonde() {
    if (ronde >= jumlahRonde) {
      elGameArea.replaceChildren();
      const selesai = document.createElement('p');
      selesai.className = 'profesi-petunjuk';
      selesai.textContent = 'Hebat! Semua siluet berhasil ditebak! 🌟';
      elGameArea.appendChild(selesai);
      elPreview.textContent = selesai.textContent;
      bicara('Hebat! Semua gambar siluet berhasil ditebak!', klaimBintang);
      return;
    }

    let jawaban;
    const tersedia = gambar.filter(item => !dipakai.has(item.nama));
    jawaban = tersedia[Math.floor(Math.random() * tersedia.length)];
    dipakai.add(jawaban.nama);
    const pilihan = [jawaban];
    while (pilihan.length < 3) {
      const calon = gambar[Math.floor(Math.random() * gambar.length)];
      if (!pilihan.some(item => item.nama === calon.nama)) pilihan.push(calon);
    }
    pilihan.sort(() => Math.random() - 0.5);
    ronde++;

    elGameArea.replaceChildren();
    const judul = document.createElement('p');
    judul.className = 'profesi-petunjuk';
    judul.textContent = `Tebak siluet: ${ronde} dari ${jumlahRonde}`;
    const bayangan = document.createElement(jawaban.file ? 'img' : 'div');
    bayangan.className = 'siluet-prompt';
    bayangan.setAttribute('aria-label', 'Siluet hitam, gambar apakah ini?');
    bayangan.style.cssText = 'display:grid;place-items:center;width:min(100%,300px);height:250px;object-fit:contain;margin:0 auto 18px;filter:brightness(0);font-size:9rem';
    if (jawaban.file) {
      bayangan.src = `gambar/${jawaban.file}`;
      bayangan.alt = 'Siluet hitam, gambar apakah ini?';
      bayangan.onerror = () => { bayangan.alt = 'Gambar siluet tidak dapat dimuat'; };
    } else {
      bayangan.textContent = jawaban.emoji;
      bayangan.setAttribute('role', 'img');
    }
    judul.style.gridColumn = '1 / -1';
    bayangan.style.gridColumn = '1 / -1';
    const opsiWrap = document.createElement('div');
    opsiWrap.style.cssText = 'grid-column:1 / -1;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:18px;width:100%';
    elGameArea.append(judul, bayangan, opsiWrap);
    elPreview.textContent = 'Lihat bentuk hitamnya, lalu pilih gambar yang cocok di bawah.';

    pilihan.forEach(item => {
      const tombol = document.createElement('button');
      tombol.type = 'button';
      tombol.className = 'card';
      tombol.style.cssText = 'min-height:220px;padding:18px;font-size:1.25rem;font-weight:700';
      tombol.innerHTML = item.file
        ? `<img src="gambar/${item.file}" alt="${item.nama}" loading="lazy" style="display:block;width:100%;height:165px;object-fit:contain;margin:0 auto 10px"><span>${item.nama}</span>`
        : `<span aria-hidden="true" style="display:block;height:165px;font-size:7rem;line-height:165px">${item.emoji}</span><span>${item.nama}</span>`;
      tombol.addEventListener('click', () => {
        if (item === jawaban) {
          tombol.disabled = true;
          tombol.classList.add('siluet-benar');
          bayangan.style.transition = 'filter 1.2s ease';
          bayangan.style.filter = 'brightness(1)';
          if (jawaban.file) bayangan.alt = `Gambar ${jawaban.nama}`;
          else bayangan.setAttribute('aria-label', `Gambar ${jawaban.nama}`);
          elPreview.textContent = `Benar! Ini ${jawaban.nama}. 🎉`;
          bicara(`Benar! Ini ${jawaban.nama}.`, () => setTimeout(mulaiRonde, 1000));
        } else {
          tombol.disabled = true;
          tombol.classList.add('siluet-salah');
          bayangan.classList.remove('siluet-bayangan-salah');
          void bayangan.offsetWidth;
          bayangan.classList.add('siluet-bayangan-salah');
          elPreview.textContent = 'Belum tepat, coba pilihan lain ya!';
          bicara('Belum tepat, coba lagi ya.');
        }
      }, { once: true });
      opsiWrap.appendChild(tombol);
    });
  }

  mulaiRonde();
}

function renderPuzzleEmpat() {
  const daftar = ['puzzel1.png', 'puzzel2.png', 'puzzel3.png'];
  let tahap = 0;
  elGameArea.replaceChildren();
  elGameArea.className = 'grid-konten';

  function tampilkan() {
    const file = daftar[tahap];
    let pilihan = null;
    let sentuhanBagian = null;
    const terpasang = new Set();
    elGameArea.replaceChildren();
    const judul = document.createElement('p');
    judul.className = 'profesi-petunjuk';
    judul.style.gridColumn = '1 / -1';
    judul.textContent = `Puzzle ${tahap + 1} dari ${daftar.length} — pasangkan 4 bagian`;
    const papan = document.createElement('div');
    papan.className = 'puzzle-empat-papan';
    const soalPanel = document.createElement('section');
    soalPanel.className = 'puzzle-empat-panel puzzle-empat-panel-soal';
    soalPanel.innerHTML = '<h3>🧩 Papan Puzzle</h3><p>Letakkan potongan pada tempat yang cocok.</p>';
    soalPanel.appendChild(papan);
    const potongan = document.createElement('div');
    potongan.className = 'puzzle-empat-potongan';
    const jawabanPanel = document.createElement('section');
    jawabanPanel.className = 'puzzle-empat-panel puzzle-empat-panel-jawaban';
    jawabanPanel.innerHTML = '<h3>✋ Pilihan Potongan</h3><p>Seret potongan ke papan.</p>';
    jawabanPanel.appendChild(potongan);
    const areaPuzzle = document.createElement('div');
    areaPuzzle.className = 'puzzle-empat-area';
    areaPuzzle.append(soalPanel, jawabanPanel);
    elGameArea.append(judul, areaPuzzle);
    elPreview.textContent = 'Pilih potongan gambar, lalu pilih tempat yang cocok di papan.';
    areaPuzzle.addEventListener('pointerdown', event => {
      const sumber = event.target.closest('.puzzle-empat-potongan-item');
      if (event.pointerType === 'touch' && sumber && potongan.contains(sumber) && !sumber.disabled) {
        sentuhanBagian = Number(sumber.dataset.bagian);
      }
    });
    areaPuzzle.addEventListener('pointerup', event => {
      if (sentuhanBagian === null) return;
      const bagian = sentuhanBagian;
      sentuhanBagian = null;
      const tujuan = document.elementFromPoint(event.clientX, event.clientY)?.closest('.puzzle-empat-slot');
      if (tujuan && papan.contains(tujuan)) pasang(bagian, Number(tujuan.dataset.bagian), tujuan);
    });
    areaPuzzle.addEventListener('pointercancel', () => { sentuhanBagian = null; });

    const urutan = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
    const buatBagian = (bagian, kelas) => {
      const tombol = document.createElement('button');
      tombol.type = 'button';
      tombol.className = kelas;
      tombol.setAttribute('aria-label', `Potongan puzzle ${bagian + 1}`);
      const posisi = `${bagian % 2 ? '100%' : '0%'} ${bagian > 1 ? '100%' : '0%'}`;
      tombol.dataset.bagian = bagian;
      tombol.style.backgroundImage = `url("gambar/${file}")`;
      tombol.style.backgroundPosition = posisi;
      tombol.style.backgroundSize = '200% 200%';
      if (kelas === 'puzzle-empat-potongan-item') {
        tombol.draggable = true;
        tombol.addEventListener('dragstart', event => {
          event.dataTransfer.setData('text/plain', String(bagian));
          event.dataTransfer.effectAllowed = 'move';
        });
      } else {
        tombol.addEventListener('dragover', event => event.preventDefault());
        tombol.addEventListener('drop', event => {
          event.preventDefault();
          pasang(Number(event.dataTransfer.getData('text/plain')), bagian, tombol);
        });
      }
      tombol.addEventListener('click', () => {
        if (kelas === 'puzzle-empat-potongan-item') {
          if (terpasang.has(bagian)) return;
          pilihan = bagian;
          potongan.querySelectorAll('button').forEach(b => b.classList.remove('terpilih'));
          tombol.classList.add('terpilih');
          elPreview.textContent = 'Sekarang pilih tempat potongan ini di papan.';
          return;
        }
        if (pilihan === null) return;
        pasang(pilihan, bagian, tombol);
      });
      return tombol;
    };

    function pasang(sumberBagian, bagian, slot) {
      if (terpasang.has(bagian)) return;
      if (sumberBagian !== bagian) {
        elPreview.textContent = 'Belum cocok, coba tempat lain ya!';
        bicara('Belum cocok, coba tempat lain ya.');
        slot.classList.add('puzzle-empat-salah');
        setTimeout(() => slot.classList.remove('puzzle-empat-salah'), 450);
        return;
      }
      slot.classList.add('terisi', 'puzzle-empat-berhasil');
      slot.disabled = true;
      // Hilangkan semua garis dan efek tepi di antara potongan yang sudah benar.
      slot.style.border = '0';
      slot.style.borderRadius = '0';
      slot.style.boxShadow = 'none';
      slot.style.animation = 'none';
      terpasang.add(bagian);
      pilihan = null;
      potongan.querySelectorAll('button').forEach(b => b.classList.remove('terpilih'));
      const item = potongan.querySelector(`[data-bagian="${bagian}"]`);
      if (item) item.disabled = true;
      elPreview.textContent = `Bagus! ${terpasang.size} dari 4 potongan sudah terpasang.`;
      bicara('Bagus! Potongannya cocok.');
      if (terpasang.size === 4) {
        const gambarUtuh = document.createElement('img');
        gambarUtuh.src = `gambar/${file}`;
        gambarUtuh.alt = 'Gambar puzzle yang sudah tersusun lengkap';
        gambarUtuh.className = 'puzzle-empat-gambar-utuh';
        areaPuzzle.replaceChildren(gambarUtuh);
        if (tahap < daftar.length - 1) {
          elPreview.textContent = 'Hebat! Puzzle selesai. Lanjut ke gambar berikutnya!';
          bicara('Hebat! Puzzle selesai.', () => {
            tahap++;
            tampilkan();
          });
        } else {
          elPreview.textContent = 'Hebat! Semua puzzle selesai!';
          bicara('Hebat! Semua puzzle selesai!', klaimBintang);
        }
      }
    }

    for (let bagian = 0; bagian < 4; bagian++) papan.appendChild(buatBagian(bagian, 'puzzle-empat-slot'));
    urutan.forEach(bagian => {
      const tombol = buatBagian(bagian, 'puzzle-empat-potongan-item');
      tombol.dataset.bagian = bagian;
      potongan.appendChild(tombol);
    });
  }

  tampilkan();
}

function renderPetualanganAdik() {
  const level = [
    { start: 12, tujuan: 3, bahaya: [5, 10, 14], nama: 'Menuju Rumah', tujuanEmoji: '🏠', tujuanNama: 'Rumah' },
    { start: 12, tujuan: 2, bahaya: [4, 6, 11, 13], nama: 'Menuju Sekolah', tujuanEmoji: '🏫', tujuanNama: 'Sekolah' },
    { start: 12, tujuan: 0, bahaya: [5, 7, 10, 14], nama: 'Menuju Taman', tujuanEmoji: '🌳', tujuanNama: 'Taman' },
    { start: 15, tujuan: 0, bahaya: [6, 9, 13], nama: 'Menuju Perpustakaan', tujuanEmoji: '📚', tujuanNama: 'Perpustakaan' },
    { start: 15, tujuan: 3, bahaya: [5, 8, 10, 13], nama: 'Menuju Rumah dengan Aman', tujuanEmoji: '🏠', tujuanNama: 'Rumah' }
  ];
  let tahap = 0;
  let posisi = level[0].start;
  let antrean = [];
  let sedangJalan = false;
  let konteksLangkah = null;
  elGameArea.replaceChildren();
  elGameArea.className = 'grid-konten';

  function bunyiLangkah() {
    if (!suaraAktif) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    try {
      konteksLangkah ||= new AudioContext();
      if (konteksLangkah.state === 'suspended') konteksLangkah.resume();
      const nada = konteksLangkah.createOscillator();
      const volume = konteksLangkah.createGain();
      const mulai = konteksLangkah.currentTime;
      nada.type = 'sine';
      nada.frequency.setValueAtTime(520, mulai);
      nada.frequency.exponentialRampToValueAtTime(330, mulai + 0.09);
      volume.gain.setValueAtTime(0.0001, mulai);
      volume.gain.exponentialRampToValueAtTime(0.07, mulai + 0.012);
      volume.gain.exponentialRampToValueAtTime(0.0001, mulai + 0.1);
      nada.connect(volume);
      volume.connect(konteksLangkah.destination);
      nada.start(mulai);
      nada.stop(mulai + 0.11);
    } catch { /* Audio langkah hanya efek tambahan; game tetap berjalan tanpa audio. */ }
  }

  function gambarPapan() {
    const data = level[tahap];
    papan.replaceChildren();
    for (let i = 0; i < 16; i++) {
      const petak = document.createElement('div');
      petak.className = `petualangan-petak ${(Math.floor(i / 4) + i % 4) % 2 ? 'petualangan-petak-krem' : ''}`;
      petak.setAttribute('role', 'img');
      petak.setAttribute('aria-label', `Petak ${Math.floor(i / 4) + 1}, ${i % 4 + 1}`);
      if (i === data.tujuan) {
        petak.classList.add('petualangan-tujuan');
        const ikon = document.createElement('span');
        ikon.className = 'petualangan-tujuan-ikon';
        ikon.textContent = data.tujuanEmoji;
        const nama = document.createElement('span');
        nama.className = 'petualangan-tujuan-nama';
        nama.textContent = data.tujuanNama;
        petak.append(ikon, nama);
        petak.setAttribute('aria-label', `Tujuan: ${data.tujuanNama}`);
      } else if (data.bahaya.includes(i)) {
        const hewan = document.createElement('img');
        hewan.src = `gambar/${['singa.png', 'buaya.png', 'ulat.png'][data.bahaya.indexOf(i) % 3]}`;
        hewan.alt = 'Hewan buas, hindari';
        hewan.className = 'petualangan-hewan-gambar';
        hewan.onerror = () => { hewan.replaceWith(document.createTextNode(['🦁', '🐊', '🐍'][data.bahaya.indexOf(i) % 3])); };
        petak.setAttribute('aria-label', 'Hewan buas, hindari');
        petak.appendChild(hewan);
      }
      if (i === posisi) {
        petak.replaceChildren();
        petak.classList.add('petualangan-adik');
        petak.setAttribute('aria-label', 'Posisi Adik');
        const gambarAdik = document.createElement('img');
        gambarAdik.src = 'gambar/adik.png';
        gambarAdik.alt = 'Adik';
        gambarAdik.className = 'petualangan-adik-gambar';
        gambarAdik.onerror = () => { gambarAdik.replaceWith(document.createTextNode('🧒')); };
        petak.appendChild(gambarAdik);
      }
      papan.appendChild(petak);
    }
  }

  const judul = document.createElement('p');
  judul.className = 'profesi-petunjuk';
  judul.style.gridColumn = '1 / -1';
  judul.textContent = 'Bantu Adik pulang dengan aman. Susun panah, lalu tekan JALAN!';
  const panel = document.createElement('section');
  panel.className = 'petualangan-panel';
  const namaLevel = document.createElement('h3');
  const papan = document.createElement('div');
  papan.className = 'petualangan-papan';
  const urutanJudul = document.createElement('h3');
  urutanJudul.textContent = 'Urutan panah';
  const urutan = document.createElement('div');
  urutan.className = 'petualangan-urutan';
  const kontrol = document.createElement('div');
  kontrol.className = 'petualangan-kontrol';
  const status = document.createElement('p');
  status.className = 'petualangan-status';
  const aksi = document.createElement('div');
  aksi.className = 'petualangan-aksi';
  const jalan = document.createElement('button');
  jalan.type = 'button'; jalan.className = 'petualangan-jalan'; jalan.textContent = '▶ JALAN!';
  const ulang = document.createElement('button');
  ulang.type = 'button'; ulang.className = 'petualangan-ulang'; ulang.textContent = '↻ ULANGI';
  panel.append(namaLevel, papan, urutanJudul, urutan, kontrol, aksi, status);
  aksi.append(jalan, ulang);
  elGameArea.append(judul, panel);

  function perbarui() {
    namaLevel.textContent = `Level ${tahap + 1}: ${level[tahap].nama}`;
    urutan.replaceChildren();
    if (!antrean.length) urutan.textContent = 'Belum ada panah';
    antrean.forEach((arah, index) => {
      const chip = document.createElement('span');
      chip.className = 'petualangan-chip';
      chip.textContent = arah.simbol;
      chip.setAttribute('aria-label', `Langkah ${index + 1}: ${arah.nama}`);
      urutan.appendChild(chip);
    });
    status.textContent = `Langkah tersusun: ${antrean.length}`;
    gambarPapan();
  }

  const arahArah = [
    { nama: 'atas', simbol: '⬆️', dx: 0, dy: -1 },
    { nama: 'kiri', simbol: '⬅️', dx: -1, dy: 0 },
    { nama: 'bawah', simbol: '⬇️', dx: 0, dy: 1 },
    { nama: 'kanan', simbol: '➡️', dx: 1, dy: 0 }
  ];
  arahArah.forEach(arah => {
    const tombol = document.createElement('button');
    tombol.type = 'button'; tombol.className = 'petualangan-arah';
    tombol.textContent = arah.simbol; tombol.setAttribute('aria-label', `Tambah langkah ${arah.nama}`);
    tombol.addEventListener('click', () => {
      if (sedangJalan) return;
      if (antrean.length >= 12) { status.textContent = 'Maksimal 12 panah. Tekan ULANGI untuk mulai lagi.'; return; }
      antrean.push(arah); perbarui();
    });
    kontrol.appendChild(tombol);
  });

  ulang.addEventListener('click', () => {
    if (sedangJalan) return;
    posisi = level[tahap].start; antrean = [];
    perbarui(); status.textContent = 'Urutan dihapus. Susun panah lagi.';
  });

  function selesaiLevel() {
    sedangJalan = false;
    if (tahap < level.length - 1) {
      status.textContent = `Berhasil! Adik sampai di ${level[tahap].tujuanNama}. Siap lanjut ke level berikutnya?`;
      bicara(`Berhasil! Adik sampai di ${level[tahap].tujuanNama}.`);
      const lanjut = document.createElement('button');
      lanjut.type = 'button'; lanjut.className = 'petualangan-lanjut'; lanjut.textContent = 'Lanjut level berikutnya →';
      aksi.appendChild(lanjut);
      lanjut.addEventListener('click', () => {
        tahap++; posisi = level[tahap].start; antrean = [];
        aksi.removeChild(lanjut); status.textContent = 'Susun panah menuju sekolah!'; perbarui();
      }, { once: true });
    } else {
      status.textContent = 'Berhasil! Semua tujuan tercapai dengan aman! Kamu mendapat bintang!';
      bicara('Berhasil! Semua tujuan tercapai dengan aman. Kamu mendapat bintang!');
      klaimBintang();
    }
  }

  function jalankan(index) {
    if (index >= antrean.length) {
      sedangJalan = false;
      status.textContent = 'Belum sampai tujuan. Tambah atau ubah panah, lalu coba lagi.';
      jalan.disabled = false;
      return;
    }
    const arah = antrean[index];
    status.textContent = `Adik berjalan ${arah.nama}...`;
    const x = posisi % 4 + arah.dx;
    const y = Math.floor(posisi / 4) + arah.dy;
    if (x < 0 || x > 3 || y < 0 || y > 3) {
      posisi = level[tahap].start; sedangJalan = false; jalan.disabled = false;
      perbarui();
      status.textContent = 'Mentok pinggir! Adik kembali ke posisi awal. Coba susun ulang panah.';
      bicara('Mentok pinggir! Adik kembali ke awal.'); return;
    }
    posisi = y * 4 + x;
    gambarPapan();
    bunyiLangkah();
    if (level[tahap].bahaya.includes(posisi)) {
      panel.classList.add('petualangan-goyang');
      setTimeout(() => panel.classList.remove('petualangan-goyang'), 450);
      posisi = level[tahap].start; sedangJalan = false; jalan.disabled = false;
      perbarui();
      status.textContent = 'Aduh, ada hewan buas! Adik kembali ke awal. Coba jalur lain.';
      bicara('Aduh, ada hewan buas! Adik kembali ke awal.'); return;
    }
    if (posisi === level[tahap].tujuan) {
      jalan.disabled = false;
      selesaiLevel(); return;
    }
    setTimeout(() => jalankan(index + 1), 380);
  }

  jalan.addEventListener('click', () => {
    if (sedangJalan || antrean.length === 0) {
      if (!antrean.length) status.textContent = 'Pilih panah dulu sebelum menekan JALAN!';
      return;
    }
    sedangJalan = true; jalan.disabled = true;
    jalankan(0);
  });
  perbarui();
  elPreview.textContent = 'Pilih panah untuk menyusun rute. Hindari hewan buas dan capai tujuan!';
}

function renderPlanet() {
  const objek = [
    { nama: 'Roket & Astronot', emoji: '🚀', kelas: 'roket', gambar: 'roket.svg', julukan: 'Kendaraan penjelajah', cerita: 'Roket terbang membawa astronot menjelajahi luar angkasa. Wuuush!' },
    { nama: 'Matahari', emoji: '☀️', kelas: 'matahari', gambar: 'matahari.png', julukan: 'Bola api hangat', cerita: 'Matahari adalah bintang yang membuat Bumi terang dan hangat pada siang hari.' },
    { nama: 'Bulan', emoji: '🌙', kelas: 'bulan', gambar: 'bulan.png', julukan: 'Teman malam kita', cerita: 'Bulan tampak menemani kita pada malam hari dan memantulkan cahaya Matahari.' },
    { nama: 'Bintang', emoji: '⭐', kelas: 'bintang', gambar: 'bintang.png', julukan: 'Kelap-kelip di langit', cerita: 'Bintang adalah benda langit yang bersinar jauh di angkasa.' },
    { nama: 'Bumi', emoji: '🌍', kelas: 'bumi', gambar: 'bumi.png', julukan: 'Rumah kita semua', cerita: 'Bumi punya lautan dan daratan. Di sinilah kita tinggal bersama keluarga.' },
    { nama: 'Mars', emoji: '🔴', kelas: 'mars', gambar: 'mars.png', julukan: 'Planet Merah', cerita: 'Mars tampak kemerahan. Kita mengenalnya sebagai Planet Merah.' },
    { nama: 'Jupiter', emoji: '🪐', kelas: 'jupiter', gambar: 'jupiter.png', julukan: 'Planet raksasa', cerita: 'Jupiter adalah planet terbesar di tata surya kita.' },
    { nama: 'Saturnus', emoji: '🪐', kelas: 'saturnus', gambar: 'saturnus.png', julukan: 'Planet bercincin', cerita: 'Saturnus terkenal dengan cincin besar yang mengelilinginya.' }
  ];
  let sudahDikenal = new Set();
  let sudahSelesai = false;
  elGameArea.replaceChildren();
  elGameArea.className = 'grid-konten planet-game';
  elPreview.textContent = 'Tiga, dua, satu, meluncur! Ketuk kartu untuk mengenal benda langit dan planet.';
  bicara('Tiga, dua, satu, meluncur! Yuk kenali luar angkasa!');

  const pembuka = document.createElement('section');
  pembuka.className = 'planet-pembuka';
  pembuka.innerHTML = '<span aria-hidden="true">🚀</span><div><strong>Halo, Astronot Cilik!</strong><br>Jelajahi benda langit dan planet. Ketuk kartu untuk mendengar ceritanya.</div>';
  elGameArea.appendChild(pembuka);

  const progres = document.createElement('p');
  progres.className = 'planet-progres';
  progres.setAttribute('aria-live', 'polite');
  const kartuArea = document.createElement('div');
  kartuArea.className = 'planet-kartu-area';
  elGameArea.append(kartuArea, progres);

  objek.forEach(item => {
    const kartu = document.createElement('button');
    kartu.type = 'button';
    kartu.className = 'card planet-kartu';
    kartu.setAttribute('aria-label', `Pelajari ${item.nama}. ${item.julukan}.`);
    kartu.innerHTML = item.gambar
      ? `<img class="planet-gambar planet-gambar-asli planet-${item.kelas}" src="gambar/${item.gambar}" alt="Ilustrasi ${item.nama}"><span class="label">${item.nama}</span><span class="planet-julukan">${item.julukan}</span>`
      : `<span class="planet-gambar planet-${item.kelas}" aria-hidden="true">${item.emoji}</span><span class="label">${item.nama}</span><span class="planet-julukan">${item.julukan}</span>`;
    if (item.kelas === 'roket') {
      const gambarRoket = kartu.querySelector('img');
      gambarRoket.addEventListener('error', () => {
        gambarRoket.replaceWith(Object.assign(document.createElement('span'), {
          className: 'planet-gambar planet-roket', textContent: item.emoji, ariaHidden: 'true'
        }));
      }, { once: true });
    }
    kartu.addEventListener('click', () => {
      kartu.classList.add('planet-dikenal');
      sudahDikenal.add(item.nama);
      progres.textContent = `Sudah dikenali ${sudahDikenal.size} dari ${objek.length} benda langit dan planet.`;
      const pesan = `${item.nama}. ${item.julukan}. ${item.cerita}`;
      elPreview.textContent = pesan;
      bicara(pesan);
      if (sudahDikenal.size === objek.length && !sudahSelesai) {
        sudahSelesai = true;
        progres.textContent = 'Hebat! Semua benda langit dan planet sudah kamu kenal!';
        bicara('Hebat! Semua benda langit dan planet sudah kamu kenal!', klaimBintang);
      }
    });
    kartuArea.appendChild(kartu);
  });
  progres.textContent = `Sudah dikenali 0 dari ${objek.length} benda langit dan planet.`;
}

function renderKuisAkhir() {
  window.kuisAkhirSelesai = false;
  const soal = [
    { hari: 1, tanya: 'Huruf apa yang mengawali kata Apel?', opsi: ['A', 'B', 'C'], benar: 'A' },
    { hari: 2, tanya: 'Angka setelah 6 adalah?', opsi: ['5', '7', '9'], benar: '7' },
    { hari: 3, tanya: 'Warna daun yang sehat biasanya?', opsi: ['Hijau', 'Ungu', 'Biru'], benar: 'Hijau' },
    { hari: 4, tanya: 'Hewan yang berbunyi meong adalah?', opsi: ['Kucing', 'Sapi', 'Bebek'], benar: 'Kucing' },
    { hari: 5, tanya: 'Hewan yang berbunyi kukuruyuk adalah?', opsi: ['Ayam', 'Kucing', 'Sapi'], benar: 'Ayam' },
    { hari: 6, tanya: 'Warna langit cerah biasanya?', opsi: ['Biru', 'Merah', 'Cokelat'], benar: 'Biru' },
    { hari: 7, tanya: 'Buah berkulit kuning dan bentuknya panjang?', opsi: ['Pisang', 'Anggur', 'Ceri'], benar: 'Pisang' },
    { hari: 8, tanya: 'Ada 3 apel lalu ditambah 2. Jumlahnya?', opsi: ['4', '5', '6'], benar: '5' },
    { hari: 9, tanya: 'Bagian tubuh untuk melihat?', opsi: ['Mata', 'Telinga', 'Kaki'], benar: 'Mata' },
    { hari: 10, tanya: 'Kita mencium bau menggunakan?', opsi: ['Hidung', 'Tangan', 'Lutut'], benar: 'Hidung' },
    { hari: 11, tanya: 'Anggota tubuh untuk mendengar suara adalah?', opsi: ['Telinga', 'Mata', 'Hidung'], benar: 'Telinga' },
    { hari: 12, tanya: 'Ada 4 buah di keranjang, lalu masuk 1 lagi. Jadi berapa?', opsi: ['5', '3', '6'], benar: '5' },
    { hari: 13, tanya: 'Siapa yang membantu anak belajar di sekolah?', opsi: ['Guru', 'Pilot', 'Nelayan'], benar: 'Guru' },
    { hari: 14, tanya: 'Apa yang sebaiknya dilakukan saat ada petir?', opsi: ['Masuk ke bangunan bersama orang dewasa', 'Berdiri di tempat terbuka', 'Berlindung di bawah pohon'], benar: 'Masuk ke bangunan bersama orang dewasa' },
    { hari: 15, tanya: 'Perlengkapan yang cocok saat hujan?', opsi: ['Payung', 'Kipas', 'Kacamata renang'], benar: 'Payung' },
    { hari: 16, tanya: 'Pola merah, biru, merah, biru. Setelahnya?', opsi: ['Merah', 'Hijau', 'Kuning'], benar: 'Merah' },
    { hari: 17, tanya: 'Urutan banyak air dari sedikit ke banyak?', opsi: ['1 gelas, 2 gelas, 3 gelas', '3 gelas, 1 gelas, 2 gelas', '2 gelas, 3 gelas, 1 gelas'], benar: '1 gelas, 2 gelas, 3 gelas' },
    { hari: 18, tanya: 'Hari setelah Senin adalah?', opsi: ['Selasa', 'Minggu', 'Jumat'], benar: 'Selasa' },
    { hari: 19, tanya: 'Bulan pertama dalam setahun?', opsi: ['Januari', 'Maret', 'Desember'], benar: 'Januari' },
    { hari: 20, tanya: 'Alat musik yang dimainkan dengan dipetik?', opsi: ['Gitar', 'Drum', 'Seruling'], benar: 'Gitar' },
    { hari: 21, tanya: 'Adik dalam keluarga adalah saudara yang?', opsi: ['Lebih muda', 'Lebih tua', 'Tidak punya keluarga'], benar: 'Lebih muda' },
    { hari: 22, tanya: 'Kata Sapi dimulai dengan huruf apa?', opsi: ['S', 'T', 'P'], benar: 'S' },
    { hari: 23, tanya: 'Kendaraan yang berjalan di rel?', opsi: ['Kereta api', 'Kapal', 'Sepeda'], benar: 'Kereta api' },
    { hari: 24, tanya: 'Nenek dalam keluarga adalah ibu dari siapa?', opsi: ['Ayah atau Ibu', 'Adik', 'Teman'], benar: 'Ayah atau Ibu' },
    { hari: 25, tanya: 'Kendaraan yang membawa anak-anak ke sekolah?', opsi: ['Bus sekolah', 'Kapal', 'Sepeda'], benar: 'Bus sekolah' },
    { hari: 26, tanya: 'Apa yang dilakukan jika melihat hewan berbahaya?', opsi: ['Menjauh dan memberi tahu orang dewasa', 'Mendekati dan menyentuhnya', 'Mengganggunya'], benar: 'Menjauh dan memberi tahu orang dewasa' },
    { hari: 27, tanya: 'Jika tersesat, siapa yang aman dimintai bantuan?', opsi: ['Orang dewasa tepercaya', 'Orang asing yang mengajak pergi', 'Tidak seorang pun'], benar: 'Orang dewasa tepercaya' },
    { hari: 28, tanya: 'Planet tempat kita tinggal?', opsi: ['Bumi', 'Mars', 'Saturnus'], benar: 'Bumi' },
    { hari: 29, tanya: 'Matahari terlihat di langit pada waktu apa?', opsi: ['Siang hari', 'Tengah malam', 'Saat tidur'], benar: 'Siang hari' }
  ];
  const gambarSoal = ['🔤', '🔢', '🌿', '🐱', '🐓', '🔵', '🍌', '🍎', '👀', '👃', '👂', '🧺🍎', '👩‍🏫', '⛈️', '☂️', '🔴🔵', '🥛　🥛🥛　🥛🥛🥛', '📅', '🗓️', '🎸', '👨‍👩‍👧‍👦', '🔤', '🚂', '👵', '🚌', '⚠️🐊', '🏡', '🌍', '☀️'];
  const posisiJawaban = Array.from({ length: soal.length }, (_, i) => i % 3);
  for (let i = posisiJawaban.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [posisiJawaban[i], posisiJawaban[j]] = [posisiJawaban[j], posisiJawaban[i]];
  }
  let nomor = 0;
  let nilai = 0;
  let terkunci = false;

  function tampilkan() {
    terkunci = false;
    const s = soal[nomor];
    const posisiBenar = posisiJawaban[nomor];
    const salah = s.opsi.filter(pilihan => pilihan !== s.benar);
    s.opsi = salah.slice();
    s.opsi.splice(posisiBenar, 0, s.benar);
    elPreview.textContent = `Materi Hari ${s.hari} | Soal ${nomor + 1} dari ${soal.length} | Jawaban benar: ${nilai}`;
    elGameArea.className = 'kuis-akhir';
    elGameArea.innerHTML = `<div class="kuis-kepala"><span class="kuis-label">Materi Hari ${s.hari}</span><span class="kuis-nomor">${nomor + 1} / ${soal.length}</span></div><div class="kuis-progres" role="progressbar" aria-label="Kemajuan kuis" aria-valuemin="0" aria-valuemax="${soal.length}" aria-valuenow="${nomor + 1}"><span style="width:${((nomor + 1) / soal.length) * 100}%"></span></div><div class="kuis-gambar ${s.hari === 17 ? 'kuis-gambar-urutan' : ''}" role="img" aria-label="${s.hari === 17 ? 'Tiga kotak terpisah berisi satu, dua, dan tiga gelas' : `Gambar petunjuk soal: ${s.tanya}`} ">${s.hari === 17 ? '<span class="kuis-gelas-kotak"><span>🥛</span><small>1 gelas</small></span><span class="kuis-gelas-kotak"><span>🥛🥛</span><small>2 gelas</small></span><span class="kuis-gelas-kotak"><span>🥛🥛🥛</span><small>3 gelas</small></span>' : gambarSoal[nomor]}</div><div class="kuis-tanya-bar"><h3 class="kuis-pertanyaan">${s.tanya}</h3><button type="button" class="kuis-dengar" aria-label="Dengarkan ulang soal">🔊 Dengarkan lagi</button></div><div class="kuis-opsi">${s.opsi.map((o, i) => `<button type="button" class="kuis-pilihan" data-jawaban="${i}"><span class="kuis-huruf">${String.fromCharCode(65 + i)}</span><span>${o}</span></button>`).join('')}</div><p class="kuis-umpan" aria-live="polite">Pilih jawabanmu.</p>`;
    bicara(`${s.tanya} Pilih jawabannya. ${s.opsi.map((o, i) => `Pilihan ${String.fromCharCode(65 + i)}, ${o}.`).join(' ')}`, () => {
      elPreview.textContent = `Materi Hari ${s.hari} | Silakan pilih jawabanmu.`;
    });
    elGameArea.querySelector('.kuis-dengar').onclick = () => {
      bicara(`${s.tanya} Pilih jawabannya. ${s.opsi.map((o, i) => `Pilihan ${String.fromCharCode(65 + i)}, ${o}.`).join(' ')}`);
    };
    elGameArea.querySelectorAll('.kuis-pilihan').forEach((btn, i) => {
      btn.onclick = () => {
        if (terkunci) return;
        terkunci = true;
        const benar = s.opsi[i] === s.benar;
        if (benar) nilai++;
        elGameArea.querySelector('.kuis-umpan').textContent = benar ? 'Betul! Hebat!' : `Belum tepat. Jawabannya ${s.benar}.`;
        btn.classList.add(benar ? 'kuis-benar' : 'kuis-salah');
        setTimeout(() => {
          nomor++;
          if (nomor < soal.length) tampilkan();
          else {
            window.kuisAkhirSelesai = true;
            elPreview.textContent = `Kuis selesai! Kamu mendapat ${nilai} dari ${soal.length} jawaban benar.`;
            elGameArea.innerHTML = `<h3 class="kuis-pertanyaan">${nilai >= 9 ? 'Hebat sekali!' : 'Bagus, kamu sudah mencoba!'}</h3><p>Materi kuis: huruf, angka, warna, hewan, buah, tubuh, cuaca, hari, musik, kendaraan, planet, dan keselamatan.</p>`;
          }
        }, 1100);
      };
    });
  }
  tampilkan();
}

function renderMazeBintang() {
  const lebar = 7, tinggi = 7;
  const level = [
    { mulai: 42, tujuan: 6, nama: 'Jalur Bulan' },
    { mulai: 48, tujuan: 4, nama: 'Jalur Bintang' },
    { mulai: 42, tujuan: 32, nama: 'Jalur Planet' },
    { mulai: 48, tujuan: 10, nama: 'Jalur Roket' },
    { mulai: 21, tujuan: 46, nama: 'Jalur Pulang' }
  ];
  const jalur = [
    [42, 35, 28, 21, 14, 7, 0, 1, 2, 3, 4, 5, 6],
    [48, 41, 34, 27, 20, 13, 6, 5, 4],
    [42, 43, 44, 37, 30, 23, 16, 9, 10, 11, 12, 19, 26, 33, 32],
    [48, 41, 34, 27, 20, 13, 6, 5, 4, 11, 10],
    [21, 22, 23, 24, 17, 10, 11, 12, 19, 26, 33, 40, 39, 38, 37, 36, 43, 44, 45, 46]
  ];
  // Cabang pendek buntu menambah tantangan; bagian jalur utama tetap bisa dilalui.
  const cabangBuntu = [
    [29, 30, 37, 44, 22, 23],
    [35, 36, 37, 9, 16, 23],
    [1, 2, 3, 4, 5, 6, 38, 39, 40, 41],
    [35, 36, 37, 9, 16, 23, 12, 19],
    [7, 8, 9, 14, 15, 16, 28, 29, 30]
  ];
  let tahap = 0;
  let dinding = new Set();
  function setDinding() {
    const jalurPasti = new Set(jalur[tahap]);
    const aman = new Set([...jalurPasti, ...cabangBuntu[tahap]]);
    dinding = new Set(Array.from({ length: lebar * tinggi }, (_, i) => i)
      .filter(i => !aman.has(i) && i !== level[tahap].mulai && i !== level[tahap].tujuan));
  }
  setDinding();
  const arah = [
    { nama: 'atas', simbol: '⬆️', dx: 0, dy: -1 },
    { nama: 'kiri', simbol: '⬅️', dx: -1, dy: 0 },
    { nama: 'bawah', simbol: '⬇️', dx: 0, dy: 1 },
    { nama: 'kanan', simbol: '➡️', dx: 1, dy: 0 }
  ];
  let posisi = level[0].mulai, langkah = 0, selesai = false;
  elGameArea.replaceChildren();
  elGameArea.className = 'grid-konten maze-bintang-game';
  elPreview.textContent = 'Bantu penjelajah melewati labirin dan ambil bintang. Gunakan tombol arah atau tombol panah di papan ketik.';

  const judul = document.createElement('p');
  judul.className = 'profesi-petunjuk';
  judul.style.gridColumn = '1 / -1';
  judul.textContent = '🧭 Ayo cari bintang di ujung labirin!';
  const panel = document.createElement('section');
  panel.className = 'maze-bintang-panel';
  const papan = document.createElement('div');
  papan.className = 'maze-bintang-papan';
  papan.setAttribute('role', 'grid');
  const kontrol = document.createElement('div');
  kontrol.className = 'maze-bintang-kontrol';
  const status = document.createElement('p');
  status.className = 'maze-bintang-status';
  status.setAttribute('aria-live', 'polite');
  const ulang = document.createElement('button');
  ulang.type = 'button'; ulang.className = 'petualangan-ulang'; ulang.textContent = '↻ Mulai Lagi';
  const labelLevel = document.createElement('h3');
  labelLevel.className = 'maze-bintang-level';
  panel.append(labelLevel, papan, kontrol, ulang, status);
  elGameArea.append(judul, panel);

  function gambar() {
    papan.replaceChildren();
    const dataLevel = level[tahap];
    panel.className = `maze-bintang-panel maze-tema-${tahap + 1}`;
    labelLevel.textContent = `Level ${tahap + 1} dari ${level.length}: ${dataLevel.nama}`;
    for (let i = 0; i < lebar * tinggi; i++) {
      const sel = document.createElement('div');
      sel.className = 'maze-bintang-sel';
      sel.setAttribute('role', 'gridcell');
      if (dinding.has(i)) {
        const rintangan = ['meteorit', 'satelit', 'komet', 'planet'][Math.floor(i / lebar + i % lebar + tahap) % 4];
        const ikon = { meteorit: '🪨', satelit: '🛰️', komet: '☄️', planet: '🪐' }[rintangan];
        sel.classList.add('maze-bintang-dinding', `maze-rintangan-${rintangan}`);
        sel.textContent = ikon;
        sel.setAttribute('aria-label', `Rintangan ${rintangan}, tidak bisa dilewati`);
      } else sel.setAttribute('aria-label', 'Jalur kosong');
      
      if (i === dataLevel.mulai) sel.classList.add('maze-bintang-mulai');
      if (i === dataLevel.tujuan) { sel.textContent = '⭐'; sel.setAttribute('aria-label', 'Bintang, tujuan'); }
      if (i === posisi) { sel.textContent = '🧑‍🚀'; sel.classList.add('maze-bintang-pemain'); sel.setAttribute('aria-label', 'Penjelajah'); }
      papan.appendChild(sel);
    }
  }

  function gerak(a) {
    if (selesai) return;
    const x = posisi % lebar + a.dx;
    const y = Math.floor(posisi / lebar) + a.dy;
    const berikutnya = y * lebar + x;
    if (x < 0 || x >= lebar || y < 0 || y >= tinggi || dinding.has(berikutnya)) {
      panel.classList.remove('maze-bintang-bentur'); void panel.offsetWidth; panel.classList.add('maze-bintang-bentur');
      status.textContent = 'Terhalang! Coba jalan lain.';
      bicara('Terhalang! Coba jalan lain.');
      return;
    }
    posisi = berikutnya; langkah++; gambar();
    if (posisi === level[tahap].tujuan) {
      selesai = true;
      if (tahap < level.length - 1) {
        status.textContent = `Berhasil! Level ${tahap + 1} selesai. Lanjut ke labirin berikutnya.`;
        bicara(`Berhasil! Level ${tahap + 1} selesai.`);
        const lanjut = document.createElement('button');
        lanjut.type = 'button'; lanjut.className = 'maze-bintang-lanjut'; lanjut.textContent = 'Level berikutnya →';
        panel.insertBefore(lanjut, status);
        lanjut.addEventListener('click', () => {
          tahap++; posisi = level[tahap].mulai; langkah = 0; selesai = false; setDinding();
          lanjut.remove(); status.textContent = `Level ${tahap + 1} dari ${level.length}: ${level[tahap].nama}`;
          gambar();
        }, { once: true });
      } else {
        status.textContent = `Hebat! Semua ${level.length} level selesai. Bintang ditemukan dalam ${langkah} langkah!`;
        bicara('Hebat! Kamu menyelesaikan semua lima level dan mendapat bintang!', klaimBintang);
      }
    } else status.textContent = `Langkah ${langkah}. Terus cari jalan menuju bintang!`;
  }

  arah.forEach(a => {
    const tombol = document.createElement('button');
    tombol.type = 'button'; tombol.className = 'petualangan-arah';
    tombol.textContent = a.simbol; tombol.setAttribute('aria-label', `Gerak ${a.nama}`);
    tombol.addEventListener('click', () => gerak(a));
    kontrol.appendChild(tombol);
  });
  papan.addEventListener('click', event => {
    const sel = event.target.closest('.maze-bintang-sel');
    if (!sel || selesai) return;
    const index = [...papan.children].indexOf(sel);
    const dx = index % lebar - posisi % lebar;
    const dy = Math.floor(index / lebar) - Math.floor(posisi / lebar);
    const a = arah.find(item => item.dx === dx && item.dy === dy);
    if (a) gerak(a);
  });
  const keyHandler = event => {
    if (!elGameArea.isConnected || !elGameArea.classList.contains('maze-bintang-game')) {
      document.removeEventListener('keydown', keyHandler);
      return;
    }
    const a = arah.find(item => item.simbol === ({ ArrowUp: '⬆️', ArrowLeft: '⬅️', ArrowDown: '⬇️', ArrowRight: '➡️' })[event.key]);
    if (a) { event.preventDefault(); gerak(a); }
  };
  document.addEventListener('keydown', keyHandler);
  ulang.addEventListener('click', () => {
    const lanjut = panel.querySelector('.maze-bintang-lanjut');
    if (lanjut) lanjut.remove();
    tahap = 0; posisi = level[0].mulai; langkah = 0; selesai = false; setDinding();
    status.textContent = 'Mulai lagi dari Level 1. Cari jalan menuju bintang!'; gambar();
  });
  status.textContent = 'Ketuk tombol arah atau tekan tombol panah di keyboard.';
  gambar();
}

function renderHewanBerbahaya() {
  const hewan = [
    { nama: 'Ular', gambar: 'ulat.png', bahaya: 'Bisa menggigit atau menyuntikkan bisa.' },
    { nama: 'Buaya', gambar: 'buaya.png', bahaya: 'Gigitannya sangat kuat.' },
    { nama: 'Singa', gambar: 'singa.png', bahaya: 'Hewan liar bertaring dan bercakar.' },
    { nama: 'Lebah', gambar: 'lebah.png', bahaya: 'Dapat menyengat untuk melindungi diri.' },
    { nama: 'Kalajengking', gambar: 'kalajengking.png', bahaya: 'Ekornya dapat menyengat.' },
    { nama: 'Ubur-ubur', gambar: 'uburubur.png', bahaya: 'Beberapa jenis memiliki tentakel yang menyengat.' }
  ];
  elGameArea.replaceChildren();
  elGameArea.className = 'grid-konten';
  elPreview.textContent = 'Lihat dan dengarkan. Hewan liar atau hewan yang tidak dikenal jangan disentuh. Beri tahu orang dewasa.';

  const peringatan = document.createElement('aside');
  peringatan.className = 'transportasi-peringatan';
  peringatan.setAttribute('role', 'note');
  peringatan.textContent = 'Aturan aman: jangan mendekat atau menyentuh hewan yang tidak dikenal. Menjauh perlahan dan panggil orang dewasa.';

  hewan.forEach(item => {
    const kartu = document.createElement('button');
    kartu.type = 'button';
    kartu.className = 'card hewan-berbahaya-kartu';
    kartu.setAttribute('aria-label', `${item.nama}. ${item.bahaya}`);
    kartu.innerHTML = `<img src="gambar/${item.gambar}" alt="${item.nama}" loading="lazy"><span class="label">${item.nama}</span>`;
    kartu.querySelector('img').addEventListener('error', () => {
      kartu.querySelector('img').alt = `Gambar ${item.nama} tidak dapat dimuat`;
    });
    kartu.addEventListener('click', () => {
      elPreview.textContent = `${item.nama}: ${item.bahaya} Jangan didekati atau disentuh. Beri tahu orang dewasa.`;
      bicara(`${item.nama}. ${item.bahaya} Jangan didekati atau disentuh. Beri tahu orang dewasa.`);
    });
    elGameArea.appendChild(kartu);
  });
  elGameArea.appendChild(peringatan);
}

function renderTransportasi() {
  elGameArea.innerHTML = '';
  elGameArea.className = 'grid-konten';
  const kendaraan = [
    { nama: 'Mobil', gambar: 'mobil.jpg', tempat: 'jalan darat', warna: '#ff9f43' },
    { nama: 'Motor', gambar: 'motor.jpg', tempat: 'jalan darat', warna: '#1e90ff' },
    { nama: 'Kereta', gambar: 'keretaapi.jpg', tempat: 'rel', warna: '#9b59b6' },
    { nama: 'Kapal', gambar: 'kapal.jpg', tempat: 'air', warna: '#16a085' },
    { nama: 'Pesawat', gambar: 'pesawat.jpg', tempat: 'udara', warna: '#ff6b81' },
    { nama: 'Sepeda', gambar: 'sepada.jpg', tempat: 'jalan darat', warna: '#2ed573' }
  ];
  elPreview.textContent = 'Yuk kenali kendaraan! Ketuk kartu untuk tahu tempat kendaraan itu berjalan.';
  kendaraan.forEach(item => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card transportasi-card';
    card.setAttribute('aria-label', `${item.nama}, berjalan di ${item.tempat}`);
    card.style.borderColor = item.warna;
    card.innerHTML = `<span class="transportasi-nama">${item.nama}</span><img src="gambar/${item.gambar}" alt="${item.nama}" loading="lazy"><span class="label">Ketuk untuk tahu!</span>`;
    card.onclick = () => {
      elPreview.innerHTML = `<img src="gambar/${item.gambar}" alt="${item.nama}" style="width:96px;height:96px;object-fit:contain;vertical-align:middle"> <b>${item.nama}</b> berjalan di ${item.tempat}.`;
      bicara(`${item.nama} berjalan di ${item.tempat}.`);
    };
    elGameArea.appendChild(card);
  });
  const aman = document.createElement('aside');
  aman.className = 'transportasi-peringatan';
  aman.setAttribute('role', 'note');
  aman.textContent = 'Ingat ya: pakai helm saat naik sepeda, dan menyeberang jalan bersama orang dewasa!';
  elGameArea.appendChild(aman);
}

function renderPuzzleHari() {
  elGameArea.innerHTML = '';
  elGameArea.className = 'grid-konten';
  let ronde = 0;
  let skor = 0;
  let sudahMenjawab = false;
  const soal = [
    { nama: 'Senin', setelah: 'Minggu', emoji: '🎒', warna: '#54a0ff' },
    { nama: 'Selasa', setelah: 'Senin', emoji: '🧩', warna: '#ff9f43' },
    { nama: 'Rabu', setelah: 'Selasa', emoji: '🎨', warna: '#a55eea' },
    { nama: 'Kamis', setelah: 'Rabu', emoji: '⚽', warna: '#26de81' },
    { nama: 'Jumat', setelah: 'Kamis', emoji: '🌼', warna: '#fed330' },
    { nama: 'Sabtu', setelah: 'Jumat', emoji: '🛝', warna: '#fd79a8' },
    { nama: 'Minggu', setelah: 'Sabtu', emoji: '🏡', warna: '#20bf6b' }
  ];
  const progress = document.createElement('p');
  progress.className = 'profesi-petunjuk';
  elGameArea.appendChild(progress);
  const papan = document.createElement('section');
  papan.className = 'card';
  papan.style.gridColumn = '1 / -1';
  papan.style.setProperty('background', 'linear-gradient(145deg, #fff4ca, #fff)', 'important');
  papan.style.borderColor = '#f2ae32';
  papan.style.boxShadow = '0 8px 0 rgba(125, 86, 25, 0.16)';
  papan.style.padding = '24px';
  elGameArea.appendChild(papan);

  function tampilkanRonde() {
    const item = soal[ronde];
    sudahMenjawab = false;
    progress.textContent = `Tebak hari, ${ronde + 1} dari ${soal.length}. Bintang: ${skor}`;
    papan.innerHTML = `<div class="emoji" aria-hidden="true">${item.emoji}</div><p class="profesi-petunjuk">Hari apa yang datang setelah <b>${item.setelah}</b>?</p>`;
    const pilihan = document.createElement('div');
    pilihan.className = 'pola-pilihan';
    const namaLain = soal.filter(h => h.nama !== item.nama).map(h => h.nama);
    const salah1 = namaLain[(ronde + 1) % namaLain.length];
    const salah2 = namaLain[(ronde + 4) % namaLain.length];
    const opsi = [item.nama, salah1, salah2];
    if (ronde % 2) opsi.reverse();
    opsi.forEach(nama => {
      const data = soal.find(h => h.nama === nama);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'card';
      button.style.minHeight = '120px';
      button.style.borderColor = data.warna;
      button.style.setProperty('background', `linear-gradient(145deg, ${data.warna}, ${data.warna}cc)`, 'important');
      button.style.boxShadow = '0 6px 0 rgba(35, 48, 75, 0.16)';
      button.innerHTML = `<span class="emoji" aria-hidden="true">${data.emoji}</span><span class="big-text" style="color:#fff;text-shadow:0 2px 2px #3338">${nama}</span>`;
      button.setAttribute('aria-label', `Jawab ${nama}`);
      button.addEventListener('click', () => {
        if (sudahMenjawab) return;
        if (nama !== item.nama) {
          elPreview.innerHTML = `Belum tepat. <b>${item.setelah}</b> datang sebelum hari yang kamu cari. Coba lagi!`;
          bicara(`Belum tepat. Hari setelah ${item.setelah} adalah apa? Coba lagi.`);
          return;
        }
        sudahMenjawab = true;
        skor++;
        elPreview.innerHTML = `Betul! Setelah <b>${item.setelah}</b> datang <b>${item.nama}</b> ${item.emoji}`;
        bicara(`Betul! Setelah ${item.setelah} datang ${item.nama}.`);
        ronde++;
        if (ronde < soal.length) setTimeout(tampilkanRonde, 900);
        else {
          progress.textContent = `Selesai! Kamu mendapat ${skor} bintang.`;
          papan.innerHTML = '<div class="emoji" aria-hidden="true">🎉</div><p class="profesi-petunjuk">Hebat! Kamu berhasil mengenal urutan nama-nama hari.</p>';
          elPreview.textContent = 'Permainan selesai. Hebat sekali!';
        }
      });
      pilihan.appendChild(button);
    });
    papan.appendChild(pilihan);
    elPreview.textContent = `Pilih jawaban untuk pertanyaan: hari apa setelah ${item.setelah}?`;
    bicara(`Hari apa yang datang setelah ${item.setelah}?`);
  }
  tampilkanRonde();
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
    { emoji: '💧', nama: 'tetes hujan' },
    { emoji: '🍎', nama: 'apel' },
    { emoji: '🐟', nama: 'ikan' },
    { emoji: '🌼', nama: 'bunga' },
    { emoji: '⭐', nama: 'bintang' }
  ];

  elGameArea.className = 'grid-konten urutkan-game';

  function mulaiRonde() {
    ronde++;
    berikutnya = 0;
    dipilih = null;
    elGameArea.replaceChildren();

    const awal = ronde;
    level = [
      awal,
      awal + 2 + Math.floor(Math.random() * 2),
      awal + 5 + Math.floor(Math.random() * 2)
    ].map(nilai => ({ nilai }));

    menaik = Math.random() < 0.5;
    const benda = gambar[Math.floor(Math.random() * gambar.length)];
    level = level.map(item => ({ ...item, emoji: benda.emoji, nama: benda.nama }));
    urutanBenar = menaik ? [...level] : [...level].reverse();
    pilihanSoal = [...level].sort(() => Math.random() - 0.5);

    const bintangPenuh = '⭐'.repeat(ronde - 1);
    const bintangKosong = '⚪'.repeat(tahap - (ronde - 1));
    const teksArah = menaik ? 'SEDIKIT → BANYAK' : 'BANYAK → SEDIKIT';
    const kelasArah = menaik ? 'urutkan-badge-naik' : 'urutkan-badge-turun';

    // Kotak Header Soal 3D
    const headerBox = document.createElement('div');
    headerBox.className = 'urutkan-header-box';
    headerBox.innerHTML = `
      <div class="urutkan-bar-bintang">${bintangPenuh}${bintangKosong}</div>
      <p class="urutkan-judul">Tahap ${ronde} dari ${tahap}</p>
      <p class="urutkan-pertanyaan">
        Urutkan <b>${benda.nama}</b> ${benda.emoji} dari<br>
        <span class="urutkan-badge-arah ${kelasArah}">${teksArah}</span>
      </p>
    `;
    elGameArea.appendChild(headerBox);

    elPreview.innerHTML = 'Sentuh <b>kartu gambar</b> di atas, lalu sentuh <b>kotak nomor 1, 2, 3</b> di bawah ya! 😊';

    // Area Sumber (Kartu Acak)
    const sumberWrap = document.createElement('div');
    sumberWrap.className = 'urutkan-wrap';
    sumberWrap.innerHTML = `<span class="urutkan-label-area">🧩 Pilih Kartu</span>`;
    const sumber = document.createElement('div');
    sumber.className = 'urutkan-sumber';
    sumber.setAttribute('aria-label', 'Kartu benda untuk diurutkan');
    sumberWrap.appendChild(sumber);

    // Area Jalur Jawaban
    const jalurWrap = document.createElement('div');
    jalurWrap.className = 'urutkan-wrap';
    jalurWrap.innerHTML = `<span class="urutkan-label-area">🎯 Susun di Sini</span>`;
    const jalur = document.createElement('div');
    jalur.className = 'urutkan-jalur';
    jalur.dataset.menaik = String(menaik);
    jalurWrap.appendChild(jalur);

    elGameArea.append(sumberWrap, jalurWrap);

    // Buat 3 kotak jawaban
    for (let posisi = 0; posisi < level.length; posisi++) {
      const tempat = document.createElement('button');
      tempat.type = 'button';
      tempat.className = 'urutkan-tempat';
      tempat.setAttribute('aria-label', `Jawaban urutan ${posisi + 1}`);
      const petunjukSlot = posisi === 0
        ? (menaik ? 'Paling Sedikit' : 'Paling Banyak')
        : (posisi === 2 ? (menaik ? 'Paling Banyak' : 'Paling Sedikit') : 'Tengah');

      tempat.innerHTML = `
        <span class="urutkan-nomor-slot">${posisi + 1}</span>
        <span class="urutkan-label">${petunjukSlot}</span>
      `;
      tempat.addEventListener('dragover', event => event.preventDefault());
      tempat.addEventListener('drop', event => {
        event.preventDefault();
        pasang(posisi, Number(event.dataTransfer?.getData('text/plain')));
      });
      tempat.addEventListener('click', () => {
        if (dipilih !== null) pasang(posisi, dipilih);
      });
      jalur.appendChild(tempat);
    }

    // Buat 3 kartu acak
    pilihanSoal.forEach(soal => {
      const kartu = document.createElement('button');
      kartu.type = 'button';
      kartu.className = 'urutkan-kartu';
      kartu.draggable = true;
      kartu.dataset.nilai = soal.nilai;
      kartu.setAttribute('aria-label', `${soal.nilai} ${soal.nama}`);
      kartu.innerHTML = `
        <span class="urutkan-tetes" aria-hidden="true">${soal.emoji.repeat(soal.nilai)}</span>
        <span class="urutkan-jumlah-badge">${soal.nilai} ${soal.nama}</span>
      `;
      kartu.addEventListener('dragstart', event => {
        dipilih = soal.nilai;
        event.dataTransfer.setData('text/plain', String(soal.nilai));
      });
      kartu.addEventListener('click', () => {
        sumber.querySelectorAll('.urutkan-kartu').forEach(k => k.classList.remove('terpilih'));
        kartu.classList.add('terpilih');
        dipilih = soal.nilai;
        elPreview.innerHTML = `Dipilih <b>${soal.nilai} ${soal.nama}</b> — sentuh kotak nomor <b>${berikutnya + 1}</b> ya!`;
      });
      sumber.appendChild(kartu);
    });

    function pasang(posisi, nilai) {
      if (posisi !== berikutnya || nilai !== urutanBenar[berikutnya]?.nilai) {
        const arahCari = berikutnya === 0
          ? (menaik ? 'paling sedikit' : 'paling banyak')
          : (menaik ? 'lebih banyak' : 'lebih sedikit');
        elPreview.innerHTML = `Belum tepat nih, cari yang <b>${arahCari}</b> ya! 😊`;
        bicara(`Belum tepat. Cari yang ${arahCari}.`);
        return;
      }

            const kartu = sumber.querySelector(`[data-nilai="${nilai}"]`);
      if (!kartu || kartu.classList.contains('sudah-dipasang')) return;

      // 1. Kloning kartu untuk dimasukkan ke kotak jawaban "Susun di Sini"
      const salinan = kartu.cloneNode(true);
      salinan.classList.remove('terpilih');
      salinan.draggable = false;
      jalur.children[posisi].replaceChildren(salinan);
      jalur.children[posisi].classList.add('terisi');

      // 2. Kartu asli tetap tinggal di "Pilih Kartu", tapi dibuat samar & terkunci
      kartu.classList.remove('terpilih');
      kartu.classList.add('sudah-dipasang');
      kartu.draggable = false;

      berikutnya++;
      dipilih = null;

      if (berikutnya < level.length) {
        elPreview.innerHTML = `Hebat! Sekarang cari untuk kotak nomor <b>${berikutnya + 1}</b>! 💪`;
        bicara('Benar! Lanjut lagi ya.');
      } else if (ronde < tahap) {
        elPreview.innerHTML = `Yeay! Tahap <b>${ronde}</b> selesai! 🎉`;
        bicara(`Hebat! Tahap ${ronde} selesai!`, () => {
          const tombolLanjut = document.createElement('button');
          tombolLanjut.type = 'button';
          tombolLanjut.className = 'btn-aksi bg-biru urutkan-lanjut';
          tombolLanjut.textContent = 'Lanjut Tahap ➡';
          tombolLanjut.addEventListener('click', mulaiRonde, { once: true });
          elGameArea.appendChild(tombolLanjut);
        });
      } else {
        window.urutkanUkuranSelesai = true;
        elPreview.innerHTML = 'Yeay! Semua tahap selesai! 🌟🎉';
        bicara('Hebat sekali! Semua tahap sudah selesai!', () => {
          klaimBintang();
        });
      }
    }
  }

  mulaiRonde();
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
  if (hariAktif.id === 'kuis_akhir' && !window.kuisAkhirSelesai) {
    elPreview.textContent = 'Jawab semua soal sampai selesai dulu ya.';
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
