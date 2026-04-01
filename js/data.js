// ============================================
// IT Store — Mock Data
// ============================================

const CATEGORIES = [
  { id: 'laptops',      name: 'Laptops',      icon: 'laptop',        count: 0 },
  { id: 'monitors',     name: 'Monitors',     icon: 'monitor',       count: 0 },
  { id: 'peripherals',  name: 'Peripherals',  icon: 'mouse',         count: 0 },
  { id: 'components',   name: 'Components',   icon: 'cpu',           count: 0 },
  { id: 'accessories',  name: 'Accessories',  icon: 'headphones',    count: 0 },
  { id: 'networking',   name: 'Networking',   icon: 'wifi',          count: 0 }
];

const BRANDS = [
  'Apple', 'ASUS', 'Dell', 'HP', 'Lenovo', 'MSI', 'Razer', 'Samsung',
  'LG', 'Logitech', 'Corsair', 'SteelSeries', 'AMD', 'NVIDIA', 'Intel',
  'TP-Link', 'Sony', 'Acer', 'BenQ', 'HyperX'
];

// ─── Product Images (SVG placeholders) ───
function generateProductSVG(name, color1, color2, iconType) {
  const icons = {
    laptop: `<rect x="80" y="70" width="140" height="90" rx="8" fill="${color1}" opacity="0.9"/><rect x="60" y="160" width="180" height="10" rx="4" fill="${color1}" opacity="0.7"/>`,
    monitor: `<rect x="75" y="50" width="150" height="100" rx="6" fill="${color1}" opacity="0.9"/><rect x="135" y="150" width="30" height="25" fill="${color1}" opacity="0.7"/><rect x="110" y="175" width="80" height="8" rx="3" fill="${color1}" opacity="0.6"/>`,
    mouse: `<ellipse cx="150" cy="130" rx="40" ry="60" fill="${color1}" opacity="0.9"/><line x1="150" y1="70" x2="150" y2="100" stroke="${color2}" stroke-width="3" opacity="0.6"/>`,
    keyboard: `<rect x="60" y="100" width="180" height="70" rx="8" fill="${color1}" opacity="0.9"/><rect x="75" y="115" width="15" height="10" rx="2" fill="${color2}" opacity="0.3"/><rect x="95" y="115" width="15" height="10" rx="2" fill="${color2}" opacity="0.3"/><rect x="115" y="115" width="15" height="10" rx="2" fill="${color2}" opacity="0.3"/><rect x="135" y="115" width="15" height="10" rx="2" fill="${color2}" opacity="0.3"/><rect x="155" y="115" width="15" height="10" rx="2" fill="${color2}" opacity="0.3"/><rect x="175" y="115" width="15" height="10" rx="2" fill="${color2}" opacity="0.3"/><rect x="95" y="135" width="110" height="10" rx="2" fill="${color2}" opacity="0.3"/>`,
    cpu: `<rect x="100" y="80" width="100" height="100" rx="6" fill="${color1}" opacity="0.9"/><rect x="115" y="95" width="70" height="70" rx="4" fill="${color2}" opacity="0.3"/><line x1="100" y1="110" x2="85" y2="110" stroke="${color1}" stroke-width="3" opacity="0.5"/><line x1="100" y1="130" x2="85" y2="130" stroke="${color1}" stroke-width="3" opacity="0.5"/><line x1="100" y1="150" x2="85" y2="150" stroke="${color1}" stroke-width="3" opacity="0.5"/><line x1="200" y1="110" x2="215" y2="110" stroke="${color1}" stroke-width="3" opacity="0.5"/><line x1="200" y1="130" x2="215" y2="130" stroke="${color1}" stroke-width="3" opacity="0.5"/><line x1="200" y1="150" x2="215" y2="150" stroke="${color1}" stroke-width="3" opacity="0.5"/>`,
    gpu: `<rect x="60" y="90" width="180" height="80" rx="8" fill="${color1}" opacity="0.9"/><circle cx="120" cy="130" r="25" fill="${color2}" opacity="0.3"/><circle cx="190" cy="130" r="20" fill="${color2}" opacity="0.3"/><rect x="60" y="170" width="180" height="6" rx="2" fill="${color1}" opacity="0.5"/>`,
    headphones: `<path d="M 110 140 Q 110 80 150 80 Q 190 80 190 140" fill="none" stroke="${color1}" stroke-width="8" opacity="0.9"/><rect x="95" y="130" width="25" height="45" rx="10" fill="${color1}" opacity="0.9"/><rect x="180" y="130" width="25" height="45" rx="10" fill="${color1}" opacity="0.9"/>`,
    router: `<rect x="90" y="110" width="120" height="60" rx="8" fill="${color1}" opacity="0.9"/><line x1="120" y1="110" x2="120" y2="75" stroke="${color1}" stroke-width="3" opacity="0.7"/><line x1="150" y1="110" x2="150" y2="65" stroke="${color1}" stroke-width="3" opacity="0.7"/><line x1="180" y1="110" x2="180" y2="75" stroke="${color1}" stroke-width="3" opacity="0.7"/><circle cx="120" cy="72" r="4" fill="${color2}" opacity="0.8"/><circle cx="150" cy="62" r="4" fill="${color2}" opacity="0.8"/><circle cx="180" cy="72" r="4" fill="${color2}" opacity="0.8"/>`,
    ram: `<rect x="70" y="85" width="160" height="90" rx="4" fill="${color1}" opacity="0.9"/><rect x="80" y="95" width="30" height="70" rx="2" fill="${color2}" opacity="0.2"/><rect x="115" y="95" width="30" height="70" rx="2" fill="${color2}" opacity="0.2"/><rect x="150" y="95" width="30" height="70" rx="2" fill="${color2}" opacity="0.2"/><rect x="185" y="95" width="30" height="70" rx="2" fill="${color2}" opacity="0.2"/>`,
    ssd: `<rect x="90" y="85" width="120" height="80" rx="6" fill="${color1}" opacity="0.9"/><rect x="105" y="100" width="90" height="50" rx="4" fill="${color2}" opacity="0.2"/><text x="150" y="132" text-anchor="middle" fill="${color2}" font-size="14" font-weight="bold" opacity="0.5">SSD</text>`,
    webcam: `<circle cx="150" cy="120" r="40" fill="${color1}" opacity="0.9"/><circle cx="150" cy="120" r="25" fill="${color2}" opacity="0.3"/><circle cx="150" cy="120" r="12" fill="${color2}" opacity="0.5"/><rect x="130" y="160" width="40" height="15" rx="4" fill="${color1}" opacity="0.7"/>`,
    cable: `<path d="M 90 100 Q 120 140 150 110 Q 180 80 210 120" fill="none" stroke="${color1}" stroke-width="6" stroke-linecap="round" opacity="0.9"/><rect x="75" y="92" width="20" height="16" rx="4" fill="${color1}" opacity="0.8"/><rect x="205" y="112" width="20" height="16" rx="4" fill="${color1}" opacity="0.8"/>`
  };

  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240"><defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${color1}" stop-opacity="0.05"/><stop offset="100%" stop-color="${color2}" stop-opacity="0.08"/></linearGradient></defs><rect width="300" height="240" fill="url(#bg)" rx="12"/>${icons[iconType] || icons.laptop}</svg>`)}`;
}

