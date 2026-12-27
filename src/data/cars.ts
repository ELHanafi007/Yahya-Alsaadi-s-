export const showroom = {
  phones: ['+968 9020 0004', '+968 7662 2262'],
  maps: 'https://maps.app.goo.gl/cSP13cYj7NoHdLDu5?g_st=ic',
  whatsapp: 'https://wa.me/96890200004',
  instagram: 'https://www.instagram.com/yahya.alsaadi_cars/',
  handle: '@yahya.alsaadi_cars',
  // Center of the showroom's PJRJ+Q4P plus code in Al Musannah.
  center: [57.630328125, 23.7419375] as [number, number],
};

type Copy = [string, string, string];
export type Car = {
  slug: string;
  make: string;
  model: string;
  trim: string;
  year: number;
  price: number | null;
  type: 'SUV' | 'Sedan' | 'Pickup';
  engine: string;
  power?: number;
  torque?: number;
  drive?: '4WD' | 'FWD';
  gearbox?: number | 'E-CVT' | 'auto';
  seats?: number;
  tank?: number;
  wheels?: number;
  fuel?: Copy;
  equipment: Copy;
  highlight: Copy;
  photos: string[];
  source: string;
};

export const photo = (file: string) => '/alsaadi/' + file + '.webp';
export const vehicleName = (car: Car) => car.make + ' ' + car.model;
export const fullName = (car: Car) => [car.year, vehicleName(car), car.trim].join(' ');
const album = (prefix: string, total: number, cover = 0) => [
  cover, ...Array.from({length: total}, (_, i) => i).filter(i => i !== cover),
].map(i => prefix + i);

