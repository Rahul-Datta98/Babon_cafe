export type MenuCategory = 'Tea' | 'Coffee' | 'Snacks';
export type HeroSpotlightKey = 'tea' | 'coffee' | 'snacks';

export interface CafeContactInfo {
  name: string;
  tagline: string;
  shortAddress: string;
  fullAddress: string;
  locality: string;
  cityStatePin: string;
  phoneDisplay: string;
  phoneHref: string;
  googleMapsUrl: string;
  coordinatesLabel: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  rating: string;
  reviewSummary: string;
  designerName: string;
  designerPortfolioUrl: string;
  giftPartnerName: string;
  giftPartnerUrl: string;
  hours: {
    days: string;
    slots: string;
  }[];
}

export interface HeroSpecialty {
  id: string;
  key: HeroSpotlightKey;
  shortLabel: string;
  menuItemId: string;
  headlineTop: string;
  headlineBottom: string;
  description: string;
  servingCue: string;
  priceLabel: string;
  category: MenuCategory;
  image: string;
  imageAlt: string;
  specPrimaryLabel: string;
  specPrimaryValue: string;
  specHouseValue: string;
  specOriginValue: string;
}

export interface CafeProduct {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  servingNote: string;
  pairingSuggestion: string;
  ingredients: string[];
  craftNote: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
}