let PRODUCTS = [
  {
    id: 1,
    name: 'MacBook Pro 16" M3 Max',
    brand: 'Apple',
    category: 'laptops',
    price: 89900,
    originalPrice: 99900,
    description: 'MacBook Pro พร้อมชิป M3 Max, จอ Liquid Retina XDR 16 นิ้ว, RAM 36GB, SSD 1TB สำหรับงาน Pro',
    specs: { 'Processor': 'Apple M3 Max', 'RAM': '36GB Unified', 'Storage': '1TB SSD', 'Display': '16.2" Liquid Retina XDR', 'Battery': '22 hours', 'Weight': '2.14 kg' },
    image: '',
    rating: 4.9,
    reviews: 245,
    stock: 15,
    sold: 180,
    featured: true,
    isNew: true,
    discount: 10
  },
  {
    id: 2,
    name: 'ASUS ROG Strix G16',
    brand: 'ASUS',
    category: 'laptops',
    price: 52990,
    originalPrice: 59990,
    description: 'Gaming Laptop พร้อม Intel Core i9-13980HX, RTX 4070, RAM 32GB, จอ 16" QHD 240Hz',
    specs: { 'Processor': 'Intel i9-13980HX', 'GPU': 'RTX 4070 8GB', 'RAM': '32GB DDR5', 'Display': '16" QHD 240Hz', 'Storage': '1TB SSD', 'Weight': '2.5 kg' },
    image: '',
    rating: 4.7,
    reviews: 189,
    stock: 22,
    sold: 156,
    featured: true,
    isNew: false,
    discount: 12
  },
  {
    id: 3,
    name: 'Dell XPS 15 OLED',
    brand: 'Dell',
    category: 'laptops',
    price: 62900,
    originalPrice: 69900,
    description: 'Dell XPS 15 จอ OLED 3.5K, Intel Core i7-13700H, RTX 4060, RAM 16GB สำหรับครีเอเตอร์',
    specs: { 'Processor': 'Intel i7-13700H', 'GPU': 'RTX 4060', 'RAM': '16GB DDR5', 'Display': '15.6" OLED 3.5K', 'Storage': '512GB SSD', 'Weight': '1.86 kg' },
    image: '',
    rating: 4.6,
    reviews: 134,
    stock: 8,
    sold: 92,
    featured: false,
    isNew: false,
    discount: 10
  },
  {
    id: 4,
    name: 'LG UltraGear 27GP950',
    brand: 'LG',
    category: 'monitors',
    price: 24900,
    originalPrice: 29900,
    description: 'Gaming Monitor 27" 4K 144Hz Nano IPS พร้อม HDMI 2.1 สำหรับ Console & PC Gaming',
    specs: { 'Size': '27 inch', 'Resolution': '4K UHD', 'Refresh': '144Hz', 'Panel': 'Nano IPS', 'Response': '1ms GTG', 'HDR': 'VESA DisplayHDR 600' },
    image: '',
    rating: 4.8,
    reviews: 312,
    stock: 30,
    sold: 275,
    featured: true,
    isNew: false,
    discount: 17
  },
  {
    id: 5,
    name: 'Samsung Odyssey G9 49"',
    brand: 'Samsung',
    category: 'monitors',
    price: 37900,
    originalPrice: 44900,
    description: 'Ultrawide Curved Gaming Monitor 49" DQHD 240Hz, 1000R Curvature, Quantum Mini-LED',
    specs: { 'Size': '49 inch', 'Resolution': '5120x1440 DQHD', 'Refresh': '240Hz', 'Panel': 'VA', 'Response': '1ms', 'Curve': '1000R' },
    image: '',
    rating: 4.7,
    reviews: 98,
    stock: 5,
    sold: 45,
    featured: true,
    isNew: true,
    discount: 16
  },
  {
    id: 6,
    name: 'BenQ PD3220U Designer',
    brand: 'BenQ',
    category: 'monitors',
    price: 29900,
    originalPrice: 34900,
    description: 'Professional Designer Monitor 32" 4K UHD, Thunderbolt 3, P3 Color Gamut, HDR10',
    specs: { 'Size': '32 inch', 'Resolution': '4K UHD', 'Panel': 'IPS', 'Color': '95% P3', 'Ports': 'Thunderbolt 3', 'HDR': 'HDR10' },
    image: '',
    rating: 4.5,
    reviews: 67,
    stock: 12,
    sold: 55,
    featured: false,
    isNew: false,
    discount: 14
  },
  {
    id: 7,
    name: 'Logitech MX Master 3S',
    brand: 'Logitech',
    category: 'peripherals',
    price: 3490,
    originalPrice: 3990,
    description: 'เมาส์ไร้สาย Quiet Click, MagSpeed Scroll, 8000 DPI, Bluetooth + USB Receiver',
    specs: { 'Sensor': '8000 DPI', 'Connection': 'Bluetooth + USB', 'Battery': '70 days', 'Weight': '141g', 'Buttons': '7', 'Switch': 'Quiet Click' },
    image: '',
    rating: 4.8,
    reviews: 567,
    stock: 100,
    sold: 890,
    featured: true,
    isNew: false,
    discount: 13
  },
  {
    id: 8,
    name: 'Razer BlackWidow V4 Pro',
    brand: 'Razer',
    category: 'peripherals',
    price: 7990,
    originalPrice: 8990,
    description: 'Mechanical Gaming Keyboard, Razer Green Switch, RGB Chroma, Command Dial, Wrist Rest',
    specs: { 'Switch': 'Razer Green', 'Layout': 'Full-size, TH/EN', 'Backlighting': 'RGB Chroma', 'Connection': 'USB-C', 'Features': 'Command Dial', 'Wrist Rest': 'Magnetic' },
    image: '',
    rating: 4.6,
    reviews: 234,
    stock: 45,
    sold: 312,
    featured: false,
    isNew: true,
    discount: 11
  },
  {
    id: 9,
    name: 'SteelSeries Arctis Nova Pro',
    brand: 'SteelSeries',
    category: 'peripherals',
    price: 11900,
    originalPrice: 12900,
    description: 'Wireless Gaming Headset, Active Noise Cancellation, Hi-Res Audio, Multi-system Connect',
    specs: { 'Driver': '40mm Neodymium', 'Frequency': '10-40,000 Hz', 'ANC': 'Active 4-mic', 'Connection': '2.4GHz + Bluetooth', 'Battery': '22 hours', 'Weight': '338g' },
    image: '',
    rating: 4.9,
    reviews: 178,
    stock: 25,
    sold: 145,
    featured: true,
    isNew: false,
    discount: 8
  },
  {
    id: 10,
    name: 'AMD Ryzen 9 7950X',
    brand: 'AMD',
    category: 'components',
    subCategory: 'cpu',
    price: 18900,
    originalPrice: 22900,
    description: 'Desktop Processor 16 Cores / 32 Threads, 5.7GHz Boost, 80MB Cache, AM5 Socket',
    specs: { 'Cores': '16C / 32T', 'Clock': '4.5-5.7 GHz', 'Cache': '80MB', 'Socket': 'AM5', 'TDP': '170W', 'PCIe': '5.0' },
    image: '',
    rating: 4.8,
    reviews: 389,
    stock: 35,
    sold: 290,
    featured: true,
    isNew: false,
    discount: 17
  },
  {
    id: 11,
    name: 'NVIDIA GeForce RTX 4090',
    brand: 'NVIDIA',
    category: 'components',
    subCategory: 'gpu',
    price: 62900,
    originalPrice: 62900,
    description: 'Graphics Card, 24GB GDDR6X, Ada Lovelace Architecture, DLSS 3, Ray Tracing',
    specs: { 'VRAM': '24GB GDDR6X', 'CUDA Cores': '16384', 'Boost Clock': '2.52 GHz', 'TDP': '450W', 'Interface': 'PCIe 4.0 x16', 'Outputs': '3x DP 1.4a, 1x HDMI 2.1a' },
    image: '',
    rating: 4.9,
    reviews: 456,
    stock: 8,
    sold: 120,
    featured: true,
    isNew: false,
    discount: 0
  },
  {
    id: 12,
    name: 'Corsair Vengeance DDR5 32GB',
    brand: 'Corsair',
    category: 'components',
    subCategory: 'ram',
    price: 4590,
    originalPrice: 5490,
    description: 'DDR5 RAM Kit 32GB (2x16GB) 5600MHz CL36, Intel XMP 3.0, อลูมิเนียม Heat Spreader',
    specs: { 'Capacity': '32GB (2x16GB)', 'Speed': 'DDR5-5600', 'Latency': 'CL36', 'Voltage': '1.25V', 'XMP': 'Intel XMP 3.0', 'Form': 'DIMM' },
    image: '',
    rating: 4.7,
    reviews: 267,
    stock: 80,
    sold: 445,
    featured: false,
    isNew: false,
    discount: 16
  },
  {
    id: 13,
    name: 'Samsung 990 Pro 2TB NVMe',
    brand: 'Samsung',
    category: 'components',
    subCategory: 'storage',
    price: 6990,
    originalPrice: 8490,
    description: 'NVMe M.2 SSD 2TB, PCIe 4.0, อ่าน 7,450 MB/s, เขียน 6,900 MB/s พร้อม Heat Sink',
    specs: { 'Capacity': '2TB', 'Interface': 'PCIe 4.0 x4 NVMe', 'Read': '7,450 MB/s', 'Write': '6,900 MB/s', 'Form': 'M.2 2280', 'NAND': 'V-NAND TLC' },
    image: '',
    rating: 4.8,
    reviews: 345,
    stock: 60,
    sold: 520,
    featured: false,
    isNew: false,
    discount: 18
  },
  {
    id: 14,
    name: 'Sony WH-1000XM5',
    brand: 'Sony',
    category: 'accessories',
    price: 11900,
    originalPrice: 13900,
    description: 'Wireless Noise Cancelling Headphones, 30 Hours Battery, LDAC Hi-Res Audio, Multipoint',
    specs: { 'Driver': '30mm', 'ANC': '8 Microphones', 'Battery': '30 hours', 'Codec': 'LDAC, AAC, SBC', 'Weight': '250g', 'Carry Case': 'Included' },
    image: '',
    rating: 4.7,
    reviews: 789,
    stock: 45,
    sold: 670,
    featured: true,
    isNew: false,
    discount: 14
  },
  {
    id: 15,
    name: 'Logitech C922 Pro Webcam',
    brand: 'Logitech',
    category: 'accessories',
    price: 2990,
    originalPrice: 3490,
    description: 'Full HD 1080p Webcam 30fps, 720p 60fps, Autofocus, Light Correction, Dual Mic',
    specs: { 'Resolution': '1080p/30fps', 'FOV': '78°', 'Focus': 'Autofocus', 'Mic': 'Dual Stereo', 'Mount': 'Clip + Tripod', 'Cable': '1.5m USB-A' },
    image: '',
    rating: 4.4,
    reviews: 456,
    stock: 55,
    sold: 380,
    featured: false,
    isNew: false,
    discount: 14
  },
  {
    id: 16,
    name: 'Apple AirPods Pro 2',
    brand: 'Apple',
    category: 'accessories',
    price: 8490,
    originalPrice: 9290,
    description: 'True Wireless พร้อมชิป H2, Active Noise Cancellation, Adaptive Transparency, USB-C',
    specs: { 'Chip': 'Apple H2', 'ANC': 'Active', 'Battery': '6h (30h w/ case)', 'Water': 'IPX4', 'Spatial Audio': 'Yes', 'Connector': 'USB-C' },
    image: '',
    rating: 4.8,
    reviews: 1023,
    stock: 70,
    sold: 890,
    featured: true,
    isNew: false,
    discount: 9
  },
  {
    id: 17,
    name: 'Corsair HS80 RGB Wireless',
    brand: 'Corsair',
    category: 'accessories',
    price: 4990,
    originalPrice: 5490,
    description: 'Wireless Gaming Headset, Dolby Atmos, 50mm Drivers, Broadcast Mic, 20h Battery',
    specs: { 'Driver': '50mm Neodymium', 'Surround': 'Dolby Atmos', 'Battery': '20 hours', 'Connection': 'SLIPSTREAM 2.4GHz', 'Mic': 'Broadcast Grade', 'Weight': '325g' },
    image: '',
    rating: 4.5,
    reviews: 198,
    stock: 40,
    sold: 210,
    featured: false,
    isNew: false,
    discount: 9
  },
  {
    id: 18,
    name: 'TP-Link Archer AXE75',
    brand: 'TP-Link',
    category: 'networking',
    price: 5990,
    originalPrice: 7490,
    description: 'Wi-Fi 6E Tri-Band Router, AXE5400, 6GHz Band, OneMesh, HomeShield Security',
    specs: { 'Speed': 'AXE5400 Tri-Band', 'WiFi': 'Wi-Fi 6E', 'Bands': '2.4 + 5 + 6 GHz', 'Ports': '1x 2.5G + 4x Gigabit', 'Security': 'HomeShield', 'Coverage': '2500 sq ft' },
    image: '',
    rating: 4.6,
    reviews: 312,
    stock: 35,
    sold: 280,
    featured: true,
    isNew: true,
    discount: 20
  },
  {
    id: 19,
    name: 'ASUS RT-AX86U Pro',
    brand: 'ASUS',
    category: 'networking',
    price: 8990,
    originalPrice: 9990,
    description: 'WiFi 6 Gaming Router AX5700, 2.5G Port, AiMesh, AiProtection Pro, Mobile Gaming Mode',
    specs: { 'Speed': 'AX5700 Dual-Band', 'WiFi': 'Wi-Fi 6', 'Ports': '1x 2.5G + 4x Gigabit', 'USB': 'USB 3.2 Gen 1', 'AiMesh': 'Compatible', 'Security': 'AiProtection Pro' },
    image: '',
    rating: 4.7,
    reviews: 187,
    stock: 20,
    sold: 155,
    featured: false,
    isNew: false,
    discount: 10
  },
  {
    id: 20,
    name: 'Lenovo ThinkPad X1 Carbon Gen 11',
    brand: 'Lenovo',
    category: 'laptops',
    price: 55900,
    originalPrice: 62900,
    description: 'Business Ultrabook 14" WUXGA, Intel Core i7-1365U, 16GB RAM, 512GB SSD, สาย MIL-STD-810H',
    specs: { 'Processor': 'Intel i7-1365U', 'RAM': '16GB LPDDR5', 'Storage': '512GB SSD', 'Display': '14" WUXGA IPS', 'Battery': '15 hours', 'Weight': '1.12 kg' },
    image: '',
    rating: 4.6,
    reviews: 278,
    stock: 18,
    sold: 135,
    featured: false,
    isNew: false,
    discount: 11
  },
  {
    id: 21,
    name: 'MSI MEG Z790 ACE',
    brand: 'MSI',
    category: 'components',
    subCategory: 'motherboard',
    price: 19900,
    originalPrice: 22900,
    description: 'Intel Z790 Motherboard, DDR5, PCIe 5.0, WiFi 6E, Thunderbolt 4, สำหรับ Enthusiast',
    specs: { 'Chipset': 'Intel Z790', 'Memory': 'DDR5-7800+ OC', 'PCIe': '5.0 x16', 'WiFi': 'WiFi 6E', 'Thunderbolt': '4', 'Form': 'E-ATX' },
    image: '',
    rating: 4.5,
    reviews: 89,
    stock: 10,
    sold: 65,
    featured: false,
    isNew: true,
    discount: 13
  },
  {
    id: 22,
    name: 'Razer DeathAdder V3 Pro',
    brand: 'Razer',
    category: 'peripherals',
    price: 4490,
    originalPrice: 4990,
    description: 'Wireless Gaming Mouse, Focus Pro 30K Sensor, 63g Ultralight, HyperSpeed Wireless',
    specs: { 'Sensor': '30K DPI Focus Pro', 'Weight': '63g', 'Connection': 'HyperSpeed + BT', 'Battery': '90 hours', 'Switches': 'Gen-3 Optical', 'Buttons': '5' },
    image: '',
    rating: 4.7,
    reviews: 345,
    stock: 55,
    sold: 430,
    featured: false,
    isNew: false,
    discount: 10
  },
  {
    id: 23,
    name: 'Acer Predator X34 GS',
    brand: 'Acer',
    category: 'monitors',
    price: 28900,
    originalPrice: 33900,
    description: 'Ultrawide Gaming Monitor 34" UWQHD 180Hz, IPS, G-SYNC Compatible, HDR400',
    specs: { 'Size': '34 inch Ultrawide', 'Resolution': '3440x1440', 'Refresh': '180Hz', 'Panel': 'IPS', 'Response': '0.5ms', 'HDR': 'VESA DisplayHDR 400' },
    image: '',
    rating: 4.6,
    reviews: 156,
    stock: 14,
    sold: 98,
    featured: false,
    isNew: false,
    discount: 15
  },
  {
    id: 24,
    name: 'TP-Link Deco XE75 (3-Pack)',
    brand: 'TP-Link',
    category: 'networking',
    price: 12900,
    originalPrice: 15900,
    description: 'Wi-Fi 6E Mesh System AXE5400, Tri-Band, ครอบคลุมทั้งบ้าน 230 ตร.ม., AI-Driven Mesh',
    specs: { 'Speed': 'AXE5400', 'Units': '3-Pack', 'Coverage': '230 sq.m.', 'WiFi': 'Wi-Fi 6E Tri-Band', 'Ports': '3x Gigabit/unit', 'Security': 'HomeShield' },
    image: '',
    rating: 4.7,
    reviews: 234,
    stock: 25,
    sold: 180,
    featured: false,
    isNew: false,
    discount: 19
  },
  {
    id: 25,
    name: 'Corsair RM1000x 1000W',
    brand: 'Corsair',
    category: 'components',
    subCategory: 'psu',
    price: 7490,
    originalPrice: 8490,
    description: '80 PLUS Gold Fully Modular ATX Power Supply',
    specs: { 'Wattage': '1000W', 'Efficiency': '80 PLUS Gold', 'Modular': 'Fully Modular', 'Fan': '135mm MagLev' },
    image: '',
    rating: 4.8,
    reviews: 145,
    stock: 20,
    sold: 110,
    featured: false,
    isNew: false,
    discount: 11
  },
  {
    id: 26,
    name: 'NZXT H9 Flow Dual-Chamber',
    brand: 'NZXT',
    category: 'components',
    subCategory: 'case',
    price: 6490,
    originalPrice: 6990,
    description: 'Mid-Tower ATX Case, Dual-Chamber Design, High Airflow',
    specs: { 'Type': 'Mid-Tower', 'Motherboard': 'ATX, mATX, ITX', 'Materials': 'SGCC Steel, Tempered Glass', 'Fans Included': '4x 120mm' },
    image: '',
    rating: 4.9,
    reviews: 80,
    stock: 12,
    sold: 45,
    featured: false,
    isNew: true,
    discount: 7
  },
  {
    id: 27,
    name: 'NZXT Kraken Elite 360',
    brand: 'NZXT',
    category: 'components',
    subCategory: 'cooler',
    price: 10990,
    originalPrice: 11990,
    description: '360mm AIO Liquid Cooler with LCD Display, F120 Core Fans',
    specs: { 'Type': 'AIO Liquid Cooler', 'Radiator': '360mm Aluminum', 'Fans': '3x 120mm PWM', 'Display': '2.36" LCD Screen' },
    image: '',
    rating: 4.7,
    reviews: 65,
    stock: 15,
    sold: 50,
    featured: false,
    isNew: true,
    discount: 8
  }
];

