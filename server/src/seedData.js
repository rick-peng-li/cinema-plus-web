import mongoose from './db/mongoose.js';
import bcrypt from 'bcryptjs';
import Movie from './models/movie.js';
import Cinema from './models/cinema.js';
import Showtime from './models/showtime.js';
import User from './models/user.js';

const today = new Date();
const nextMonth = new Date(today);
nextMonth.setMonth(nextMonth.getMonth() + 1);
const nextTwoMonths = new Date(today);
nextTwoMonths.setMonth(nextTwoMonths.getMonth() + 2);
const nextThreeMonths = new Date(today);
nextThreeMonths.setMonth(nextThreeMonths.getMonth() + 3);
const nextSixMonths = new Date(today);
nextSixMonths.setMonth(nextSixMonths.getMonth() + 6);

const seedMovies = [
  {
    title: 'Inception',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20poster%20inception%20sci-fi%20dream%20city%20folding&image_size=portrait_4_3',
    language: 'English',
    genre: 'Sci-Fi,Action',
    director: 'Christopher Nolan',
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Ellen Page'],
    description: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.',
    duration: 148,
    releaseDate: new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000),
    endDate: nextSixMonths
  },
  {
    title: 'The Shawshank Redemption',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20poster%20shawshank%20redemption%20prison%20hope&image_size=portrait_4_3',
    language: 'English',
    genre: 'Drama',
    director: 'Frank Darabont',
    cast: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton'],
    description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    duration: 142,
    releaseDate: new Date(today.getTime() - 60 * 24 * 60 * 60 * 1000),
    endDate: nextSixMonths
  },
  {
    title: 'The Dark Knight',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20poster%20dark%20knight%20batman%20joker%20city%20dark&image_size=portrait_4_3',
    language: 'English',
    genre: 'Action,Crime,Drama',
    director: 'Christopher Nolan',
    cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.',
    duration: 152,
    releaseDate: new Date(today.getTime() - 15 * 24 * 60 * 60 * 1000),
    endDate: nextThreeMonths
  },
  {
    title: 'Interstellar',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20poster%20interstellar%20space%20blackhole%20astronaut&image_size=portrait_4_3',
    language: 'English',
    genre: 'Sci-Fi,Adventure,Drama',
    director: 'Christopher Nolan',
    cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity survival.',
    duration: 169,
    releaseDate: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000),
    endDate: nextTwoMonths
  },
  {
    title: 'Parasite',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20poster%20parasite%20korean%20thriller%20dark%20comedy&image_size=portrait_4_3',
    language: 'Korean',
    genre: 'Comedy,Thriller,Drama',
    director: 'Bong Joon Ho',
    cast: ['Song Kang Ho', 'Lee Sun Kyun', 'Cho Yeo Jeong'],
    description: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    duration: 132,
    releaseDate: nextMonth,
    endDate: nextSixMonths
  },
  {
    title: 'Avengers: Endgame',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20poster%20avengers%20endgame%20superheroes%20epic%20battle&image_size=portrait_4_3',
    language: 'English',
    genre: 'Action,Adventure,Sci-Fi',
    director: 'Anthony Russo, Joe Russo',
    cast: ['Robert Downey Jr.', 'Chris Evans', 'Scarlett Johansson'],
    description: 'After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos actions and restore balance.',
    duration: 181,
    releaseDate: nextTwoMonths,
    endDate: new Date(today.getTime() + 9 * 30 * 24 * 60 * 60 * 1000)
  },
  {
    title: 'Spider-Man: No Way Home',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20poster%20spider-man%20no%20way%20home%20multiverse%20hero&image_size=portrait_4_3',
    language: 'English',
    genre: 'Action,Adventure,Sci-Fi',
    director: 'Jon Watts',
    cast: ['Tom Holland', 'Zendaya', 'Benedict Cumberbatch'],
    description: 'Peter Parkers secret identity is revealed to the entire world. Desperate for help, Peter turns to Doctor Strange to make the world forget.',
    duration: 148,
    releaseDate: nextThreeMonths,
    endDate: new Date(today.getTime() + 12 * 30 * 24 * 60 * 60 * 1000)
  },
  {
    title: 'Top Gun: Maverick',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20poster%20top%20gun%20maverick%20fighter%20jet%20aviation&image_size=portrait_4_3',
    language: 'English',
    genre: 'Action,Drama',
    director: 'Joseph Kosinski',
    cast: ['Tom Cruise', 'Jennifer Connelly', 'Miles Teller'],
    description: 'After more than thirty years of service as one of the Navys top aviators, Pete Maverick Mitchell is where he belongs.',
    duration: 130,
    releaseDate: nextSixMonths,
    endDate: new Date(today.getTime() + 15 * 30 * 24 * 60 * 60 * 1000)
  },
  {
    title: 'Dune: Part Two',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20poster%20dune%20part%20two%20desert%20planet%20sci-fi%20epic&image_size=portrait_4_3',
    language: 'English',
    genre: 'Sci-Fi,Adventure,Action',
    director: 'Denis Villeneuve',
    cast: ['Timothee Chalamet', 'Zendaya', 'Rebecca Ferguson'],
    description: 'Paul Atreides joins forces with the Fremen and begins a revenge war against the Harkonnens.',
    duration: 166,
    releaseDate: nextMonth,
    endDate: nextSixMonths
  },
  {
    title: 'Oppenheimer',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20poster%20oppenheimer%20atomic%20bomb%20historical%20drama&image_size=portrait_4_3',
    language: 'English',
    genre: 'Biography,Drama,History',
    director: 'Christopher Nolan',
    cast: ['Cillian Murphy', 'Emily Blunt', 'Matt Damon'],
    description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
    duration: 180,
    releaseDate: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000),
    endDate: nextThreeMonths
  },
  {
    title: 'Barbie',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20poster%20barbie%20pink%20fantasy%20comedy%20doll&image_size=portrait_4_3',
    language: 'English',
    genre: 'Comedy,Fantasy,Adventure',
    director: 'Greta Gerwig',
    cast: ['Margot Robbie', 'Ryan Gosling', 'America Ferrera'],
    description: 'Barbie and Ken are having the time of their lives in the colorful and seemingly perfect world of Barbie Land.',
    duration: 114,
    releaseDate: new Date(today.getTime() - 20 * 24 * 60 * 60 * 1000),
    endDate: nextSixMonths
  },
  {
    title: 'Dunkirk',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20poster%20dunkirk%20world%20war%20two%20beach%20rescue&image_size=portrait_4_3',
    language: 'English',
    genre: 'Action,History,War',
    director: 'Christopher Nolan',
    cast: ['Fionn Whitehead', 'Tom Glynn-Carney', 'Jack Lowden'],
    description: 'Allied soldiers from Belgium, Britain, Canada, and France are surrounded by the German army and evacuated during a fierce battle in World War II.',
    duration: 106,
    releaseDate: new Date(today.getTime() - 90 * 24 * 60 * 60 * 1000),
    endDate: nextThreeMonths
  }
];

