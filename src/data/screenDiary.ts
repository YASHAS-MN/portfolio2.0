// Personal selection. Genres are editorial browsing groups, not exclusive classifications.
// For long-running series, listed directors are representative, not exhaustive.
// Recent releases checked against Universal, release reporting for Ramayana and August 2026 Toxic reviews.
export type DiaryGenre = "Crime & heist" | "Psychological & mystery" | "Science fiction" | "Action & epic" | "Drama & history" | "Comedy & romance" | "Anime & adventure" | "Horror & supernatural";
export interface DiaryEntry {
  id: string;
  title: string;
  year: string;
  format: "Film" | "Series" | "Anime";
  directors: string[];
  genre: DiaryGenre;
  tags: string[];
  note?: string;
  favourite?: string;
}
export const genres: DiaryGenre[] = ["Crime & heist","Psychological & mystery","Science fiction","Action & epic","Drama & history","Comedy & romance","Anime & adventure","Horror & supernatural"];
export const entries: DiaryEntry[] = [
  {
    "id": "money-heist",
    "title": "Money Heist",
    "year": "2017–2021",
    "format": "Series",
    "directors": [
      "Jesús Colmenar",
      "Alex Rodrigo"
    ],
    "genre": "Crime & heist",
    "tags": [
      "Crime",
      "Heist",
      "Thriller"
    ],
    "note": "Created by Álex Pina · multiple directors"
  },
  {
    "id": "asur",
    "title": "Asur",
    "year": "2020–2023",
    "format": "Series",
    "directors": [
      "Oni Sen"
    ],
    "genre": "Psychological & mystery",
    "tags": [
      "Crime",
      "Psychological thriller",
      "Mystery"
    ],
    "note": "Seasons 1 & 2"
  },
  {
    "id": "himym",
    "title": "How I Met Your Mother",
    "year": "2005–2014",
    "format": "Series",
    "directors": [
      "Pamela Fryman"
    ],
    "genre": "Comedy & romance",
    "tags": [
      "Sitcom",
      "Romance",
      "Comedy"
    ],
    "note": "Created by Carter Bays & Craig Thomas · principal director listed"
  },
  {
    "id": "one-piece",
    "title": "One Piece",
    "year": "1999–",
    "format": "Anime",
    "directors": [
      "Kōnosuke Uda"
    ],
    "genre": "Anime & adventure",
    "tags": [
      "Action",
      "Adventure",
      "Fantasy"
    ],
    "note": "Original anime · manga by Eiichiro Oda · multiple series directors",
    "favourite": "Top favourite"
  },
  {
    "id": "naruto",
    "title": "Naruto",
    "year": "2002–2007",
    "format": "Anime",
    "directors": [
      "Hayato Date"
    ],
    "genre": "Anime & adventure",
    "tags": [
      "Action",
      "Adventure",
      "Fantasy"
    ],
    "note": "Manga by Masashi Kishimoto"
  },
  {
    "id": "death-note",
    "title": "Death Note",
    "year": "2006–2007",
    "format": "Anime",
    "directors": [
      "Tetsurō Araki"
    ],
    "genre": "Anime & adventure",
    "tags": [
      "Psychological thriller",
      "Mystery",
      "Supernatural"
    ]
  },
  {
    "id": "farzi",
    "title": "Farzi",
    "year": "2023",
    "format": "Series",
    "directors": [
      "Raj & DK"
    ],
    "genre": "Crime & heist",
    "tags": [
      "Crime",
      "Thriller",
      "Black comedy"
    ]
  },
  {
    "id": "memento",
    "title": "Memento",
    "year": "2000",
    "format": "Film",
    "directors": [
      "Christopher Nolan"
    ],
    "genre": "Psychological & mystery",
    "tags": [
      "Mystery",
      "Psychological thriller",
      "Neo-noir"
    ]
  },
  {
    "id": "insomnia",
    "title": "Insomnia",
    "year": "2002",
    "format": "Film",
    "directors": [
      "Christopher Nolan"
    ],
    "genre": "Psychological & mystery",
    "tags": [
      "Crime",
      "Mystery",
      "Thriller"
    ]
  },
  {
    "id": "batman-begins",
    "title": "Batman Begins",
    "year": "2005",
    "format": "Film",
    "directors": [
      "Christopher Nolan"
    ],
    "genre": "Action & epic",
    "tags": [
      "Superhero",
      "Action",
      "Crime"
    ]
  },
  {
    "id": "prestige",
    "title": "The Prestige",
    "year": "2006",
    "format": "Film",
    "directors": [
      "Christopher Nolan"
    ],
    "genre": "Psychological & mystery",
    "tags": [
      "Mystery",
      "Drama",
      "Thriller"
    ]
  },
  {
    "id": "dark-knight",
    "title": "The Dark Knight",
    "year": "2008",
    "format": "Film",
    "directors": [
      "Christopher Nolan"
    ],
    "genre": "Action & epic",
    "tags": [
      "Superhero",
      "Crime",
      "Action"
    ]
  },
  {
    "id": "inception",
    "title": "Inception",
    "year": "2010",
    "format": "Film",
    "directors": [
      "Christopher Nolan"
    ],
    "genre": "Science fiction",
    "tags": [
      "Science fiction",
      "Heist",
      "Action"
    ]
  },
  {
    "id": "interstellar",
    "title": "Interstellar",
    "year": "2014",
    "format": "Film",
    "directors": [
      "Christopher Nolan"
    ],
    "genre": "Science fiction",
    "tags": [
      "Science fiction",
      "Adventure",
      "Drama"
    ]
  },
  {
    "id": "oppenheimer",
    "title": "Oppenheimer",
    "year": "2023",
    "format": "Film",
    "directors": [
      "Christopher Nolan"
    ],
    "genre": "Drama & history",
    "tags": [
      "Biography",
      "Historical drama"
    ]
  },
  {
    "id": "odyssey",
    "title": "The Odyssey",
    "year": "2026",
    "format": "Film",
    "directors": [
      "Christopher Nolan"
    ],
    "genre": "Action & epic",
    "tags": [
      "Mythology",
      "Adventure",
      "Action"
    ]
  },
  {
    "id": "pulp-fiction",
    "title": "Pulp Fiction",
    "year": "1994",
    "format": "Film",
    "directors": [
      "Quentin Tarantino"
    ],
    "genre": "Crime & heist",
    "tags": [
      "Crime",
      "Drama",
      "Neo-noir"
    ],
    "favourite": "One of my all-time favourites"
  },
  {
    "id": "inglourious-basterds",
    "title": "Inglourious Basterds",
    "year": "2009",
    "format": "Film",
    "directors": [
      "Quentin Tarantino"
    ],
    "genre": "Drama & history",
    "tags": [
      "War",
      "Alternate history",
      "Drama"
    ]
  },
  {
    "id": "django",
    "title": "Django Unchained",
    "year": "2012",
    "format": "Film",
    "directors": [
      "Quentin Tarantino"
    ],
    "genre": "Action & epic",
    "tags": [
      "Western",
      "Drama",
      "Action"
    ]
  },
  {
    "id": "hollywood",
    "title": "Once Upon a Time in Hollywood",
    "year": "2019",
    "format": "Film",
    "directors": [
      "Quentin Tarantino"
    ],
    "genre": "Drama & history",
    "tags": [
      "Comedy-drama",
      "Period",
      "Alternate history"
    ]
  },
  {
    "id": "se7en",
    "title": "Se7en",
    "year": "1995",
    "format": "Film",
    "directors": [
      "David Fincher"
    ],
    "genre": "Crime & heist",
    "tags": [
      "Crime",
      "Mystery",
      "Thriller"
    ]
  },
  {
    "id": "gone-girl",
    "title": "Gone Girl",
    "year": "2014",
    "format": "Film",
    "directors": [
      "David Fincher"
    ],
    "genre": "Psychological & mystery",
    "tags": [
      "Psychological thriller",
      "Mystery"
    ],
    "favourite": "Brilliant"
  },
  {
    "id": "fight-club",
    "title": "Fight Club",
    "year": "1999",
    "format": "Film",
    "directors": [
      "David Fincher"
    ],
    "genre": "Psychological & mystery",
    "tags": [
      "Psychological drama",
      "Satire"
    ]
  },
  {
    "id": "social-network",
    "title": "The Social Network",
    "year": "2010",
    "format": "Film",
    "directors": [
      "David Fincher"
    ],
    "genre": "Drama & history",
    "tags": [
      "Biography",
      "Drama"
    ]
  },
  {
    "id": "mulholland",
    "title": "Mulholland Drive",
    "year": "2001",
    "format": "Film",
    "directors": [
      "David Lynch"
    ],
    "genre": "Psychological & mystery",
    "tags": [
      "Surrealism",
      "Mystery",
      "Neo-noir"
    ]
  },
  {
    "id": "blue-velvet",
    "title": "Blue Velvet",
    "year": "1986",
    "format": "Film",
    "directors": [
      "David Lynch"
    ],
    "genre": "Psychological & mystery",
    "tags": [
      "Mystery",
      "Neo-noir",
      "Thriller"
    ]
  },
  {
    "id": "clockwork",
    "title": "A Clockwork Orange",
    "year": "1971",
    "format": "Film",
    "directors": [
      "Stanley Kubrick"
    ],
    "genre": "Science fiction",
    "tags": [
      "Dystopian",
      "Crime",
      "Satire"
    ]
  },
  {
    "id": "shining",
    "title": "The Shining",
    "year": "1980",
    "format": "Film",
    "directors": [
      "Stanley Kubrick"
    ],
    "genre": "Horror & supernatural",
    "tags": [
      "Psychological horror",
      "Supernatural"
    ]
  },
  {
    "id": "a",
    "title": "A",
    "year": "1998",
    "format": "Film",
    "directors": [
      "Upendra"
    ],
    "genre": "Psychological & mystery",
    "tags": [
      "Psychological drama",
      "Romance"
    ]
  },
  {
    "id": "upendra",
    "title": "Upendra",
    "year": "1999",
    "format": "Film",
    "directors": [
      "Upendra"
    ],
    "genre": "Psychological & mystery",
    "tags": [
      "Psychological drama",
      "Satire"
    ]
  },
  {
    "id": "ui",
    "title": "UI",
    "year": "2024",
    "format": "Film",
    "directors": [
      "Upendra"
    ],
    "genre": "Science fiction",
    "tags": [
      "Dystopian",
      "Satire",
      "Science fiction"
    ]
  },
  {
    "id": "super",
    "title": "Super",
    "year": "2010",
    "format": "Film",
    "directors": [
      "Upendra"
    ],
    "genre": "Drama & history",
    "tags": [
      "Political satire",
      "Drama"
    ]
  },
  {
    "id": "ramayana",
    "title": "Ramayana: Rise of a Legend",
    "year": "2026",
    "format": "Film",
    "directors": [
      "Nitesh Tiwari"
    ],
    "genre": "Action & epic",
    "tags": [
      "Mythology",
      "Epic",
      "Adventure"
    ]
  },
  {
    "id": "yjhd",
    "title": "Yeh Jawaani Hai Deewani",
    "year": "2013",
    "format": "Film",
    "directors": [
      "Ayan Mukerji"
    ],
    "genre": "Comedy & romance",
    "tags": [
      "Romance",
      "Coming-of-age",
      "Comedy-drama"
    ]
  },
  {
    "id": "chennai",
    "title": "Chennai Express",
    "year": "2013",
    "format": "Film",
    "directors": [
      "Rohit Shetty"
    ],
    "genre": "Comedy & romance",
    "tags": [
      "Action",
      "Romantic comedy"
    ]
  },
  {
    "id": "toxic",
    "title": "Toxic: A Fairy Tale for Grown-Ups",
    "year": "2026",
    "format": "Film",
    "directors": [
      "Geetu Mohandas"
    ],
    "genre": "Crime & heist",
    "tags": [
      "Gangster",
      "Action",
      "Drama"
    ]
  },
  {
    "id": "kgf1",
    "title": "K.G.F: Chapter 1",
    "year": "2018",
    "format": "Film",
    "directors": [
      "Prashanth Neel"
    ],
    "genre": "Action & epic",
    "tags": [
      "Action",
      "Crime",
      "Period"
    ]
  },
  {
    "id": "kgf2",
    "title": "K.G.F: Chapter 2",
    "year": "2022",
    "format": "Film",
    "directors": [
      "Prashanth Neel"
    ],
    "genre": "Action & epic",
    "tags": [
      "Action",
      "Crime",
      "Period"
    ]
  },
  {
    "id": "baahubali1",
    "title": "Baahubali: The Beginning",
    "year": "2015",
    "format": "Film",
    "directors": [
      "S. S. Rajamouli"
    ],
    "genre": "Action & epic",
    "tags": [
      "Epic",
      "Fantasy",
      "Action"
    ]
  },
  {
    "id": "baahubali2",
    "title": "Baahubali: The Conclusion",
    "year": "2017",
    "format": "Film",
    "directors": [
      "S. S. Rajamouli"
    ],
    "genre": "Action & epic",
    "tags": [
      "Epic",
      "Fantasy",
      "Action"
    ]
  },
  {
    "id": "vada-chennai",
    "title": "Vada Chennai",
    "year": "2018",
    "format": "Film",
    "directors": [
      "Vetrimaaran"
    ],
    "genre": "Crime & heist",
    "tags": [
      "Gangster",
      "Crime",
      "Drama"
    ]
  },
  {
    "id": "maharaja",
    "title": "Maharaja",
    "year": "2024",
    "format": "Film",
    "directors": [
      "Nithilan Saminathan"
    ],
    "genre": "Crime & heist",
    "tags": [
      "Crime",
      "Thriller",
      "Drama"
    ]
  },
  {
    "id": "prahlada",
    "title": "Bhakta Prahlada",
    "year": "1983",
    "format": "Film",
    "directors": [
      "Vijay"
    ],
    "genre": "Action & epic",
    "tags": [
      "Mythology",
      "Devotional",
      "Drama"
    ],
    "note": "Kannada film (1983)"
  },
  {
    "id": "ulidavaru",
    "title": "Ulidavaru Kandanthe",
    "year": "2014",
    "format": "Film",
    "directors": [
      "Rakshit Shetty"
    ],
    "genre": "Crime & heist",
    "tags": [
      "Crime",
      "Anthology",
      "Drama"
    ]
  },
  {
    "id": "charlie",
    "title": "777 Charlie",
    "year": "2022",
    "format": "Film",
    "directors": [
      "Kiranraj K"
    ],
    "genre": "Drama & history",
    "tags": [
      "Adventure",
      "Comedy-drama"
    ]
  },
  {
    "id": "kirik",
    "title": "Kirik Party",
    "year": "2016",
    "format": "Film",
    "directors": [
      "Rishab Shetty"
    ],
    "genre": "Comedy & romance",
    "tags": [
      "Coming-of-age",
      "Comedy-drama"
    ]
  },
  {
    "id": "chhichhore",
    "title": "Chhichhore",
    "year": "2019",
    "format": "Film",
    "directors": [
      "Nitesh Tiwari"
    ],
    "genre": "Comedy & romance",
    "tags": [
      "Coming-of-age",
      "Comedy-drama"
    ]
  },
  {
    "id": "bramayugam",
    "title": "Bramayugam",
    "year": "2024",
    "format": "Film",
    "directors": [
      "Rahul Sadasivan"
    ],
    "genre": "Horror & supernatural",
    "tags": [
      "Folk horror",
      "Psychological",
      "Period"
    ]
  },
  {
    "id": "robot",
    "title": "Robot (Enthiran)",
    "year": "2010",
    "format": "Film",
    "directors": [
      "S. Shankar"
    ],
    "genre": "Science fiction",
    "tags": [
      "Science fiction",
      "Action"
    ]
  },
  {
    "id": "raone",
    "title": "Ra.One",
    "year": "2011",
    "format": "Film",
    "directors": [
      "Anubhav Sinha"
    ],
    "genre": "Science fiction",
    "tags": [
      "Science fiction",
      "Superhero",
      "Action"
    ]
  },
  {
    "id": "happy-new-year",
    "title": "Happy New Year",
    "year": "2014",
    "format": "Film",
    "directors": [
      "Farah Khan"
    ],
    "genre": "Crime & heist",
    "tags": [
      "Heist",
      "Comedy",
      "Action"
    ]
  },
  {
    "id": "12-angry-men",
    "title": "12 Angry Men",
    "year": "1957",
    "format": "Film",
    "directors": [
      "Sidney Lumet"
    ],
    "genre": "Drama & history",
    "tags": [
      "Courtroom",
      "Drama"
    ]
  },
  {
    "id": "donnie-darko",
    "title": "Donnie Darko",
    "year": "2001",
    "format": "Film",
    "directors": [
      "Richard Kelly"
    ],
    "genre": "Psychological & mystery",
    "tags": [
      "Science fiction",
      "Psychological thriller",
      "Mystery"
    ]
  },
  {
    "id": "titanic",
    "title": "Titanic",
    "year": "1997",
    "format": "Film",
    "directors": [
      "James Cameron"
    ],
    "genre": "Comedy & romance",
    "tags": [
      "Romance",
      "Historical drama",
      "Disaster"
    ]
  },
  {
    "id": "avatar",
    "title": "Avatar",
    "year": "2009",
    "format": "Film",
    "directors": [
      "James Cameron"
    ],
    "genre": "Science fiction",
    "tags": [
      "Science fiction",
      "Adventure",
      "Action"
    ]
  }
];
export const directors = [...new Set(entries.flatMap(entry => entry.directors))].sort((a,b) => a.localeCompare(b));
