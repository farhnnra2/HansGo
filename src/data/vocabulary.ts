import { VocabCategory, VocabItem } from '../types';

export const VOCAB_CATEGORIES: Array<{ id: VocabCategory | 'all'; label: string }> = [
  { id: 'all', label: 'Semua' },
  { id: 'sapaan', label: 'Sapaan' },
  { id: 'makanan', label: 'Makanan' },
  { id: 'tempat', label: 'Tempat' },
  { id: 'waktu', label: 'Angka & Waktu' },
  { id: 'orang', label: 'Orang' },
  { id: 'aktivitas', label: 'Aktivitas' },
  { id: 'alam', label: 'Alam & Hewan' },
];

export const VOCABULARY_ITEMS: VocabItem[] = [
  // Sapaan
  { id: 'v-1', jp: 'こんにちは', kana: 'こんにちは', romaji: 'konnichiwa', meaning: 'Halo / Selamat siang', category: 'sapaan', note: 'Sapaan paling aman dipakai dari siang hingga sore hari.', exampleJp: 'こんにちは、げんきですか。', exampleRomaji: 'Konnichiwa, genki desu ka?', exampleId: 'Halo, apa kabar?' },
  { id: 'v-2', jp: 'おはよう', kana: 'おはよう', romaji: 'ohayou', meaning: 'Selamat pagi (santai)', category: 'sapaan', note: 'Tambahkan ございます (gozaimasu) agar terdengar lebih sopan.', exampleJp: 'おはようございます！', exampleRomaji: 'Ohayou gozaimasu!', exampleId: 'Selamat pagi!' },
  { id: 'v-3', jp: 'こんばんは', kana: 'こんばんは', romaji: 'konbanwa', meaning: 'Selamat malam', category: 'sapaan', note: 'Digunakan saat bertemu di malam hari (bukan sebelum tidur).', exampleJp: 'こんばんは、さむいですね。', exampleRomaji: 'Konbanwa, samui desu ne.', exampleId: 'Selamat malam, dingin ya.' },
  { id: 'v-4', jp: 'ありがとう', kana: 'ありがとう', romaji: 'arigatou', meaning: 'Terima kasih', category: 'sapaan', note: 'Versi sopannya adalah ありがとうございます.', exampleJp: 'てつだってくれてありがとう。', exampleRomaji: 'Tetsudatte kurete arigatou.', exampleId: 'Terima kasih sudah membantu.' },
  { id: 'v-5', jp: 'すみません', kana: 'すみません', romaji: 'sumimasen', meaning: 'Permisi / Maaf', category: 'sapaan', note: 'Kata serbaguna: bisa untuk memanggil pelayan atau minta maaf ringan.', exampleJp: 'すみません、トイレはどこですか。', exampleRomaji: 'Sumimasen, toire wa doko desu ka?', exampleId: 'Permisi, toilet di mana ya?' },
  { id: 'v-6', jp: 'はじめまして', kana: 'はじめまして', romaji: 'hajimemashite', meaning: 'Senang bertemu denganmu', category: 'sapaan', note: 'Diucapkan pertama kali saat memperkenalkan diri.', exampleJp: 'はじめまして、ハンスです。', exampleRomaji: 'Hajimemashite, Hansu desu.', exampleId: 'Senang bertemu denganmu, saya Hans.' },
  { id: 'v-7', jp: 'おやすみ', kana: 'おやすみ', romaji: 'oyasumi', meaning: 'Selamat tidur', category: 'sapaan', note: 'Tambahkan なさい (nasai) untuk versi sopan.', exampleJp: 'おやすみなさい、またあした。', exampleRomaji: 'Oyasuminasai, mata ashita.', exampleId: 'Selamat tidur, sampai besok.' },

  // Makanan & Minuman
  { id: 'v-8', jp: 'みず', kana: 'みず', romaji: 'mizu', meaning: 'Air putih', category: 'makanan', note: 'Di restoran Jepang, おみず (omizu) selalu gratis!', exampleJp: 'おみずをください。', exampleRomaji: 'Omizu wo kudasai.', exampleId: 'Tolong air putih.' },
  { id: 'v-9', jp: 'ごはん', kana: 'ごはん', romaji: 'gohan', meaning: 'Nasi / Makanan', category: 'makanan', note: 'Bisa berarti nasi putih maupun waktu makan (mis. あさごはん = sarapan).', exampleJp: 'ごはんをたべます。', exampleRomaji: 'Gohan wo tabemasu.', exampleId: 'Saya makan nasi.' },
  { id: 'v-10', jp: 'ラーメン', kana: 'ラーメン', romaji: 'raamen', meaning: 'Ramen', category: 'makanan', note: 'Ditulis pakai Katakana dengan tanda garis panjang (ー)!', exampleJp: 'ラーメンがだいすきです。', exampleRomaji: 'Raamen ga daisuki desu.', exampleId: 'Saya sangat suka ramen.' },
  { id: 'v-11', jp: 'コーヒー', kana: 'コーヒー', romaji: 'koohii', meaning: 'Kopi', category: 'makanan', note: 'Dua garis panjang (ー) membuat bunyi o dan i diperpanjang.', exampleJp: 'あさ、コーヒーをのみます。', exampleRomaji: 'Asa, koohii wo nomimasu.', exampleId: 'Pagi hari, saya minum kopi.' },
  { id: 'v-12', jp: 'おいしい', kana: 'おいしい', romaji: 'oishii', meaning: 'Enak / Lezat', category: 'makanan', note: 'Kata wajib saat kulineran di Jepang!', exampleJp: 'このすしはとてもおいしいです。', exampleRomaji: 'Kono sushi wa totemo oishii desu.', exampleId: 'Sushi ini sangat enak.' },
  { id: 'v-13', jp: 'りんご', kana: 'りんご', romaji: 'ringo', meaning: 'Apel', category: 'makanan', note: 'Kata sederhana yang pas untuk melatih dakuten ご (go).', exampleJp: 'あかいりんごをかいます。', exampleRomaji: 'Akai ringo wo kaimasu.', exampleId: 'Saya membeli apel merah.' },
  { id: 'v-14', jp: 'パン', kana: 'パン', romaji: 'pan', meaning: 'Roti', category: 'makanan', note: 'Berasal dari kata Portugis "pão"!', exampleJp: 'あさごはんはパンです。', exampleRomaji: 'Asagohan wa pan desu.', exampleId: 'Sarapannya adalah roti.' },

  // Tempat & Arah
  { id: 'v-15', jp: 'いえ', kana: 'いえ', romaji: 'ie', meaning: 'Rumah', category: 'tempat', note: 'Gabungan dua vokal dasar yang sangat sering dipakai.', exampleJp: 'いえにかえります。', exampleRomaji: 'Ie ni kaerimasu.', exampleId: 'Saya pulang ke rumah.' },
  { id: 'v-16', jp: 'がっこう', kana: 'がっこう', romaji: 'gakkou', meaning: 'Sekolah', category: 'tempat', note: 'Latihan yang bagus untuk bunyi jeda kecil っ (sokuon)!', exampleJp: 'がっこうへいきます。', exampleRomaji: 'Gakkou e ikimasu.', exampleId: 'Saya pergi ke sekolah.' },
  { id: 'v-17', jp: 'えき', kana: 'えき', romaji: 'eki', meaning: 'Stasiun kereta', category: 'tempat', note: 'Titik paling penting saat bepergian di Jepang.', exampleJp: 'えきはちかいですか。', exampleRomaji: 'Eki wa chikai desu ka?', exampleId: 'Apakah stasiunnya dekat?' },
  { id: 'v-18', jp: 'びょういん', kana: 'びょういん', romaji: 'byouin', meaning: 'Rumah sakit', category: 'tempat', note: 'Hati-hati beda panjang pendek dengan びよういん (salon).', exampleJp: 'びょういんへいきます。', exampleRomaji: 'Byouin e ikimasu.', exampleId: 'Saya pergi ke rumah sakit.' },
  { id: 'v-19', jp: 'コンビニ', kana: 'コンビニ', romaji: 'konbini', meaning: 'Minimarket 24 jam', category: 'tempat', note: 'Singkatan dari "convenience store".', exampleJp: 'コンビニでおにぎりをかいます。', exampleRomaji: 'Konbini de onigiri wo kaimasu.', exampleId: 'Saya membeli onigiri di minimarket.' },
  { id: 'v-20', jp: 'うえ / した', kana: 'うえ / した', romaji: 'ue / shita', meaning: 'Atas / Bawah', category: 'tempat', note: 'Pasangan kata arah dasar.', exampleJp: 'つくえのうえにほんがあります。', exampleRomaji: 'Tsukue no ue ni hon ga arimasu.', exampleId: 'Ada buku di atas meja.' },

  // Angka & Waktu
  { id: 'v-21', jp: 'いち・に・さん', kana: 'いち・に・さん', romaji: 'ichi / ni / san', meaning: 'Satu, dua, tiga', category: 'waktu', note: 'Angka 1 sampai 3 yang paling sering dipakai.', exampleJp: 'りんごがみっつあります。', exampleRomaji: 'Ringo ga mittsu arimasu.', exampleId: 'Ada tiga buah apel.' },
  { id: 'v-22', jp: 'きょう', kana: 'きょう', romaji: 'kyou', meaning: 'Hari ini', category: 'waktu', note: 'Contoh gabungan き + ょ kecil (kombinasi yoon).', exampleJp: 'きょうはいいてんきですね。', exampleRomaji: 'Kyou wa ii tenki desu ne.', exampleId: 'Hari ini cuacanya bagus ya.' },
  { id: 'v-23', jp: 'あした', kana: 'あした', romaji: 'ashita', meaning: 'Besok', category: 'waktu', note: 'Dibaca lembut "a-shi-ta" — dalam percakapan cepat bunyi "i" terdengar samar.', exampleJp: 'あしたまたあいましょう。', exampleRomaji: 'Ashita mata aimashou.', exampleId: 'Sampai bertemu lagi besok.' },
  { id: 'v-24', jp: 'きのう', kana: 'きのう', romaji: 'kinou', meaning: 'Kemarin', category: 'waktu', note: 'Pelengkap pasangan きのう (kemarin) – きょう (hari ini) – あした (besok).', exampleJp: 'きのう、べんきょうしました。', exampleRomaji: 'Kinou, benkyou shimashita.', exampleId: 'Kemarin saya belajar.' },
  { id: 'v-25', jp: 'いま', kana: 'いま', romaji: 'ima', meaning: 'Sekarang', category: 'waktu', note: 'Pendek dan langsung mudah dipakai dalam pertanyaan jam.', exampleJp: 'いまなんじですか。', exampleRomaji: 'Ima nanji desu ka?', exampleId: 'Sekarang jam berapa?' },

  // Orang & Keluarga
  { id: 'v-26', jp: 'わたし', kana: 'わたし', romaji: 'watashi', meaning: 'Saya / Aku', category: 'orang', note: 'Kata ganti orang pertama yang sopan dan netral.', exampleJp: 'わたしはがくせいです。', exampleRomaji: 'Watashi wa gakusei desu.', exampleId: 'Saya adalah pelajar.' },
  { id: 'v-27', jp: 'ともだち', kana: 'ともだち', romaji: 'tomodachi', meaning: 'Teman', category: 'orang', note: 'Terdengar hangat dan sering muncul di anime/drama.', exampleJp: 'ともだちとあそびます。', exampleRomaji: 'Tomodachi to asobimasu.', exampleId: 'Saya bermain bersama teman.' },
  { id: 'v-28', jp: 'せんせい', kana: 'せんせい', romaji: 'sensei', meaning: 'Guru / Dokter', category: 'orang', note: 'Panggilan hormat untuk guru, dosen, bahkan komikus!', exampleJp: 'せんせい、しつもんがあります。', exampleRomaji: 'Sensei, shitsumon ga arimasu.', exampleId: 'Guru, saya punya pertanyaan.' },
  { id: 'v-29', jp: 'ひと', kana: 'ひと', romaji: 'hito', meaning: 'Orang', category: 'orang', note: 'Sering digabung dengan kata sifat untuk mendeskripsikan seseorang.', exampleJp: 'やさしいひとですね。', exampleRomaji: 'Yasashii hito desu ne.', exampleId: 'Orang yang baik hati ya.' },
  { id: 'v-30', jp: 'かぞく', kana: 'かぞく', romaji: 'kazoku', meaning: 'Keluarga', category: 'orang', note: 'Latihan yang pas untuk dakuten ぞ (zo).', exampleJp: 'かぞくはよにんです。', exampleRomaji: 'Kazoku wa yonin desu.', exampleId: 'Keluarga saya berempat.' },

  // Aktivitas Sehari-hari
  { id: 'v-31', jp: 'べんきょうする', kana: 'べんきょうする', romaji: 'benkyou suru', meaning: 'Belajar', category: 'aktivitas', note: 'Gabungan bunyi sengau ん dan kombinasi きょ yang sering muncul.', exampleJp: 'にほんごをべんきょうします。', exampleRomaji: 'Nihongo wo benkyou shimasu.', exampleId: 'Saya belajar bahasa Jepang.' },
  { id: 'v-32', jp: 'たべる', kana: 'たべる', romaji: 'taberu', meaning: 'Makan', category: 'aktivitas', note: 'Bentuk sopannya たべます (tabemasu).', exampleJp: 'すしをたべたいです。', exampleRomaji: 'Sushi wo tabetai desu.', exampleId: 'Saya ingin makan sushi.' },
  { id: 'v-33', jp: 'のむ', kana: 'のむ', romaji: 'nomu', meaning: 'Minum', category: 'aktivitas', note: 'Bentuk sopannya のみます (nomimasu).', exampleJp: 'おちゃをのみましょう。', exampleRomaji: 'Ocha wo nomimashou.', exampleId: 'Ayo minum teh.' },
  { id: 'v-34', jp: 'みる', kana: 'みる', romaji: 'miru', meaning: 'Melihat / Menonton', category: 'aktivitas', note: 'Bentuk sopannya みます (mimasu).', exampleJp: 'アニメをみます。', exampleRomaji: 'Anime wo mimasu.', exampleId: 'Saya menonton anime.' },
  { id: 'v-35', jp: 'いく', kana: 'いく', romaji: 'iku', meaning: 'Pergi', category: 'aktivitas', note: 'Bentuk sopannya いきます (ikimasu).', exampleJp: 'にほんへいきたいです。', exampleRomaji: 'Nihon e ikitai desu.', exampleId: 'Saya ingin pergi ke Jepang.' },
  { id: 'v-36', jp: 'わらう', kana: 'わらう', romaji: 'warau', meaning: 'Tertawa', category: 'aktivitas', note: 'Kata kerja ringan yang sering terdengar dalam percakapan santai.', exampleJp: 'みんなでわらいました。', exampleRomaji: 'Minna de waraimashita.', exampleId: 'Semuanya tertawa bersama.' },

  // Alam, Hewan & Tambahan Sehari-hari
  { id: 'v-37', jp: 'ねこ', kana: 'ねこ', romaji: 'neko', meaning: 'Kucing', category: 'alam', note: 'Pasangan kata populer bersama いぬ (inu = anjing).', exampleJp: 'ねこがねています。', exampleRomaji: 'Neko ga nete imasu.', exampleId: 'Kucingnya sedang tidur.' },
  { id: 'v-38', jp: 'つき', kana: 'つき', romaji: 'tsuki', meaning: 'Bulan', category: 'alam', note: 'Juga berarti satuan bulan dalam kalender Jepang.', exampleJp: 'つきがきれいですね。', exampleRomaji: 'Tsuki ga kirei desu ne.', exampleId: 'Bulannya indah ya.' },
  { id: 'v-39', jp: 'ゆき', kana: 'ゆき', romaji: 'yuki', meaning: 'Salju', category: 'alam', note: 'Dipakai saat membicarakan musim dingin (ふゆ / fuyu).', exampleJp: 'ゆきがふっています。', exampleRomaji: 'Yuki ga futte imasu.', exampleId: 'Salju sedang turun.' },
  { id: 'v-40', jp: 'やきにく', kana: 'やきにく', romaji: 'yakiniku', meaning: 'Daging panggang', category: 'makanan', note: 'Gabungan やく (panggang) dan にく (daging).', exampleJp: 'やきにくがたべたい！', exampleRomaji: 'Yakiniku ga tabetai!', exampleId: 'Mau makan yakiniku!' },
  { id: 'v-41', jp: 'くうき', kana: 'くうき', romaji: 'kuuki', meaning: 'Udara', category: 'alam', note: 'Vokal panjang う ganda membuat bunyi "ku-u-ki".', exampleJp: 'あさのくうきはきもちいい。', exampleRomaji: 'Asa no kuuki wa kimochi ii.', exampleId: 'Udara pagi terasa menyegarkan.' },
  { id: 'v-42', jp: 'ほのお', kana: 'ほのお', romaji: 'honoo', meaning: 'Api', category: 'alam', note: 'Contoh vokal panjang menggunakan お (bukan う).', exampleJp: 'あかいほのおがみえます。', exampleRomaji: 'Akai honoo ga miemasu.', exampleId: 'Terlihat nyala api merah.' },
  { id: 'v-43', jp: 'いちご', kana: 'いちご', romaji: 'ichigo', meaning: 'Stroberi', category: 'makanan', note: 'Buah favorit untuk kue dan pencuci mulut di Jepang.', exampleJp: 'いちごのケーキです。', exampleRomaji: 'Ichigo no keeki desu.', exampleId: 'Ini kue stroberi.' },
  { id: 'v-44', jp: 'おつかれさまです', kana: 'おつかれさまです', romaji: 'otsukaresamadesu', meaning: 'Terima kasih kerja kerasnya', category: 'sapaan', note: 'Frasa emas orang Jepang setelah belajar atau bekerja bersama!', exampleJp: 'きょうもおつかれさまです！', exampleRomaji: 'Kyou mo otsukaresama desu!', exampleId: 'Terima kasih untuk kerja keras hari ini!' },
];