const seedCinemas = [
  {
    name: 'Cineplex Central',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20cinema%20building%20exterior%20night%20lights&image_size=landscape_16_9',
    ticketPrice: 50,
    city: 'Beijing',
    seats: 8,
    seatsAvailable: 64
  },
  {
    name: 'Starlight Cinema',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20cinema%20theater%20red%20seats%20premium&image_size=landscape_16_9',
    ticketPrice: 80,
    city: 'Shanghai',
    seats: 10,
    seatsAvailable: 100
  },
  {
    name: 'Golden Screen',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cinema%20movie%20theater%20golden%20entrance%20elegant&image_size=landscape_16_9',
    ticketPrice: 60,
    city: 'Guangzhou',
    seats: 8,
    seatsAvailable: 64
  },
  {
    name: 'Dream Theater',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dreamy%20cinema%20futuristic%20design%20blue%20lights&image_size=landscape_16_9',
    ticketPrice: 70,
    city: 'Shenzhen',
    seats: 9,
    seatsAvailable: 81
  },
  {
    name: 'Majestic Cinema',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=majestic%20cinema%20classic%20architecture%20grand%20entrance&image_size=landscape_16_9',
    ticketPrice: 90,
    city: 'Hangzhou',
    seats: 12,
    seatsAvailable: 144
  },
  {
    name: 'City Lights',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=city%20cinema%20modern%20urban%20skyline%20night&image_size=landscape_16_9',
    ticketPrice: 55,
    city: 'Chengdu',
    seats: 7,
    seatsAvailable: 49
  }
];

const seedData = async () => {
  try {
    await Movie.deleteMany({});
    await Cinema.deleteMany({});
    await Showtime.deleteMany({});
    await User.deleteMany({});

    const movies = await Movie.insertMany(seedMovies);
    const cinemas = await Cinema.insertMany(seedCinemas);
    
    const hashedPasswordAdmin = await bcrypt.hash('admin123', 8);
    const hashedPasswordGuest = await bcrypt.hash('guest123', 8);
    
    const seedUsers = [
      {
        name: 'Admin User',
        username: 'admin',
        email: 'admin@cinema.com',
        password: hashedPasswordAdmin,
        role: 'superadmin',
        phone: '13800138000'
      },
      {
        name: 'Guest User',
        username: 'guest',
        email: 'guest@cinema.com',
        password: hashedPasswordGuest,
        role: 'guest',
        phone: '13900139000'
      },
      {
        name: 'John Doe',
        username: 'john',
        email: 'john@cinema.com',
        password: await bcrypt.hash('john123', 8),
        role: 'guest',
        phone: '13700137000'
      },
      {
        name: 'Jane Smith',
        username: 'jane',
        email: 'jane@cinema.com',
        password: await bcrypt.hash('jane123', 8),
        role: 'guest',
        phone: '13600136000'
      }
    ];
    
    const users = await User.insertMany(seedUsers);

    const showtimes = [];
    
    movies.slice(0, 6).forEach(movie => {
      cinemas.forEach(cinema => {
        for (let i = 0; i < 7; i++) {
          const date = new Date(today);
          date.setDate(date.getDate() + i);
          ['10:00', '13:00', '15:30', '18:00', '20:30', '22:30'].forEach(time => {
            showtimes.push({
              startAt: time,
              startDate: date,
              endDate: new Date(date.getTime() + movie.duration * 60000),
              movieId: movie._id,
              cinemaId: cinema._id
            });
          });
        }
      });
    });

    await Showtime.insertMany(showtimes);

    console.log('Data seeded successfully!');
    console.log(`Movies: ${movies.length}`);
    console.log(`Cinemas: ${cinemas.length}`);
    console.log(`Showtimes: ${showtimes.length}`);
    console.log(`Users: ${users.length}`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();