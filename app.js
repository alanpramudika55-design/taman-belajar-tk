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

function bicara(teks) {
  if (!suaraAktif || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const ucapan = new SpeechSynthesisUtterance(teks);
  ucapan.lang = 'id-ID';
  ucapan.rate = 0.95;
  ucapan.pitch = 1.2;
  window.speechSynthesis.speak(ucapan);
}
let audioAktif = null;

function putarAudio(pathFile, teksCadangan) {
  if (!suaraAktif) return;

  // Hentikan suara sebelumnya agar tidak bertumpuk
  window.speechSynthesis.cancel();
  if (audioAktif) {
    audioAktif.pause();
    audioAktif.currentTime = 0;
  }

  audioAktif = new Audio(pathFile);
  audioAktif.play().catch(() => {
    // Jika file MP3 belum ada / gagal dimuat, otomatis kembali pakai TTS
    if (teksCadangan) bicara(teksCadangan);
  });
}

// ==========================================
// 2. DATA LAMA KAMU (HARI 1, 2, 3)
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

// ==========================================
// 3. DAFTAR 30 MATERI & MINI-GAME
// (Tiap hari cukup ubah status: 'aktif' & tambahkan fungsi render-nya!)
// ==========================================
const daftar30Hari = [
  { hari: 1, id: 'huruf', judul: 'Huruf A-Z', emoji: '🔤', warna: '#ff6b81', status: 'aktif', baru: false },
  { hari: 2, id: 'angka', judul: 'Angka 1-10', emoji: '🔢', warna: '#1e90ff', status: 'aktif', baru: false },
  { hari: 3, id: 'warna', judul: 'Mengenal Warna', emoji: '🎨', warna: '#2ed573', status: 'aktif', baru: false },
  { hari: 4, id: 'hewan', judul: 'Suara Hewan', emoji: '🦁', warna: '#ffa502', status: 'aktif', baru: false },
  { hari: 5, id: 'memori_hewan', judul: 'Game Memori', emoji: '🧠', warna: '#2ed573', status: 'aktif', baru: false },
  { hari: 6, id: 'game_warna', judul: 'Tebak Warna', emoji: '🎯', warna: '#ff4757', status: 'aktif', baru: false },
  { hari: 7, id: 'buah', judul: 'Buah Segar', emoji: '🍎', warna: '#ff9f43', status: 'aktif', baru: false },
  { hari: 8, id: 'hitung_buah', judul: 'Hitung Buah', emoji: '🔢', warna: '#2ed573', status: 'aktif', baru: true },
  { hari: 9, id: 'anggota_tubuh', judul: 'Anggota Tubuh', emoji: '🖐️', warna: '#ff9ff3', status: 'segera' },
  { hari: 10, id: 'memori_hewan', judul: 'Game Memori', emoji: '🧠', warna: '#2ed573', status: 'segera' },
  { hari: 11, id: 'tebak_huruf', judul: 'Tebak Huruf', emoji: '❓', warna: '#ff6b81', status: 'segera' },
  { hari: 12, id: 'hitung_buah', judul: 'Hitung Buah', emoji: '🍎', warna: '#ffa502', status: 'segera' },
  { hari: 13, id: 'profesi', judul: 'Cita-cita & Profesi', emoji: '👨‍🚒', warna: '#1e90ff', status: 'segera' },
  { hari: 14, id: 'cuaca', judul: 'Cuaca & Alam', emoji: '🌈', warna: '#70a1ff', status: 'segera' },
  { hari: 15, id: 'keluarga', judul: 'Anggota Keluarga', emoji: '👨‍👩‍👧', warna: '#ff6b81', status: 'segera' },
  { hari: 16, id: 'benda_rumah', judul: 'Benda di Rumah', emoji: '🏠', warna: '#eccc68', status: 'segera' },
  { hari: 17, id: 'benda_kelas', judul: 'Alat Sekolah', emoji: '✏️', warna: '#ffa502', status: 'segera' },
  { hari: 18, id: 'pakaian', judul: 'Pakaian', emoji: '👕', warna: '#7bed9f', status: 'segera' },
  { hari: 19, id: 'musik', judul: 'Alat Musik', emoji: '🎸', warna: '#9b59b6', status: 'segera' },
  { hari: 20, id: 'game_warna', judul: 'Tebak Warna', emoji: '🎯', warna: '#ff4757', status: 'segera' },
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
    const card = document.createElement('div');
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
// 5. BUKA MATERI & ISI KONTEN
// ==========================================
function bukaMateri(item) {
  hariAktif = item;
  document.getElementById('view-beranda').classList.add('hidden');
  document.getElementById('view-game').classList.remove('hidden');
  document.getElementById('game-judul').textContent = `Hari ${item.hari}: ${item.judul}`;
  elGameArea.innerHTML = '';
   elGameArea.className = 'grid-konten';
    elPreview.innerHTML = `Yuk belajar <b>${item.judul}</b>!`;
  if (item.id !== 'game_warna' && item.id !== 'memori_hewan') {
    bicara(`Yuk belajar ${item.judul}`);
  }


   if (item.id === 'huruf') renderHuruf();
  else if (item.id === 'angka') renderAngka();
  else if (item.id === 'warna') renderWarna();
  else if (item.id === 'hewan') renderHewan();

    if (item.id === 'huruf') renderHuruf();
  else if (item.id === 'angka') renderAngka();
  else if (item.id === 'warna') renderWarna();
  else if (item.id === 'hewan') renderHewan();
  else if (item.id === 'memori_hewan') renderMemori();

    if (item.id === 'huruf') renderHuruf();
  else if (item.id === 'angka') renderAngka();
  else if (item.id === 'warna') renderWarna();
  else if (item.id === 'hewan') renderHewan();
  else if (item.id === 'memori_hewan') renderMemori();
  else if (item.id === 'game_warna') renderTebakWarna();

    if (item.id === 'huruf') renderHuruf();
  else if (item.id === 'angka') renderAngka();
  else if (item.id === 'warna') renderWarna();
  else if (item.id === 'hewan') renderHewan();
  else if (item.id === 'memori_hewan') renderMemori();
  else if (item.id === 'game_warna') renderTebakWarna();
  else if (item.id === 'buah') renderBuah();

    elPreview.innerHTML = `Yuk belajar <b>${item.judul}</b>!`;
  if (item.id !== 'game_warna' && item.id !== 'memori_hewan' && item.id !== 'hitung_buah') {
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
  elGameArea.innerHTML = ''; // <-- Tambahkan baris ini agar grid lama dibersihkan dulu!
  elGameArea.className = '';
  elPreview.innerHTML = 'Cari <b>2 gambar hewan</b> yang sama ya! 👇';
  bicara('Ayo cari dua gambar hewan yang sama!');
  
  // ... sisa kode renderMemori kamu tetap sama ...

  // Ambil 6 hewan pertama = 12 kartu (6 pasang)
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

      // Buka kartu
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
        // Cocok!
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
        // Belum cocok, tutup kembali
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
  btnUlang.onclick = () => {
    elGameArea.innerHTML = '';
    renderMemori();
  };
  elGameArea.appendChild(btnUlang);
}

// ==========================================
// MATERI: BUAH SEGAR (HARI 7)
// ==========================================
// ==========================================
// MATERI: BUAH SEGAR (VERSI 3D MENARIK)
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
      // Picu ulang animasi lompat setiap kali diklik
      card.classList.remove('diklik');
      void card.offsetWidth;
      card.classList.add('diklik', 'sudah-dicek');

      elPreview.innerHTML = `${buah.e} Ini buah <b>${buah.nama}</b> — rasanya ${buah.rasa.toLowerCase()}!`;
      bicara(`Ini buah ${buah.nama}. Rasanya ${buah.rasa}`);
      sudahDiklik.add(buah.nama);

      if (sudahDiklik.size === dataBuah.length) {
        setTimeout(() => klaimBintang(), 1500);
      }
    };

    grid.appendChild(card);
  });

  elGameArea.appendChild(grid);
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

    // Acak warna & pilih 1 jawaban benar + 3 pengecoh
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
// MINI-GAME: HITUNG BUAH (VERSI BESAR & INTERAKTIF)
// ==========================================
function renderHitungBuah() {
  elGameArea.className = '';
  const totalRonde = 5;
  let ronde = 1;
  let skor = 0;

  function buatRonde() {
    elGameArea.innerHTML = '';

    // Pilih buah acak & jumlah 1 sampai 10
    const buah = dataBuah[Math.floor(Math.random() * dataBuah.length)];
    const jumlahBenar = Math.floor(Math.random() * 10) + 1;

    // 3 pilihan angka unik (1 benar + 2 pengecoh)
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

    // Kotak soal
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

    // Area buah interaktif (bisa diklik satu per satu untuk berhitung!)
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

    // 3 Tombol angka besar 3D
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
