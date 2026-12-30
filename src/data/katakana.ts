import { ColumnInfo, KanaChar, ReadingDrillWord } from '../types';

export const KATAKANA_BASIC: KanaChar[] = [
  // A Row
  { id: 'k-a', char: 'ア', romaji: 'a', script: 'katakana', row: 'a', vowel: 'a', category: 'basic', pronunciation: 'Sama seperti Hiragana あ ("a").', mnemonicTitle: 'Kaki Huruf A Miring', mnemonic: 'Terlihat seperti kapak (axe) atau sisi kanan huruf kapital "A" yang bersandar santai!', strokes: 2, strokeTips: ['Garis mendatar lalu miring turun ke kiri bawah', 'Garis pendek turun agak melengkung'], pairChar: 'あ', exampleWord: { jp: 'アニメ', romaji: 'anime', meaning: 'anime' } },
  { id: 'k-i', char: 'イ', romaji: 'i', script: 'katakana', row: 'a', vowel: 'i', category: 'basic', pronunciation: 'Sama seperti Hiragana い ("i").', mnemonicTitle: 'Kuda-Kuda Easel', mnemonic: 'Bayangkan kaki penyangga kanvas lukis (easel) yang berdiri miring membentuk bunyi "i".', strokes: 2, strokeTips: ['Garis diagonal pendek turun ke kiri', 'Garis vertikal tegak di tengah'], pairChar: 'い', exampleWord: { jp: 'インターネット', romaji: 'intaanetto', meaning: 'internet' } },
  { id: 'k-u', char: 'ウ', romaji: 'u', script: 'katakana', row: 'a', vowel: 'u', category: 'basic', pronunciation: 'Sama seperti Hiragana う ("u").', mnemonicTitle: 'Wajah Bertopi Kotak', mnemonic: 'Versi tajam dari う! Punya dua dinding kotak dan satu coretan topi di atas kepala.', strokes: 3, strokeTips: ['Garis pendek vertikal atas', 'Dinding kiri pendek', 'Garis atas mendatar lalu miring tajam ke kiri bawah'], pairChar: 'う', exampleWord: { jp: 'ウイルス', romaji: 'uirusu', meaning: 'virus' } },
  { id: 'k-e', char: 'エ', romaji: 'e', script: 'katakana', row: 'a', vowel: 'e', category: 'basic', pronunciation: 'Sama seperti Hiragana え ("e").', mnemonicTitle: 'Lift / Girder Huruf I-Beam', mnemonic: 'Mirip huruf kapital "I" lebar (seperti pintu lift / elevator = e!).', strokes: 3, strokeTips: ['Garis mendatar atas', 'Garis vertikal tengah', 'Garis mendatar bawah lebih panjang'], pairChar: 'え', exampleWord: { jp: 'エアコン', romaji: 'eakon', meaning: 'AC (air conditioner)' } },
  { id: 'k-o', char: 'オ', romaji: 'o', script: 'katakana', row: 'a', vowel: 'o', category: 'basic', pronunciation: 'Sama seperti Hiragana お ("o").', mnemonicTitle: 'Penyanyi Opera Berlari', mnemonic: 'Lihat sosok penyanyi opera dengan dua tangan terentang dan satu kaki melangkah ke belakang!', strokes: 3, strokeTips: ['Garis mendatar panjang', 'Garis vertikal turun berkait ke kiri', 'Garis miring turun ke kiri bawah'], pairChar: 'お', exampleWord: { jp: 'オレンジ', romaji: 'orenji', meaning: 'jeruk' } },

  // K Row
  { id: 'k-ka', char: 'カ', romaji: 'ka', script: 'katakana', row: 'k', vowel: 'a', category: 'basic', pronunciation: 'Sama seperti Hiragana か ("ka").', mnemonicTitle: 'Kembaran Tajam か', mnemonic: 'Hampir kembar identik dengan か, bedanya lebih kaku/bersudut dan tidak punya garis pendek di kanan!', strokes: 2, strokeTips: ['Garis mendatar lalu belok turun dengan kait', 'Garis miring memotong ke kiri bawah'], pairChar: 'か', exampleWord: { jp: 'カメラ', romaji: 'kamera', meaning: 'kamera' } },
  { id: 'k-ki', char: 'キ', romaji: 'ki', script: 'katakana', row: 'k', vowel: 'i', category: 'basic', pronunciation: 'Sama seperti Hiragana き ("ki").', mnemonicTitle: 'Bagian Atas Kunci (Key)', mnemonic: 'Lihat bagian atas gerigi kunci pada き — persis bentuk キ!', strokes: 3, strokeTips: ['Garis mendatar atas', 'Garis mendatar kedua', 'Garis miring memotong keduanya ke kanan bawah'], pairChar: 'き', exampleWord: { jp: 'キーボード', romaji: 'kiiboodo', meaning: 'keyboard' } },
  { id: 'k-ku', char: 'ク', romaji: 'ku', script: 'katakana', row: 'k', vowel: 'u', category: 'basic', pronunciation: 'Sama seperti Hiragana く ("ku").', mnemonicTitle: 'Ekor Koki / Topi Keren', mnemonic: 'Garisnya tajam seperti potongan kue (cake) atau topi juru masak (cook).', strokes: 2, strokeTips: ['Garis miring pendek kiri', 'Garis mendatar atas lalu meluncur ke kiri bawah'], pairChar: 'く', exampleWord: { jp: 'クッキー', romaji: 'kukkii', meaning: 'kue kering (cookie)' } },
  { id: 'k-ke', char: 'ケ', romaji: 'ke', script: 'katakana', row: 'k', vowel: 'e', category: 'basic', pronunciation: 'Sama seperti Hiragana け ("ke").', mnemonicTitle: 'Huruf K Miring', mnemonic: 'Terlihat seperti huruf "K" besar yang miring sedikit ke samping.', strokes: 3, strokeTips: ['Garis miring pendek kiri', 'Garis mendatar ke kanan', 'Garis melengkung turun dari tengah garis mendatar'], pairChar: 'け', exampleWord: { jp: 'ケーキ', romaji: 'keeki', meaning: 'kue (cake)' } },
  { id: 'k-ko', char: 'コ', romaji: 'ko', script: 'katakana', row: 'k', vowel: 'o', category: 'basic', pronunciation: 'Sama seperti Hiragana こ ("ko").', mnemonicTitle: 'Sudut Kotak (Corner)', mnemonic: 'Membentuk dua sudut siku-siku 90 derajat seperti sudut ruangan (corner)!', strokes: 2, strokeTips: ['Garis mendatar atas lalu turun vertikal', 'Garis mendatar bawah menutup ke kanan'], pairChar: 'こ', exampleWord: { jp: 'コーヒー', romaji: 'koohii', meaning: 'kopi' } },

  // S Row
  { id: 'k-sa', char: 'サ', romaji: 'sa', script: 'katakana', row: 's', vowel: 'a', category: 'basic', pronunciation: 'Sama seperti Hiragana さ ("sa").', mnemonicTitle: 'Pelana Kuda (Saddle)', mnemonic: 'Dua tiang lurus berdiri di atas tanah miring seperti pelana atau gawang sepak bola (soccer)!', strokes: 3, strokeTips: ['Garis mendatar panjang', 'Garis vertikal kiri pendek', 'Garis vertikal kanan lebih panjang melengkung ke kiri'], pairChar: 'さ', exampleWord: { jp: 'サッカー', romaji: 'sakkaa', meaning: 'sepak bola' } },
  { id: 'k-shi', char: 'シ', romaji: 'shi', altRomaji: ['si'], script: 'katakana', row: 's', vowel: 'i', category: 'basic', isException: true, pronunciation: 'Dibaca "shi", sama seperti Hiragana し.', mnemonicTitle: 'Wajah Tersenyum Mendongak', mnemonic: 'Dua mata mendatar di kiri dan senyum panjang ditarik DARI BAWAH KE ATAS! "She (shi) lagi tersenyum lebar!"', strokes: 3, strokeTips: ['Dua coretan kecil hampir mendatar di kiri', 'Garis panjang ditarik dari kiri bawah naik ke kanan atas'], similarNote: 'Sering tertukar dengan ツ (tsu)! Ingat: di シ (shi), coretan tersusun vertikal & garis utama naik dari bawah.', pairChar: 'し', exampleWord: { jp: 'シャツ', romaji: 'shatsu', meaning: 'kemeja' } },
  { id: 'k-su', char: 'ス', romaji: 'su', script: 'katakana', row: 's', vowel: 'u', category: 'basic', pronunciation: 'Sama seperti Hiragana す ("su").', mnemonicTitle: 'Gantungan Jas (Suit)', mnemonic: 'Lihat bentuknya seperti gantungan baju untuk menggantung jas rapi (suit)!', strokes: 2, strokeTips: ['Garis mendatar lalu meluncur diagonal ke kiri bawah', 'Garis miring pendek menempel ke kanan bawah'], pairChar: 'す', exampleWord: { jp: 'スマホ', romaji: 'sumaho', meaning: 'smartphone' } },
  { id: 'k-se', char: 'セ', romaji: 'se', script: 'katakana', row: 's', vowel: 'e', category: 'basic', pronunciation: 'Sama seperti Hiragana せ ("se").', mnemonicTitle: 'Versi Ramping せ', mnemonic: 'Persis kerangka dari Hiragana せ yang dipotong lebih simpel dan bersudut!', strokes: 2, strokeTips: ['Garis mendatar naik sedikit lalu kait pendek turun', 'Garis vertikal turun lalu belok mendatar ke kanan'], pairChar: 'せ', exampleWord: { jp: 'セーター', romaji: 'seetaa', meaning: 'sweter' } },
  { id: 'k-so', char: 'ソ', romaji: 'so', script: 'katakana', row: 's', vowel: 'o', category: 'basic', pronunciation: 'Sama seperti Hiragana そ ("so").', mnemonicTitle: 'Jarum & Benang Jahit (Sew)', mnemonic: 'Dua garis tajam miring sejajar seperti jahitan (sew). Garis panjang turun dari atas kanan!', strokes: 2, strokeTips: ['Coretan kecil turun ke kanan bawah', 'Garis panjang meluncur dari kanan atas ke kiri bawah'], similarNote: 'Hati-hati tertukar dengan ン (n)! Di ソ (so), garis utamanya turun dari atas ke bawah.', pairChar: 'そ', exampleWord: { jp: 'ソフト', romaji: 'sofuto', meaning: 'lunak / es krim' } },

  // T Row
  { id: 'k-ta', char: 'タ', romaji: 'ta', script: 'katakana', row: 't', vowel: 'a', category: 'basic', pronunciation: 'Sama seperti Hiragana た ("ta").', mnemonicTitle: 'Potongan Taco (atau huruf "T")', mnemonic: 'Bentuknya mirip huruf ク dengan satu coretan silang di tengah seperti tortilla yang dilipat!', strokes: 3, strokeTips: ['Coretan pendek miring ke kiri', 'Garis mendatar lalu diagonal panjang ke kiri bawah', 'Garis pendek menyilang di tengah'], pairChar: 'た', exampleWord: { jp: 'タクシー', romaji: 'takushii', meaning: 'taksi' } },
  { id: 'k-chi', char: 'チ', romaji: 'chi', altRomaji: ['ti'], script: 'katakana', row: 't', vowel: 'i', category: 'basic', isException: true, pronunciation: 'Dibaca "chi", sama seperti Hiragana ち.', mnemonicTitle: 'Pemandu Sorak (Cheerleader)', mnemonic: 'Atasnya seperti kepala, tangannya terentang mendatar, dan roknya miring ke kiri! "Chi-rleader!"', strokes: 3, strokeTips: ['Coretan miring pendek di atas', 'Garis mendatar lebar di tengah', 'Garis turun melengkung ke kiri bawah'], pairChar: 'ち', exampleWord: { jp: 'チーズ', romaji: 'chiizu', meaning: 'keju' } },
  { id: 'k-tsu', char: 'ツ', romaji: 'tsu', altRomaji: ['tu'], script: 'katakana', row: 't', vowel: 'u', category: 'basic', isException: true, pronunciation: 'Dibaca "tsu", sama seperti Hiragana つ.', mnemonicTitle: 'Tetesan Air Turun dari Atas', mnemonic: 'Dua coretan atas berdiri lebih tegak, dan garis utamanya TURUN dari atas ke bawah!', strokes: 3, strokeTips: ['Dua coretan kecil berdiri miring berdampingan', 'Garis panjang ditarik dari kanan atas ke kiri bawah'], similarNote: 'Bandingkan dengan シ (shi): di ツ (tsu) dua coretan berdiri bersebelahan dan garis utama turun dari atas.', pairChar: 'つ', exampleWord: { jp: 'ツナ', romaji: 'tsuna', meaning: 'tuna' } },
  { id: 'k-te', char: 'テ', romaji: 'te', script: 'katakana', row: 't', vowel: 'e', category: 'basic', pronunciation: 'Sama seperti Hiragana て ("te").', mnemonicTitle: 'Tiang Telepon (Telephone)', mnemonic: 'Dua palang kabel mendatar di atas dan satu tiang tegak melengkung di bawah seperti tiang telepon!', strokes: 3, strokeTips: ['Garis mendatar pendek atas', 'Garis mendatar lebih panjang bawah', 'Garis melengkung turun dari tengah'], pairChar: 'て', exampleWord: { jp: 'テレビ', romaji: 'terebi', meaning: 'televisi' } },
  { id: 'k-to', char: 'ト', romaji: 'to', script: 'katakana', row: 't', vowel: 'o', category: 'basic', pronunciation: 'Sama seperti Hiragana と ("to").', mnemonicTitle: 'Tiang Totem', mnemonic: 'Garis tegak lurus dengan satu cabang pendek di samping kanan — persis tiang totem kayu!', strokes: 2, strokeTips: ['Garis vertikal panjang', 'Coretan miring pendek ke kanan bawah dari tengah'], pairChar: 'と', exampleWord: { jp: 'トマト', romaji: 'tomato', meaning: 'tomat' } },

  // N Row
  { id: 'k-na', char: 'ナ', romaji: 'na', script: 'katakana', row: 'n', vowel: 'a', category: 'basic', pronunciation: 'Sama seperti Hiragana な ("na").', mnemonicTitle: 'Salib Narwhal / Pisau (Knife)', mnemonic: 'Dua coretan simpel seperti bilah pisau kecil (atau salib bagian atas huruf な)!', strokes: 2, strokeTips: ['Garis mendatar panjang', 'Garis vertikal memotong lalu melengkung ke kiri bawah'], pairChar: 'な', exampleWord: { jp: 'ナイフ', romaji: 'naifu', meaning: 'pisau' } },
  { id: 'k-ni', char: 'ニ', romaji: 'ni', script: 'katakana', row: 'n', vowel: 'i', category: 'basic', pronunciation: 'Sama seperti Hiragana に ("ni").', mnemonicTitle: 'Dua Garis (= Kanji Angka 2)', mnemonic: 'Sangat gampang! 二 artinya "dua" (dibaca "ni" dalam bahasa Jepang)!', strokes: 2, strokeTips: ['Garis mendatar pendek di atas', 'Garis mendatar lebih panjang di bawah'], pairChar: 'に', exampleWord: { jp: 'ニュース', romaji: 'nyuusu', meaning: 'berita' } },
  { id: 'k-nu', char: 'ヌ', romaji: 'nu', script: 'katakana', row: 'n', vowel: 'u', category: 'basic', pronunciation: 'Sama seperti Hiragana ぬ ("nu").', mnemonicTitle: 'Sumpit & Mie (Noodle)', mnemonic: 'Lihat sepasang sumpit menjepit sehelai mie yang melengkung tajam di kanan.', strokes: 2, strokeTips: ['Garis mendatar lalu meluncur diagonal ke kiri bawah', 'Garis pendek memotong bagian kanan'], pairChar: 'ぬ', exampleWord: { jp: 'ヌードル', romaji: 'nuudoru', meaning: 'mie' } },
  { id: 'k-ne', char: 'ネ', romaji: 'ne', script: 'katakana', row: 'n', vowel: 'e', category: 'basic', pronunciation: 'Sama seperti Hiragana ね ("ne").', mnemonicTitle: 'Sarang Burung (Nest) di Pohon', mnemonic: 'Bentuknya seperti cabang pohon tempat sarang burung (nest) bertengger.', strokes: 4, strokeTips: ['Coretan kecil di atas', 'Garis mendatar lalu diagonal ke kiri bawah', 'Garis vertikal turun di tengah', 'Coretan pendek di kanan bawah'], pairChar: 'ね', exampleWord: { jp: 'ネット', romaji: 'netto', meaning: 'internet / jaring' } },
  { id: 'k-no', char: 'ノ', romaji: 'no', script: 'katakana', row: 'n', vowel: 'o', category: 'basic', pronunciation: 'Sama seperti Hiragana の ("no").', mnemonicTitle: 'Garis Miring Larangan (No!)', mnemonic: 'Satu garis miring tunggal — persis seperti garis diagonal di tengah rambu "NO" (dilarang)!', strokes: 1, strokeTips: ['Satu tarikan miring mulus dari kanan atas ke kiri bawah'], pairChar: 'の', exampleWord: { jp: 'ノート', romaji: 'nooto', meaning: 'buku catatan' } },

  // H Row
  { id: 'k-ha', char: 'ハ', romaji: 'ha', script: 'katakana', row: 'h', vowel: 'a', category: 'basic', pronunciation: 'Sama seperti Hiragana は ("ha").', mnemonicTitle: 'Topi Segitiga Terbuka', mnemonic: 'Dua kaki terentang ke kiri dan kanan seperti atap rumah atau ekspresi tertawa lebar "HA!"', strokes: 2, strokeTips: ['Garis miring ke kiri bawah', 'Garis miring ke kanan bawah'], pairChar: 'は', exampleWord: { jp: 'ハンバーガー', romaji: 'hanbaagaa', meaning: 'hamburger' } },
  { id: 'k-hi', char: 'ヒ', romaji: 'hi', script: 'katakana', row: 'h', vowel: 'i', category: 'basic', pronunciation: 'Sama seperti Hiragana ひ ("hi").', mnemonicTitle: 'Wajah Tersenyum (Hee hee)', mnemonic: 'Sama seperti ひ yang dikotakkan! Lihat garis mendatar di kiri dan sudut kursi tegak membentuk "he/hi".', strokes: 2, strokeTips: ['Garis pendek mendatar ke kiri/atas', 'Garis vertikal turun lalu belok mendatar ke kanan'], pairChar: 'ひ', exampleWord: { jp: 'ヒーロー', romaji: 'hiiroo', meaning: 'pahlawan (hero)' } },
  { id: 'k-fu', char: 'フ', romaji: 'fu', altRomaji: ['hu'], script: 'katakana', row: 'h', vowel: 'u', category: 'basic', isException: true, pronunciation: 'Bunyi lembut di antara "fu" dan "hu".', mnemonicTitle: 'Kaki Burung / Bendera', mnemonic: 'Bentuk sudut lancip sederhana seperti paruh atau bendera berkibar ditiup angin "fuuuu~".', strokes: 1, strokeTips: ['Garis mendatar ke kanan lalu langsung meluncur miring ke kiri bawah'], pairChar: 'ふ', exampleWord: { jp: 'フルーツ', romaji: 'furuutsu', meaning: 'buah-buahan' } },
  { id: 'k-he', char: 'ヘ', romaji: 'he', script: 'katakana', row: 'h', vowel: 'e', category: 'basic', pronunciation: 'Sama seperti Hiragana へ ("he").', mnemonicTitle: 'Gunung Kembar!', mnemonic: 'Bentuknya hampir 100% identik dengan Hiragana へ — satu tarikan gunung yang tajam!', strokes: 1, strokeTips: ['Satu garis naik pendek lalu meluncur panjang ke kanan bawah'], pairChar: 'へ', exampleWord: { jp: 'ヘルメット', romaji: 'herumetto', meaning: 'helm' } },
  { id: 'k-ho', char: 'ホ', romaji: 'ho', script: 'katakana', row: 'h', vowel: 'o', category: 'basic', pronunciation: 'Sama seperti Hiragana ほ ("ho").', mnemonicTitle: 'Pohon Suci (Holy Cross)', mnemonic: 'Lihat salib tegak dengan dua kaki penopang di kiri dan kanan bawah — sangat seimbang!', strokes: 4, strokeTips: ['Garis mendatar panjang', 'Garis vertikal di tengah', 'Coretan pendek kiri bawah', 'Coretan pendek kanan bawah'], pairChar: 'ほ', exampleWord: { jp: 'ホテル', romaji: 'hoteru', meaning: 'hotel' } },

  // M Row
  { id: 'k-ma', char: 'マ', romaji: 'ma', script: 'katakana', row: 'm', vowel: 'a', category: 'basic', pronunciation: 'Sama seperti Hiragana ま ("ma").', mnemonicTitle: 'Selancar Ombak (Manta Ray)', mnemonic: 'Seperti ikan pari manta raksasa yang meluncur miring di dalam laut!', strokes: 2, strokeTips: ['Garis mendatar lalu belok miring turun ke kiri', 'Coretan pendek menempel di ujung bawahnya'], pairChar: 'ま', exampleWord: { jp: 'マンゴー', romaji: 'mangoo', meaning: 'mangga' } },
  { id: 'k-mi', char: 'ミ', romaji: 'mi', script: 'katakana', row: 'm', vowel: 'i', category: 'basic', pronunciation: 'Sama seperti Hiragana み ("mi").', mnemonicTitle: 'Tiga Misil Sejajar!', mnemonic: 'Tiga garis miring bertumpuk rapi seperti tiga misil meluncur ke bawah — "Mi-sil" = ミ!', strokes: 3, strokeTips: ['Garis miring pendek atas', 'Garis miring pendek tengah', 'Garis miring lebih panjang bawah'], pairChar: 'み', exampleWord: { jp: 'ミルク', romaji: 'miruku', meaning: 'susu' } },
  { id: 'k-mu', char: 'ム', romaji: 'mu', script: 'katakana', row: 'm', vowel: 'u', category: 'basic', pronunciation: 'Sama seperti Hiragana む ("mu").', mnemonicTitle: 'Hidung Sapi (Moo!)', mnemonic: 'Bentuk segitiga terbuka seperti hidung sapi atau huruf "A" yang kehilangan garis kirinya.', strokes: 2, strokeTips: ['Garis miring dari atas ke kiri bawah lalu tarik mendatar ke kanan', 'Coretan kecil mengunci sudut kanan bawah'], pairChar: 'む', exampleWord: { jp: 'ゲーム', romaji: 'geemu', meaning: 'game / permainan' } },
  { id: 'k-me', char: 'メ', romaji: 'me', script: 'katakana', row: 'm', vowel: 'e', category: 'basic', pronunciation: 'Sama seperti Hiragana め ("me").', mnemonicTitle: 'Tanda Silang (X)', mnemonic: 'Lihat dua garis bersilangan tajam seperti tanda X — bekas luka di sekitar mata (me)!', strokes: 2, strokeTips: ['Garis miring panjang dari kanan atas ke kiri bawah', 'Garis miring pendek memotong di tengah'], pairChar: 'め', exampleWord: { jp: 'メニュー', romaji: 'menyuu', meaning: 'menu' } },
  { id: 'k-mo', char: 'モ', romaji: 'mo', script: 'katakana', row: 'm', vowel: 'o', category: 'basic', pronunciation: 'Sama seperti Hiragana も ("mo").', mnemonicTitle: 'Kerangka Kotak も', mnemonic: 'Langsung terlihat mirip sekali dengan Hiragana も — dua garis mendatar dan satu sudut L!', strokes: 3, strokeTips: ['Garis mendatar pendek atas', 'Garis mendatar panjang bawah', 'Garis vertikal turun lalu belok mendatar ke kanan'], pairChar: 'も', exampleWord: { jp: 'モノレール', romaji: 'monoreeru', meaning: 'monorel' } },

  // Y Row
  { id: 'k-ya', char: 'ヤ', romaji: 'ya', script: 'katakana', row: 'y', vowel: 'ya', category: 'basic', pronunciation: 'Sama seperti Hiragana や ("ya").', mnemonicTitle: 'Versi Ramping や', mnemonic: 'Persis kerangka garis dari Hiragana や yang dibuat lebih tajam dan tegas.', strokes: 2, strokeTips: ['Garis mendatar miring sedikit naik lalu belok tajam ke dalam', 'Garis miring panjang menembus di kiri'], pairChar: 'や', exampleWord: { jp: 'ヤクルト', romaji: 'yakuruto', meaning: 'minuman yogurt' } },
  { id: 'k-yu', char: 'ユ', romaji: 'yu', script: 'katakana', row: 'y', vowel: 'yu', category: 'basic', pronunciation: 'Sama seperti Hiragana ゆ ("yu").', mnemonicTitle: 'Periskop Kapal Selam', mnemonic: 'Bayangkan periskop pipa huruf U terbalik yang mengintip ke arahmu (you)!', strokes: 2, strokeTips: ['Garis mendatar atas lalu turun vertikal', 'Garis mendatar bawah lebih panjang menutup sebagai alas'], pairChar: 'ゆ', exampleWord: { jp: 'ユニフォーム', romaji: 'yunifoomu', meaning: 'seragam' } },
  { id: 'k-yo', char: 'ヨ', romaji: 'yo', script: 'katakana', row: 'y', vowel: 'yo', category: 'basic', pronunciation: 'Sama seperti Hiragana よ ("yo").', mnemonicTitle: 'Huruf E Terbalik', mnemonic: 'Sangat unik — bentuknya persis seperti huruf kapital "E" yang menghadap ke kiri!', strokes: 3, strokeTips: ['Garis mendatar atas lalu turun vertikal di kanan', 'Garis mendatar tengah', 'Garis mendatar bawah'], pairChar: 'よ', exampleWord: { jp: 'ヨーグルト', romaji: 'yooguruto', meaning: 'yogurt' } },

  // R Row
  { id: 'k-ra', char: 'ラ', romaji: 'ra', script: 'katakana', row: 'r', vowel: 'a', category: 'basic', pronunciation: 'Sama seperti Hiragana ら ("ra").', mnemonicTitle: 'Kursi Goyang (Rocking)', mnemonic: 'Dua garis mendatar bertingkat yang melengkung tajam di kanan — mirip kursi santai atau topi rapper!', strokes: 2, strokeTips: ['Garis mendatar pendek di atas', 'Garis mendatar panjang lalu meluncur miring ke kiri bawah'], pairChar: 'ら', exampleWord: { jp: 'ラーメン', romaji: 'raamen', meaning: 'ramen' } },
  { id: 'k-ri', char: 'リ', romaji: 'ri', script: 'katakana', row: 'r', vowel: 'i', category: 'basic', pronunciation: 'Sama seperti Hiragana り ("ri").', mnemonicTitle: 'Alang-Alang Lurus (Reeds)', mnemonic: 'Kembar identik dengan Hiragana り — dua batang lurus berdampingan dengan kanan lebih panjang!', strokes: 2, strokeTips: ['Garis vertikal pendek di kiri', 'Garis vertikal lebih panjang di kanan melengkung ke kiri bawah'], pairChar: 'り', exampleWord: { jp: 'リモコン', romaji: 'rimokon', meaning: 'remote control' } },
  { id: 'k-ru', char: 'ル', romaji: 'ru', script: 'katakana', row: 'r', vowel: 'u', category: 'basic', pronunciation: 'Sama seperti Hiragana る ("ru").', mnemonicTitle: 'Akar Pohon (Roots)', mnemonic: 'Dua garis tegak yang terpisah seperti dua akar (root) pohon yang menjulur ke kiri dan kanan!', strokes: 2, strokeTips: ['Garis miring melengkung ke kiri bawah', 'Garis vertikal turun lalu belok tajam ke kanan atas'], pairChar: 'る', exampleWord: { jp: 'ルール', romaji: 'ruuru', meaning: 'aturan (rule)' } },
  { id: 'k-re', char: 'レ', romaji: 're', script: 'katakana', row: 'r', vowel: 'e', category: 'basic', pronunciation: 'Sama seperti Hiragana れ ("re").', mnemonicTitle: 'Tanda Centang / Siku Kiri', mnemonic: 'Seperti bagian kanan Hiragana れ — satu garis turun lalu melenting tajam ke kanan atas!', strokes: 1, strokeTips: ['Satu garis vertikal turun lalu menyapu tajam ke kanan atas'], pairChar: 'れ', exampleWord: { jp: 'レストラン', romaji: 'resutoran', meaning: 'restoran' } },
  { id: 'k-ro', char: 'ロ', romaji: 'ro', script: 'katakana', row: 'r', vowel: 'o', category: 'basic', pronunciation: 'Sama seperti Hiragana ろ ("ro").', mnemonicTitle: 'Kotak Jalan / Mulut (口)', mnemonic: 'Bentuk kotak sempurna seperti blok jalan (road) atau kanji mulut 口!', strokes: 3, strokeTips: ['Garis vertikal kiri', 'Garis mendatar atas lalu turun vertikal kanan', 'Garis mendatar bawah menutup kotak'], pairChar: 'ろ', exampleWord: { jp: 'ロボット', romaji: 'robotto', meaning: 'robot' } },

  // W Row + N
  { id: 'k-wa', char: 'ワ', romaji: 'wa', script: 'katakana', row: 'w', vowel: 'a', category: 'basic', pronunciation: 'Sama seperti Hiragana わ ("wa").', mnemonicTitle: 'Gelas Anggur / Tiang Atas', mnemonic: 'Mirip フ (fu), tapi ditambah satu dinding kecil di kiri atas seperti bagian atas gelas lebar.', strokes: 2, strokeTips: ['Garis pendek vertikal di kiri', 'Garis mendatar panjang lalu meluncur miring ke kiri bawah'], pairChar: 'わ', exampleWord: { jp: 'ワイン', romaji: 'wain', meaning: 'anggur (wine)' } },
  { id: 'k-wo', char: 'ヲ', romaji: 'wo', altRomaji: ['o'], script: 'katakana', row: 'w', vowel: 'o', category: 'basic', isException: true, pronunciation: 'Sama seperti を ("o"). Sangat jarang dipakai kecuali untuk efek gaya/manga.', mnemonicTitle: 'Bentuk Ramping を', mnemonic: 'Dua garis mendatar bertumpuk dan satu garis miring panjang turun membelok ke kiri.', strokes: 3, strokeTips: ['Garis mendatar atas', 'Garis mendatar tengah lebih pendek', 'Garis miring panjang dari kanan atas ke kiri bawah'], pairChar: 'を', exampleWord: { jp: 'ヲタク', romaji: 'wotaku', meaning: 'otaku (gaya manga)' } },
  { id: 'k-n', char: 'ン', romaji: 'n', altRomaji: ['nn'], script: 'katakana', row: 'w', vowel: 'n', category: 'basic', isException: true, pronunciation: 'Sama seperti Hiragana ん (konsonan tunggal "n").', mnemonicTitle: 'Satu Mata Tersenyum Naik!', mnemonic: 'Sangat mirip シ (shi), tapi hanya punya SATU mata kecil di kiri! Garis senyumnya ditarik DARI BAWAH NAIK KE KANAN ATAS.', strokes: 2, strokeTips: ['Coretan kecil mendatar di kiri atas', 'Garis panjang ditarik dari kiri bawah naik ke kanan atas'], similarNote: 'Jangan tertukar dengan ソ (so)! Di ン (n), garis panjang ditarik naik dari bawah ke atas.', pairChar: 'ん', exampleWord: { jp: 'パン', romaji: 'pan', meaning: 'roti' } },
];

