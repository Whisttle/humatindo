'use client';
/* eslint-disable */
/* Generated from the design canvas (ProductDetail.dc.html). */
import React from 'react';
import Nav from './Nav';
import '../../lib/hm-catalog';
import './ProductDetail.css';

class ProductDetail extends React.Component {
  constructor(...a) {
    super(...a);
    this.state = { lang: 'en', key: this.props.product || null };
    this.setRoot = (el) => { this.root = el; };
  }

  componentDidMount() {
    let lang = 'en', key = null;
    try { const l = window.__hmLang || localStorage.getItem('hm_lang'); if (l === 'id') lang = 'id'; } catch (e) {}
    if (this.props.product) key = this.props.product;
    else { try { const h = (location.hash || '').replace('#', ''); key = this.meta().some((p) => p.key === h) ? h : (window.__hmProduct || localStorage.getItem('hm_product')); } catch (e) {} }
    this._onLang = (e) => { const l = e && e.detail === 'id' ? 'id' : 'en'; if (l !== this.state.lang) this.setState({ lang: l }); };
    window.addEventListener('hm-lang', this._onLang);
    this.setState({ lang, key });
  }

  componentWillUnmount() { window.removeEventListener('hm-lang', this._onLang); }

  meta() {
    if (this._m) return this._m;
    const I = {
      kasimulan: '/img/p-kasimulan.webp', microhumic: '/img/p-microhumic.webp', silikamino: '/img/p-silikamino.webp', calsilik: '/img/p-calsilik.webp',
      calshumat: '/img/p-calshumat.webp', samhumat: '/img/p-samhumat-liquid.webp', silikamat: '/img/p-silikamat.webp', borohumic: '/img/p-borohumic.webp',
      aminomicc: '/img/p-aminomicc.webp', terahumic: '/img/p-terahumic.webp', bag: '/img/p-samhumat-bag.webp'
    };
    const D = [
      { key: 'kasimulan', name: 'KASIMULAN', line: 'premium', img: I.kasimulan, h: 260, bigH: 400, pack: '500 mL', crops: ['fruit', 'horti', 'plantation'], with: ['amino', 'p', 'zn', 'cu', 'fe', 'b'],
        comp: [['humicC', '≥ 20%'], ['ha', '± 13%'], ['fa', '± 7%'], ['amino', '± 15% v/v'], ['P₂O₅', '± 1%'], ['Zn²⁺', '± 2 000 ppm'], ['Cu²⁺ · Fe²⁺ · B', '± 1 000 ppm'], ['pH', '8–11']],
        en: { tag: 'Advanced biostimulant for fruit, tuber and flower', desc: 'Humic and fulvic acids from Sumatran lignite combined with P₂O₅, amino complex and chelated micronutrients. Helps move the products of photosynthesis into flowers, fruit and tubers.', ben: ['Stimulates fruit and tuber formation, filling and size', 'Faster, more uniform flowering with less flower drop', 'Safe for routine use without phytotoxicity'], crops: 'Cocoa, coffee, mango, mangosteen, durian, citrus, avocado, dragon fruit, cassava, sweet potato, ornamental plants', use: '1 L/ha. Spray 2–4 mL/L (250–500 L/ha). Every 30–90 days for fruit and plantation crops, 15–30 days for tubers.' },
        id: { tag: 'Biostimulan untuk buah, umbi, dan bunga', desc: 'Asam humat dan fulvat dari lignit Sumatera yang dikombinasikan dengan P₂O₅, amino kompleks, dan mikronutrien terkhelat. Membantu translokasi hasil fotosintesis menuju bunga, buah, dan umbi.', ben: ['Merangsang pembentukan, pengisian, dan pembesaran buah serta umbi', 'Pembungaan lebih cepat dan serempak, mengurangi kerontokan bunga', 'Aman diaplikasikan rutin tanpa efek fitotoksisitas'], crops: 'Kakao, kopi, mangga, manggis, durian, jeruk, alpukat, buah naga, ubi kayu, ubi jalar, tanaman hias', use: '1 L/ha. Semprot 2–4 mL/L (250–500 L/ha). Interval 30–90 hari untuk buah dan perkebunan, 15–30 hari untuk umbi.' } },
      { key: 'microhumic', name: 'MICROHUMIC', line: 'premium', img: I.microhumic, h: 260, bigH: 400, pack: '500 mL', crops: ['horti', 'fruit', 'plantation'], with: ['amino', 'fe', 'mn', 'zn', 'b', 'p'],
        en: { tag: 'Biostimulant for flowering and healthy leaf', desc: 'Available micronutrients in humic and amino acids. Micronutrients combined with humic and fulvic acids stimulate shoot growth, grain filling and photosynthesis, and thicken cell walls.', ben: ['Healthier, glossier leaves', 'Better resilience to pests and disease', 'Economical and safe at high application intensity'], crops: 'Shallot, garlic, chili, tomato, cabbage, potato, pepper, durian, citrus, banana, grape, mango, oil palm, coffee, cocoa, rubber', use: 'Spray 1–2 mL/L (1 L/ha) every 7–10 days for horticulture and every 15–30 days for fruit; 2–4 mL/L (2 L/ha) every 2–3 months for plantations.' },
        id: { tag: 'Biostimulan untuk pembungaan dan daun sehat', desc: 'Mikronutrien tersedia dalam asam humat dan asam amino. Perpaduan unsur mikro dengan asam humat dan fulvat merangsang pertumbuhan pucuk, pengisian bulir, dan fotosintesis, serta mempertebal dinding sel.', ben: ['Daun lebih sehat dan mengkilap', 'Lebih tahan terhadap hama dan penyakit', 'Ekonomis dan aman diaplikasikan intensif tanpa fitotoksisitas'], crops: 'Bawang merah, bawang putih, cabai, tomat, kubis, kentang, lada, durian, jeruk, pisang, anggur, mangga, kelapa sawit, kopi, kakao, karet', use: 'Semprot 1–2 mL/L (1 L/ha) setiap 7–10 hari untuk hortikultura dan 15–30 hari untuk buah; 2–4 mL/L (2 L/ha) setiap 2–3 bulan untuk perkebunan.' } },
      { key: 'silikamino', name: 'SILIKAMINO', line: 'premium', img: I.silikamino, h: 260, bigH: 400, pack: '500 mL', crops: ['palm', 'plantation'], with: ['amino', 'si', 'cu', 'zn'],
        comp: [['humicC', '≥ 23%'], ['ha', '± 17%'], ['fa', '± 6%'], ['amino', '± 15%'], ['si', '± 5 000 ppm'], ['Cu²⁺', '± 2 000 ppm'], ['Zn²⁺', '± 1 000 ppm'], ['pH', '8–11']],
        en: { tag: 'Palm family biostimulant', desc: 'A multi-action biostimulant combining humic compounds (17% humic, 6% fulvic acid), amino complex, monosilicic acid and chelated copper and zinc, formulated for the palm family, especially oil palm.', ben: ['Stimulates healthy new fronds and fruit bunch formation', 'Improves photosynthesis and fertilizer efficiency', 'Strengthens tissue against drought, extreme weather, pests and disease'], crops: 'Oil palm, sugar palm, salak, areca nut, date palm, sago, ornamental palms', use: '1 L/ha every 30–90 days. Spray 2–4 mL/L (250–500 L/ha) or 8–10 mL/L (40–50 L/ha).' },
        id: { tag: 'Biostimulan famili palma', desc: 'Biostimulan multi-aksi yang mengombinasikan senyawa humat (17% asam humat, 6% asam fulvat), amino kompleks, asam monosilikat, serta tembaga dan seng terkhelat, khusus untuk famili palma terutama kelapa sawit.', ben: ['Merangsang pelepah baru yang sehat dan pembentukan tandan buah', 'Meningkatkan efisiensi fotosintesis dan pemupukan', 'Memperkuat jaringan terhadap kekeringan, cuaca ekstrem, hama, dan penyakit'], crops: 'Kelapa sawit, kelapa aren, salak, pinang, kurma, sagu, palem', use: '1 L/ha setiap 30–90 hari. Semprot 2–4 mL/L (250–500 L/ha) atau 8–10 mL/L (40–50 L/ha).' } },
      { key: 'calsilik', name: 'CALSILIK', line: 'premium', img: I.calsilik, h: 260, bigH: 400, pack: '500 mL', crops: ['horti', 'food', 'fruit'], with: ['amino', 'ca', 'b', 'si'],
        comp: [['humicC', '≥ 23.47%'], ['ha', '± 16%'], ['fa', '± 7%'], ['amino', '± 15% v/v'], ['P₂O₅', '± 0.25%'], ['Fe²⁺', '± 2 000 ppm'], ['Mn²⁺ · Zn²⁺ · B', '± 1 500 ppm'], ['pH', '9–11']],
        en: { tag: 'Advanced biostimulant for horticulture', desc: 'Humic compounds with monosilicic acid, amino complex and chelated calcium and boron, designed for horticulture to support vegetative and generative growth and sturdier plant tissue.', ben: ['More uniform flowering and better fruit set', 'Less flower and young fruit drop', 'Sturdier plants, more resilient to stress'], crops: 'Cucumber, bitter gourd, melon, watermelon, chili, tomato, potato, shallot, eggplant, rice, corn, citrus, mango', use: '1 L/ha every 7–15 days for horticulture and food crops, every 30–90 days for fruit and plantation crops.' },
        id: { tag: 'Biostimulan untuk hortikultura', desc: 'Senyawa humat dengan asam monosilikat, amino kompleks, serta kalsium dan boron terkhelat, dirancang untuk hortikultura guna mendukung pertumbuhan vegetatif dan generatif serta jaringan tanaman yang lebih kokoh.', ben: ['Pembungaan lebih serempak dan fruit set lebih baik', 'Mengurangi kerontokan bunga dan bakal buah', 'Tanaman lebih kokoh dan tahan cekaman'], crops: 'Timun, paria, melon, semangka, cabai, tomat, kentang, bawang, terung, padi, jagung, jeruk, mangga', use: '1 L/ha setiap 7–15 hari untuk hortikultura dan tanaman pangan, setiap 30–90 hari untuk buah dan perkebunan.' } },
      { key: 'calshumat', name: 'CALSHUMAT', line: 'advanced', img: I.calshumat, h: 260, bigH: 400, pack: '500 mL', crops: ['fruit', 'horti', 'food'], with: ['ca', 'k'],
        en: { tag: 'Potassium calcium humate', desc: 'Formulated for dicot crops, where calcium and magnesium are key nutrients. Produces calcium pectate that strengthens the bonds between plant cells.', ben: ['Reduces flower and fruit drop', 'Stronger cells, more resistant to fruit and leaf rot', 'Improves soil aggregate and water retention'], crops: 'Durian, citrus, papaya, avocado, soybean, peanut, cashew, chili, eggplant, potato, melon, cucumber, bitter gourd', use: 'Drench 10–20 mL/L every 3–6 months for fruit trees and 3–10 mL/L every 2–4 weeks for vegetables and melons; spray 2–5 mL/L at 10 days after planting for legumes.' },
        id: { tag: 'Kalium kalsium humat', desc: 'Diformulasikan khusus untuk tanaman dikotil, yang mana Ca dan Mg sebagai sumber hara penting. Menghasilkan kalsium pektat yang memperkuat ikatan antar sel tanaman.', ben: ['Mengurangi kerontokan bunga dan buah', 'Sel lebih kuat, tahan busuk buah dan busuk daun', 'Memperbaiki agregat tanah dan retensi air'], crops: 'Durian, jeruk, pepaya, alpukat, kedelai, kacang tanah, mete, cabai, terung, kentang, melon, timun, paria', use: 'Kocor 10–20 mL/L setiap 3–6 bulan untuk tanaman buah dan 3–10 mL/L setiap 2–4 minggu untuk sayuran dan melon; semprot 2–5 mL/L pada 10 HST untuk kacang-kacangan.' } },
      { key: 'samhumat', name: 'SAMHUMAT', line: 'advanced', img: I.samhumat, h: 260, bigH: 400, pack: '500 mL', crops: ['food', 'horti', 'fruit'], with: ['si', 'ca', 'p'],
        en: { tag: 'Soil health biostimulant', desc: 'Liquid humic concentrate with 22% humic compounds that improves soil biology and chelates toxic Al³⁺ to keep soil pH stable, plus bio-available monosilicic acid, chelated calcium and phosphate.', ben: ['Raises soil CEC to hold nutrients and water', 'Optimises filling of grain, tubers and fruit', 'Helps prevent flower drop and improves harvest quality'], crops: 'Rice, corn, sugarcane, sorghum, shallot, garlic, tobacco, potato, cucumber, melon, durian, mango, citrus, avocado', use: 'Spray 1–2 mL/L every 15–25 days for food crops and 0.5–1 mL/L every 7–15 days for horticulture; drench 5–10 mL/L every 2–3 months for fruit trees. Can be mixed with synthetic fertilizer at 1–2%.' },
        id: { tag: 'Biostimulan kesehatan tanah', desc: 'Konsentrat humat cair dengan 22% senyawa humat yang meningkatkan kesehatan biologi tanah dan mengkhelat racun Al³⁺ sehingga pH tanah stabil, dilengkapi asam monosilikat, kalsium khelat, dan fosfat.', ben: ['Meningkatkan KTK tanah untuk menyimpan hara dan air', 'Mengoptimalkan pengisian bulir, umbi, dan buah', 'Membantu mencegah rontok bunga dan meningkatkan kualitas panen'], crops: 'Padi, jagung, tebu, sorgum, bawang merah, bawang putih, tembakau, kentang, timun, melon, durian, mangga, jeruk, alpukat', use: 'Semprot 1–2 mL/L setiap 15–25 hari untuk tanaman pangan dan 0,5–1 mL/L setiap 7–15 hari untuk hortikultura; kocor 5–10 mL/L setiap 2–3 bulan untuk tanaman buah. Dapat dicampur pupuk sintetis 1–2%.' } },
      { key: 'silikamat', name: 'SILIKAMAT', line: 'advanced', img: I.silikamat, h: 260, bigH: 400, pack: '500 mL', crops: ['food', 'horti', 'fruit'], with: ['si', 'b', 'p'],
        en: { tag: 'Potassium humate with mono-silicate', desc: 'Supplies silicon as Si(OH)₄, absorbed through the leaves, especially by monocot crops, to strengthen cell walls and support photosynthesis.', ben: ['Supports panicle formation and grain filling', 'More flexible stems and more rice tillers', 'Resilience to extreme temperature, low water and soil pathogens'], crops: 'Rice, corn, sugarcane, sorghum, shallot, garlic, tobacco, potato, cucumber, melon, durian, mango, citrus, avocado', use: 'Food crops 1–2 mL/L (1 L/ha) and horticulture 0.5–1 mL/L (500 mL/ha) every 7–15 days; fruit 3–4 mL/L (2 L/ha) every 2–3 months.' },
        id: { tag: 'Kalium humat dengan mono-silikat', desc: 'Menyediakan silikat (Si) dalam bentuk Si(OH)₄ yang diserap melalui daun, terutama tanaman monokotil, untuk penguatan dinding sel dan aktivitas fotosintesis.', ben: ['Menunjang pembentukan malai dan pengisian bulir', 'Batang lebih lentur dan anakan padi lebih banyak', 'Tahan suhu ekstrem, kekurangan air, dan patogen tanah'], crops: 'Padi, jagung, tebu, sorgum, bawang merah, bawang putih, tembakau, kentang, timun, melon, durian, mangga, jeruk, alpukat', use: 'Tanaman pangan 1–2 mL/L (1 L/ha) dan hortikultura 0,5–1 mL/L (500 mL/ha) setiap 7–15 hari; buah 3–4 mL/L (2 L/ha) setiap 2–3 bulan.' } },
      { key: 'borohumic', name: 'BOROHUMIC', line: 'advanced', img: I.borohumic, h: 248, bigH: 380, pack: '500 mL', crops: ['horti', 'fruit', 'plantation'], with: ['b', 'p'],
        en: { tag: 'Borate potassium humate', desc: 'Provides boron and potassium that are absorbed quickly to strengthen cell walls and cell elongation, and to maximise leaf and shoot growth.', ben: ['Glossier leaves, better aroma and oil content', 'Stimulates flowering and improves fruit quality and shape', 'Resilience against aphids, mites and leaf blight'], crops: 'Chili, tomato, eggplant, strawberry, bell pepper, durian, mangosteen, mango, avocado, citrus, papaya, oil palm, coffee, cocoa, rubber', use: 'Spray 0.5–1 mL/L every 7–15 days for vegetables; drench 5–10 mL/L every 1–2 months for fruit trees; drench every 3–4 months for plantation crops.' },
        id: { tag: 'Kalium humat borat', desc: 'Menyediakan boron dan kalium yang cepat diserap untuk memperkuat dinding sel, pemanjangan sel, serta memaksimalkan pertumbuhan daun dan pucuk.', ben: ['Daun lebih mengkilap, aroma dan kadar minyak meningkat', 'Merangsang bunga serta meningkatkan kualitas dan bentuk buah', 'Tahan terhadap kutu daun, tungau, dan hawar daun'], crops: 'Cabai, tomat, terung, stroberi, paprika, durian, manggis, mangga, alpukat, jeruk, pepaya, kelapa sawit, kopi, kakao, karet', use: 'Semprot 0,5–1 mL/L setiap 7–15 hari untuk sayuran; kocor 5–10 mL/L setiap 1–2 bulan untuk tanaman buah; kocor setiap 3–4 bulan untuk perkebunan.' } },
      { key: 'aminomicc', name: 'AMINOMICC', line: 'specialty', img: I.aminomicc, h: 260, bigH: 400, pack: '500 mL', crops: ['food', 'horti', 'fruit'], with: ['aa', 'cu', 'fulvic'],
        en: { tag: 'Amino acid and copper biostimulant', desc: 'Amino acids stimulate growth and flowering and optimise fruit shape, colour, taste and aroma. Copper (Cu²⁺) supports immunity against fungal, bacterial and viral disease, with humic acid as a biocatalyst.', ben: ['Better fruit shape, colour, taste and aroma', 'Longer fruit shelf life', 'Fulvic acid stimulates germination and growth'], crops: 'Rice, corn, porang, legumes, chili, potato, tomato, eggplant, cucumber, melon, watermelon, strawberry, fruit trees', use: 'Spray 1–2 mL/L every 7–14 days for food crops and horticulture; drench 3–5 mL/L every 15–30 days.' },
        id: { tag: 'Biostimulan asam amino dan tembaga', desc: 'Asam amino menjadi biostimulan pertumbuhan, pembungaan, serta optimalisasi bentuk, warna, rasa, dan aroma buah. Tembaga (Cu²⁺) meningkatkan imunitas terhadap penyakit akibat jamur, bakteri, dan virus, dengan asam humat sebagai biokatalisator.', ben: ['Bentuk, warna, rasa, dan aroma buah lebih baik', 'Masa simpan buah lebih panjang', 'Asam fulvat merangsang perkecambahan dan pertumbuhan'], crops: 'Padi, jagung, porang, kacang-kacangan, cabai, kentang, tomat, terung, timun, melon, semangka, stroberi, tanaman buah', use: 'Semprot 1–2 mL/L setiap 7–14 hari untuk tanaman pangan dan hortikultura; kocor 3–5 mL/L setiap 15–30 hari.' } },
      { key: 'terahumic', name: 'TERAHUMIC', line: 'advanced', img: I.terahumic, h: 260, bigH: 400, pack: '500 mL', crops: ['food', 'horti', 'fruit', 'plantation'], with: ['si', 'ca'],
        en: { tag: 'Liquid humic soil conditioner', desc: 'A biostimulant from humic substances, essential for soil fertility and plant health, extracted from high-quality Sumatran leonardite and lignite with a balanced humic and fulvic acid content.', ben: ['Raises soil CEC to hold nutrients and water', 'Improves soil biology and stabilises pH', 'Increases resistance to abiotic and biotic stress'], crops: 'Food crops, horticulture, fruit trees and plantations', use: 'See the product sheet for dose and interval by crop.' },
        id: { tag: 'Pembenah tanah senyawa humat cair', desc: 'Biostimulan dari senyawa humat yang penting bagi kesuburan tanah dan kesehatan tanaman, diekstraksi dari leonardit dan lignit Sumatera berkualitas tinggi dengan kandungan asam humat dan fulvat yang seimbang.', ben: ['Meningkatkan KTK tanah untuk menyimpan hara dan air', 'Memperbaiki biologi tanah dan menstabilkan pH', 'Meningkatkan ketahanan terhadap cekaman abiotik dan biotik'], crops: 'Tanaman pangan, hortikultura, tanaman buah, dan perkebunan', use: 'Lihat lembar produk untuk dosis dan interval per tanaman.' } },
      { key: 'samhumat-bc', name: 'SAMHUMAT BASIC COMPOUND', line: 'specialty', img: I.bag, h: 270, bigH: 400, pack: '10 kg', crops: ['food', 'horti', 'fruit', 'plantation'], with: ['ha', 'fa'],
        en: { tag: 'Powdered organic fertilizer with humates', desc: 'A powdered soil conditioner with humic and fulvic acids that improves soil biology, chelates toxic Al³⁺ and releases OH⁻ ions to stabilise soil pH.', ben: ['Improves water retention, porosity and soil aggregate', 'Raises CEC so crops absorb nutrients better', 'Helps reduce the amount of synthetic fertilizer needed'], crops: 'Food crops, vegetables, flowers, fruit trees and plantations', use: 'Blend 500 g with every 50–100 kg of synthetic fertilizer, or dissolve 1–2 g/L for drenching or spraying.' },
        id: { tag: 'Pupuk organik tepung mengandung humat', desc: 'Pembenah tanah berbentuk tepung dengan asam humat dan fulvat yang meningkatkan kesehatan biologi tanah, mengkhelat racun Al³⁺, dan melepas ion OH⁻ sehingga pH tanah stabil.', ben: ['Meningkatkan retensi air, porositas, dan agregat tanah', 'Meningkatkan KTK sehingga hara lebih mudah diserap', 'Membantu menurunkan jumlah pupuk sintetis yang dibutuhkan'], crops: 'Tanaman pangan, sayuran, bunga, tanaman buah, dan perkebunan', use: 'Campurkan 500 g untuk setiap 50–100 kg pupuk sintetis, atau larutkan 1–2 g/L untuk pengocoran atau penyemprotan.' } }
    ];
    this._m = D.filter((p) => p.line === 'premium' || p.line === 'advanced');
    return this._m;
  }