export interface SignaturePairing {
  number: string;
  title: string;
  detail: string;
  timeOfDay: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export interface PatronNote {
  id: string;
  name: string;
  neighborhood: string;
  visitFrequency: string;
  rating: string;
  quote: string;
  favoriteItem: string;
  favoriteProductId: string;
}

export interface DailySpecial {
  dayIndex: number; // 0 = Sun, 1 = Mon ... 6 = Sat
  dayLabel: string;
  title: string;
  subtitle: string;
  description: string;
  batchWindow: string;
  pairingItems: string[];
  counterPrice: number;
  soloNote: string;
  productId: string;
  image: string;
  imageAlt: string;
  baristaNote: string;
}

export const IMAGES = {
  heroCoffeeCup: '/src/assets/images/babon_hero_coffee_cup_1796514625859.jpg',
  heroMasalaChai: '/src/assets/images/babon_hero_masala_chai_1796514627045.jpg',
  heroSnacksPlatter: '/src/assets/images/babon_hero_snacks_platter_1796514627689.jpg',
  steamingCupSplash: '/src/assets/images/babon_steaming_espresso_splash_1796514629463.jpg',
  cafeInterior: '/src/assets/images/babon_cafe_interior_ambience_1796514630218.jpg',
  teaCoffeePour: '/src/assets/images/babon_tea_coffee_pour_1796514630383.jpg',
  eggPuffPastry: '/src/assets/images/babons_egg_puff_pastry_1796515404164.jpg',
  coldCoffeeSwirl: '/src/assets/images/babons_cold_coffee_swirl_1796515405072.jpg',
  bakerySnacksTray: '/src/assets/images/babons_bakery_snacks_tray_1796515406036.jpg',
} as const;

export const BABONS_CAFE_INFO: CafeContactInfo = {
  name: 'Babons Cafe',
  tagline: 'Aromatic Tea, Handcrafted Coffee & Oven-Fresh Snacks in Ramnagar, Agartala',
  shortAddress: 'Road No. 3, Ronaldsay Road, Ramnagar',
  fullAddress: 'Road Number 3, Ronaldsay Road, Ramnagar, Agartala, Tripura 799002',
  locality: 'Ramnagar, Agartala',
  cityStatePin: 'Agartala, Tripura 799002',
  phoneDisplay: '+91 70052 65875',
  phoneHref: 'tel:+917005265875',
  googleMapsUrl:
    'https://www.google.com/maps/place/Babon+Cafe/@23.8375251,91.2675332,17z/data=!3m1!4b1!4m6!3m5!1s0x3753f5de0f7004eb:0x5f27d8d51a529cae!8m2!3d23.8375202!4d91.2701081!16s%2Fg%2F11tnl1kly_',
  coordinatesLabel: '23.8375° N, 91.2701° E',
  coordinates: {
    lat: 23.8375202,
    lng: 91.2701081,
  },
  rating: '4.9 / 5',
  reviewSummary:
    'A warm neighborhood tea, coffee, and snacks corner on Ronaldsay Road known for steaming kulhad chai, velvety coffee pours, and crisp bakery egg puffs',
  designerName: 'Brinta Deb',
  designerPortfolioUrl: 'https://brinta-deb-portfolio.onrender.com',
  giftPartnerName: 'Desi Muchads',
  giftPartnerUrl: 'https://desimuchads.in',
  hours: [
    { days: 'Monday – Saturday (Morning)', slots: '10:00 AM – 2:00 PM' },
    { days: 'Monday – Saturday (Evening)', slots: '5:00 PM – 10:00 PM' },
    { days: 'Sunday', slots: 'Closed' },
  ],
};

export const HERO_SPECIALTIES: HeroSpecialty[] = [
  {
    id: 'hero-signature-coffee',
    key: 'coffee',
    shortLabel: 'Coffee',
    menuItemId: 'babons-house-coffee',
    headlineTop: 'Babons Cafe',
    headlineBottom: 'Tea, Coffee & Snacks',
    description:
      'Aromatic Upper Assam masala chai, small-batch roasted coffee pours, and oven-crisp bakery egg puffs served fresh every day on Ronaldsay Road, Agartala.',
    servingCue: 'Tea, coffee & hot snacks brewed fresh morning and evening',
    priceLabel: 'Served from ₹25',
    category: 'Coffee',
    image: IMAGES.heroCoffeeCup,
    imageAlt: 'Tilted takeaway cup of Babons Cafe signature espresso with floating roasted coffee beans',
    specPrimaryLabel: 'ROAST',
    specPrimaryValue: '100% Arabica',
    specHouseValue: 'BABONS CAFE',
    specOriginValue: 'AGARTALA',
  },
  {
    id: 'hero-kulhad-chai',
    key: 'tea',
    shortLabel: 'Tea',
    menuItemId: 'kulhad-masala-chai',
    headlineTop: 'Kulhad Spiced',
    headlineBottom: 'Assam Masala Tea',
    description:
      'Slow-simmered Upper Assam tea infused with crushed green cardamom, pounded ginger, and cinnamon, poured steaming into earthen clay kulhads.',
    servingCue: 'Slow-boiled copper kettle · Signature Ramnagar tea',
    priceLabel: '₹40 per kulhad',
    category: 'Tea',
    image: IMAGES.heroMasalaChai,
    imageAlt: 'Earthen clay kulhad filled with frothy golden spiced masala chai beside green cardamom and cinnamon',
    specPrimaryLabel: 'LEAF',
    specPrimaryValue: 'Upper Assam',
    specHouseValue: 'BABONS CAFE',
    specOriginValue: 'NORTH-EAST',
  },
  {
    id: 'hero-egg-puffs',
    key: 'snacks',
    shortLabel: 'Snacks',
    menuItemId: 'flaky-bakery-egg-puff',
    headlineTop: 'Oven-Crisp',
    headlineBottom: 'Egg Puffs & Snacks',
    description:
      'Golden, multi-layered flaky puff pastry folded around spiced caramelized onion masala and seasoned egg — pulled warm from the oven for tea time.',
    servingCue: 'Baked crisp in small trays · Counter favorite',
    priceLabel: '₹30 per piece',
    category: 'Snacks',
    image: IMAGES.eggPuffPastry,
    imageAlt: 'Two golden flaky bakery egg puffs with spiced onion filling on a stoneware plate',
    specPrimaryLabel: 'BAKE',
    specPrimaryValue: 'Oven Fresh',
    specHouseValue: 'BABONS CAFE',
    specOriginValue: 'RAMNAGAR',
  },
];

export const SIGNATURE_SHOWCASE_IDS = [
  'kulhad-masala-chai',
  'caramel-cold-coffee',
  'flaky-bakery-egg-puff',
] as const;

export const SIGNATURE_PAIRINGS: SignaturePairing[] = [
  {
    number: '01',
    title: 'Adrak Cutting Tea & Flaky Egg Puff',
    detail: 'Brisk ginger-simmered Assam tea matched with shatteringly crisp layered bakery egg puff.',
    timeOfDay: 'Morning & 5 PM Batch',
  },
  {
    number: '02',
    title: 'Kulhad Masala Tea & Butter Bun Maska',
    detail: 'Steaming terracotta chai alongside pillow-soft griddled bun brushed with whipped butter.',
    timeOfDay: 'Evening Adda Classic',
  },
  {
    number: '03',
    title: 'Caramel Cold Coffee & Grilled Paneer Sandwich',
    detail: 'Chilled velvety espresso swirl paired with char-toasted spiced cottage cheese wedges.',
    timeOfDay: 'All-Day Crowd Favorite',
  },
];

export const CAFE_PRODUCTS: CafeProduct[] = [
  {
    id: 'kulhad-masala-chai',
    name: 'Kulhad Spiced Masala Chai',
    category: 'Tea',
    price: 40,
    description:
      'Signature Ramnagar clay-cup tea simmered with Upper Assam leaf, fresh crushed ginger, and green cardamom.',
    servingNote: 'Earthen kulhad · House icon',
    pairingSuggestion: 'Best enjoyed with Flaky Bakery Egg Puff or Bun Maska',
    ingredients: ['Upper Assam CTC leaf', 'Green cardamom pods', 'Pounded ginger & cinnamon', 'Full-cream simmered milk'],
    craftNote: 'Poured piping hot into kiln-baked clay kulhads for that unmistakable smoky terracotta fragrance.',
    featured: true,
    image: IMAGES.heroMasalaChai,
    imageAlt: 'Steaming terracotta kulhad filled with spiced Indian masala chai',
  },
  {
    id: 'ginger-kadak-chai',
    name: 'Adrak Kadak Cutting Tea',
    category: 'Tea',
    price: 30,
    description:
      'Strong, brisk Assam brew boiled extra long with freshly pounded ginger for bold everyday refreshment.',
    servingNote: 'Hot · Everyday Ramnagar favorite',
    pairingSuggestion: 'Best enjoyed with Masala Veg Puff Patties',
    ingredients: ['Strong Assam tea', 'Freshly grated ginger root', 'Simmered milk'],
    craftNote: 'No powders or syrups — only real pounded ginger steeped slowly until the liquor turns deep copper.',
    image: IMAGES.heroMasalaChai,
    imageAlt: 'Steaming cup of strong ginger cutting tea',
  },
  {
    id: 'tripura-honey-lemon-tea',
    name: 'Tripura Honey Lemon Tea',
    category: 'Tea',
    price: 55,
    description:
      'Bright amber regional tea liquor balanced with raw forest honey and a fragrant squeeze of local Gondhoraj lime.',
    servingNote: 'Hot · Refreshing & light',
    pairingSuggestion: 'Best enjoyed with Golden Herb Vegetable Cutlets',
    ingredients: ['Regional whole-leaf tea', 'Raw forest honey', 'Fragrant Gondhoraj lime'],
    craftNote: 'Steeped gently for a clean citrus lift — ideal after a busy Agartala afternoon.',
    image: IMAGES.teaCoffeePour,
    imageAlt: 'Glass teapot of glowing amber tea on wooden cafe table',
  },
  {
    id: 'babons-house-coffee',
    name: 'Babons House Brew Coffee',
    category: 'Coffee',
    price: 75,
    description:
      'Velvety medium-dark roast espresso whipped to a rich golden crema and folded with steamed farm milk.',
    servingNote: 'Hot · Freshly ground Arabica',
    pairingSuggestion: 'Best enjoyed with Irani Butter Bun Maska',
    ingredients: ['Medium-dark Arabica beans', 'Steamed velvety milk', 'Light raw sugar option'],
    craftNote: 'Pulled fresh per cup with balanced chocolatey warmth and zero burnt bitterness.',
    featured: true,
    image: IMAGES.heroCoffeeCup,
    imageAlt: 'Babons House Brew Coffee in signature craft cup',
  },
  {
    id: 'caramel-cold-coffee',
    name: 'Classic Caramel Cold Coffee',
    category: 'Coffee',
    price: 105,
    description:
      'Double-shot chilled espresso swirled with velvety chilled milk, house caramel ribbon, and fine cocoa dust.',
    servingNote: 'Chilled fluted glass · Bestseller',
    pairingSuggestion: 'Best enjoyed with Spiced Paneer Grilled Sandwich',
    ingredients: ['Chilled double espresso', 'House caramelized milk', 'Velvety microfoam', 'Fine dark cocoa'],
    craftNote: 'Layered slow over ice in tall fluted glasses for that signature silky swirl from first sip to last.',
    featured: true,
    image: IMAGES.coldCoffeeSwirl,
    imageAlt: 'Tall fluted glass of chilled iced caramel cold coffee with milk swirls',
  },
  {
    id: 'hazelnut-cappuccino',
    name: 'Roasted Hazelnut Cappuccino',
    category: 'Coffee',
    price: 115,
    description:
      'Rich espresso shot infused with warm toasted hazelnut notes and finished with hand-poured microfoam art.',
    servingNote: 'Hot · Hand-poured latte art',
    pairingSuggestion: 'Best enjoyed with Flaky Bakery Egg Puff',
    ingredients: ['Single-origin espresso', 'Toasted hazelnut essence', 'Silky steamed microfoam'],
    craftNote: 'Poured slowly into heavy stoneware cups to hold heat and nutty aroma throughout your conversation.',
    image: IMAGES.teaCoffeePour,
    imageAlt: 'Barista pouring microfoam latte art into dark stoneware mug',
  },
  {
    id: 'flaky-bakery-egg-puff',
    name: 'Flaky Bakery Egg Puff',
    category: 'Snacks',
    price: 30,
    description:
      'Shatteringly crisp golden puff pastry filled with slow-cooked spiced onion masala and a seasoned boiled egg half.',
    servingNote: 'Served warm · Counter bestseller',
    pairingSuggestion: 'Best enjoyed with Adrak Kadak Cutting Tea',
    ingredients: ['Flaky butter puff pastry', 'Seasoned farm egg', 'Caramelized shallots', 'Crushed black pepper & garam masala'],
    craftNote: 'Baked in small trays right before the morning and 5 PM rush so every bite stays flaky, never soggy.',
    featured: true,
    image: IMAGES.eggPuffPastry,
    imageAlt: 'Golden flaky bakery egg puffs on a dark ceramic plate',
  },
  {
    id: 'spiced-veg-puff',
    name: 'Masala Veg Puff Patties',
    category: 'Snacks',
    price: 25,
    description:
      'Golden laminated pastry pockets stuffed with roasted potato, green peas, sweet corn, and toasted cumin spices.',
    servingNote: 'Vegetarian · Oven baked',
    pairingSuggestion: 'Best enjoyed with Kulhad Spiced Masala Chai',
    ingredients: ['Crisp puff pastry', 'Spiced potato & green peas', 'Roasted cumin & coriander', 'House mint dip'],
    craftNote: 'Light, flaky layers sealed warm and served with our fresh coriander-mint chutney on the side.',
    image: IMAGES.bakerySnacksTray,
    imageAlt: 'Crisp bakery veg puffs and savory snacks on a walnut tray',
  },
  {
    id: 'bun-maska-toast',
    name: 'Irani Butter Bun Maska',
    category: 'Snacks',
    price: 45,
    description:
      'Pillow-soft bakery bun lightly griddled on cast iron with generous whipped salted butter and cracked pepper.',
    servingNote: 'Served hot · Tea-time classic',
    pairingSuggestion: 'Dip directly into Kulhad Spiced Masala Chai',
    ingredients: ['Sweetened milk bun', 'Whipped salted butter', 'Freshly cracked black pepper'],
    craftNote: 'Toasted just enough for golden edges while keeping the center cloud-soft for dunking in hot tea.',
    image: IMAGES.heroSnacksPlatter,
    imageAlt: 'Warm toasted butter bun maska with golden crust',
  },
  {
    id: 'grilled-paneer-sandwich',
    name: 'Spiced Paneer Grilled Sandwich',
    category: 'Snacks',
    price: 90,
    description:
      'Char-grilled café bread layered with marinated cottage cheese, crisp bell peppers, and zesty green chutney.',
    servingNote: '4 warm triangles · Made to order',
    pairingSuggestion: 'Best enjoyed with Classic Caramel Cold Coffee',
    ingredients: ['Soft cottage cheese cubes', 'Green coriander chutney', 'Bell peppers & red onion', 'Butter-toasted bread'],
    craftNote: 'Pressed to order on our ribbed grill until deep golden lines lock in the warm spiced paneer filling.',
    image: IMAGES.heroSnacksPlatter,
    imageAlt: 'Grilled spiced paneer sandwich wedges on wooden board',
  },
  {
    id: 'crispy-veg-cutlet',
    name: 'Golden Herb Vegetable Cutlets',
    category: 'Snacks',
    price: 65,
    description:
      'Crunchy crumb-coated beetroot, potato, and roasted spice cutlets served piping hot with fresh mint chutney.',
    servingNote: '2 crisp cutlets · Evening special',
    pairingSuggestion: 'Best enjoyed with Tripura Honey Lemon Tea',
    ingredients: ['Roasted beetroot & potato', 'Toasted bread crumbs', 'Fresh coriander & ginger', 'Chaat spice dust'],
    craftNote: 'Inspired by classic Bengali cabin-style cutlets — crisp golden crust outside, aromatic vegetable center inside.',
    image: IMAGES.bakerySnacksTray,
    imageAlt: 'Crispy golden vegetable cutlets with green chutney',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gallery-interior',
    title: 'Warm Evening Glow on Ronaldsay Road',
    caption: 'Amber pendant lights, dark walnut counters, and unhurried Ramnagar tea & coffee conversations.',
    image: IMAGES.cafeInterior,
    imageAlt: 'Warm evening interior of Babons Cafe with walnut counter, brass espresso machine, and pendant lamps',
  },
  {
    id: 'gallery-snacks-spread',
    title: 'Fresh Puffs, Patties & Evening Snacks',
    caption: 'Flaky golden egg puffs, crisp cutlets, and toasted bun maska served warm alongside mint chutney.',
    image: IMAGES.bakerySnacksTray,
    imageAlt: 'Evening cafe spread of golden egg puffs, crisp cutlets, toasted bun maska, and tea',
  },
  {
    id: 'gallery-pour',
    title: 'Hand-Poured Coffee & Steeped Tea Pots',
    caption: 'Velvety microfoam coffee poured fresh beside glowing glass pots of Assam tea.',
    image: IMAGES.teaCoffeePour,
    imageAlt: 'Barista pouring latte art beside a glass teapot of Assam tea',
  },
  {
    id: 'gallery-egg-puff',
    title: 'The Iconic Babons Egg Puff',
    caption: 'Layered flaky crust with caramelized onion spice — fresh out of the oven every batch.',
    image: IMAGES.eggPuffPastry,
    imageAlt: 'Golden flaky egg puff halved on ceramic plate',
  },
];

export const PATRON_NOTES: PatronNote[] = [
  {
    id: 'note-1',
    name: 'Anirban Debnath',
    neighborhood: 'Ramnagar Road No. 4',
    visitFrequency: 'Evening Regular · 2+ Years',
    rating: '5.0 / 5',
    quote:
      'Our everyday 6 PM stop after work. Warm egg puffs and kulhad masala tea here taste consistently fresh, never rushed.',
    favoriteItem: 'Kulhad Spiced Masala Chai',
    favoriteProductId: 'kulhad-masala-chai',
  },
  {
    id: 'note-2',
    name: 'Sohini Chakraborty',
    neighborhood: 'Krishnanagar, Agartala',
    visitFrequency: 'Weekend Regular',
    rating: '5.0 / 5',
    quote:
      'Warm lighting, calm vibe, and genuinely rich caramel cold coffee without being overly sweet. Easily one of the coziest corners on Ronaldsay Road.',
    favoriteItem: 'Classic Caramel Cold Coffee',
    favoriteProductId: 'caramel-cold-coffee',
  },
  {
    id: 'note-3',
    name: 'Rituparna Saha',
    neighborhood: 'College Tilla',
    visitFrequency: 'Afternoon Visitor',
    rating: '4.9 / 5',
    quote:
      'Stopped by with friends for tea and stayed two hours. The grilled paneer sandwich and crispy puffs arrived steaming hot right off the press.',
    favoriteItem: 'Spiced Paneer Grilled Sandwich',
    favoriteProductId: 'grilled-paneer-sandwich',
  },
  {
    id: 'note-4',
    name: 'Subhajit Roy',
    neighborhood: 'Melarmath, Agartala',
    visitFrequency: 'Morning Regular',
    rating: '5.0 / 5',
    quote:
      'Nothing beats the flaky crust on their 10 AM bakery egg puff paired with strong ginger cutting tea before heading to office.',
    favoriteItem: 'Flaky Bakery Egg Puff',
    favoriteProductId: 'flaky-bakery-egg-puff',
  },
  {
    id: 'note-5',
    name: 'Mousumi Bhattacharjee',
    neighborhood: 'Banamalipur',
    visitFrequency: 'Evening Adda Regular',
    rating: '5.0 / 5',
    quote:
      'Soft toasted Irani bun maska dipped straight into spiced clay-cup tea — simple, honest flavors crafted with real care.',
    favoriteItem: 'Irani Butter Bun Maska',
    favoriteProductId: 'bun-maska-toast',
  },
];

export const DAILY_SPECIALS: DailySpecial[] = [
  {
    dayIndex: 1,
    dayLabel: 'Monday',
    title: 'Kulhad Cardamom Chai & Warm Egg Puff Duo',
    subtitle: 'Monday Counter Pour · Ramnagar Classic',
    description:
      'Kick off the week with our copper-kettle Upper Assam masala chai poured into a smoky clay kulhad, served alongside an oven-crisp caramelized onion egg puff.',
    batchWindow: '10:00 AM – 2:00 PM · 5:00 PM – 9:30 PM',
    pairingItems: ['1 Clay Kulhad Masala Chai', '1 Oven-Fresh Flaky Egg Puff', 'House Mint Chutney'],
    counterPrice: 65,
    soloNote: 'Served fresh at the counter while trays stay hot',
    productId: 'kulhad-masala-chai',
    image: IMAGES.heroMasalaChai,
    imageAlt: 'Steaming clay kulhad of spiced Assam masala chai beside green cardamom and cinnamon',
    baristaNote: 'Extra crushed green cardamom steeped slow in today’s kettle batch.',
  },
  {
    dayIndex: 2,
    dayLabel: 'Tuesday',
    title: 'Double-Swirl Caramel Cold Coffee & Paneer Grill',
    subtitle: 'Tuesday House Feature · Chilled & Crisp',
    description:
      'Tall fluted glass of slow-swirled double espresso caramel cold coffee paired with char-grilled spiced cottage cheese sandwich triangles.',
    batchWindow: '10:30 AM – 2:00 PM · 5:00 PM – 9:30 PM',
    pairingItems: ['1 Classic Caramel Cold Coffee', '4 Grilled Paneer Triangles', 'Fresh Coriander Chutney'],
    counterPrice: 185,
    soloNote: 'Prepared to order — chilled glass & crisp grill press',
    productId: 'caramel-cold-coffee',
    image: IMAGES.coldCoffeeSwirl,
    imageAlt: 'Chilled fluted glass of Babons Cafe caramel cold coffee with dark espresso swirls',
    baristaNote: 'House caramel reduced in small pans this morning for deep roasted notes.',
  },
  {
    dayIndex: 3,
    dayLabel: 'Wednesday',
    title: 'Oven-Crisp Bakery Egg Puff & Adrak Cutting Tea',
    subtitle: 'Wednesday Oven Batch · Midweek Boost',
    description:
      'Shatteringly flaky laminated puff pastry filled with peppery onion masala and seasoned egg, matched with brisk ginger-simmered Assam cutting tea.',
    batchWindow: '10:00 AM – 1:45 PM · 5:00 PM – 9:00 PM',
    pairingItems: ['1 Flaky Bakery Egg Puff', '1 Adrak Kadak Cutting Tea', 'Cracked Pepper Dust'],
    counterPrice: 55,
    soloNote: 'Small oven trays baked fresh at 10 AM and 5 PM sharp',
    productId: 'flaky-bakery-egg-puff',
    image: IMAGES.eggPuffPastry,
    imageAlt: 'Two golden flaky bakery egg puffs with spiced caramelized onion filling',
    baristaNote: 'Freshly pounded ginger root steeped 18 minutes for a clean copper finish.',
  },
  {
    dayIndex: 4,
    dayLabel: 'Thursday',
    title: 'Roasted Hazelnut Cappuccino & Butter Bun Maska',
    subtitle: 'Thursday Slow Pour · Velvety & Warm',
    description:
      'Hand-poured stoneware cappuccino infused with warm roasted hazelnut aroma, served with a cloud-soft cast-iron griddled bun brushed with salted butter.',
    batchWindow: '10:00 AM – 2:00 PM · 5:00 PM – 9:30 PM',
    pairingItems: ['1 Roasted Hazelnut Cappuccino', '1 Griddled Butter Bun Maska', 'Cracked Black Pepper'],
    counterPrice: 150,
    soloNote: 'Hand-poured microfoam served in pre-warmed stoneware',
    productId: 'hazelnut-cappuccino',
    image: IMAGES.teaCoffeePour,
    imageAlt: 'Barista pouring silky microfoam cappuccino art beside a warm cafe counter',
    baristaNote: 'Dialed in on our medium-dark Arabica roast for nutty cocoa sweetness.',
  },
  {
    dayIndex: 5,
    dayLabel: 'Friday',
    title: 'Babons House Espresso & Herb Vegetable Cutlets',
    subtitle: 'Friday Evening Adda · Cabin-Style Crisp',
    description:
      'Velvety whipped Arabica house brew coffee paired with two crunchy beetroot-and-herb cabin cutlets dusted with roasted chaat spice.',
    batchWindow: '10:30 AM – 2:00 PM · 5:00 PM – 9:45 PM',
    pairingItems: ['1 Babons House Brew Coffee', '2 Golden Herb Cutlets', 'Mint & Gondhoraj Dip'],
    counterPrice: 130,
    soloNote: 'Crisp evening batch fried to order from 5 PM onward',
    productId: 'babons-house-coffee',
    image: IMAGES.bakerySnacksTray,
    imageAlt: 'Golden evening spread of crispy vegetable cutlets, puffs, and savory bakery snacks',
    baristaNote: 'Finished with a squeeze of fragrant Tripura Gondhoraj lime on the side.',
  },
  {
    dayIndex: 6,
    dayLabel: 'Saturday',
    title: 'Tripura Honey Lemon Tea & Evening Snacks Platter',
    subtitle: 'Saturday Unwind · Bright & Golden',
    description:
      'Glowing amber whole-leaf regional tea balanced with raw forest honey and Gondhoraj lime, paired with warm butter bun maska and flaky veg puff.',
    batchWindow: '10:00 AM – 2:00 PM · 5:00 PM – 10:00 PM',
    pairingItems: ['1 Tripura Honey Lemon Tea', '1 Masala Veg Puff', '1 Warm Butter Bun Maska'],
    counterPrice: 115,
    soloNote: 'Ideal Saturday evening table spread on Ronaldsay Road',
    productId: 'tripura-honey-lemon-tea',
    image: IMAGES.heroSnacksPlatter,
    imageAlt: 'Evening cafe platter of butter bun maska, crisp snacks, and warm tea pours',
    baristaNote: 'Steeped gently at 85°C to keep floral honey and citrus aromatics crisp.',
  },
  {
    dayIndex: 0,
    dayLabel: 'Sunday Preview',
    title: 'Monday Morning Preview: Kulhad Chai & Flaky Egg Puff',
    subtitle: 'Closed Sundays · Fresh Trays Return Monday 10 AM',
    description:
      'Our counter rests on Sundays so every kettle and oven batch starts fresh Monday morning at 10 AM — featuring clay-cup masala chai and flaky egg puffs.',
    batchWindow: 'Returns Monday · 10:00 AM – 2:00 PM & 5:00 PM – 10:00 PM',
    pairingItems: ['1 Clay Kulhad Masala Chai', '1 Oven-Fresh Flaky Egg Puff', 'House Mint Chutney'],
    counterPrice: 65,
    soloNote: 'Walk in Monday morning on Road No. 3, Ramnagar',
    productId: 'kulhad-masala-chai',
    image: IMAGES.heroMasalaChai,
    imageAlt: 'Steaming clay kulhad of spiced Assam masala chai beside green cardamom and cinnamon',
    baristaNote: 'Fresh spice blend ground every Monday morning before first pour.',
  },
];
