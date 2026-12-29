export type Facing = 'E' | 'W';

export const inr = (n: number) => n.toLocaleString('en-IN');

export interface Plan { label: string; src: string }
export interface SlabBreakdown { ground: number; first: number; second: number }
export interface Variant {
  plot: string;
  plotMetric: string;
  bua: number;
  slabs: SlabBreakdown;
  render: string;
  plans: Plan[];
}
export interface VillaType { size: number; count: number; E?: Variant; W?: Variant }

const plan = (size: number, f: 'east' | 'west', floor: 'ground' | 'first' | 'second'): Plan => ({
  label: `${floor[0].toUpperCase()}${floor.slice(1)} Floor`,
  src: `/assets/images/plans/${size}-${f}-${floor}.jpg`,
});
const render = (size: number, f: 'east' | 'west') => `/assets/images/villas/villa-${size}-${f}.jpg`;

export const TOTAL_VILLAS = 339;

export const VILLAS: VillaType[] = [
  {
    size: 267,
    count: 178,
    E: {
      plot: "60' × 40'",
      plotMetric: '18.3 × 12.2 m',
      bua: 4200,
      slabs: { ground: 1455, first: 1455, second: 1290 },
      render: render(267, 'east'),
      plans: [plan(267, 'east', 'ground'), plan(267, 'east', 'first'), plan(267, 'east', 'second')],
    },
    W: {
      plot: "60' × 40'",
      plotMetric: '18.3 × 12.2 m',
      bua: 4200,
      slabs: { ground: 1455, first: 1455, second: 1290 },
      render: render(267, 'west'),
      plans: [plan(267, 'west', 'ground'), plan(267, 'west', 'first'), plan(267, 'west', 'second')],
    },
  },
  {
    size: 300,
    count: 161,
    E: {
      plot: "67'6\" × 40'",
      plotMetric: '20.6 × 12.2 m',
      bua: 4875,
      slabs: { ground: 1681, first: 1681, second: 1513 },
      render: render(300, 'east'),
      plans: [plan(300, 'east', 'ground'), plan(300, 'east', 'first'), plan(300, 'east', 'second')],
    },
    W: {
      plot: "67'6\" × 40'",
      plotMetric: '20.6 × 12.2 m',
      bua: 4875,
      slabs: { ground: 1681, first: 1681, second: 1513 },
      render: render(300, 'west'),
      plans: [plan(300, 'west', 'ground'), plan(300, 'west', 'first'), plan(300, 'west', 'second')],
    },
  },
];

export const MATRIX: {
  facing: Facing;
  label: string;
  plot: string;
  sqyd: number;
  groundFirst: number;
  second: number;
  bua: number;
}[] = [
  { facing: 'E', label: 'East', plot: "60' × 40'", sqyd: 267, groundFirst: 1455, second: 1290, bua: 4200 },
  { facing: 'W', label: 'West', plot: "60' × 40'", sqyd: 267, groundFirst: 1455, second: 1290, bua: 4200 },
  { facing: 'E', label: 'East', plot: "67'6\" × 40'", sqyd: 300, groundFirst: 1681, second: 1513, bua: 4875 },
  { facing: 'W', label: 'West', plot: "67'6\" × 40'", sqyd: 300, groundFirst: 1681, second: 1513, bua: 4875 },
];

export const AMENITIES = [
  'Two Clubhouses', 'Over-Head Sky Bridge', 'Stepped Clubhouse & Park', 'Swimming Pool', 'Kids’ Pool',
  'Banquet Halls (2)', 'Reception & Pre-function', 'Banquet Dining', 'Café & Juice Bar', 'Grocery Store',
  'Gym', 'Yoga Room', 'Activity Room', 'Indoor Games', 'Indoor Badminton', 'Pilates & Fitness Studio',
  'Gentlemen’s Room', 'Salon & Spa', 'Lounge', 'Guest Rooms',
];

