// Electronics catalog for TechCart.
// Directly reuses all 6 original classroom product assets from:
// - week10-productList (Laptop, Phone, Tablet)
// - week6-productList (Keyboard, Mouse, Monitor)
// Plus 2 vector accessories for richer category filtering and comparison.

export const PRODUCTS = [
  {
    id: 1,
    title: "Ultrabook Pro Laptop",
    category: "Computers",
    price: 1200000,
    originalClassroomRef: "week10-productList (Laptop.png)",
    image: "./images/products/laptop.png",
    stock: 9,
    rating: 4.8,
    summary:
      "Lightweight 14-inch developer laptop engineered for React builds, multitasking, and long campus study sessions.",
    specs: {
      Processor: "12-Core Mobile CPU",
      Memory: "16GB Unified RAM",
      Storage: "512GB NVMe SSD",
      Weight: "1.28 kg",
    },
  },
  {
    id: 2,
    title: "Nova 5G Smartphone",
    category: "Mobile",
    price: 800000,
    originalClassroomRef: "week10-productList (Phone.png)",
    image: "./images/products/phone.png",
    stock: 14,
    rating: 4.7,
    summary:
      "Edge-to-edge OLED flagship smartphone with responsive 120Hz display and all-day battery performance.",
    specs: {
      Display: "6.5-inch 120Hz OLED",
      Memory: "8GB RAM",
      Storage: "256GB Flash",
      Weight: "184 g",
    },
  },
  {
    id: 3,
    title: "Canvas Air Tablet",
    category: "Mobile",
    price: 500000,
    originalClassroomRef: "week10-productList (Tablet.png)",
    image: "./images/products/tablet.png",
    stock: 6,
    rating: 4.6,
    summary:
      "Crisp 11-inch study and sketching tablet ideal for reading lecture slides, wireframing UIs, and note-taking.",
    specs: {
      Display: "11-inch Liquid Display",
      Memory: "8GB RAM",
      Storage: "128GB Flash",
      Weight: "462 g",
    },
  },
  {
    id: 4,
    title: "Tactile Mechanical Keyboard",
    category: "Peripherals",
    price: 89000,
    originalClassroomRef: "week6-productList (Keyboard.jpg)",
    image: "./images/products/keyboard.jpg",
    stock: 18,
    rating: 4.9,
    summary:
      "Compact mechanical coding keyboard with crisp tactile switches and durable keycaps for comfortable programming.",
    specs: {
      Layout: "Tenkeyless 87-Key",
      Switches: "Tactile Brown",
      Connection: "USB-C / Bluetooth",
      Weight: "790 g",
    },
  },
  {
    id: 5,
    title: "Precision Wireless Mouse",
    category: "Peripherals",
    price: 49000,
    originalClassroomRef: "week6-productList (Mouse.jpg)",
    image: "./images/products/mouse.jpg",
    stock: 22,
    rating: 4.6,
    summary:
      "Ergonomic wireless mouse with high-precision optical tracking and whisper-quiet clicks for library work.",
    specs: {
      Sensor: "4000 DPI Optical",
      Buttons: "6 Programmable",
      Connection: "2.4GHz + Bluetooth",
      Weight: "92 g",
    },
  },
  {
    id: 6,
    title: "UltraSharp 27\" 4K Monitor",
    category: "Displays",
    price: 349000,
    originalClassroomRef: "week6-productList (Monitor.png)",
    image: "./images/products/monitor.png",
    stock: 4,
    rating: 4.8,
    summary:
      "Color-accurate 27-inch IPS monitor offering ample screen real estate for side-by-side editor and browser views.",
    specs: {
      Panel: "27-inch 4K IPS",
      Refresh: "75Hz Anti-Glare",
      Ports: "HDMI, DisplayPort, USB-C",
      Weight: "5.4 kg",
    },
  },
  {
    id: 7,
    title: "Studio ANC Wireless Headphones",
    category: "Audio",
    price: 189000,
    originalClassroomRef: "REACT STUDIO Studio Catalog",
    image: "./images/products/headphones.jpg",
    stock: 11,
    rating: 4.7,
    summary:
      "Active noise-cancelling over-ear headphones built for deep focus during coding sprints and online lectures.",
    specs: {
      Driver: "40mm Dynamic",
      Battery: "36 Hours ANC On",
      Connection: "Bluetooth 5.3 / AUX",
      Weight: "252 g",
    },
  },
  {
    id: 8,
    title: "Thunderbolt 8-in-1 USB-C Hub",
    category: "Accessories",
    price: 68000,
    originalClassroomRef: "REACT STUDIO Studio Catalog",
    image: "./images/products/usbhub.jpg",
    stock: 15,
    rating: 4.5,
    summary:
      "Aluminum multi-port hub adding 4K HDMI, Gigabit Ethernet, SD reader, and 100W pass-through charging.",
    specs: {
      Video: "4K 60Hz HDMI",
      Power: "100W USB-C PD",
      Ports: "3x USB-A, SD, microSD, LAN",
      Weight: "118 g",
    },
  },
  {
    id: 9,
    title: "Pro 4K Studio Webcam",
    category: "Accessories",
    price: 129000,
    originalClassroomRef: "REACT STUDIO Studio Catalog",
    image: "./images/products/webcam.jpg",
    stock: 10,
    rating: 4.8,
    summary:
      "Ultra-sharp 4K autofocus webcam with dual noise-reducing microphones for team standups and online presentations.",
    specs: {
      Resolution: "4K Ultra HD 30fps / 1080p 60fps",
      Lens: "Multi-Element Glass Optical",
      Audio: "Dual Beamforming Mics",
      Mount: "Universal Clip + Tripod Thread",
    },
  },
];

// Educational coupon codes for TechCart checkout simulation
export const COUPONS = {
  ULSAN10: { code: "ULSAN10", percent: 10, label: "Ulsan College Student 10% Off" },
  REACT15: { code: "REACT15", percent: 15, label: "React Programming 15% Off" },
};
