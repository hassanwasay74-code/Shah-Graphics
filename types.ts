
export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  date: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface SiteConfig {
  heroHeadline: string;
  heroSubheadline: string;
  contactEmail: string;
  instagramHandle: string;
  whatsappNumber: string;
}

export interface SiteContent {
  projects: Project[];
  categories: Category[];
  siteConfig: SiteConfig;
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'thumbnails', name: 'Thumbnails' },
  { id: 'logos', name: 'Logos' },
  { id: 'posters', name: 'Posters' },
  { id: 'social', name: 'Social Media Posts' },
];

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  heroHeadline: "We Craft *Digital Experiences* That Matter.",
  heroSubheadline: "Shah Graphics is a premium design studio specializing in brand identity, high-impact thumbnails, and professional marketing visuals.",
  contactEmail: "contact@shahgraphics.com",
  instagramHandle: "@ShahGraphics",
  whatsappNumber: "+1 234 567 890"
};

export const DEFAULT_PROJECTS: Project[] = [
  // --- LOGOS ---
  {
    id: 'l1',
    title: 'Amber Almonds',
    category: 'Logos',
    description: 'Modern organic brand identity for a premium nut and dry fruit company.',
    imageUrl: 'https://images.unsplash.com/photo-1508817628294-5a453fa0b8fb?q=80&w=1000',
    date: '2024-01-10'
  },
  {
    id: 'l2',
    title: 'Elect Power',
    category: 'Logos',
    description: 'Industrial energy logo combining mechanical gears and electrical symbols.',
    imageUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000',
    date: '2024-01-15'
  },
  {
    id: 'l3',
    title: 'Dyenix Fabrics',
    category: 'Logos',
    description: 'Minimalist geometric logo for a high-end textile and fashion brand.',
    imageUrl: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=1000',
    date: '2024-01-20'
  },
  {
    id: 'l4',
    title: 'Cash Bridge Designer',
    category: 'Logos',
    description: 'Elegant typography-led logo for a financial services boutique.',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000',
    date: '2024-01-25'
  },

  // --- THUMBNAILS ---
  {
    id: 't1',
    title: 'Andrew Tate: Does He Lied?',
    category: 'Thumbnails',
    description: 'Drama-focused commentary thumbnail with aggressive red lighting and skull elements.',
    imageUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1000',
    date: '2024-02-01'
  },
  {
    id: 't2',
    title: 'Antarctica: Human Access Prohibited',
    category: 'Thumbnails',
    description: 'Mystery niche thumbnail featuring pyramid theories and icy environments.',
    imageUrl: 'https://images.unsplash.com/photo-1473081556163-2a17de81fc97?q=80&w=1000',
    date: '2024-02-05'
  },
  {
    id: 't3',
    title: 'Finance: Watch This Amex',
    category: 'Thumbnails',
    description: 'Financial educational thumbnail featuring American Express gold and platinum cards.',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-11993439408d?q=80&w=1000',
    date: '2024-02-10'
  },
  {
    id: 't4',
    title: 'Cristiano Ronaldo: My Secret',
    category: 'Thumbnails',
    description: 'Sports analysis thumbnail with clean grids and high-impact social media assets.',
    imageUrl: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1000',
    date: '2024-02-15'
  },
  {
    id: 't5',
    title: 'Travel: Pakistan To Japan',
    category: 'Thumbnails',
    description: 'Vibrant travel vlog thumbnail with flags and cultural icons.',
    imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1000',
    date: '2024-02-20'
  },
  {
    id: 't6',
    title: '$1,000,000 Yacht Challenge',
    category: 'Thumbnails',
    description: 'Entertainment challenge thumbnail featuring luxury vehicles and high-excitement reaction.',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1000',
    date: '2024-02-25'
  },
  {
    id: 't7',
    title: 'Rich vs Poor Comparison',
    category: 'Thumbnails',
    description: 'Emotional narrative thumbnail with high-quality photo retouching.',
    imageUrl: 'https://images.unsplash.com/photo-1553481187-be93c21490a9?q=80&w=1000',
    date: '2024-03-01'
  },
  {
    id: 't8',
    title: 'Squid Game: Real Myth',
    category: 'Thumbnails',
    description: 'Pop culture theory thumbnail with iconic masks and character silhouettes.',
    imageUrl: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1000',
    date: '2024-03-05'
  },
  {
    id: 't9',
    title: 'Health: Which is Dangerous?',
    category: 'Thumbnails',
    description: 'Informational health comparison thumbnail with bold descriptive text.',
    imageUrl: 'https://images.unsplash.com/photo-1527137341206-182375836961?q=80&w=1000',
    date: '2024-03-10'
  },
  {
    id: 't10',
    title: 'Setup Transformation: Before & After',
    category: 'Thumbnails',
    description: 'Tech makeover thumbnail featuring a dual monitor gaming setup.',
    imageUrl: 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?q=80&w=1000',
    date: '2024-03-15'
  },

  // --- POSTERS ---
  {
    id: 'p1',
    title: 'Tokyo: Land of the Rising Sun',
    category: 'Posters',
    description: 'Streetwear-inspired typography poster with Japanese cityscapes.',
    imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1000',
    date: '2024-04-01'
  },
  {
    id: 'p2',
    title: 'Goku: Ultra Instinct Art',
    category: 'Posters',
    description: 'Clean vector character illustration for gaming and anime posters.',
    imageUrl: 'https://images.unsplash.com/photo-1580477667995-2b94f01c9516?q=80&w=1000',
    date: '2024-04-05'
  },
  {
    id: 'p3',
    title: 'Porsche 911 GT3 RS Poster',
    category: 'Posters',
    description: 'Sleek automotive design poster with multi-angle shots of the Porsche 911.',
    imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000',
    date: '2024-04-10'
  },
  {
    id: 'p4',
    title: 'Ford Mustang 1964 Heritage',
    category: 'Posters',
    description: 'Vintage-style automotive poster celebrating the legendary Mustang.',
    imageUrl: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?q=80&w=1000',
    date: '2024-04-15'
  },

  // --- SOCIAL MEDIA ---
  {
    id: 's1',
    title: 'Delicious Burger Weekend Promo',
    category: 'Social Media Posts',
    description: 'High-energy food promotion for Instagram stories and posts.',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000',
    date: '2024-05-01'
  },
  {
    id: 's2',
    title: 'Grilled Burger: Dark Aesthetic',
    category: 'Social Media Posts',
    description: 'Premium social media creative with focus on texture and lighting.',
    imageUrl: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=1000',
    date: '2024-05-05'
  }
];