// Assign images to products
const productImageMappings = [
  { colors: ['#6c5ce7', '#a29bfe'], icon: 'laptop' },     // 1 MacBook
  { colors: ['#e74c3c', '#c0392b'], icon: 'laptop' },     // 2 ASUS ROG
  { colors: ['#2d3436', '#636e72'], icon: 'laptop' },     // 3 Dell XPS
  { colors: ['#e74c3c', '#2d3436'], icon: 'monitor' },    // 4 LG Monitor
  { colors: ['#2d3436', '#0984e3'], icon: 'monitor' },    // 5 Samsung
  { colors: ['#6c5ce7', '#0984e3'], icon: 'monitor' },    // 6 BenQ
  { colors: ['#00b894', '#00cec9'], icon: 'mouse' },      // 7 MX Master
  { colors: ['#00b894', '#2d3436'], icon: 'keyboard' },   // 8 Razer KB
  { colors: ['#e17055', '#fdcb6e'], icon: 'headphones' }, // 9 SteelSeries
  { colors: ['#e74c3c', '#e17055'], icon: 'cpu' },        // 10 Ryzen
  { colors: ['#00b894', '#2d3436'], icon: 'gpu' },        // 11 RTX 4090
  { colors: ['#2d3436', '#636e72'], icon: 'ram' },        // 12 Corsair RAM
  { colors: ['#e74c3c', '#2d3436'], icon: 'ssd' },        // 13 Samsung SSD
  { colors: ['#2d3436', '#0984e3'], icon: 'headphones' }, // 14 Sony
  { colors: ['#2d3436', '#636e72'], icon: 'webcam' },     // 15 Webcam
  { colors: ['#f5f5f5', '#636e72'], icon: 'headphones' }, // 16 AirPods
  { colors: ['#2d3436', '#fdcb6e'], icon: 'headphones' }, // 17 Corsair HS80
  { colors: ['#00cec9', '#0984e3'], icon: 'router' },     // 18 TP-Link
  { colors: ['#2d3436', '#e74c3c'], icon: 'router' },     // 19 ASUS RT
  { colors: ['#2d3436', '#e74c3c'], icon: 'laptop' },     // 20 ThinkPad
  { colors: ['#2d3436', '#e74c3c'], icon: 'cpu' },        // 21 MSI Mobo
  { colors: ['#00b894', '#2d3436'], icon: 'mouse' },      // 22 Razer Mouse
  { colors: ['#2d3436', '#0984e3'], icon: 'monitor' },    // 23 Acer
  { colors: ['#00cec9', '#f5f5f5'], icon: 'router' },     // 24 TP-Link Mesh
  { colors: ['#2d3436', '#fdcb6e'], icon: 'cpu' },        // 25 Corsair PSU
  { colors: ['#f5f5f5', '#2d3436'], icon: 'cpu' },        // 26 NZXT Case
  { colors: ['#00cec9', '#6c5ce7'], icon: 'cpu' },        // 27 NZXT Cooler
];