// Individual offers by @yahya.alsaadi_cars. A null price means the post did not quote one.
export const cars: Car[] = [
  {
    slug: 'uni-t-sport', make: 'Changan', model: 'UNI-T', trim: 'Sport',
    year: 2024, price: 8000, type: 'SUV', engine: '2.0 L Turbo',
    power: 230, torque: 390, drive: 'FWD', gearbox: 8, tank: 55, wheels: 20,
    photos: album('unit-', 20, 1),
    source: 'https://www.instagram.com/p/DgC64kGDbWt/',
    equipment: ['Panoramic roof, adaptive cruise control', 'سقف بانورامي ومثبت سرعة متكيف', 'Toit panoramique et régulateur adaptatif'],
    highlight: ['Five-year Bahwan warranty', 'ضمان وكالة بهوان لخمس سنوات', 'Garantie Bahwan de cinq ans'],
  },
  {
    slug: 'camry', make: 'Toyota', model: 'Camry', trim: 'LE',
    year: 2026, price: 12500, type: 'Sedan', engine: '2.5 L I4', wheels: 16,
    photos: album('camry-', 20, 1),
    source: 'https://www.instagram.com/p/DgAtQIbDQb-/',
    equipment: ['Dual-zone AC, wireless charging', 'تكييف ثنائي المناطق وشحن لاسلكي', 'Climatisation bizone et recharge sans fil'],
    highlight: ['Seven airbags and a rear camera', 'سبع وسائد هوائية وكاميرا خلفية', 'Sept airbags et caméra de recul'],
  },
  {
    slug: 'fortuner-vx', make: 'Toyota', model: 'Fortuner', trim: 'VX',
    year: 2026, price: 15700, type: 'SUV', engine: '4.0 L V6',
    power: 235, torque: 376, gearbox: 6, drive: '4WD', tank: 80, seats: 7, wheels: 17,
    photos: album('vx-', 20, 1),
    source: 'https://www.instagram.com/p/DhKInhgDdhT/',
    equipment: ['Rear differential lock, low range', 'قفل تفاضلي خلفي ودبل ثقيل', 'Blocage du différentiel arrière et gamme courte'],
    highlight: ['Registration and insurance included in the offer', 'العرض يشمل التسجيل والتأمين', 'Immatriculation et assurance incluses dans l’offre'],
  },
  {
    slug: 'hilux-sr5', make: 'Toyota', model: 'Hilux', trim: 'SR5',
    year: 2026, price: null, type: 'Pickup', engine: '2.7 L', drive: '4WD', gearbox: 'auto',
    photos: album('hil', 20, 1),
    source: 'https://www.instagram.com/p/DhUeobRDY2A/',
    equipment: ['Rear AC, reversing camera, cruise control', 'تكييف خلفي وكاميرا خلفية ومثبت سرعة', 'Climatisation arrière, caméra de recul et régulateur'],
    highlight: ['Dealer warranty and free servicing up to 50,000 km', 'ضمان الوكالة وصيانة مجانية حتى ٥٠ ألف كم', 'Garantie et entretien offert jusqu’à 50 000 km'],
  },
  {
    slug: 'corolla', make: 'Toyota', model: 'Corolla', trim: '1.6',
    year: 2026, price: 7700, type: 'Sedan', engine: '1.6 L I4', seats: 5, wheels: 16,
    photos: album('corolla-', 20, 1),
    source: 'https://www.instagram.com/p/DgArjMJDQ57/',
    equipment: ['Keyless entry, front and rear sensors', 'دخول ذكي وحساسات أمامية وخلفية', 'Accès sans clé et capteurs avant et arrière'],
    highlight: ['Silver exterior with beige and brown upholstery', 'لون فضي ومقصورة بالبيج والبني', 'Carrosserie argent et intérieur beige et brun'],
  },
  {
    slug: 'land-cruiser-gxr', make: 'Toyota', model: 'Land Cruiser', trim: 'GXR',
    year: 2026, price: 29500, type: 'SUV', engine: '3.3 L Twin Turbo', drive: '4WD',
    fuel: ['Diesel', 'ديزل', 'Diesel'],
    photos: album('gxr-', 9),
    source: 'https://www.instagram.com/reel/Dg-O_3pNh2g/',
    equipment: ['Five doors, rear AC', 'خمسة أبواب وتكييف خلفي', 'Cinq portes et climatisation arrière'],
    highlight: ['Fuel economy label · 13.3 km/L', 'بطاقة اقتصاد الوقود · 13.3 كم/لتر', 'Consommation indiquée · 13,3 km/l'],
  },
  {
    slug: 'patrol-platinum-2024', make: 'Nissan', model: 'Patrol', trim: 'Platinum V8',
    year: 2024, price: null, type: 'SUV', engine: '5.6 L V8', power: 400, torque: 560,
    drive: '4WD', wheels: 20, fuel: ['Petrol', 'بنزين', 'Essence'],
    photos: album('patrol-', 8, 1),
    source: 'https://www.instagram.com/reel/DgXf1MXNRxr/',
    equipment: ['360° camera, ventilated leather seats', 'كاميرا ٣٦٠ درجة ومقاعد جلدية مهوّاة', 'Caméra 360° et sièges en cuir ventilés'],
    highlight: ['Bose audio with 13 speakers', 'نظام بوز الصوتي مع ١٣ سماعة', 'Système Bose à 13 haut-parleurs'],
  },
  {
    slug: 'destroyer-05', make: 'BYD', model: 'Destroyer 05', trim: 'DM-i',
    year: 2026, price: null, type: 'Sedan', engine: '1.5 L I4 + EV', gearbox: 'E-CVT', wheels: 16,
    fuel: ['Plug-in hybrid', 'هجين قابل للشحن', 'Hybride rechargeable'],
    photos: album('byd-', 8),
    source: 'https://www.instagram.com/reel/DgIFNMzt26o/',
    equipment: ['Rotating display, rear camera', 'شاشة دوارة وكاميرا خلفية', 'Écran rotatif et caméra de recul'],
    highlight: ['Blade battery with home charging', 'بطارية بليد مع إمكانية الشحن المنزلي', 'Batterie Blade rechargeable à domicile'],
  },
  {
    slug: 'land-cruiser-vxr', make: 'Toyota', model: 'Land Cruiser', trim: 'VXR',
    year: 2026, price: 43900, type: 'SUV', engine: '3.5 L V6 Twin Turbo',
    power: 409, gearbox: 10, drive: '4WD', seats: 7, wheels: 20,
    photos: ['vxr-0'],
    source: 'https://www.instagram.com/reel/DgaDYgIN5vM/',
    equipment: ['360° camera, sunroof, cooled seats', 'كاميرا ٣٦٠ درجة وفتحة سقف وتبريد للمقاعد', 'Caméra 360°, toit ouvrant et sièges ventilés'],
    highlight: ['Grey exterior with beige leather', 'لون رمادي ومقصورة من الجلد البيج', 'Carrosserie grise et cuir beige'],
  },
  {
    slug: 'sportage', make: 'Kia', model: 'Sportage', trim: '2.0',
    year: 2026, price: 10500, type: 'SUV', engine: '2.0 L',
    photos: ['sportage-0'],
    source: 'https://www.instagram.com/reel/DhccqExtvD4/',
    equipment: ['Confirm the options with the showroom', 'تواصل مع المعرض لتأكيد التجهيزات', 'Équipements à confirmer auprès du showroom'],
    highlight: ['See the Sportage in the showroom film', 'شاهد سبورتاج في فيديو المعرض', 'Découvrez le Sportage en vidéo'],
  },
];
