const soal = [
{q:"Ibukota Indonesia saat ini adalah...",o:["Jakarta","Bandung","Surabaya","Nusantara","Medan"],a:0},
{q:"Presiden pertama Republik Indonesia adalah...",o:["Soeharto","B.J. Habibie","Sukarno","Megawati","Jokowi"],a:2},
{q:"Sila ke-3 Pancasila berbunyi...",o:["Ketuhanan Yang Maha Esa","Kemanusiaan yang adil dan beradab","Persatuan Indonesia","Kerakyatan yang dipimpin oleh hikmat kebijaksanaan","Keadilan sosial"],a:2},
{q:"Planet Merah adalah...",o:["Venus","Mars","Jupiter","Saturnus","Merkurius"],a:1},
{q:"15 × 8 = ...",o:["100","110","120","130","140"],a:2},

{q:"Lambang negara Indonesia adalah...",o:["Rajawali","Garuda Pancasila","Elang Jawa","Cendrawasih","Merak"],a:1},
{q:"Semboyan negara Indonesia adalah...",o:["Tut Wuri Handayani","Bhinneka Tunggal Ika","Ing Ngarsa Sung Tulada","Merdeka atau Mati","Pancasila Abadi"],a:1},
{q:"Alat ukur suhu adalah...",o:["Barometer","Termometer","Higrometer","Anemometer","Altimeter"],a:1},
{q:"Pulau terbesar di Indonesia adalah...",o:["Sumatra","Sulawesi","Papua","Kalimantan","Jawa"],a:3},
{q:"144 ÷ 12 = ...",o:["10","11","12","13","14"],a:2},

{q:"Perubahan air menjadi uap disebut...",o:["Menguap","Mengembun","Membeku","Mencair","Sublimasi"],a:0},
{q:"Gunung tertinggi di Indonesia adalah...",o:["Semeru","Rinjani","Kerinci","Merapi","Puncak Jaya"],a:4},
{q:"Tokoh proklamator Indonesia selain Soekarno adalah...",o:["Hatta","Sjahrir","Tan Malaka","Sudirman","Kartini"],a:0},
{q:"Benua terbesar di dunia adalah...",o:["Afrika","Amerika","Asia","Eropa","Australia"],a:2},
{q:"5² + 3² = ...",o:["28","30","32","34","36"],a:0},

{q:"Bahasa resmi negara Indonesia adalah...",o:["Jawa","Sunda","Melayu","Indonesia","Arab"],a:3},
{q:"Zat yang tidak dapat diuraikan lagi disebut...",o:["Campuran","Larutan","Senyawa","Unsur","Atom"],a:3},
{q:"Tanggal Proklamasi Kemerdekaan Indonesia adalah...",o:["1 Juni 1945","17 Agustus 1945","18 Agustus 1945","20 Mei 1945","10 November 1945"],a:1},
{q:"Ibukota Jawa Barat adalah...",o:["Bogor","Bekasi","Depok","Bandung","Cirebon"],a:3},
{q:"√81 = ...",o:["7","8","9","10","11"],a:2},

{q:"Organ pernapasan manusia adalah...",o:["Jantung","Hidung","Paru-paru","Lambung","Ginjal"],a:2},
{q:"Sungai terpanjang di dunia adalah...",o:["Amazon","Nil","Yangtze","Mississippi","Mekong"],a:1},
{q:"Bentuk negara Indonesia adalah...",o:["Kerajaan","Federasi","Republik","Monarki","Serikat"],a:2},
{q:"2³ × 4 = ...",o:["16","24","32","36","40"],a:2},
{q:"Lapisan atmosfer terdekat bumi adalah...",o:["Stratosfer","Mesosfer","Termosfer","Troposfer","Ionosfer"],a:3},

{q:"Tokoh pendidikan Indonesia adalah...",o:["Kartini","Pattimura","Ki Hajar Dewantara","Diponegoro","Teuku Umar"],a:2},
{q:"Alat untuk melihat benda kecil adalah...",o:["Teleskop","Mikroskop","Periskop","Lup","Kamera"],a:1},
{q:"Benua terkecil di dunia adalah...",o:["Eropa","Australia","Afrika","Asia","Amerika"],a:1},
{q:"20% dari 200 adalah...",o:["20","30","40","50","60"],a:2},
{q:"Hari Pahlawan diperingati setiap...",o:["17 Agustus","1 Juni","20 Mei","10 November","28 Oktober"],a:3},

{q:"Zat hijau daun disebut...",o:["Melanin","Klorofil","Hemoglobin","Karoten","Xantofil"],a:1},
{q:"Samudra terluas di dunia adalah...",o:["Atlantik","Hindia","Arktik","Pasifik","Antartika"],a:3},
{q:"Jumlah provinsi Indonesia tahun 2024 adalah...",o:["34","36","37","38","39"],a:3},
{q:"Nilai π mendekati...",o:["3,12","3,14","3,16","3,18","3,20"],a:1},
{q:"Pusat tata surya adalah...",o:["Bumi","Mars","Venus","Matahari","Bulan"],a:3},

{q:"Gas yang paling banyak di udara adalah...",o:["Oksigen","Nitrogen","Karbon dioksida","Hidrogen","Helium"],a:1},
{q:"Alat peredaran darah manusia adalah...",o:["Paru-paru","Hati","Jantung","Ginjal","Usus"],a:2},
{q:"Bilangan prima terkecil adalah...",o:["0","1","2","3","5"],a:2},
{q:"Negara dengan penduduk terbanyak di dunia adalah...",o:["India","Amerika","Indonesia","China","Rusia"],a:0},
{q:"Penemu lampu pijar adalah...",o:["Newton","Tesla","Edison","Einstein","Bell"],a:2},

{q:"Bentuk sederhana dari 12/16 adalah...",o:["1/2","2/3","3/4","4/5","6/8"],a:2},
{q:"Ibu kota Jepang adalah...",o:["Osaka","Kyoto","Tokyo","Hiroshima","Nagoya"],a:2},
{q:"Alat ukur tekanan udara adalah...",o:["Termometer","Barometer","Higrometer","Altimeter","Anemometer"],a:1},
{q:"Laut terluas di Indonesia adalah...",o:["Jawa","Banda","Flores","Sulawesi","Arafura"],a:1},
{q:"Sudut lurus besarnya adalah...",o:["90°","120°","180°","270°","360°"],a:2},

{q:"Hewan pemakan tumbuhan disebut...",o:["Karnivora","Omnivora","Herbivora","Insektivora","Planktivora"],a:2},
{q:"Peristiwa naiknya air laut disebut...",o:["Abrasi","Erosi","Sedimentasi","Pasang","Surut"],a:3},
{q:"10² + 5² = ...",o:["125","150","175","200","225"],a:0},
{q:"Lapisan bumi paling dalam adalah...",o:["Kerak","Mantel","Inti luar","Inti dalam","Litosfer"],a:3},
{q:"Bendera Indonesia berwarna...",o:["Merah Putih","Putih Merah","Merah Biru","Putih Biru","Merah Kuning"],a:0},

{q:"Alat komunikasi jarak jauh adalah...",o:["Radio","Telepon","Internet","Surat","Semua benar"],a:4},
{q:"Ibu kota negara Thailand adalah...",o:["Hanoi","Bangkok","Manila","Vientiane","Phnom Penh"],a:1},
{q:"Hasil dari 9 × 7 adalah...",o:["56","63","72","81","49"],a:1},
{q:"Contoh energi terbarukan adalah...",o:["Batu bara","Minyak bumi","Gas alam","Angin","Solar"],a:3},
{q:"Penemu teori gravitasi adalah...",o:["Galileo","Newton","Einstein","Tesla","Darwin"],a:1},

{q:"Satuan arus listrik adalah...",o:["Volt","Ohm","Ampere","Watt","Joule"],a:2},
{q:"Negara ASEAN pendiri selain Indonesia adalah...",o:["Vietnam","Laos","Malaysia","Myanmar","Kamboja"],a:2},
{q:"Hasil dari 1000 ÷ 25 adalah...",o:["20","30","40","50","60"],a:2},
{q:"Bagian tumbuhan tempat fotosintesis adalah...",o:["Akar","Batang","Daun","Bunga","Buah"],a:2},
{q:"Hari lahir Pancasila diperingati setiap...",o:["17 Agustus","20 Mei","28 Oktober","1 Juni","10 November"],a:3}
];