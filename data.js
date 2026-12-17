/* ===== SETTINGS: yahan sirf apni details badlein ===== */
const CONFIG = {
  whatsappFrames: '923201073568',   // Frames page ke orders (0320 1073568)
  whatsappJar:    '923201073568',   // Jar page ke orders (0320 1073568)
  links: {
    youtube:   'https://youtube.com/@thecr.azyartist8785',
    tiktok:    'https://www.tiktok.com/@thecrazyartist5',
    instagram: 'https://www.instagram.com/thecr.azyartist',
    facebook:  'https://www.facebook.com/aqsay.thecr.azyartist',  
    channel: 'https://whatsapp.com/channel/0029Vax0OTnCHDyu7nNyfk0S'
  },
  delivery: { karachi: 250, other: 350, time: '1 week' },   // Pakistan bhar mein
  payment: {   // Transfer ke liye apni details yahan likhein
    bank:      'Bank: XYZ | Account title: XYZ | Account no / IBAN: XYZ',
    easypaisa: 'Easypaisa: XYZ | Account title: XYZ',
    card:      'Card transfer: XYZ | Account title: XYZ | Account no / IBAN: XYZ'
  },
  firebase: {
    apiKey: 'AIzaSyCCjjQFq-koREDQQR1kZDGzSpbCjOMEFoY',
    authDomain: 'thecrazyartist-store.firebaseapp.com',
    projectId: 'thecrazyartist-store',
    storageBucket: 'thecrazyartist-store.firebasestorage.app',
    messagingSenderId: '64700735558',
    appId: '1:64700735558:web:058af48bb0f35cf9a2aa47',
    measurementId: 'G-54BWZTK4J6'
  }
};
/* ===== FRAMES: photo ka naam = id (images/frame1.jpg). Price na ho to "Coming soon" ===== */
const frames = [
 {id:'frame1',name:'Mashallah Frame',size:'12 × 12 in',price:2500,desc:'Bold white Masha-Allah calligraphy on a deep black canvas, hand-painted with a rich textured finish.'},
 {id:'frame2',name:'Beauty. Faith. Home.',size:'Set of 3',price:3000,desc:'Three marbled pink and red canvases with calligraphy on the centre piece. A gift that blesses a home.'},
 {id:'frame3',name:'Ayatul Kursi (Maroon)',size:'12 × 12 in',price:5000,desc:'Ayatul Kursi in fine white calligraphy on a deep maroon canvas, set as a diamond.'},
 {id:'frame4',name:'Allah, Textured Background',size:'8 × 8 in',price:2000,desc:'Allah in bold black calligraphy over a hand-poured marbled texture.',note:'Custom size available'},
 {id:'frame5',name:'Fabi Ayyi Aala-i',size:'',price:4000,desc:'Flowing white calligraphy over a layered purple wash, finished with a hand-painted seal.'},
 {id:'frame6',name:'Charcoal Frame, Green & Gold',size:'',price:5000,desc:'A spiral of Quranic calligraphy in white and gold on deep green.'},
 {id:'frame7',name:'Nade Ali',size:'',price:3000,desc:'Nade Ali in warm yellows with gold leaf accents and bold geometric lines.'},
 {id:'frame8',name:'Ya Ali',size:'',price:5000,desc:'Ya Ali on a black flag with a 3D textured sword, set against a stormy hand-painted sky.'},
 {id:'frame9',name:'Abstract, Red & Gold',size:'',price:2000,desc:'Abstract calligraphy in gold leaf on a deep red canvas with gold dot detailing.'},
 {id:'frame10',name:'3D Modern Surah Kausar',size:'',price:3000,desc:'Allah and Surah Al-Kawthar in a modern green composition with 3D texture.'},
 {id:'frame11',name:'Astaghfirullah',size:'',price:1000,desc:'Astaghfirullah in black calligraphy on teal, framed by fine gold lines.'},
 {id:'frame12',name:'Ayatul Kursi (Black)',size:'',price:5000,desc:'Ayatul Kursi in gold calligraphy on black, set as a diamond.'},
 {id:'frame13',name:'Lohe Qurani',size:'12 × 12 in',price:3000,desc:'Silver Quranic calligraphy on a black canvas with a fine silver border.'},
 {id:'frame14',name:'Fatarda Frame',size:'12 × 10 in',price:3000,desc:'Black calligraphy of the promise of Allah over a soft pink textured background.'}
];
for (let i = 15; i <= 24; i++) frames.push({id:'frame'+i, name:'Frame '+i});
const mk = (p, n, c) => Array.from({length:n}, (_, i) => ({id:p+(i+1), name:c+' '+(i+1)}));
const CATS = [
 {id:'frames',    title:'Handmade Calligraphy Frames', items:frames},
 {id:'portraits', title:'Portraits',        items:mk('portrait',2,'Portrait')},
 {id:'nikah',     title:'Nikah Frames',     items:mk('nikah',2,'Nikah Frame')},
 {id:'keychains', title:'Canvas Keychains', items:mk('keychain',3,'Keychain')},
 {id:'bookmarks', title:'Bookmarks',        items:mk('bookmark',3,'Bookmark')}
];
/* ===== ISLAMIC JAR products (photo: images/jar1.jpg ...) ===== */
const JAR = [
 {id:'jar1',name:'Big Glass Jar',size:'Large',price:1699,was:1999,desc:'Our classic large glass Islamic Jar, filled with Quranic reminders.',images:['jar1.jpeg','jar1-2.jpeg','jar1-3.jpeg']},
 {id:'jar2',name:'Big Glass Jar – Premium',size:'Large · Premium',price:1299,was:1499,desc:'A premium large glass jar, thoughtfully prepared as a meaningful reminder or gift.',images:['jar2.jpeg','jar2-2.jpeg','jar2-3.jpeg']},
  {id:'jar3',name:'Small Islamic Jar',size:'Small',price:649,was:749,desc:'A compact Islamic Jar with beautiful Quranic reminders.',images:['jar3.jpeg','jar3-2.jpeg']},
 {id:'jar4',name:'Small Islamic Jar – Premium',size:'Small · Premium',price:499,was:600,desc:'A premium compact jar, perfect for gifting and everyday reminders.',images:['jar4.jpeg','jar4-2.jpeg']}
];
/* ===== MOODS: har mood ki ek choti ayat (surah:ayah). Arabic aur tarjuma Quran API se ===== */
const MOODS = [
 {name:'Anxiety',color:'#7ED321',refs:['13:28']},
 {name:'Happy',color:'#1E90E8',refs:['55:13']},
 {name:'Thankful',color:'#F2C230',refs:['93:11']},
 {name:'Sad',color:'#D81E2B',refs:['93:3']},
 {name:'Angry',color:'#B48CE8',refs:['2:286']},
 {name:'Motivated',color:'#F07BB5',refs:['94:5']}
];
/* Aap ke diye hue Urdu tarjume (jo yahan nahi, wo API se aate hain) */
const UR = {'13:28':'بیشک اللہ کی یاد میں دلوں کو سکون ملتا ہے۔','94:5':'بیشک ہر مشکل کے ساتھ آسانی بھی ہے۔','55:13':'پس تمہارے رب کی کون سی نعمت کو تم جھٹلاؤ گے؟','14:7':'اگر تم شکر کرو گے تو میں تمہیں بڑھا دوں گا۔','9:40':'غم نہ کرو، بیشک اللہ ہمارے ساتھ ہے۔','93:5':'اور عنقریب تمہارا رب تمہیں اتنا دے گا کہ تم راضی ہو جاؤ گے۔'};