const C = (n: string) => `/assets/images/clubhouse/${n}.jpg`;
export const CLUB_SLIDES = [
  { t: 'Twin Clubhouses', src: C('clubhouse-exterior'), tag: 'Club House 1 & Stepped Club House 2', d: 'Two dedicated clubhouses—Club House 1 linked by an architectural overhead bridge across the 60’ boulevard, and Stepped Club House 2 nestled within the central landscaped green.' },
  { t: 'Swimming & kids’ pool', src: C('swimming-pool'), tag: 'Leisure & Aquatics', d: 'A resort-style lap pool with a dedicated kids’ pool and shaded sun deck.' },
  { t: 'Banquet halls', src: C('banquet-hall'), tag: 'Celebrations', d: 'Grand banquet halls with banquet dining and a pre-function lounge for family gatherings.' },
  { t: 'Reception & lounge', src: C('reception-lounge'), tag: 'Arrival', d: 'A warm, hotel-style arrival with concierge reception and plush lounge seating.' },
  { t: 'Café & juice bar', src: C('cafe-juice-bar'), tag: 'All-Day Dining', d: 'An all-day café and juice bar for slow mornings and relaxed evenings.' },
  { t: 'Grocery store', src: C('grocery-store'), tag: 'Daily Conveniences', d: 'Everyday essentials just a short stroll from your residence.' },
  { t: 'Gym', src: C('gym'), tag: 'Wellness & Fitness', d: 'A fully equipped fitness floor designed for strength and cardio training.' },
  { t: 'Yoga room', src: C('yoga-room'), tag: 'Mind & Body', d: 'A calm, sunlit studio for yoga, meditation and wellness sessions.' },
  { t: 'Indoor games', src: C('indoor-games'), tag: 'Recreation', d: 'Billiards, foosball and table games in a vibrant social lounge.' },
  { t: 'Indoor badminton', src: C('indoor-badminton'), tag: 'Indoor Sports', d: 'A professional-grade indoor badminton court inside the community.' },
  { t: 'Pilates & fitness studio', src: C('pilates-studio'), tag: 'Studio Fitness', d: 'Reformer pilates and guided group fitness in a dedicated studio.' },
  { t: 'Gentlemen’s room', src: C('gentlemens-room'), tag: 'Private Lounge', d: 'A refined retreat for conversation, cards and quiet evenings.' },
  { t: 'Salon & spa', src: C('salon'), tag: 'Grooming & Spa', d: 'Full-service salon and treatment suites for relaxation and grooming.' },
  { t: 'Guest rooms', src: C('guest-rooms'), tag: 'Hospitality', d: 'Well-appointed guest suites reserved for visiting family and friends.' },
  { t: 'Lounge', src: C('lounge'), tag: 'Social Spaces', d: 'An elegant residents’ lounge to unwind and entertain effortlessly.' },
  { t: 'Parking', src: C('basement-parking'), tag: 'Convenience', d: 'Dedicated visitor parking and seamless access across both clubhouses.' },
];

export const GALLERY = [
  { t: '300 Sq. Yds Elevation', src: render(300, 'east'), col: 2, row: 2 },
  { t: 'The Clubhouse', src: C('clubhouse-view'), col: 1, row: 1 },
  { t: '267 Sq. Yds East', src: render(267, 'east'), col: 1, row: 1 },
  { t: 'Swimming Pool', src: C('swimming-pool'), col: 1, row: 2 },
  { t: 'Banquet Hall', src: C('banquet-hall'), col: 1, row: 1 },
  { t: 'Reception', src: C('reception-lounge'), col: 1, row: 1 },
  { t: 'Clubhouse at Dusk', src: C('clubhouse-dusk'), col: 2, row: 1 },
  { t: 'Gym', src: C('gym'), col: 1, row: 1 },
  { t: 'Lounge', src: C('lounge'), col: 1, row: 1 },
  { t: '267 Sq. Yds West', src: render(267, 'west'), col: 2, row: 1 },
];

export const FAQS = [
  {
    q: 'What is Vajra Villas at Ganapur by Vajra Builders & Developers?',
    a: 'Vajra Villas is an exclusive gated community of 339 independent G+2 triplex luxury villas spread across 50+ acres by Vajra Builders & Developers at Ganapur, Hyderabad. Planned with dual grand entries, a 60-foot wide central boulevard, 40-foot internal avenues, and two dedicated clubhouses, every residence offers a private passenger elevator, home theatre, and landscaped terraces.',
  },
  {
    q: 'Where is Vajra Villas located in Hyderabad?',
    a: 'Vajra Villas is located at Ganapur (Patighanpur corridor), Hyderabad, with convenient access to Kollur, Tellapur, Patancheru, and the Outer Ring Road (ORR Exits 2 & 3). It offers smooth connectivity to Kokapet Neopolis, the Financial District, and HITEC City.',
  },
  {
    q: 'How many villas and what plot sizes are available at Vajra Villas?',
    a: 'The master plan comprises 339 independent triplex villas across two Vastu-compliant plot sizes: 267 sq. yds (60’ × 40’, 178 villas) with 4,200 sft built-up area, and 300 sq. yds (67’6” × 40’, 161 villas) with 4,875 sft built-up area, each available in East and West facing layouts.',
  },
  {
    q: 'What spaces are included inside each G+2 villa floor plan?',
    a: 'Every 4 BHK G+2 triplex villa includes 2-car parking, a grand living and dining space with double-height cut-out, kitchen with separate utility, servant room, private lift across all three levels, family lounge, walk-in wardrobe in the master suite, dedicated second-floor home theatre, covered landscape terrace, and open terrace.',
  },
  {
    q: 'What clubhouse and community amenities are planned at Vajra Villas?',
    a: 'The master plan features two dedicated clubhouses: Club House 1 (linked across the 60-foot main boulevard via an architectural overhead connecting bridge) and Stepped Club House 2 nestled in the expansive central landscaped park, offering a swimming pool, kids’ pool, banquet halls, café, gym, yoga studio, indoor badminton, pilates, salon & spa, and guest suites.',
  },
];
