import { ConfusableGroup } from '../types';

export const CONFUSABLE_GROUPS: ConfusableGroup[] = [
  {
    id: 'h-a-o',
    script: 'hiragana',
    title: 'あ (a) vs お (o)',
    items: [
      { char: 'あ', romaji: 'a', clue: 'Ada bentuk huruf "A" melengkung di tengah & tanpa titik kanan atas.' },
      { char: 'お', romaji: 'o', clue: 'Punya dua lingkaran "o" & satu titik kecil melayang di kanan atas.' },
    ],
    tip: 'Cari titik kecil di luar kanan atas! Jika ada titik, itu お (o).',
  },
  {
    id: 'h-nu-me',
    script: 'hiragana',
    title: 'ぬ (nu) vs め (me)',
    items: [
      { char: 'ぬ', romaji: 'nu', clue: 'Punya simpul lingkaran ekstra di ujung kanan bawah (seperti mie melingkar).' },
      { char: 'め', romaji: 'me', clue: 'Polos terbuka tanpa simpul di ujung kanan (berbentuk oval mata).' },
    ],
    tip: 'Ingat: ぬ (noodle/mie) punya simpul ekor, め (mata) mulus polos.',
  },
  {
    id: 'h-ne-re-wa',
    script: 'hiragana',
    title: 'ね (ne) vs れ (re) vs わ (wa)',
    items: [
      { char: 'ね', romaji: 'ne', clue: 'Ujung kanan membuat simpul ekor melingkar (neko = kucing).' },
      { char: 'れ', romaji: 're', clue: 'Ujung kanan melenting keluar menjauh dari badan.' },
      { char: 'わ', romaji: 'wa', clue: 'Ujung kanan melengkung bulat polos ke dalam.' },
    ],
    tip: 'Lihat ujung kanan bawahnya saja: simpul = ね, melenting keluar = れ, bulat ke dalam = わ.',
  },
  {
    id: 'h-ru-ro',
    script: 'hiragana',
    title: 'る (ru) vs ろ (ro)',
    items: [
      { char: 'る', romaji: 'ru', clue: 'Mirip angka 3 yang punya simpul (loop) kecil di ujung bawah.' },
      { char: 'ろ', romaji: 'ro', clue: 'Mirip angka 3 polos terbuka tanpa simpul.' },
    ],
    tip: 'る = rute dengan loop; ろ = jalan polos (road).',
  },
  {
    id: 'h-ha-ho',
    script: 'hiragana',
    title: 'は (ha) vs ほ (ho)',
    items: [
      { char: 'は', romaji: 'ha', clue: 'Hanya punya 1 garis mendatar di kanan dan garis tegak menembus atas.' },
      { char: 'ほ', romaji: 'ho', clue: 'Punya 2 garis mendatar dan tertutup rata di bagian atas.' },
    ],
    tip: 'Hitung garis mendatar di sisi kanan: 1 garis = は (ha), 2 garis = ほ (ho).',
  },
  {
    id: 'h-u-tsu',
    script: 'hiragana',
    title: 'う (u) vs つ (tsu)',
    items: [
      { char: 'う', romaji: 'u', clue: 'Punya coretan kecil di atas seperti memakai topi.' },
      { char: 'つ', romaji: 'tsu', clue: 'Tanpa topi, satu tarikan lengkung ombak besar.' },
    ],
    tip: 'Kalau ada topi di atas kepalanya, itu う (u).',
  },
  {
    id: 'h-sa-chi',
    script: 'hiragana',
    title: 'さ (sa) vs ち (chi)',
    items: [
      { char: 'さ', romaji: 'sa', clue: 'Melengkung menghadap ke KIRI seperti sendok mengaduk.' },
      { char: 'ち', romaji: 'chi', clue: 'Melengkung menghadap ke KANAN seperti angka 5 tersenyum.' },
    ],
    tip: 'Lihat arah perut lengkungannya: kiri = さ (sa), kanan = ち (chi).',
  },
  {
    id: 'k-shi-tsu',
    script: 'katakana',
    title: 'シ (shi) vs ツ (tsu)',
    items: [
      { char: 'シ', romaji: 'shi', clue: 'Dua coretan bertumpuk vertikal di kiri & garis panjang NAIK dari bawah.' },
      { char: 'ツ', romaji: 'tsu', clue: 'Dua coretan berdiri berdampingan di atas & garis panjang TURUN dari atas.' },
    ],
    tip: 'Bayangkan シ sebagai wajah tersenyum mendongak ke kanan atas, ツ sebagai tetesan air jatuh ke bawah.',
  },
  {
    id: 'k-n-so',
    script: 'katakana',
    title: 'ン (n) vs ソ (so)',
    items: [
      { char: 'ン', romaji: 'n', clue: 'Satu coretan mendatar & garis utama NAIK dari kiri bawah ke kanan atas.' },
      { char: 'ソ', romaji: 'so', clue: 'Satu coretan tegak & garis utama TURUN dari kanan atas ke kiri bawah.' },
    ],
    tip: 'Sama seperti シ/ツ: ン miring mendongak (seperti huruf n naik), ソ menukik tajam ke bawah.',
  },
  {
    id: 'k-ku-ke',
    script: 'katakana',
    title: 'ク (ku) vs ケ (ke) vs タ (ta)',
    items: [
      { char: 'ク', romaji: 'ku', clue: 'Paling polos — hanya dua goresan membentuk sudut lancip.' },
      { char: 'ケ', romaji: 'ke', clue: 'Garis atas rata mendatar dan garis miring turun dari tengahnya.' },
      { char: 'タ', romaji: 'ta', clue: 'Mirip ク tapi ditambah garis pendek menyilang di tengah perutnya.' },
    ],
    tip: 'Polos = ク, seperti huruf K = ケ, ada palang di tengah = タ.',
  },
  {
    id: 'k-u-wa-fu',
    script: 'katakana',
    title: 'ウ (u) vs ワ (wa) vs フ (fu)',
    items: [
      { char: 'ウ', romaji: 'u', clue: 'Punya dinding kiri + topi pendek di tengah atas.' },
      { char: 'ワ', romaji: 'wa', clue: 'Punya dinding kiri, TANPA topi di tengah atas.' },
      { char: 'フ', romaji: 'fu', clue: 'Tanpa dinding kiri maupun topi — sudut 7 polos saja.' },
    ],
    tip: 'Lihat jumlah bagian atas: lengkap bertopi = ウ, tanpa topi = ワ, polos angka 7 = フ.',
  },
  {
    id: 'k-ko-yu',
    script: 'katakana',
    title: 'コ (ko) vs ユ (yu)',
    items: [
      { char: 'コ', romaji: 'ko', clue: 'Alas bawah berhenti pas rata di sudut kanan.' },
      { char: 'ユ', romaji: 'yu', clue: 'Alas bawah memanjang keluar melewati sudut kanan.' },
    ],
    tip: 'Kalau garis alasnya menjulur panjang melewati dinding kanan, itu ユ (yu).',
  },
  {
    id: 'k-na-me',
    script: 'katakana',
    title: 'ナ (na) vs メ (me)',
    items: [
      { char: 'ナ', romaji: 'na', clue: 'Garis atas mendatar & tegak lurus (seperti tanda tambah miring).' },
      { char: 'メ', romaji: 'me', clue: 'Dua garis diagonal bersilangan seperti tanda X.' },
    ],
    tip: 'Tegak lurus (+) = ナ (na), menyilang (×) = メ (me).',
  },
  {
    id: 'k-ma-mu',
    script: 'katakana',
    title: 'マ (ma) vs ム (mu)',
    items: [
      { char: 'マ', romaji: 'ma', clue: 'Sudut tajamnya menghadap ke ATAS kanan (seperti angka 7 bertitik).' },
      { char: 'ム', romaji: 'mu', clue: 'Sudut alasnya rata di BAWAH (seperti segitiga terbuka).' },
    ],
    tip: 'Titik tumpu di atas = マ (ma), alas datar di bawah = ム (mu).',
  },
];
