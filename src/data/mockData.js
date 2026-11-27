export const PROFILES = [
  { id: 'p1', name: 'Profile 1', avatarColor: '#4A90E2', icon: '👤' },
  { id: 'p2', name: 'Profile 2', avatarColor: '#50E3C2', icon: '🦊' },
  { id: 'p3', name: 'Profile 3', avatarColor: '#B8E986', icon: '🚀' },
  { id: 'kids', name: 'Kids', avatarColor: '#F5A623', icon: '🧸', isKids: true },
];

export const FEATURED_SHOW = {
  id: 'featured-1',
  title: 'Featured Title',
  category: 'Drama',
  year: '2026',
  rating: '16+',
  seasons: '3 Seasons',
  badge: 'HD',
  synopsis:
    'Short description of the featured show goes here. Two or three lines of synopsis text describing the high-stakes narrative, unexpected revelations, and compelling character journeys across all seasons.',
  cast: 'Actor One, Actor Two, Actor Three',
  genres: 'Drama, Thriller',
  tags: 'Gripping, Dark',
  backdropText: 'Hero billboard image',
  episodes: [
    {
      id: 'ep-1',
      number: 1,
      title: 'Episode title 1',
      description: 'One-line episode description introducing the mystery and core tension.',
      duration: '45m',
    },
    {
      id: 'ep-2',
      number: 2,
      title: 'Episode title 2',
      description: 'One-line episode description where consequences begin to unfold rapidly.',
      duration: '48m',
    },
    {
      id: 'ep-3',
      number: 3,
      title: 'Episode title 3',
      description: 'One-line episode description leading into the dramatic mid-season climax.',
      duration: '52m',
    },
  ],
};

export const MOVIE_ROWS = [
  {
    id: 'row-trending',
    title: 'Trending Now',
    movies: [
      { id: 'm1', title: 'Midnight Horizon', rating: '16+', year: '2026', duration: '2h 14m', progress: 0 },
      { id: 'm2', title: 'The Silent Grid', rating: '18+', year: '2025', duration: '1h 58m', progress: 0 },
      { id: 'm3', title: 'Chronicles of Echo', rating: '13+', year: '2026', duration: '4 Seasons', progress: 0 },
      { id: 'm4', title: 'Neon Shadows', rating: '16+', year: '2024', duration: '2h 05m', progress: 0 },
      { id: 'm5', title: 'Apex Protocol', rating: '16+', year: '2026', duration: '1 Season', progress: 0 },
      { id: 'm6', title: 'Velvet Sky', rating: '13+', year: '2025', duration: '1h 45m', progress: 0 },
    ],
  },
  {
    id: 'row-continue',
    title: 'Continue Watching',
    movies: [
      { id: 'm7', title: 'Cipher City', rating: '16+', year: '2026', duration: 'S1:E4', progress: 72 },
      { id: 'm8', title: 'Subzero Mission', rating: '13+', year: '2025', duration: '42m left', progress: 55 },
      { id: 'm9', title: 'Solar Drift', rating: '16+', year: '2026', duration: '18m left', progress: 85 },
      { id: 'm10', title: 'The Last Outpost', rating: '18+', year: '2025', duration: 'S2:E1', progress: 30 },
      { id: 'm11', title: 'Beyond Gravity', rating: '13+', year: '2026', duration: '1h 10m left', progress: 40 },
      { id: 'm12', title: 'Rogue Odyssey', rating: '16+', year: '2025', duration: '25m left', progress: 90 },
    ],
  },
  {
    id: 'row-because',
    title: 'Because You Watched…',
    movies: [
      { id: 'm13', title: 'Dark Matter Run', rating: '16+', year: '2025', duration: '2h 20m', progress: 0 },
      { id: 'm14', title: 'Signal Decay', rating: '18+', year: '2026', duration: '1h 50m', progress: 0 },
      { id: 'm15', title: 'Orion Rising', rating: '13+', year: '2024', duration: '2 Seasons', progress: 0 },
      { id: 'm16', title: 'Fractured Reality', rating: '16+', year: '2026', duration: '1h 42m', progress: 0 },
      { id: 'm17', title: 'Static Whisper', rating: '16+', year: '2025', duration: '3 Seasons', progress: 0 },
      { id: 'm18', title: 'Abyssal Point', rating: '18+', year: '2026', duration: '2h 08m', progress: 0 },
    ],
  },
];
