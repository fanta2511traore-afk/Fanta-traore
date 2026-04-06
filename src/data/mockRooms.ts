export interface Room {
  id: string;
  name: string;
  type: string;
  description: string;
  price: number;
  capacity: number;
  size: number;
  available: boolean;
  amenities: string[];
  imageUrl: string;
}

export const mockRooms: Room[] = [
  {
    id: 'hotel-room-single',
    name: 'Chambre Single Confort',
    type: 'Standard',
    description: 'Une chambre confortable pour une personne avec vue sur la ville.',
    price: 65,
    capacity: 1,
    size: 18,
    available: true,
    amenities: ['Wi-Fi', 'Climatisation', 'Salle de bain privée', 'TV à écran plat'],
    imageUrl: 'hotel-room-single',
  },
  {
    id: 'luxury-hotel-bedroom',
    name: 'Suite Luxe',
    type: 'Suite',
    description: 'Suite spacieuse avec lounge privé et vue panoramique.',
    price: 180,
    capacity: 2,
    size: 40,
    available: true,
    amenities: ['Mini-bar', 'Jacuzzi', 'Wi-Fi', 'Service en chambre'],
    imageUrl: 'luxury-hotel-bedroom',
  },
  {
    id: 'modern-hotel-suite',
    name: 'Suite Moderne',
    type: 'Suite',
    description: 'Grande suite moderne, idéale pour les voyages d’affaires ou en couple.',
    price: 150,
    capacity: 2,
    size: 36,
    available: false,
    amenities: ['Bureau', 'Wi-Fi haut débit', 'Cafetière', 'Espace détente'],
    imageUrl: 'modern-hotel-suite',
  },
  {
    id: 'family-hotel-suite',
    name: 'Suite Familiale',
    type: 'Familiale',
    description: 'Suite familiale avec deux chambres et grand espace de vie.',
    price: 220,
    capacity: 4,
    size: 55,
    available: true,
    amenities: ['Coin repas', 'Deux lits doubles', 'Wi-Fi', 'Kitchenette'],
    imageUrl: 'family-hotel-suite',
  },
];