const kataDakuten: Array<[string, string, string, string, string, string]> = [
  ['ガ', 'ga', 'K→G', 'a', 'が', 'ガム (permen karet)'],
  ['ギ', 'gi', 'K→G', 'i', 'ぎ', 'ギター (gitar)'],
  ['グ', 'gu', 'K→G', 'u', 'ぐ', 'グループ (grup)'],
  ['ゲ', 'ge', 'K→G', 'e', 'げ', 'ゲーム (game)'],
  ['ゴ', 'go', 'K→G', 'o', 'ご', 'ゴール (gol)'],
  ['ザ', 'za', 'S→Z', 'a', 'ざ', 'ピザ (pizza)'],
  ['ジ', 'ji', 'S→Z', 'i', 'じ', 'ジュース (jus)'],
  ['ズ', 'zu', 'S→Z', 'u', 'ず', 'チーズ (keju)'],
  ['ゼ', 'ze', 'S→Z', 'e', 'ぜ', 'ゼロ (nol)'],
  ['ゾ', 'zo', 'S→Z', 'o', 'ぞ', 'アマゾン (amazon)'],
  ['ダ', 'da', 'T→D', 'a', 'だ', 'ダンス (dansa)'],
  ['デ', 'de', 'T→D', 'e', 'で', 'デザート (dessert)'],
  ['ド', 'do', 'T→D', 'o', 'ど', 'ドア (pintu)'],
  ['バ', 'ba', 'H→B', 'a', 'ば', 'バス (bus)'],
  ['ビ', 'bi', 'H→B', 'i', 'び', 'ビール (bir)'],
  ['ブ', 'bu', 'H→B', 'u', 'ぶ', 'ブログ (blog)'],
  ['ベ', 'be', 'H→B', 'e', 'べ', 'ベッド (kasur)'],
  ['ボ', 'bo', 'H→B', 'o', 'ぼ', 'ボタン (tombol)'],
  ['パ', 'pa', 'H→P', 'a', 'ぱ', 'パン (roti)'],
  ['ピ', 'pi', 'H→P', 'i', 'ぴ', 'ピアノ (piano)'],
  ['プ', 'pu', 'H→P', 'u', 'ぷ', 'プール (kolam renang)'],
  ['ペ', 'pe', 'H→P', 'e', 'ぺ', 'ペン (pulpen)'],
  ['ポ', 'po', 'H→P', 'o', 'ぽ', 'ポケット (saku)'],
];