  dict() {
    return {
      en: { crumb: 'Breadcrumb', home: 'Home', products: 'Products', premium: 'Premium Biostimulant', advanced: 'Advanced Biostimulant', sections: 'On this page', overview: 'Overview', dosage: 'Dosage', cropsH: 'Crops', docs: 'Documents', factsA: 'Quick facts', factsB: 'and benefits.', comp: 'Composition', compNote: 'Full composition and registration details are in the product brochure.', pack: 'Pack size', line: 'Product line', quality: 'Quality', howA: 'How to use', colCrop: 'Commodity', colDose: 'Dose', colHow: 'Concentration', colInt: 'Interval', disclaimer: 'Apply at the recommended dose, concentration and interval shown on the label. Results vary with crop, soil and weather. For a programme matched to your land, ask our agronomy team.', photo: 'Photo:', cropsA: 'Recommended', cropsB: 'crops.', docsA: 'Brochure and', docsB: 'where to buy.', docsP: 'Download the product brochure, buy from our official marketplace stores, or ask our team for the full product sheet on WhatsApp.', brochure: 'Download brochure', brochureName: 'Brochure', buyOn: 'Buy on', sheet: 'Request the product sheet', moreA: 'More from', all: 'All products', wa: 'Hello Humatindo, I would like the product sheet for ', compK: { humicC: 'Humic compounds', ha: 'Humic acid', fa: 'Fulvic acid', amino: 'Amino complex', si: 'Monosilicic acid Si(OH)₄' } },
      id: { crumb: 'Navigasi', home: 'Beranda', products: 'Produk', premium: 'Premium Biostimulan', advanced: 'Advanced Biostimulan', sections: 'Di halaman ini', overview: 'Ringkasan', dosage: 'Dosis', cropsH: 'Tanaman', docs: 'Dokumen', factsA: 'Fakta singkat', factsB: 'dan manfaat.', comp: 'Komposisi', compNote: 'Komposisi lengkap dan informasi izin edar ada di brosur produk.', pack: 'Ukuran kemasan', line: 'Lini produk', quality: 'Mutu', howA: 'Cara pakai', colCrop: 'Komoditas', colDose: 'Dosis', colHow: 'Konsentrasi', colInt: 'Interval', disclaimer: 'Gunakan sesuai dosis, konsentrasi, dan interval anjuran pada label. Hasil dapat berbeda sesuai tanaman, tanah, dan cuaca. Untuk program yang sesuai dengan lahan Anda, tanyakan tim agronomi kami.', photo: 'Foto:', cropsA: 'Tanaman', cropsB: 'yang direkomendasikan.', docsA: 'Brosur dan', docsB: 'tempat membeli.', docsP: 'Unduh brosur produk, beli di toko resmi kami di marketplace, atau minta lembar produk lengkap ke tim kami via WhatsApp.', brochure: 'Unduh brosur', brochureName: 'Brosur', buyOn: 'Beli di', sheet: 'Minta lembar produk', moreA: 'Lainnya dari', all: 'Semua produk', wa: 'Halo Humatindo, saya ingin meminta lembar produk ', compK: { humicC: 'Senyawa humat', ha: 'Asam humat', fa: 'Asam fulvat', amino: 'Amino kompleks', si: 'Asam monosilikat Si(OH)₄' } }
    };
  }

