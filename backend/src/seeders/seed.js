// // backend/src/seeders/seed.js - SAMPLE DATA
// // ===================================================
// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const User = require('../models/User');
// const TouristPlace = require('../models/TouristPlace');

// dotenv.config();

// const sampleUsers = [
//   { name: 'Raj Kumar', email: 'raj@example.com', password: 'password123', role: 'host' },
//   { name: 'Priya Sharma', email: 'priya@example.com', password: 'password123', role: 'host' },
//   { name: 'Amit Patel', email: 'amit@example.com', password: 'password123', role: 'user' }
// ];

// const samplePlaces = [
//   {
//     name: 'Taj Mahal',
//     state: 'Uttar Pradesh',
//     district: 'Agra',
//     location: { lat: 27.1751, lng: 78.0421 },
//     images: [
//       'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800',
//       'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800',
//       'https://images.unsplash.com/photo-1585159812596-fac104f2f069?w=800',
//       'https://images.unsplash.com/photo-1548013146-72479768bada?w=800'
//     ],
//     description: 'The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra. It was commissioned in 1631 by the Mughal emperor Shah Jahan to house the tomb of his favorite wife, Mumtaz Mahal.',
//     hostIndex: 0
//   },
//   {
//     name: 'Gateway of India',
//     state: 'Maharashtra',
//     district: 'Mumbai',
//     location: { lat: 18.9220, lng: 72.8347 },
//     images: [
//       'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=800',
//       'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800',
//       'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=800',
//       'https://images.unsplash.com/photo-1587396133684-47b8946e481d?w=800'
//     ],
//     description: 'The Gateway of India is an arch-monument built in the early 20th century in Mumbai. It was erected to commemorate the landing of King George V and Queen Mary at Apollo Bunder.',
//     hostIndex: 1
//   },
//   {
//     name: 'Hawa Mahal',
//     state: 'Rajasthan',
//     district: 'Jaipur',
//     location: { lat: 26.9239, lng: 75.8267 },
//     images: [
//       'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800',
//       'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800',
//       'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800',
//       'https://images.unsplash.com/photo-1603262110589-d5d8a1c0e8d8?w=800'
//     ],
//     description: 'Hawa Mahal, also known as the Palace of Winds, is a stunning palace in Jaipur built with red and pink sandstone. Constructed in 1799 by Maharaja Sawai Pratap Singh.',
//     hostIndex: 0
//   },
//   {
//     name: 'Golden Temple',
//     state: 'Punjab',
//     district: 'Amritsar',
//     location: { lat: 31.6200, lng: 74.8765 },
//     images: [
//       'https://images.unsplash.com/photo-1591364134387-4e1474d6c5e6?w=800',
//       'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800',
//       'https://images.unsplash.com/photo-1598970605070-f73b62f5e1ed?w=800',
//       'https://images.unsplash.com/photo-1622287162716-7a9860620b75?w=800'
//     ],
//     description: 'The Golden Temple, also known as Harmandir Sahib, is the holiest Gurdwara and the most important pilgrimage site of Sikhism. Located in Amritsar, its stunning architecture features a dome covered in gold.',
//     hostIndex: 1
//   }
// ];

// const seedDatabase = async () => {
//   try {
//     await mongoose.connect(process.env.MONGODB_URI);
//     console.log('MongoDB Connected');
//     await User.deleteMany({});
//     await TouristPlace.deleteMany({});
//     console.log('Cleared existing data');
//     const users = await User.create(sampleUsers);
//     console.log(`Created ${users.length} users`);
//     const placesWithHosts = samplePlaces.map(place => ({ ...place, host: users[place.hostIndex]._id }));
//     const places = await TouristPlace.create(placesWithHosts);
//     console.log(`Created ${places.length} tourist places`);
//     console.log('\n✅ Database seeded successfully!');
//     console.log('\nSample Logins:');
//     console.log('Host: raj@example.com / password123');
//     console.log('User: amit@example.com / password123');
//     process.exit(0);
//   } catch (error) {
//     console.error('Error:', error);
//     process.exit(1);
//   }
// };

// seedDatabase();






// ============================================
// backend/src/seeders/seed.js
// ============================================
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const TouristPlace = require('../models/TouristPlace');

dotenv.config();

const sampleUsers = [
  {
    name: 'Raj Kumar',
    email: 'raj@example.com',
    password: 'password123',
    role: 'host',
    location: { lat: 28.7041, lng: 77.1025 }
  },
  {
    name: 'Priya Sharma',
    email: 'priya@example.com',
    password: 'password123',
    role: 'host',
    location: { lat: 19.0760, lng: 72.8777 }
  },
  {
    name: 'Amit Patel',
    email: 'amit@example.com',
    password: 'password123',
    role: 'user',
    location: { lat: 12.9716, lng: 77.5946 }
  }
];

