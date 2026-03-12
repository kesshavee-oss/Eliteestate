import { Property, City, Collection, PropertyType } from '../types';

export const CITIES: City[] = [
  { id: 'mumbai', name: 'Mumbai', image: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&q=80&w=1000', propertyCount: 120 },
  { id: 'delhi', name: 'Delhi', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&q=80&w=1000', propertyCount: 95 },
  { id: 'bangalore', name: 'Bangalore', image: 'https://images.unsplash.com/photo-1596760407110-2f75d058ea3e?auto=format&fit=crop&q=80&w=1000', propertyCount: 110 },
  { id: 'hyderabad', name: 'Hyderabad', image: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&q=80&w=1000', propertyCount: 85 },
  { id: 'pune', name: 'Pune', image: 'https://images.unsplash.com/photo-1562670228-40fb0a709676?auto=format&fit=crop&q=80&w=1000', propertyCount: 70 },
  { id: 'ahmedabad', name: 'Ahmedabad', image: 'https://images.unsplash.com/photo-1624386169981-345817332c6a?auto=format&fit=crop&q=80&w=1000', propertyCount: 65 },
  { id: 'chennai', name: 'Chennai', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=1000', propertyCount: 80 },
  { id: 'kolkata', name: 'Kolkata', image: 'https://images.unsplash.com/photo-1558431382-bb7b68c4b5d7?auto=format&fit=crop&q=80&w=1000', propertyCount: 75 },
  { id: 'jaipur', name: 'Jaipur', image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&q=80&w=1000', propertyCount: 55 },
  { id: 'chandigarh', name: 'Chandigarh', image: 'https://images.unsplash.com/photo-1622161991945-260bc4094191?auto=format&fit=crop&q=80&w=1000', propertyCount: 50 },
  { id: 'surat', name: 'Surat', image: 'https://images.unsplash.com/photo-1597051234035-5813611b9aa4?auto=format&fit=crop&q=80&w=1000', propertyCount: 45 },
  { id: 'goa', name: 'Goa', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=1000', propertyCount: 150 },
  { id: 'kochi', name: 'Kochi', image: 'https://images.unsplash.com/photo-1589982840456-a2281821a5a9?auto=format&fit=crop&q=80&w=1000', propertyCount: 40 },
  { id: 'indore', name: 'Indore', image: 'https://images.unsplash.com/photo-1621360841013-c7683c659ec6?auto=format&fit=crop&q=80&w=1000', propertyCount: 35 },
  { id: 'lucknow', name: 'Lucknow', image: 'https://images.unsplash.com/photo-1583144000027-420027f09203?auto=format&fit=crop&q=80&w=1000', propertyCount: 40 },
  { id: 'nagpur', name: 'Nagpur', image: 'https://images.unsplash.com/photo-1623492701902-47dc207df5dc?auto=format&fit=crop&q=80&w=1000', propertyCount: 30 },
  { id: 'coimbatore', name: 'Coimbatore', image: 'https://images.unsplash.com/photo-1580587767513-39982322ca0a?auto=format&fit=crop&q=80&w=1000', propertyCount: 25 },
  { id: 'vadodara', name: 'Vadodara', image: 'https://images.unsplash.com/photo-1590059132718-56829518b76d?auto=format&fit=crop&q=80&w=1000', propertyCount: 20 },
  { id: 'visakhapatnam', name: 'Visakhapatnam', image: 'https://images.unsplash.com/photo-1616070829624-884057de0b29?auto=format&fit=crop&q=80&w=1000', propertyCount: 30 },
  { id: 'gurgaon', name: 'Gurgaon', image: 'https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?auto=format&fit=crop&q=80&w=1000', propertyCount: 90 },
];

const PROPERTY_TYPES: PropertyType[] = [
  'Luxury Apartment', 'Penthouse', 'Luxury Villa', 'Beach House', 'Farmhouse', 'Luxury Bungalow'
];

const AMENITIES = [
  'Private Pool', 'Home Theatre', 'Smart Home System', 'Private Garden', 'Sea View', 
  'Terrace Lounge', 'Gym', 'Spa', 'Concierge Service', 'Wine Cellar', 'Infinity Pool',
  'Private Elevator', 'Chef\'s Kitchen', 'Automated Security'
];

const IMAGES = {
  'Luxury Apartment': [
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=1000'
  ],
  'Penthouse': [
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1600607687960-50ad99068775?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1600566753376-1203b2475943?auto=format&fit=crop&q=80&w=1000'
  ],
  'Luxury Villa': [
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000'
  ],
  'Beach House': [
    'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=1000'
  ],
  'Farmhouse': [
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1516466723877-e4ec1d736c8a?auto=format&fit=crop&q=80&w=1000'
  ],
  'Luxury Bungalow': [
    'https://images.unsplash.com/photo-1580587767513-39982322ca0a?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1000'
  ]
};

const generateProperties = (): Property[] => {
  const properties: Property[] = [];
  let idCounter = 1;

  CITIES.forEach(city => {
    PROPERTY_TYPES.forEach(type => {
      // Generate multiple properties per type per city
      const count = city.id === 'mumbai' || city.id === 'goa' ? 5 : 3; // Reduced for performance but still plenty
      for (let i = 0; i < count; i++) {
        const price = Math.floor(Math.random() * 400000000) + 20000000; // 2Cr to 42Cr
        const area = Math.floor(Math.random() * 8000) + 2000;
        const beds = Math.floor(Math.random() * 5) + 3;
        const baths = beds - 1;
        
        const typeImages = IMAGES[type];
        const propertyImages = [...typeImages].sort(() => Math.random() - 0.5);

        properties.push({
          id: `prop-${idCounter++}`,
          name: `${city.name} ${type} ${i + 1}`,
          city: city.name,
          location: `${city.name} Premium District`,
          price,
          priceFormatted: `₹${(price / 10000000).toFixed(1)} Cr`,
          type,
          bedrooms: beds,
          bathrooms: baths,
          area,
          amenities: [...AMENITIES].sort(() => Math.random() - 0.5).slice(0, 6),
          images: propertyImages,
          description: `Experience unparalleled luxury in this exquisite ${type} located in the heart of ${city.name}. This property features state-of-the-art amenities, breathtaking views, and premium finishes throughout. Perfect for those who seek the finest living standards in India.`,
          isFeatured: Math.random() > 0.8,
          collection: i === 0 ? 'Waterfront Homes' : undefined,
          status: 'Available',
          verified: Math.random() > 0.5
        });
      }
    });
  });

  return properties;
};

export const PROPERTIES = generateProperties();

export const COLLECTIONS: Collection[] = [
  {
    id: 'waterfront',
    name: 'Waterfront Homes',
    description: 'Breathtaking views of the ocean and serene lakes.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000',
    filter: (p) => p.amenities.includes('Sea View') || p.type === 'Beach House'
  },
  {
    id: 'penthouses',
    name: 'Sky Penthouses',
    description: 'Live above the clouds in India\'s tallest towers.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000',
    filter: (p) => p.type === 'Penthouse'
  },
  {
    id: 'farmhouses',
    name: 'Private Farmhouses',
    description: 'Escape to nature with expansive private estates.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000',
    filter: (p) => p.type === 'Farmhouse'
  },
  {
    id: 'gated',
    name: 'Luxury Gated Communities',
    description: 'Exclusive security and shared premium amenities.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1000',
    filter: (p) => p.type === 'Luxury Villa' || p.type === 'Luxury Bungalow'
  },
  {
    id: 'celebrity',
    name: 'Celebrity Homes',
    description: 'Properties designed for the elite and famous.',
    image: 'https://images.unsplash.com/photo-1600607687960-50ad99068775?auto=format&fit=crop&q=80&w=1000',
    filter: (p) => p.price > 200000000
  }
];