  renderVals() {
    const L = this.state.lang === 'id' ? 'id' : 'en';
    const t = this.dict()[L];
    const cat = globalThis.HM_CATALOG || { crops: [], groups: [], products: {} };
    const list = this.meta();
    const want = this.state.key || this.props.product || 'kasimulan';
    const p = list.find((x) => x.key === want) || list[0];
    const c = cat.products[p.key] || { crops: [], en: { ben: [], dose: [] }, id: { ben: [], dose: [] }, brochure: '#' };
    const x = p[L];
    const lab = (o) => (L === 'id' ? o.idn : o.en);
    const fmt = (v) => (L === 'id' ? String(v).replace(/(\d)\.(\d)/g, '$1,$2') : v);
    const m = {
      name: p.name, img: p.img, pack: p.pack, alt: p.name + ' ' + p.pack, tag: x.tag, desc: x.desc,
      lineLabel: p.line === 'premium' ? t.premium : t.advanced,
      ben: c[L].ben,
      dose: c[L].dose.map((r) => ({ c: r[0], d: r[1], h: r[2] || '—', i: r[3] || '—' })),
      comp: (p.comp || []).map((r) => ({ k: t.compK[r[0]] || r[0], v: fmt(r[1]) })), hasComp: !!p.comp, noComp: !p.comp,
      cropGroups: cat.groups.map((g) => ({ label: lab(g), items: cat.crops.filter((k) => k.g === g.id && c.crops.indexOf(k.id) >= 0).map((k) => ({ name: lab(k), img: k.img || '', credit: k.credit || '' })) })).filter((g) => g.items.length),
      brochure: c.brochure,
      wa: 'https://wa.me/6287783863777?text=' + encodeURIComponent(t.wa + p.name + '.')
    };
    const others = list.filter((o) => o.line === p.line && o.key !== p.key).map((o) => ({ key: o.key, name: o.name, img: o.img, tag: o[L].tag, go: () => { try { localStorage.setItem('hm_product', o.key); window.__hmProduct = o.key; } catch (e) {} this.setState({ key: o.key }); try { if (this.root) this.root.scrollIntoView(); } catch (e) {} } }));
    return { setRoot: this.setRoot, t, m, others, shopee: cat.shopee, tokopedia: cat.tokopedia, waHref: m.wa, onImg: () => {} };
  }