export const KATAKANA_DAKUTEN: KanaChar[] = kataDakuten.map(([char, romaji, rule, vowel, pairChar, ex], idx) => {
  const isHandakuten = rule === 'H→P';
  const [exJp, exMeaning] = ex.split(' (');
  return {
    id: `k-d-${idx}`,
    char,
    romaji,
    script: 'katakana',
    row: isHandakuten ? 'handakuten' : 'dakuten',
    vowel: vowel as KanaChar['vowel'],
    category: 'dakuten',
    pronunciation: isHandakuten ? `Handakuten (゜) pada Katakana mengubah H → P ("${romaji}").` : `Dakuten (゛) pada Katakana (${rule}) → "${romaji}".`,
    mnemonicTitle: isHandakuten ? 'Aturan H → P (Bulatan)' : `Aturan ${rule}`,
    mnemonic: `Sama seperti aturan pada Hiragana! Tambahkan tanda ${isHandakuten ? 'lingkaran kecil (゜)' : 'kutip ganda (゛)'} di sudut kanan atas.`,
    strokes: 3,
    strokeTips: ['Tulis huruf Katakana dasarnya', isHandakuten ? 'Tambahkan lingkaran kecil (゜)' : 'Tambahkan dua garis pendek (゛)'],
    pairChar,
    exampleWord: { jp: exJp, romaji: '', meaning: exMeaning ? exMeaning.replace(')', '') : '' },
  };
});

