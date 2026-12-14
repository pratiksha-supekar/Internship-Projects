
export const destinations = [
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    region: 'International',
    price: 650,
    days: 6,
    rating: 4.8,
    tag: 'Beaches & nature',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    description: 'Enjoy beautiful beaches, green rice terraces, waterfalls and relaxed evenings in Bali.',
    attractions: [
      'Ubud Rice Terraces',
      'Tanah Lot Temple',
      'Kuta Beach',
      'Mount Batur'
    ],
    bestTime: 'April to October',
    budget: '$650 - $900 per person',
    transport: 'Local taxis, scooters and airport transfers',
    travelInfo: 'Fly to Ngurah Rai International Airport. Local transport is available throughout the island.'
  },
  {
    id: 'manali',
    name: 'Manali',
    country: 'Himachal Pradesh, India',
    region: 'India',
    price: 180,
    days: 4,
    rating: 4.7,
    tag: 'Mountains',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    description: 'Explore mountain views, pine forests, riverside cafés and nearby adventure spots in Manali.',
    attractions: [
      'Solang Valley',
      'Hadimba Temple',
      'Old Manali',
      'Atal Tunnel'
    ],
    bestTime: 'October to June',
    budget: '$180 - $300 per person',
    transport: 'Local taxis and buses',
    travelInfo: 'Reach Manali by road from Delhi or Chandigarh. The nearest airport is Bhuntar Airport.'
  },
  {
    id: 'goa',
    name: 'Goa',
    country: 'India',
    region: 'India',
    price: 220,
    days: 4,
    rating: 4.6,
    tag: 'Beach holiday',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    description: 'Spend a few easy-going days by the sea, explore local markets and enjoy Goa’s coastal food.',
    attractions: [
      'Baga Beach',
      'Fort Aguada',
      'Basilica of Bom Jesus',
      'Dudhsagar Falls'
    ],
    bestTime: 'November to February',
    budget: '$220 - $350 per person',
    transport: 'Local taxis, scooters and buses',
    travelInfo: 'Goa is accessible through Manohar International Airport and Dabolim Airport.'
  },
  {
    id: 'kashmir',
    name: 'Kashmir',
    country: 'India',
    region: 'India',
    price: 350,
    days: 6,
    rating: 4.9,
    tag: 'Scenic getaway',
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80',
    description: 'See mountain valleys, lakes and gardens, and experience the peaceful side of Kashmir.',
    attractions: [
      'Dal Lake',
      'Gulmarg',
      'Pahalgam',
      'Shankaracharya Temple'
    ],
    bestTime: 'March to October',
    budget: '$350 - $550 per person',
    transport: 'Local taxis and private cabs',
    travelInfo: 'Fly to Srinagar International Airport. Taxis are available for travelling around Kashmir.'
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    country: 'Rajasthan, India',
    region: 'India',
    price: 160,
    days: 3,
    rating: 4.5,
    tag: 'Culture & heritage',
    image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=80',
    description: 'Visit historic forts, colourful bazaars and famous pink-city landmarks in Jaipur.',
    attractions: [
      'Amber Fort',
      'Hawa Mahal',
      'City Palace',
      'Jantar Mantar'
    ],
    bestTime: 'October to March',
    budget: '$160 - $280 per person',
    transport: 'Metro, taxis and auto-rickshaws',
    travelInfo: 'Jaipur is accessible by Jaipur International Airport and Jaipur Railway Station.'
  },
  {
    id: 'kerala',
    name: 'Kerala',
    country: 'India',
    region: 'India',
    price: 290,
    days: 5,
    rating: 4.8,
    tag: 'Nature & backwaters',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
    description: 'Relax among green hills, quiet backwaters and palm-lined beaches in Kerala.',
    attractions: [
      'Alleppey Backwaters',
      'Munnar',
      'Fort Kochi',
      'Periyar'
    ],
    bestTime: 'September to March',
    budget: '$290 - $450 per person',
    transport: 'Local buses, taxis and boats',
    travelInfo: 'Fly to Cochin International Airport and use local transport to explore Kerala.'
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    region: 'International',
    price: 980,
    days: 5,
    rating: 4.8,
    tag: 'Island escape',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
    description: 'Discover white villages, blue rooftops and lovely views across the Aegean Sea.',
    attractions: [
      'Oia',
      'Fira',
      'Red Beach',
      'Akrotiri'
    ],
    bestTime: 'April to October',
    budget: '$980 - $1,400 per person',
    transport: 'Local buses, taxis and ATVs',
    travelInfo: 'Fly to Santorini International Airport or arrive by ferry from other Greek islands.'
  },
  {
    id: 'swiss-alps',
    name: 'Swiss Alps',
    country: 'Switzerland',
    region: 'International',
    price: 1250,
    days: 7,
    rating: 4.9,
    tag: 'Mountain adventure',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=80',
    description: 'Enjoy alpine scenery, mountain trains and peaceful villages in Switzerland.',
    attractions: [
      'Jungfraujoch',
      'Lauterbrunnen',
      'Zermatt',
      'Grindelwald'
    ],
    bestTime: 'June to September and December to March',
    budget: '$1,250 - $1,800 per person',
    transport: 'Trains, cable cars and local buses',
    travelInfo: 'Fly to Zurich or Geneva Airport and continue your journey by Switzerland’s train network.'
  }
];

export const packages = [
  {
    id: 'manali-break',
    name: 'Manali Weekend',
    place: 'Manali, Himachal Pradesh',
    days: '4 days / 3 nights',
    price: 180,
    includes: ['Hotel stay', 'Breakfast', 'Local sightseeing'],
    image: destinations[1].image,
    badge: 'Popular'
  },
  {
    id: 'goa-holiday',
    name: 'Goa Getaway',
    place: 'Goa, India',
    days: '4 days / 3 nights',
    price: 220,
    includes: ['Hotel stay', 'Breakfast', 'Airport transfers'],
    image: destinations[2].image,
    badge: 'Beach favourite'
  },
  {
    id: 'bali-trip',
    name: 'Bali Explorer',
    place: 'Bali, Indonesia',
    days: '6 days / 5 nights',
    price: 650,
    includes: ['Hotel stay', 'Breakfast', 'Island sightseeing'],
    image: destinations[0].image,
    badge: 'International'
  }
];