PRODUCTS.forEach((p, i) => {
  const mapping = productImageMappings[i];
  p.image = generateProductSVG(p.name, mapping.colors[0], mapping.colors[1], mapping.icon);
});

// Update category counts
CATEGORIES.forEach(cat => {
  cat.count = PRODUCTS.filter(p => p.category === cat.id).length;
});

// ─── Mock Orders ───
const ORDER_STATUSES = ['pending', 'processing', 'shipped', 'delivered'];

let ORDERS = [
  {
    id: 'ORD-2024-001',
    customer: { name: 'สมชาย ใจดี', email: 'somchai@email.com', phone: '081-234-5678', address: '123 ถ.สุขุมวิท เขตวัฒนา กรุงเทพฯ 10110' },
    items: [
      { productId: 1, name: 'MacBook Pro 16" M3 Max', price: 89900, quantity: 1 },
      { productId: 7, name: 'Logitech MX Master 3S', price: 3490, quantity: 1 }
    ],
    total: 93390,
    status: 'delivered',
    date: '2024-03-15T10:30:00',
    paymentMethod: 'Credit Card'
  },
  {
    id: 'ORD-2024-002',
    customer: { name: 'สมหญิง รักเรียน', email: 'somying@email.com', phone: '089-876-5432', address: '456 ถ.พหลโยธิน เขตจตุจักร กรุงเทพฯ 10900' },
    items: [
      { productId: 4, name: 'LG UltraGear 27GP950', price: 24900, quantity: 2 },
      { productId: 10, name: 'AMD Ryzen 9 7950X', price: 18900, quantity: 1 }
    ],
    total: 68700,
    status: 'shipped',
    date: '2024-03-18T14:20:00',
    paymentMethod: 'Bank Transfer'
  },
  {
    id: 'ORD-2024-003',
    customer: { name: 'วิชัย เก่งมาก', email: 'wichai@email.com', phone: '062-345-6789', address: '789 ถ.เพชรบุรี เขตราชเทวี กรุงเทพฯ 10400' },
    items: [
      { productId: 11, name: 'NVIDIA GeForce RTX 4090', price: 62900, quantity: 1 },
      { productId: 12, name: 'Corsair Vengeance DDR5 32GB', price: 4590, quantity: 2 },
      { productId: 13, name: 'Samsung 990 Pro 2TB NVMe', price: 6990, quantity: 1 }
    ],
    total: 79070,
    status: 'processing',
    date: '2024-03-20T09:15:00',
    paymentMethod: 'Credit Card'
  },
  {
    id: 'ORD-2024-004',
    customer: { name: 'มานะ ขยันดี', email: 'mana@email.com', phone: '095-111-2222', address: '321 ถ.รามอินทรา เขตบางเขน กรุงเทพฯ 10220' },
    items: [
      { productId: 9, name: 'SteelSeries Arctis Nova Pro', price: 11900, quantity: 1 },
      { productId: 22, name: 'Razer DeathAdder V3 Pro', price: 4490, quantity: 1 }
    ],
    total: 16390,
    status: 'pending',
    date: '2024-03-22T16:45:00',
    paymentMethod: 'PromptPay'
  },
  {
    id: 'ORD-2024-005',
    customer: { name: 'ปรีชา ฉลาดดี', email: 'preecha@email.com', phone: '083-444-5555', address: '654 ถ.ลาดพร้าว เขตลาดพร้าว กรุงเทพฯ 10230' },
    items: [
      { productId: 2, name: 'ASUS ROG Strix G16', price: 52990, quantity: 1 },
      { productId: 8, name: 'Razer BlackWidow V4 Pro', price: 7990, quantity: 1 }
    ],
    total: 60980,
    status: 'delivered',
    date: '2024-03-10T11:00:00',
    paymentMethod: 'Credit Card'
  },
  {
    id: 'ORD-2024-006',
    customer: { name: 'กมล สุขสันต์', email: 'kamol@email.com', phone: '091-666-7777', address: '987 ถ.งามวงศ์วาน เขตบางเขน กรุงเทพฯ 10900' },
    items: [
      { productId: 18, name: 'TP-Link Archer AXE75', price: 5990, quantity: 1 },
      { productId: 16, name: 'Apple AirPods Pro 2', price: 8490, quantity: 2 }
    ],
    total: 22970,
    status: 'shipped',
    date: '2024-03-19T13:30:00',
    paymentMethod: 'PromptPay'
  },
  {
    id: 'ORD-2024-007',
    customer: { name: 'สุดา แสนดี', email: 'suda@email.com', phone: '064-888-9999', address: '159 ถ.พระราม 9 เขตห้วยขวาง กรุงเทพฯ 10310' },
    items: [
      { productId: 14, name: 'Sony WH-1000XM5', price: 11900, quantity: 1 }
    ],
    total: 11900,
    status: 'delivered',
    date: '2024-03-08T15:20:00',
    paymentMethod: 'Bank Transfer'
  },
  {
    id: 'ORD-2024-008',
    customer: { name: 'ทวีศักดิ์ มั่นคง', email: 'taweesak@email.com', phone: '097-000-1111', address: '753 ถ.นวมินทร์ เขตบึงกุ่ม กรุงเทพฯ 10240' },
    items: [
      { productId: 20, name: 'Lenovo ThinkPad X1 Carbon', price: 55900, quantity: 1 },
      { productId: 15, name: 'Logitech C922 Pro Webcam', price: 2990, quantity: 1 },
      { productId: 7, name: 'Logitech MX Master 3S', price: 3490, quantity: 1 }
    ],
    total: 62380,
    status: 'processing',
    date: '2024-03-21T10:00:00',
    paymentMethod: 'Credit Card'
  }
];