  render() {
    const v = this.renderVals();
    return (<><div className="story-product" ref={v.setRoot} style={{position: "relative", minHeight: "100%", overflowX: "clip", background: "#fff"}}>

<Nav active={"products"} cta={"#docs"} preview={false} />

<main style={{backgroundColor: "transparent", backgroundImage: "none"}}>
<section aria-labelledby="pd-title" style={{position: "relative", background: "#2b3a1c", overflow: "hidden"}}>
<img src="/img/moss-blue-real.webp" alt="" style={{position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover"}} />
<div style={{position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(4,22,44,.9) 0%, rgba(4,22,44,.72) 45%, rgba(4,22,44,.25) 80%)"}}></div>
<div className="wrap" style={{position: "relative", padding: "120px 24px 64px", display: "flex", flexDirection: "column", gap: "40px"}}>
<nav aria-label={v.t.crumb}><ol className="crumb" style={{color: "rgba(255,255,255,.8)"}}><li><a href="/" style={{color: "rgba(255,255,255,.8)"}}>{v.t.home}</a></li><li><a href="/products" style={{color: "rgba(255,255,255,.8)"}}>{v.t.products}</a></li><li><a href="/products" style={{color: "rgba(255,255,255,.8)"}}>{v.m.lineLabel}</a></li><li aria-current="page" style={{color: "#fff", fontWeight: "600"}}>{v.m.name}</li></ol></nav>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))", gap: "48px", alignItems: "center"}}>
<div className="in" style={{display: "flex", flexDirection: "column", gap: "22px"}}>
<p className="eb lt">{v.m.lineLabel} · <span className="tnum">{v.m.pack}</span></p>
<h1 id="pd-title" style={{margin: "0", fontSize: "clamp(48px, 6.4vw, 96px)", lineHeight: ".98", letterSpacing: "-.02em", fontWeight: "700", color: "#fff"}}>{v.m.name}</h1>
<p style={{margin: "0", fontSize: "clamp(19px, 1.7vw, 24px)", lineHeight: "1.4", fontWeight: "300", color: "#fff"}}>{v.m.tag}</p>
<p style={{margin: "0", maxWidth: "600px", fontSize: "17px", lineHeight: "1.65", color: "rgba(255,255,255,.86)"}}>{v.m.desc}</p>
<div style={{display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "6px"}}>
<a className="btn btn-w" href={v.m.wa} target="_blank" rel="noopener">{v.t.sheet}</a>
<a className="btn btn-o" href={v.m.brochure} target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>{v.t.brochure}</a>
</div>
</div>
<div style={{display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", minHeight: "460px"}}>
<div className="float"><img src={v.m.img} alt={v.m.alt} style={{height: "440px", width: "auto", display: "block", filter: "drop-shadow(0 30px 26px rgba(0,0,0,.45))"}} /></div>
<div className="gshadow" style={{width: "200px"}}></div>
</div>
</div>
</div>
</section>

<nav className="sn" aria-label={v.t.sections}>
<div className="wrap" style={{padding: "0 24px", display: "flex", gap: "28px", overflowX: "auto"}}>
<a className="snl" href="#overview">{v.t.overview}</a><a className="snl" href="#dosage">{v.t.dosage}</a><a className="snl" href="#crops">{v.t.cropsH}</a><a className="snl" href="#docs">{v.t.docs}</a>
</div>
</nav>

<section id="overview" aria-labelledby="ov-title" style={{padding: "96px 24px", scrollMarginTop: "60px"}}>
<div className="wrap" style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "48px 96px", alignItems: "start"}}>
<div style={{display: "flex", flexDirection: "column", gap: "20px"}}>
<p className="eb">{v.t.overview}</p>
<h2 id="ov-title" style={{margin: "0", fontSize: "clamp(32px, 3.4vw, 48px)", lineHeight: "1.08", letterSpacing: "-.03em", fontWeight: "300", color: "#06254F"}}>{v.t.factsA} <span style={{fontWeight: "600"}}>{v.t.factsB}</span></h2>
<ul style={{listStyle: "none", padding: "0", margin: "12px 0 0", display: "grid", gap: "18px"}}>
{(v.m.ben || []).map((b, b_i1) => (<React.Fragment key={b_i1}><li style={{display: "flex", gap: "14px", alignItems: "flex-start", fontSize: "16.5px", lineHeight: "1.6", color: "#342C2A"}}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0070AC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex: "none", marginTop: "2px"}}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{b}</li></React.Fragment>))}
</ul>
</div>
<div style={{display: "flex", flexDirection: "column", gap: "16px", padding: "32px", borderRadius: "28px", background: "#F4F7FA"}}>
<h3 className="h3">{v.t.comp}</h3>
{(v.m.hasComp) ? (<>
<table className="tnum" style={{width: "100%", borderCollapse: "collapse", fontSize: "15px"}}>
<tbody>{(v.m.comp || []).map((r, r_i2) => (<React.Fragment key={r_i2}><tr><th scope="row" style={{textAlign: "left", padding: "11px 0", fontWeight: "400", color: "#342C2A", borderBottom: "1px solid rgba(6,37,79,.1)"}}>{r.k}</th><td style={{textAlign: "right", padding: "11px 0", fontWeight: "600", color: "#06254F", borderBottom: "1px solid rgba(6,37,79,.1)"}}>{r.v}</td></tr></React.Fragment>))}</tbody>
</table>
</>) : null}
{(v.m.noComp) ? (<>
<p className="p">{v.t.compNote}</p>
</>) : null}
<dl style={{margin: "8px 0 0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "10px 20px", fontSize: "15px"}}>
<dt style={{color: "#57504D"}}>{v.t.pack}</dt><dd className="tnum" style={{margin: "0", color: "#06254F", fontWeight: "600"}}>{v.m.pack}</dd>
<dt style={{color: "#57504D"}}>{v.t.line}</dt><dd style={{margin: "0", color: "#06254F", fontWeight: "600"}}>{v.m.lineLabel}</dd>
<dt style={{color: "#57504D"}}>{v.t.quality}</dt><dd style={{margin: "0", color: "#06254F", fontWeight: "600"}}>ISO 9001:2015 · SGS</dd>
</dl>
</div>
</div>
</section>

<section id="dosage" aria-labelledby="ds-title" style={{padding: "96px 24px", background: "#F4F7FA", scrollMarginTop: "60px"}}>
<div className="wrap" style={{display: "flex", flexDirection: "column", gap: "32px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
<p className="eb">{v.t.dosage}</p>
<h2 id="ds-title" style={{margin: "0", fontSize: "clamp(32px, 3.4vw, 48px)", lineHeight: "1.08", letterSpacing: "-.03em", fontWeight: "300", color: "#06254F"}}>{v.t.howA} <span style={{fontWeight: "600"}}>{v.m.name}</span></h2>
</div>
<div style={{overflowX: "auto", borderRadius: "24px", background: "#fff", padding: "8px 16px"}}>
<table className="dt tnum">
<thead><tr><th scope="col">{v.t.colCrop}</th><th scope="col">{v.t.colDose}</th><th scope="col">{v.t.colHow}</th><th scope="col">{v.t.colInt}</th></tr></thead>
<tbody>{(v.m.dose || []).map((r, r_i3) => (<React.Fragment key={r_i3}><tr><td>{r.c}</td><td>{r.d}</td><td>{r.h}</td><td>{r.i}</td></tr></React.Fragment>))}</tbody>
</table>
</div>
<p style={{margin: "0", maxWidth: "860px", fontSize: "13.5px", lineHeight: "1.6", color: "#57504D"}}>{v.t.disclaimer}</p>
</div>
</section>

<section id="crops" aria-labelledby="cr-title" style={{padding: "104px 24px", scrollMarginTop: "60px", backgroundColor: "#06254f"}}>
<div className="wrap" style={{display: "flex", flexDirection: "column", gap: "48px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
<p className="eb lt">{v.t.cropsH}</p>
<h2 id="cr-title" style={{margin: "0", fontSize: "clamp(32px, 3.4vw, 48px)", lineHeight: "1.08", letterSpacing: "-.03em", fontWeight: "300", color: "#fff"}}>{v.t.cropsA} <span style={{fontWeight: "600"}}>{v.t.cropsB}</span></h2>
</div>
{(v.m.cropGroups || []).map((g, g_i4) => (<React.Fragment key={g_i4}>
<div style={{display: "flex", flexDirection: "column", gap: "18px"}}>
<h3 style={{margin: "0", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,.2)", fontSize: "13px", fontWeight: "600", letterSpacing: ".12em", textTransform: "uppercase", color: "#7FD3FF"}}>{g.label}</h3>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 200px), 1fr))", gap: "24px 20px"}}>
{(g.items || []).map((c, c_i5) => (<React.Fragment key={c_i5}>
<figure style={{margin: "0", display: "flex", flexDirection: "column", gap: "12px", padding: "10px 10px 14px", borderRadius: "20px", background: "#fff"}}>
<img src={c.img} alt={c.name} loading="lazy" style={{width: "100%", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: "12px", display: "block", background: "#E8EEF2"}} />
<figcaption style={{display: "flex", flexDirection: "column", gap: "2px", padding: "0 4px"}}><span style={{fontSize: "16px", fontWeight: "600", color: "#141414"}}>{c.name}</span><span style={{fontSize: "11.5px", lineHeight: "1.4", color: "#57504D"}}>{v.t.photo} {c.credit}</span></figcaption>
</figure>
</React.Fragment>))}
</div>
</div>
</React.Fragment>))}
</div>
</section>

<section id="docs" aria-labelledby="dc-title" style={{padding: "0 24px 96px", scrollMarginTop: "60px"}}>
<div className="wrap" style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "40px 96px", paddingTop: "48px", borderTop: "2px solid #06254F"}}>
<div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
<p className="eb">{v.t.docs}</p>
<h2 id="dc-title" style={{margin: "0", fontSize: "clamp(28px, 3vw, 40px)", lineHeight: "1.1", letterSpacing: "-.03em", fontWeight: "300", color: "#06254F"}}>{v.t.docsA} <span style={{fontWeight: "600"}}>{v.t.docsB}</span></h2>
<p className="p">{v.t.docsP}</p>
</div>
<div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
<a className="doc" href={v.m.brochure} target="_blank" rel="noopener"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#30318C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6" /></svg><span style={{flex: "1", display: "flex", flexDirection: "column"}}><strong style={{fontWeight: "600"}}>{v.t.brochureName} {v.m.name}</strong><span style={{fontSize: "13.5px", color: "#57504D"}}>PDF</span></span><svg className="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg></a>
<a className="doc" href={v.shopee} target="_blank" rel="noopener"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#30318C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2" /></svg><span style={{flex: "1", display: "flex", flexDirection: "column"}}><strong style={{fontWeight: "600"}}>{v.t.buyOn} Shopee</strong><span style={{fontSize: "13.5px", color: "#57504D"}}>Humatindo official store</span></span><svg className="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
<a className="doc" href={v.tokopedia} target="_blank" rel="noopener"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#30318C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2" /></svg><span style={{flex: "1", display: "flex", flexDirection: "column"}}><strong style={{fontWeight: "600"}}>{v.t.buyOn} Tokopedia</strong><span style={{fontSize: "13.5px", color: "#57504D"}}>Humatindo Agro</span></span><svg className="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
<a className="btn btn-p" href={v.m.wa} target="_blank" rel="noopener" style={{alignSelf: "flex-start", marginTop: "8px"}}>{v.t.sheet}<svg className="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
</div>
</div>
</section>

<section aria-labelledby="ot-title" style={{position: "relative", padding: "104px 24px 128px", overflow: "hidden", backgroundColor: "rgba(255, 255, 255, 0.82)"}}>

<div style={{position: "absolute", inset: "0", backgroundColor: "#06254f"}}></div>
<div className="wrap" style={{position: "relative", display: "flex", flexDirection: "column", gap: "40px"}}>
<div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px"}}>
<h2 id="ot-title" style={{margin: "0", fontSize: "clamp(28px, 3vw, 40px)", lineHeight: "1.1", letterSpacing: "-.03em", fontWeight: "300", color: "#fff"}}>{v.t.moreA} <span style={{fontWeight: "600"}}>{v.m.lineLabel}</span></h2>
<a className="link" href="/products" style={{color: "#fff"}}>{v.t.all}<svg className="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
</div>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 240px), 1fr))", gap: "32px 24px"}}>
{(v.others || []).map((o, o_i6) => (<React.Fragment key={o_i6}>
<a className="op" href={'/products/' + o.key}><span className="plate"><img className="pbg" src="/img/moss-blue-real-sm.webp" alt="" /><span className="cs"></span><img src={o.img} alt="" style={{height: "200px"}} /></span><span style={{display: "flex", flexDirection: "column", gap: "4px"}}><strong style={{fontSize: "18px", fontWeight: "600", letterSpacing: ".03em", color: "#fff"}}>{o.name}</strong><span style={{fontSize: "14.5px", color: "rgba(255,255,255,.82)"}}>{o.tag}</span></span></a>
</React.Fragment>))}
</div>
</div>
</section>
</main>

<footer id="contact" style={{background: "#fff", padding: "80px 24px 32px", scrollMarginTop: "90px"}}>
<div className="wrap" style={{display: "flex", flexDirection: "column", gap: "56px"}}>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: "40px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
<img src="/img/logo-full.webp" alt="PT Artha Prima Humatindo — Leading in biostimulant and organic fertilizer" style={{width: "190px", height: "auto", display: "block"}} />
<p style={{margin: "0", fontSize: "14px", lineHeight: "1.6", color: "#57504D", maxWidth: "260px"}}>Leading in biostimulant and organic fertilizer, from Riau since 2016.</p>
</div>
<nav aria-label="Company" style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0 0 8px", fontSize: "13px", fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#06254F"}}>Company</h3><a className="fl" href="/about">About us</a><a className="fl" href="/">Our story</a><a className="fl" href="/about">Vision and mission</a></nav>
<nav aria-label="Products" style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0 0 8px", fontSize: "13px", fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#06254F"}}>Products</h3><a className="fl" href="/products">Premium biostimulant</a><a className="fl" href="/products">Advanced biostimulant</a></nav>
<nav aria-label="Contact" style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0 0 8px", fontSize: "13px", fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#06254F"}}>Contact</h3><a className="fl" href="mailto:sales@humatindo.com">sales@humatindo.com</a><a className="fl tnum" href="tel:+6287783863777">+62 877 8386 3777</a><a className="fl" href={v.waHref} target="_blank" rel="noopener">WhatsApp</a></nav>
<nav aria-label="Follow us" style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0 0 8px", fontSize: "13px", fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#06254F"}}>Follow us</h3><a className="fl" href="https://www.instagram.com/bio_stimulant" target="_blank" rel="noopener">Instagram</a><a className="fl" href="https://www.youtube.com/@humatindo" target="_blank" rel="noopener">YouTube</a><a className="fl" href="https://www.facebook.com/share/1EuycTwTWW/" target="_blank" rel="noopener">Facebook</a><a className="fl" href="https://www.tiktok.com/@aph.humatindo" target="_blank" rel="noopener">TikTok</a></nav>
</div>
<div style={{paddingTop: "24px", borderTop: "1px solid rgba(6,37,79,.12)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", fontSize: "13px", color: "#57504D"}}>
<span>© 2026 PT Artha Prima Humatindo. All rights reserved.</span>
<span style={{display: "flex", alignItems: "center", gap: "10px"}}><img src="/img/iso-sgs.webp" alt="SGS ISO 9001 system certification" style={{width: "40px", height: "40px", objectFit: "contain"}} />ISO 9001:2015 · SGS</span>
<a href="#contact" style={{color: "#57504D"}}>Privacy policy</a>
</div>
</div>
</footer>
</div></>);
  }
}

export default ProductDetail;
