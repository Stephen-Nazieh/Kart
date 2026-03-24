export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Karts' | 'Hardware' | 'Art' | 'Building Construction';
  price: number;
  description: string;
  images: string[];
  colors: { name: string; hex: string; imageIndex: number }[];
  reviews: Review[];
}

export const products: Product[] = [
  {
    id: 'drift-kart-pro',
    name: 'Drift-Kart Pro',
    category: 'Karts',
    price: 2499,
    description: 'High-performance drift kart with a reinforced chassis, precision steering, and high-traction racing slicks. Engineered for competitive racing and extreme maneuvers.',
    images: [
      '/images/kart/kart1.png',
      '/images/kart/kart2.png',
      '/images/kart/kart3.png',
    ],
    colors: [
      { name: 'Racing Red', hex: '#ef4444', imageIndex: 0 },
      { name: 'Circuit Orange', hex: '#f97316', imageIndex: 1 },
      { name: 'Velocity Blue', hex: '#3b82f6', imageIndex: 2 },
    ],
    reviews: [
      { id: '1', userName: 'Alex R.', rating: 5, comment: 'Absolute beast on the track. The steering is incredibly responsive.', date: '2026-02-15' },
      { id: '2', userName: 'Sarah M.', rating: 4, comment: 'Great fun, though the battery life could be a bit longer for extended sessions.', date: '2026-03-01' }
    ]
  },
  {
    id: 'drift-kart-lite',
    name: 'Drift-Kart Lite',
    category: 'Karts',
    price: 1499,
    description: 'A more accessible drift kart for beginners, featuring a stable chassis and easy-to-use controls. Perfect for learning the art of drifting.',
    images: [
      '/images/kart/kart4.png',
      '/images/kart/kart5.png',
    ],
    colors: [
      { name: 'Neon Green', hex: '#22c55e', imageIndex: 0 },
      { name: 'Electric Blue', hex: '#3b82f6', imageIndex: 1 },
    ],
    reviews: []
  },
  {
    id: 'drift-kart-ultra',
    name: 'Drift-Kart Ultra',
    category: 'Karts',
    price: 3499,
    description: 'The ultimate drift machine with carbon fiber components and a high-torque motor. Designed for professional racers and extreme performance.',
    images: [
      '/images/kart/kart6.png',
      '/images/kart/kart7.png',
    ],
    colors: [
      { name: 'Carbon Black', hex: '#18181b', imageIndex: 0 },
      { name: 'Titanium Silver', hex: '#94a3b8', imageIndex: 1 },
    ],
    reviews: []
  },
  {
    id: 'heavy-excavator-x1',
    name: 'Heavy Excavator X1',
    category: 'Building Construction',
    price: 85000,
    description: 'Precision hydraulic excavator designed for urban construction projects. Features a low-emission engine and advanced telematics.',
    images: [
      '/images/building_construction/building_construction1.png',
      '/images/building_construction/building_construction2.png',
    ],
    colors: [
      { name: 'Safety Yellow', hex: '#eab308', imageIndex: 0 },
      { name: 'Iron Gray', hex: '#4b5563', imageIndex: 1 },
    ],
    reviews: [
      { id: '5', userName: 'Mike T.', rating: 5, comment: 'Reliable and powerful. Exactly what our fleet needed.', date: '2026-03-15' }
    ]
  },
  {
    id: 'concrete-mixer-pro',
    name: 'Concrete Mixer Pro',
    category: 'Building Construction',
    price: 45000,
    description: 'High-capacity concrete mixer with rapid-discharge technology. Built for durability in the toughest site conditions.',
    images: [
      '/images/building_construction/building_construction3.png',
      '/images/building_construction/building_construction4.png',
    ],
    colors: [
      { name: 'Pure White', hex: '#ffffff', imageIndex: 0 },
      { name: 'Steel Blue', hex: '#1e40af', imageIndex: 1 },
    ],
    reviews: []
  },
  {
    id: 'tower-crane-tc1',
    name: 'Tower Crane TC1',
    category: 'Building Construction',
    price: 125000,
    description: 'High-reach tower crane with precision controls and enhanced safety features. Ideal for high-rise construction.',
    images: [
      '/images/building_construction/building_construction5.png',
      '/images/building_construction/building_construction6.png',
    ],
    colors: [
      { name: 'Construction Orange', hex: '#f97316', imageIndex: 0 },
      { name: 'White', hex: '#ffffff', imageIndex: 1 },
    ],
    reviews: []
  },
  {
    id: 'asphalt-paver-p2',
    name: 'Asphalt Paver P2',
    category: 'Building Construction',
    price: 68000,
    description: 'Advanced asphalt paver for smooth and efficient road construction. Features automated leveling and high-capacity hopper.',
    images: [
      '/images/building_construction/building_construction7.png',
      '/images/building_construction/building_construction8.png',
    ],
    colors: [
      { name: 'Black', hex: '#000000', imageIndex: 0 },
      { name: 'Yellow', hex: '#eab308', imageIndex: 1 },
    ],
    reviews: []
  },
  {
    id: 'radial-knobs',
    name: 'Radial Precision Knobs',
    category: 'Hardware',
    price: 149,
    description: 'CNC-machined aluminum knobs with a signature radial pattern. Designed for high-end audio equipment or custom machinery where tactile feedback is paramount.',
    images: [
      'https://storage.googleapis.com/mle-ub-prod-static/chat-attachments/97277855-842c-4740-9e0c-806001d234a6/7637812f-90e8-4674-839c-53f7f0931238/input_file_3.png', // Black
      'https://storage.googleapis.com/mle-ub-prod-static/chat-attachments/97277855-842c-4740-9e0c-806001d234a6/7637812f-90e8-4674-839c-53f7f0931238/input_file_4.png', // Blue
      'https://storage.googleapis.com/mle-ub-prod-static/chat-attachments/97277855-842c-4740-9e0c-806001d234a6/7637812f-90e8-4674-839c-53f7f0931238/input_file_5.png', // Pink
    ],
    colors: [
      { name: 'Matte Black', hex: '#18181b', imageIndex: 0 },
      { name: 'Electric Blue', hex: '#2563eb', imageIndex: 1 },
      { name: 'Cyber Pink', hex: '#db2777', imageIndex: 2 },
    ],
    reviews: [
      { id: '3', userName: 'David K.', rating: 5, comment: 'The build quality is insane. Worth every penny for my studio setup.', date: '2026-01-20' }
    ]
  },
  {
    id: 'kinetic-wall-art',
    name: 'Kinetic Radial Art',
    category: 'Art',
    price: 399,
    description: 'An interactive wall-mounted sculpture that explores the intersection of geometry and movement. Features magnetic steel spheres on a textured radial surface.',
    images: [
      '/images/art/art1.png',
      '/images/art/art2.png',
      '/images/art/art3.png',
    ],
    colors: [
      { name: 'Solar Red', hex: '#dc2626', imageIndex: 0 },
      { name: 'Midas Yellow', hex: '#eab308', imageIndex: 1 },
      { name: 'Nebula Purple', hex: '#9333ea', imageIndex: 2 },
    ],
    reviews: [
      { id: '4', userName: 'Elena V.', rating: 5, comment: 'Mesmerizing. It’s the centerpiece of my living room now.', date: '2026-03-10' }
    ]
  },
  {
    id: 'radial-light-sculpture',
    name: 'Radial Light Sculpture',
    category: 'Art',
    price: 599,
    description: 'A dynamic light installation that uses radial patterns to create an immersive atmosphere. Controlled via a mobile app for custom light shows.',
    images: [
      '/images/art/art4.png',
      '/images/art/art5.png',
    ],
    colors: [
      { name: 'Warm White', hex: '#fef3c7', imageIndex: 0 },
      { name: 'Cool Blue', hex: '#bfdbfe', imageIndex: 1 },
    ],
    reviews: []
  },
  {
    id: 'geometric-radial-print',
    name: 'Geometric Radial Print',
    category: 'Art',
    price: 129,
    description: 'A limited-edition fine art print exploring complex radial symmetries. Printed on archival-quality paper with vibrant, fade-resistant inks.',
    images: [
      '/images/art/art6.png',
      '/images/art/art7.png',
    ],
    colors: [
      { name: 'Monochrome', hex: '#000000', imageIndex: 0 },
      { name: 'Vibrant', hex: '#f97316', imageIndex: 1 },
    ],
    reviews: []
  },
];