const samplePlaces = [
  {
    name: 'Taj Mahal',
    state: 'Uttar Pradesh',
    district: 'Agra',
    location: { lat: 27.1751, lng: 78.0421 },
    images: [
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800',
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800',
      'https://images.unsplash.com/photo-1585159812596-fac104f2f069?w=800',
      'https://images.unsplash.com/photo-1548013146-72479768bada?w=800'
    ],
    description: 'The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra. It was commissioned in 1631 by the Mughal emperor Shah Jahan to house the tomb of his favorite wife, Mumtaz Mahal. The Taj Mahal is widely considered one of the most beautiful buildings in the world and a symbol of India\'s rich history.',
    hostIndex: 0
  },
  {
    name: 'Gateway of India',
    state: 'Maharashtra',
    district: 'Mumbai',
    location: { lat: 18.9220, lng: 72.8347 },
    images: [
      'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=800',
      'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800',
      'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=800',
      'https://images.unsplash.com/photo-1587396133684-47b8946e481d?w=800'
    ],
    description: 'The Gateway of India is an arch-monument built in the early 20th century in Mumbai. It was erected to commemorate the landing of King George V and Queen Mary at Apollo Bunder during their visit to India in 1911. This iconic structure overlooks the Arabian Sea and is one of Mumbai\'s most famous landmarks.',
    hostIndex: 1
  },
  {
    name: 'Hawa Mahal',
    state: 'Rajasthan',
    district: 'Jaipur',
    location: { lat: 26.9239, lng: 75.8267 },
    images: [
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800',
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800',
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800',
      'https://images.unsplash.com/photo-1603262110589-d5d8a1c0e8d8?w=800'
    ],
    description: 'Hawa Mahal, also known as the Palace of Winds, is a stunning palace in Jaipur built with red and pink sandstone. Constructed in 1799 by Maharaja Sawai Pratap Singh, it features 953 small windows called jharokhas decorated with intricate latticework. The unique five-story exterior resembles a honeycomb and was designed to allow royal ladies to observe street festivals while remaining unseen.',
    hostIndex: 0
  },
  {
    name: 'Golden Temple',
    state: 'Punjab',
    district: 'Amritsar',
    location: { lat: 31.6200, lng: 74.8765 },
    images: [
      'https://images.unsplash.com/photo-1591364134387-4e1474d6c5e6?w=800',
      'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800',
      'https://images.unsplash.com/photo-1598970605070-f73b62f5e1ed?w=800',
      'https://images.unsplash.com/photo-1622287162716-7a9860620b75?w=800'
    ],
    description: 'The Golden Temple, also known as Harmandir Sahib, is the holiest Gurdwara and the most important pilgrimage site of Sikhism. Located in Amritsar, its stunning architecture features a dome covered in gold, surrounded by a sacred pool. The temple welcomes people of all faiths and serves free meals to thousands daily in its community kitchen.',
    hostIndex: 1
  },
  {
    name: 'Mysore Palace',
    state: 'Karnataka',
    district: 'Mysore',
    location: { lat: 12.3051, lng: 76.6551 },
    images: [
      'https://images.unsplash.com/photo-1606317321032-57e4d1f6e4c9?w=800',
      'https://images.unsplash.com/photo-1609920658906-8223bd289001?w=800',
      'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800',
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800'
    ],
    description: 'Mysore Palace is a historical palace and the royal residence of the Wadiyar dynasty. Built in 1912, this three-story stone structure is an architectural marvel combining Hindu, Muslim, Rajput, and Gothic styles. The palace is illuminated with nearly 100,000 light bulbs every Sunday and during festivals, creating a spectacular sight.',
    hostIndex: 0
  },
  {
    name: 'Qutub Minar',
    state: 'Delhi',
    district: 'Delhi',
    location: { lat: 28.5245, lng: 77.1855 },
    images: [
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800',
      'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800',
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800'
    ],
    description: 'Qutub Minar is a 73-meter tall minaret and UNESCO World Heritage Site built in the early 13th century. Made of red sandstone and marble, it is one of the most visited monuments in Delhi. The tower has five distinct stories, each marked by a projecting balcony, and features intricate carvings and inscriptions.',
    hostIndex: 1
  },
  {
    name: 'Victoria Memorial',
    state: 'West Bengal',
    district: 'Kolkata',
    location: { lat: 22.5448, lng: 88.3426 },
    images: [
      'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800',
      'https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800',
      'https://images.unsplash.com/photo-1564677149946-9be3f4c4f2e4?w=800',
      'https://images.unsplash.com/photo-1515191107209-c28698631303?w=800'
    ],
    description: 'Victoria Memorial is a large marble building dedicated to Queen Victoria, built between 1906 and 1921. This magnificent white marble structure is surrounded by beautiful gardens and houses a museum with a vast collection of artifacts from the British colonial period. It stands as an architectural marvel blending British and Mughal styles.',
    hostIndex: 0
  },
  {
    name: 'Jaisalmer Fort',
    state: 'Rajasthan',
    district: 'Jaisalmer',
    location: { lat: 26.9124, lng: 70.9139 },
    images: [
      'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800',
      'https://images.unsplash.com/photo-1542759564-7ccbb6ac450a?w=800',
      'https://images.unsplash.com/photo-1574873215032-5155d1a0d1a2?w=800',
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800'
    ],
    description: 'Jaisalmer Fort, also known as Sonar Qila or Golden Fort, is one of the very few living forts in the world. Built in 1156 by Rajput ruler Rawal Jaisal, this massive yellow sandstone fort rises from the Thar Desert like a golden mirage. About a quarter of the old city\'s population still resides within the fort walls.',
    hostIndex: 1
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // Clear existing data
    await User.deleteMany({});
    await TouristPlace.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const users = await User.create(sampleUsers);
    console.log(`Created ${users.length} users`);

    // Create tourist places with proper host references
    const placesWithHosts = samplePlaces.map(place => ({
      ...place,
      host: users[place.hostIndex]._id
    }));

    const places = await TouristPlace.create(placesWithHosts);
    console.log(`Created ${places.length} tourist places`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nSample Login Credentials:');
    console.log('Host 1: raj@example.com / password123');
    console.log('Host 2: priya@example.com / password123');
    console.log('User: amit@example.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();