export const KATAKANA_COLUMNS: ColumnInfo[] = [
  { id: 'a', label: 'ア · Vokal', title: 'Kolom Vokal (A-I-U-E-O)', subtitle: '5 huruf fondasi', description: 'Lima vokal tajam yang menjadi dasar seluruh bunyi Katakana.' },
  { id: 'k', label: 'カ · K', title: 'Kolom K (Ka-Ki-Ku-Ke-Ko)', subtitle: '5 huruf', description: 'Bentuknya mirip kerangka tegas dari Hiragana kolom K!' },
  { id: 's', label: 'サ · S', title: 'Kolom S (Sa-Shi-Su-Se-So)', subtitle: '5 huruf · 1 pengecualian', description: 'Perhatikan シ (shi) yang garis utamanya naik dari bawah.' },
  { id: 't', label: 'タ · T', title: 'Kolom T (Ta-Chi-Tsu-Te-To)', subtitle: '5 huruf · 2 pengecualian', description: 'チ dibaca "chi" dan ツ dibaca "tsu" dengan garis utama turun dari atas.' },
  { id: 'n', label: 'ナ · N', title: 'Kolom N (Na-Ni-Nu-Ne-No)', subtitle: '5 huruf', description: 'Mulai hafalkan ニ (seperti angka 2) dan ノ (garis miring larangan).' },
  { id: 'h', label: 'ハ · H', title: 'Kolom H (Ha-Hi-Fu-He-Ho)', subtitle: '5 huruf · 1 pengecualian', description: 'フ dibaca lembut di antara "fu" dan "hu", dan ヘ kembar identik dengan へ!' },
  { id: 'm', label: 'マ · M', title: 'Kolom M (Ma-Mi-Mu-Me-Mo)', subtitle: '5 huruf', description: 'Huruf yang sangat sering muncul di nama makanan & teknologi.' },
  { id: 'y', label: 'ヤ · Y', title: 'Kolom Y (Ya-Yu-Yo)', subtitle: '3 huruf saja!', description: 'Hanya 3 huruf — ヨ mudah diingat seperti huruf E menghadap kiri.' },
  { id: 'r', label: 'ラ · R', title: 'Kolom R (Ra-Ri-Ru-Re-Ro)', subtitle: '5 huruf', description: 'Wajib untuk kata populer seperti ラーメン (ramen) dan ミルク (susu).' },
  { id: 'w', label: 'ワ · W/N', title: 'Kolom W & N (Wa-Wo-N)', subtitle: '3 huruf penutup', description: 'Hati-hati membedakan ン (n, naik dari bawah) dengan ソ (so, turun dari atas).' },
];

