// Fungsi Bicara (Text-to-Speech Bahasa Indonesia)
function bicara(teks) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const ucapan = new SpeechSynthesisUtterance(teks);
    ucapan.lang = 'id-ID';
    ucapan.rate = 0.85;
    ucapan.pitch = 1.2;
    window.speechSynthesis.speak(ucapan);
  }
}

// Data Pembelajaran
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

const preview = document.getElementById('preview');

// Render Huruf
const secHuruf = document.getElementById('sec-huruf');
dataHuruf.forEach(item => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `<span class="big-text" style="color:#ff4757">${item.h}</span><span class="emoji">${item.e}</span><span class="label">${item.k}</span>`;
  card.onclick = () => {
    preview.innerHTML = `<span style="font-size:2.5rem">${item.e}</span> <b>${item.h}</b> untuk <b>${item.k}</b>`;
    bicara(`${item.h}, untuk ${item.k}`);
  };
  secHuruf.appendChild(card);
});

// Render Angka
const secAngka = document.getElementById('sec-angka');
dataAngka.forEach(item => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `<span class="big-text" style="color:#1e90ff">${item.a}</span><span class="label">${item.nama}</span>`;
  card.onclick = () => {
    const bintang = '⭐'.repeat(item.a);
    preview.innerHTML = `<b>${item.a} (${item.nama})</b> — ${bintang}`;
    bicara(`${item.nama}`);
  };
  secAngka.appendChild(card);
});

// Render Warna
const secWarna = document.getElementById('sec-warna');
dataWarna.forEach(item => {
  const card = document.createElement('div');
  card.className = 'card';
  card.style.backgroundColor = item.kode;
  card.style.color = '#fff';
  card.style.borderColor = '#fff';
  card.innerHTML = `<span class="big-text" style="font-size:1.5rem; margin:20px 0;">${item.w}</span>`;
  card.onclick = () => {
    preview.innerHTML = `Ini warna <b style="color:${item.kode}">${item.w}</b>`;
    bicara(`Warna ${item.w}`);
  };
  secWarna.appendChild(card);
});

// Ganti Menu
function tampilSection(id) {
  document.getElementById('sec-huruf').classList.add('hidden');
  document.getElementById('sec-angka').classList.add('hidden');
  document.getElementById('sec-warna').classList.add('hidden');
  document.getElementById('sec-' + id).classList.remove('hidden');
  preview.innerHTML = `Yuk belajar <b>${id.toUpperCase()}</b>!`;
  bicara(`Yuk belajar ${id}`);
}