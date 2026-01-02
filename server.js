const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Movie database with mood/genre mapping
const movieDatabase = {
  happy: {
    comedy: [
      { title: "The Grand Budapest Hotel", year: 2014, rating: 8.1, description: "A whimsical comedy about a legendary concierge" },
      { title: "Paddington 2", year: 2017, rating: 8.0, description: "A charming adventure with a beloved bear" },
      { title: "Hunt for the Wilderpeople", year: 2016, rating: 7.9, description: "A heartwarming buddy comedy" },
      { title: "Knives Out", year: 2019, rating: 8.2, description: "A clever mystery filled with humor" },
      { title: "The Lego Movie", year: 2014, rating: 7.7, description: "A creative and fun animated adventure" }
    ],
    family: [
      { title: "Coco", year: 2017, rating: 8.4, description: "A beautiful story about family and culture" },
      { title: "Spirited Away", year: 2001, rating: 8.6, description: "A magical animated masterpiece" },
      { title: "Moana", year: 2016, rating: 7.6, description: "An adventurous animated journey" },
      { title: "Raya and the Last Dragon", year: 2021, rating: 7.5, description: "Epic animated fantasy adventure" },
      { title: "How to Train Your Dragon", year: 2010, rating: 8.0, description: "A heartwarming adventure with dragons" }
    ],
    animation: [
      { title: "Your Name", year: 2016, rating: 8.4, description: "A touching anime romance" },
      { title: "A Silent Voice", year: 2016, rating: 8.2, description: "An emotional coming-of-age story" },
      { title: "The Boy and the Heron", year: 2023, rating: 8.0, description: "A stunning animated fantasy" },
      { title: "Weathering with You", year: 2019, rating: 7.5, description: "A beautiful animated romance" },
      { title: "Castle in the Sky", year: 1986, rating: 8.2, description: "A classic adventure anime" }
    ]
  },
  sad: {
    drama: [
      { title: "The Shawshank Redemption", year: 1994, rating: 9.3, description: "A masterpiece about hope and redemption" },
      { title: "Forrest Gump", year: 1994, rating: 8.8, description: "An inspiring life journey" },
      { title: "The Pursuit of Happyness", year: 2006, rating: 8.0, description: "A powerful true story of perseverance" },
      { title: "Life is Beautiful", year: 1997, rating: 8.6, description: "A deeply moving film about humanity" },
      { title: "About Time", year: 2013, rating: 7.8, description: "A poignant story about family and love" }
    ],
    thriller: [
      { title: "The Shawshank Redemption", year: 1994, rating: 9.3, description: "A gripping tale of escape and hope" },
      { title: "Se7en", year: 1995, rating: 8.6, description: "A dark and intense thriller" },
      { title: "The Silence of the Lambs", year: 1991, rating: 8.6, description: "A psychological masterpiece" },
      { title: "Prisoners", year: 2013, rating: 8.2, description: "An intense mystery thriller" },
      { title: "Mystic River", year: 2003, rating: 8.2, description: "A haunting crime drama" }
    ],
    animation: [
      { title: "Grave of the Fireflies", year: 1988, rating: 8.5, description: "A heartbreaking war story" },
      { title: "A Silent Voice", year: 2016, rating: 8.2, description: "An emotional coming-of-age story" },
      { title: "The Girl Who Leapt Through Time", year: 2006, rating: 7.6, description: "A bittersweet anime about time" },
      { title: "5 Centimeters per Second", year: 2007, rating: 7.6, description: "A melancholic romance" },
      { title: "Tokyo Godfathers", year: 2003, rating: 7.8, description: "A touching story of redemption" }
    ]
  },
  excited: {
    action: [
      { title: "Mad Max: Fury Road", year: 2015, rating: 8.1, description: "Non-stop adrenaline-pumping action" },
      { title: "John Wick", year: 2014, rating: 7.4, description: "A stylish and explosive action film" },
      { title: "Atomic Blonde", year: 2017, rating: 6.7, description: "High-octane spy thriller with amazing fight scenes" },
      { title: "Mission: Impossible - Fallout", year: 2018, rating: 7.7, description: "Epic action sequences and thrills" },
      { title: "The Dark Knight", year: 2008, rating: 9.0, description: "A legendary superhero action film" }
    ],
    scifi: [
      { title: "Inception", year: 2010, rating: 8.8, description: "Mind-bending sci-fi thriller" },
      { title: "Interstellar", year: 2014, rating: 8.6, description: "Epic space exploration adventure" },
      { title: "Blade Runner 2049", year: 2017, rating: 8.0, description: "Visually stunning sci-fi masterpiece" },
      { title: "Dune", year: 2021, rating: 8.0, description: "Epic sci-fi adventure" },
      { title: "The Matrix", year: 1999, rating: 8.7, description: "A revolutionary sci-fi action film" }
    ],
    adventure: [
      { title: "Raiders of the Lost Ark", year: 1981, rating: 8.4, description: "A classic adventure masterpiece" },
      { title: "The Lord of the Rings: Fellowship", year: 2001, rating: 8.8, description: "Epic fantasy adventure" },
      { title: "Pirates of the Caribbean", year: 2003, rating: 8.1, description: "A swashbuckling adventure" },
      { title: "Jungle Cruise", year: 2021, rating: 6.5, description: "A fun action-adventure romp" },
      { title: "Uncharted", year: 2022, rating: 6.3, description: "A treasure-hunting action adventure" }
    ]
  },
  thoughtful: {
    drama: [
      { title: "Parasite", year: 2019, rating: 8.5, description: "A brilliant social commentary thriller" },
      { title: "Moonlight", year: 2016, rating: 7.4, description: "A poetic coming-of-age drama" },
      { title: "Arrival", year: 2016, rating: 7.9, description: "A thoughtful sci-fi drama" },
      { title: "The Social Dilemma", year: 2020, rating: 7.3, description: "A thought-provoking documentary" },
      { title: "Manchester by the Sea", year: 2016, rating: 7.7, description: "A quiet, introspective drama" }
    ],
    scifi: [
      { title: "Arrival", year: 2016, rating: 7.9, description: "A philosophical sci-fi masterpiece" },
      { title: "Primer", year: 2004, rating: 6.8, description: "An intellectually demanding time-travel film" },
      { title: "2001: A Space Odyssey", year: 1968, rating: 8.3, description: "A philosophical space exploration epic" },
      { title: "Annihilation", year: 2018, rating: 6.9, description: "A mysterious and cerebral sci-fi thriller" },
      { title: "Coherence", year: 2013, rating: 7.8, description: "A mind-bending sci-fi thriller" }
    ],
    documentary: [
      { title: "Free Solo", year: 2018, rating: 8.2, description: "A gripping climbing documentary" },
      { title: "My Octopus Teacher", year: 2020, rating: 8.4, description: "A meditative nature documentary" },
      { title: "Planet Earth", year: 2016, rating: 9.4, description: "A stunning nature series" },
      { title: "The Social Dilemma", year: 2020, rating: 7.3, description: "A critical tech documentary" },
      { title: "Won't You Be My Neighbor?", year: 2018, rating: 8.7, description: "An inspiring biography documentary" }
    ]
  },
  relaxed: {
    comedy: [
      { title: "Groundhog Day", year: 1993, rating: 8.0, description: "A clever and funny classic" },
      { title: "The Princess Bride", year: 1987, rating: 8.3, description: "A whimsical fairy tale comedy" },
      { title: "Amélie", year: 2001, rating: 8.4, description: "A charming French romantic comedy" },
      { title: "Ferris Bueller's Day Off", year: 1986, rating: 7.8, description: "A fun 80s comedy classic" },
      { title: "Juno", year: 2007, rating: 7.6, description: "A witty indie comedy" }
    ],
    scifi: [
      { title: "Back to the Future", year: 1985, rating: 8.5, description: "A fun time-travel adventure" },
      { title: "E.T.", year: 1982, rating: 7.8, description: "A heartwarming sci-fi classic" },
      { title: "Galaxy Quest", year: 1999, rating: 7.3, description: "A fun and quirky space comedy" },
      { title: "The Martian", year: 2015, rating: 8.0, description: "An uplifting survival story on Mars" },
      { title: "Lilo & Stitch", year: 2002, rating: 7.3, description: "A fun sci-fi animated adventure" }
    ],
    animation: [
      { title: "Totoro", year: 1988, rating: 8.2, description: "A peaceful and magical film" },
      { title: "Kiki's Delivery Service", year: 1989, rating: 7.8, description: "A charming coming-of-age story" },
      { title: "The Wind Rises", year: 2013, rating: 7.8, description: "A beautiful and contemplative film" },
      { title: "Ponyo", year: 2008, rating: 7.3, description: "A whimsical underwater adventure" },
      { title: "Howl's Moving Castle", year: 2004, rating: 8.2, description: "A magical romance adventure" }
    ]
  },
  scared: {
    horror: [
      { title: "The Shining", year: 1980, rating: 8.4, description: "A psychological horror masterpiece" },
      { title: "Hereditary", year: 2018, rating: 7.6, description: "A terrifying and deeply unsettling film" },
      { title: "A Quiet Place", year: 2018, rating: 7.5, description: "A tense and innovative horror thriller" },
      { title: "The Ring", year: 2002, rating: 7.1, description: "A creepy supernatural horror" },
      { title: "Get Out", year: 2017, rating: 7.7, description: "A brilliant social horror thriller" }
    ],
    thriller: [
      { title: "Parasite", year: 2019, rating: 8.5, description: "A brilliant thriller with horror elements" },
      { title: "The Sixth Sense", year: 1999, rating: 8.2, description: "A shocking supernatural thriller" },
      { title: "Gone Girl", year: 2014, rating: 8.1, description: "A dark psychological thriller" },
      { title: "Insidious", year: 2010, rating: 6.8, description: "A creepy supernatural thriller" },
      { title: "Sinister", year: 2012, rating: 6.8, description: "A deeply disturbing horror thriller" }
    ],
    scifi: [
      { title: "Alien", year: 1979, rating: 8.5, description: "A sci-fi horror masterpiece" },
      { title: "The Thing", year: 1982, rating: 8.1, description: "A paranoid sci-fi horror thriller" },
      { title: "Event Horizon", year: 1997, rating: 6.6, description: "A terrifying space horror film" },
      { title: "Annihilation", year: 2018, rating: 6.9, description: "A mysterious sci-fi horror thriller" },
      { title: "Upgrade", year: 2018, rating: 7.4, description: "A dark sci-fi thriller" }
    ]
  }
};

// API route to get recommendations
app.post('/api/recommend', (req, res) => {
  const { mood, genre } = req.body;

  if (!mood || !genre) {
    return res.status(400).json({ error: 'Mood and genre are required' });
  }

  const moodLower = mood.toLowerCase();
  const genreLower = genre.toLowerCase();

  if (!movieDatabase[moodLower]) {
    return res.status(400).json({ error: 'Invalid mood' });
  }

  if (!movieDatabase[moodLower][genreLower]) {
    return res.status(400).json({ error: 'Invalid genre for this mood' });
  }

  const movies = movieDatabase[moodLower][genreLower];
  const randomMovie = movies[Math.floor(Math.random() * movies.length)];

  res.json({
    movie: randomMovie,
    mood: mood,
    genre: genre
  });
});

// Get available moods and genres
app.get('/api/moods', (req, res) => {
  res.json({
    moods: Object.keys(movieDatabase),
    genres: Object.keys(movieDatabase).reduce((acc, mood) => {
      acc[mood] = Object.keys(movieDatabase[mood]);
      return acc;
    }, {})
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🎬 Movie Recommender running on http://localhost:${PORT}`);
});