const kataComboData: Array<[string, string, string, string, string]> = [
  ['キャ', 'kya', 'ya', 'キ + ヤ kecil', 'キャンプ (berkemah)'],
  ['キュ', 'kyu', 'yu', 'キ + ユ kecil', 'バーベキュー (barbekyu)'],
  ['キョ', 'kyo', 'yo', 'キ + ヨ kecil', 'キョー (efek suara)'],
  ['シャ', 'sha', 'ya', 'シ + ヤ kecil', 'シャツ (kemeja)'],
  ['シュ', 'shu', 'yu', 'シ + ユ kecil', 'シュークリーム (kue sus)'],
  ['ショ', 'sho', 'yo', 'シ + ヨ kecil', 'ショッピング (belanja)'],
  ['チャ', 'cha', 'ya', 'チ + ヤ kecil', 'チャンス (kesempatan)'],
  ['チュ', 'chu', 'yu', 'チ + ユ kecil', 'チューリップ (tulip)'],
  ['チョ', 'cho', 'yo', 'チ + ヨ kecil', 'チョコレート (cokelat)'],
  ['ニャ', 'nya', 'ya', 'ニ + ヤ kecil', 'ニャー (suara kucing)'],
  ['ニュ', 'nyu', 'yu', 'ニ + ユ kecil', 'ニュース (berita)'],
  ['ニョ', 'nyo', 'yo', 'ニ + ヨ kecil', 'ニョッキ (gnocchi)'],
  ['ヒャ', 'hya', 'ya', 'ヒ + ヤ kecil', 'ヒャク (seratus)'],
  ['ヒュ', 'hyu', 'yu', 'ヒ + ユ kecil', 'ヒューズ (sekring)'],
  ['ヒョ', 'hyo', 'yo', 'ヒ + ヨ kecil', 'ヒョウ (macan tutul)'],
  ['ミャ', 'mya', 'ya', 'ミ + ヤ kecil', 'ミャンマー (Myanmar)'],
  ['ミュ', 'myu', 'yu', 'ミ + ユ kecil', 'ミュージック (musik)'],
  ['ミョ', 'myo', 'yo', 'ミ + ヨ kecil', 'ミョー (nada unik)'],
  ['リャ', 'rya', 'ya', 'リ + ヤ kecil', 'リャマ (llama)'],
  ['リュ', 'ryu', 'yu', 'リ + ユ kecil', 'リュック (ransel)'],
  ['リョ', 'ryo', 'yo', 'リ + ヨ kecil', 'リョウ (porsi)'],
  ['ギャ', 'gya', 'ya', 'ギ + ヤ kecil', 'ギャラリー (galeri)'],
  ['ギュ', 'gyu', 'yu', 'ギ + ユ kecil', 'フィギュア (figur)'],
  ['ギョ', 'gyo', 'yo', 'ギ + ヨ kecil', 'ギョーザ (gyoza)'],
  ['ジャ', 'ja', 'ya', 'ジ + ヤ kecil', 'ジャケット (jaket)'],
  ['ジュ', 'ju', 'yu', 'ジ + ユ kecil', 'ジュース (jus)'],
  ['ジョ', 'jo', 'yo', 'ジ + ヨ kecil', 'ジョギング (jogging)'],
  ['ビャ', 'bya', 'ya', 'ビ + ヤ kecil', 'ビャク (putih)'],
  ['ビュ', 'byu', 'yu', 'ビ + ユ kecil', 'ビューティー (kecantikan)'],
  ['ビョ', 'byo', 'yo', 'ビ + ヨ kecil', 'ビョウ (detik)'],
  ['ピャ', 'pya', 'ya', 'ピ + ヤ kecil', 'ピャー (suara cepat)'],
  ['ピュ', 'pyu', 'yu', 'ピ + ユ kecil', 'コンピューター (komputer)'],
  ['ピョ', 'pyo', 'yo', 'ピ + ヨ kecil', 'ピョン (melompat)'],
];