// ─── Mock Customers ───
let CUSTOMERS = [
  { id: 1, name: 'สมชาย ใจดี',    email: 'somchai@email.com',   phone: '081-234-5678', orders: 5, totalSpent: 198700, joined: '2023-06-15' },
  { id: 2, name: 'สมหญิง รักเรียน', email: 'somying@email.com',  phone: '089-876-5432', orders: 3, totalSpent: 112500, joined: '2023-08-20' },
  { id: 3, name: 'วิชัย เก่งมาก',   email: 'wichai@email.com',   phone: '062-345-6789', orders: 7, totalSpent: 245000, joined: '2023-02-10' },
  { id: 4, name: 'มานะ ขยันดี',    email: 'mana@email.com',     phone: '095-111-2222', orders: 2, totalSpent: 28900,  joined: '2024-01-05' },
  { id: 5, name: 'ปรีชา ฉลาดดี',   email: 'preecha@email.com',  phone: '083-444-5555', orders: 4, totalSpent: 167800, joined: '2023-04-18' },
  { id: 6, name: 'กมล สุขสันต์',    email: 'kamol@email.com',    phone: '091-666-7777', orders: 6, totalSpent: 89500,  joined: '2023-09-12' },
  { id: 7, name: 'สุดา แสนดี',     email: 'suda@email.com',     phone: '064-888-9999', orders: 3, totalSpent: 45600,  joined: '2023-11-01' },
  { id: 8, name: 'ทวีศักดิ์ มั่นคง',  email: 'taweesak@email.com', phone: '097-000-1111', orders: 8, totalSpent: 312000, joined: '2023-01-25' },
];