export const KATAKANA_COMBOS: KanaChar[] = kataComboData.map(([char, romaji, vowel, formula, ex], idx) => {
  const [exJp, exMeaning] = ex.split(' (');
  return {
    id: `k-c-${idx}`,
    char,
    romaji,
    script: 'katakana',
    row: 'combo',
    vowel: vowel as KanaChar['vowel'],
    category: 'combo',
    pronunciation: `Gabungkan tanpa bunyi "i" pada huruf pertama → "${romaji}".`,
    mnemonicTitle: `Kombinasi: ${formula}`,
    mnemonic: `Perhatikan ukuran ヤ/ユ/ヨ yang hanya setengah huruf normal! Gabungkan bunyinya dalam satu ketukan cepat menjadi "${romaji}".`,
    strokes: 4,
    strokeTips: ['Tulis huruf Katakana berakhiran vokal "i"', 'Tulis ya/yu/yo dalam ukuran kecil di kanan bawah'],
    exampleWord: { jp: exJp, romaji: '', meaning: exMeaning ? exMeaning.replace(')', '') : '' },
  };
});

export const KATAKANA_DRILLS: ReadingDrillWord[] = [
  // A row
  { id: 'kd-a-1', jp: 'アイ', romaji: 'ai', meaning: 'mata / cinta', row: 'a' },
  { id: 'kd-a-2', jp: 'アオ', romaji: 'ao', meaning: 'biru', row: 'a' },
  { id: 'kd-a-3', jp: 'イエ', romaji: 'ie', meaning: 'rumah', row: 'a' },
  { id: 'kd-a-4', jp: 'ウエ', romaji: 'ue', meaning: 'atas', row: 'a' },
  { id: 'kd-a-5', jp: 'エア', romaji: 'ea', meaning: 'udara (air)', row: 'a' },
  // K row
  { id: 'kd-k-1', jp: 'カカオ', romaji: 'kakao', meaning: 'kakao', row: 'k' },
  { id: 'kd-k-2', jp: 'キウイ', romaji: 'kiui', meaning: 'kiwi', row: 'k' },
  { id: 'kd-k-3', jp: 'ココア', romaji: 'kokoa', meaning: 'cokelat panas', row: 'k' },
  { id: 'kd-k-4', jp: 'イカ', romaji: 'ika', meaning: 'cumi-cumi', row: 'k' },
  { id: 'kd-k-5', jp: 'ケア', romaji: 'kea', meaning: 'perawatan (care)', row: 'k' },
  // S row
  { id: 'kd-s-1', jp: 'アイス', romaji: 'aisu', meaning: 'es (ice)', row: 's' },
  { id: 'kd-s-2', jp: 'スシ', romaji: 'sushi', altRomaji: ['susi'], meaning: 'sushi', row: 's' },
  { id: 'kd-s-3', jp: 'カサ', romaji: 'kasa', meaning: 'payung', row: 's' },
  { id: 'kd-s-4', jp: 'セカイ', romaji: 'sekai', meaning: 'dunia', row: 's' },
  { id: 'kd-s-5', jp: 'コース', romaji: 'koosu', meaning: 'rute / paket (course)', row: 's' },
  // T row
  { id: 'kd-t-1', jp: 'タイ', romaji: 'tai', meaning: 'Thailand / dasi', row: 't' },
  { id: 'kd-t-2', jp: 'タコ', romaji: 'tako', meaning: 'gurita', row: 't' },
  { id: 'kd-t-3', jp: 'ツナ', romaji: 'tsuna', altRomaji: ['tuna'], meaning: 'tuna', row: 't' },
  { id: 'kd-t-4', jp: 'テスト', romaji: 'tesuto', meaning: 'tes / ujian', row: 't' },
  { id: 'kd-t-5', jp: 'トマト', romaji: 'tomato', meaning: 'tomat', row: 't' },
  // N row
  { id: 'kd-n-1', jp: 'テニス', romaji: 'tenisu', meaning: 'tenis', row: 'n' },
  { id: 'kd-n-2', jp: 'カヌー', romaji: 'kanuu', meaning: 'kano (canoe)', row: 'n' },
  { id: 'kd-n-3', jp: 'コネ', romaji: 'kone', meaning: 'koneksi', row: 'n' },
  { id: 'kd-n-4', jp: 'ノート', romaji: 'nooto', meaning: 'buku catatan', row: 'n' },
  { id: 'kd-n-5', jp: 'ナツ', romaji: 'natsu', altRomaji: ['natu'], meaning: 'musim panas', row: 'n' },
  // H row
  { id: 'kd-h-1', jp: 'ハウス', romaji: 'hausu', meaning: 'rumah (house)', row: 'h' },
  { id: 'kd-h-2', jp: 'ナイフ', romaji: 'naifu', altRomaji: ['naihu'], meaning: 'pisau (knife)', row: 'h' },
  { id: 'kd-h-3', jp: 'ヘイ', romaji: 'hei', meaning: 'hei!', row: 'h' },
  { id: 'kd-h-4', jp: 'ホタテ', romaji: 'hotate', meaning: 'kerang scallop', row: 'h' },
  { id: 'kd-h-5', jp: 'ヒト', romaji: 'hito', meaning: 'orang', row: 'h' },
  // M row
  { id: 'kd-m-1', jp: 'ママ', romaji: 'mama', meaning: 'mama', row: 'm' },
  { id: 'kd-m-2', jp: 'ミニ', romaji: 'mini', meaning: 'mini', row: 'm' },
  { id: 'kd-m-3', jp: 'ムース', romaji: 'muusu', meaning: 'mousse', row: 'm' },
  { id: 'kd-m-4', jp: 'メモ', romaji: 'memo', meaning: 'memo / catatan', row: 'm' },
  { id: 'kd-m-5', jp: 'スマホ', romaji: 'sumaho', meaning: 'smartphone', row: 'm' },
  // Y row
  { id: 'kd-y-1', jp: 'タイヤ', romaji: 'taiya', meaning: 'ban (tire)', row: 'y' },
  { id: 'kd-y-2', jp: 'マヨ', romaji: 'mayo', meaning: 'mayones', row: 'y' },
  { id: 'kd-y-3', jp: 'ユキ', romaji: 'yuki', meaning: 'salju', row: 'y' },
  { id: 'kd-y-4', jp: 'ヤク', romaji: 'yaku', meaning: 'yak / sekitar', row: 'y' },
  { id: 'kd-y-5', jp: 'ヨコ', romaji: 'yoko', meaning: 'samping', row: 'y' },
  // R row
  { id: 'kd-r-1', jp: 'カメラ', romaji: 'kamera', meaning: 'kamera', row: 'r' },
  { id: 'kd-r-2', jp: 'ミルク', romaji: 'miruku', meaning: 'susu (milk)', row: 'r' },
  { id: 'kd-r-3', jp: 'レタス', romaji: 'retasu', meaning: 'selada (lettuce)', row: 'r' },
  { id: 'kd-r-4', jp: 'キロ', romaji: 'kiro', meaning: 'kilogram / km', row: 'r' },
  { id: 'kd-r-5', jp: 'ホテル', romaji: 'hoteru', meaning: 'hotel', row: 'r' },
  // W & N row
  { id: 'kd-w-1', jp: 'ワイン', romaji: 'wain', meaning: 'wine / anggur', row: 'w' },
  { id: 'kd-w-2', jp: 'レモン', romaji: 'remon', meaning: 'lemon', row: 'w' },
  { id: 'kd-w-3', jp: 'ラーメン', romaji: 'raamen', meaning: 'ramen', row: 'w' },
  { id: 'kd-w-4', jp: 'エアコン', romaji: 'eakon', meaning: 'AC', row: 'w' },
  { id: 'kd-w-5', jp: 'メロン', romaji: 'meron', meaning: 'melon', row: 'w' },
  // Sokuon (ッ) & Long vowel dash (ー)
  { id: 'kd-sq-1', jp: 'サッカー', romaji: 'sakkaa', meaning: 'sepak bola', row: 'sokuon' },
  { id: 'kd-sq-2', jp: 'カップ', romaji: 'kappu', meaning: 'cangkir (cup)', row: 'sokuon' },
  { id: 'kd-sq-3', jp: 'ネット', romaji: 'netto', meaning: 'internet', row: 'sokuon' },
  { id: 'kd-sq-4', jp: 'ベッド', romaji: 'beddo', meaning: 'kasur (bed)', row: 'sokuon' },
  { id: 'kd-sq-5', jp: 'コーヒー', romaji: 'koohii', meaning: 'kopi (coffee)', row: 'sokuon' },
  { id: 'kd-sq-6', jp: 'チーズ', romaji: 'chiizu', altRomaji: ['tiizu'], meaning: 'keju (cheese)', row: 'sokuon' },
  { id: 'kd-sq-7', jp: 'ジュース', romaji: 'juusu', altRomaji: ['zyuusu'], meaning: 'jus (juice)', row: 'sokuon' },
  { id: 'kd-sq-8', jp: 'ゲーム', romaji: 'geemu', meaning: 'permainan (game)', row: 'sokuon' },
  { id: 'kd-sq-9', jp: 'ビール', romaji: 'biiru', meaning: 'bir (beer)', row: 'sokuon' },
  { id: 'kd-sq-10', jp: 'チケット', romaji: 'chiketto', altRomaji: ['tiketto'], meaning: 'tiket (ticket)', row: 'sokuon' },
];

export const ALL_KATAKANA: KanaChar[] = [...KATAKANA_BASIC, ...KATAKANA_DAKUTEN, ...KATAKANA_COMBOS];