// ─── Sales Data for Charts ───
const SALES_DATA = {
  daily: {
    labels: ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์', 'อาทิตย์'],
    data: [45000, 62000, 38000, 71000, 55000, 89000, 73000]
  },
  weekly: {
    labels: ['สัปดาห์ 1', 'สัปดาห์ 2', 'สัปดาห์ 3', 'สัปดาห์ 4'],
    data: [320000, 450000, 380000, 520000]
  },
  monthly: {
    labels: ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'],
    data: [850000, 920000, 1100000, 980000, 1250000, 1150000, 1320000, 1180000, 1450000, 1380000, 1520000, 1650000]
  }
};

const CATEGORY_SALES = {
  labels: CATEGORIES.map(c => c.name),
  data: [35, 20, 18, 15, 8, 4]
};

// ─── Helper Functions ───
function formatPrice(price) {
  return '฿' + price.toLocaleString('th-TH');
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' });
}

function formatDateTime(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function getStatusColor(status) {
  const colors = {
    pending: 'warning',
    processing: 'info',
    shipped: 'primary',
    delivered: 'success',
    cancelled: 'danger'
  };
  return colors[status] || 'primary';
}

function getStatusText(status) {
  const texts = {
    pending: 'รอดำเนินการ',
    processing: 'กำลังจัดเตรียม',
    shipped: 'จัดส่งแล้ว',
    delivered: 'ส่งสำเร็จ',
    cancelled: 'ยกเลิก'
  };
  return texts[status] || status;
}

// ─── Native LocalStorage Sync ───
try {
  // Products Sync
  const savedProducts = localStorage.getItem('itstore_products');
  if (savedProducts) {
    PRODUCTS = JSON.parse(savedProducts);
    console.log("LocalStorage: PRODUCTS loaded.");
  } else {
    // Initialize default structure
    PRODUCTS = PRODUCTS.map(p => ({
      ...p,
      originalPrice: p.price + (p.discount ? Math.floor(p.price * (p.discount / 100)) : 0),
      specs: p.specs || {}
    }));
    localStorage.setItem('itstore_products', JSON.stringify(PRODUCTS));
    console.log("LocalStorage: Default PRODUCTS seeded.");
  }

  // Orders Sync
  const savedOrders = localStorage.getItem('itstore_orders');
  if (savedOrders) {
    ORDERS = JSON.parse(savedOrders);
    console.log("LocalStorage: ORDERS loaded.");
  } else {
    localStorage.setItem('itstore_orders', JSON.stringify(ORDERS));
    console.log("LocalStorage: Default ORDERS seeded.");
  }
} catch (e) {
  console.error("LocalStorage Sync Error:", e);
}

// Global helpers to persist state across pages
window.saveProducts = () => {
  localStorage.setItem('itstore_products', JSON.stringify(PRODUCTS));
};

window.saveOrders = () => {
  localStorage.setItem('itstore_orders', JSON.stringify(ORDERS));
};

function generateOrderId() {
  const count = ORDERS.length;
  return `ORD-${new Date().getFullYear()}-${String(count + 1).padStart(3, '0')}`;
}
