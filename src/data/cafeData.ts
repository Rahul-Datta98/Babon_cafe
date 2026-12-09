export type KremSectionKey = 'warm' | 'frosty';

export type KremSubcategory =
  | 'Our Famous Fluffy Rolls'
  | 'Coffee Menu'
  | 'Soft Serve Ice Cream'
  | 'Artisanal Slush';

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
    shortDay: string;
    slots: string;
  }[];
}

export interface KremSizeOption {
  label: string;
  price: number;
}

export interface KremMenuItem {
  id: string;
  name: string;
  section: KremSectionKey;
  subcategory: KremSubcategory;
  description?: string;
  price?: number;
  isAddon?: boolean;
  sizes?: KremSizeOption[];
  highlight?: string;
  ingredients: string[];
  craftNote: string;
  pairingSuggestion: string;
  image: string;
  imageAlt: string;
}

export interface OpeningHourCard {
  id: string;
  kicker?: string;
  dayLabel: string;
  timeLabel: string;
  subLabel?: string;
  tone: 'glace' | 'soft-pink';
  align: 'right' | 'left';
}

export const IMAGES = {
  heroBrioche: '/src/assets/images/kk_hero_fluffy_brioche_1796690151754.jpg',
  pistachioLotusRolls: '/src/assets/images/kk_pistachio_lotus_rolls_1796690153283.jpg',
  latteTiramisu: '/src/assets/images/kk_latte_tiramisu_roll_1796690154209.jpg',
  softServeSwirl: '/src/assets/images/kk_soft_serve_swirl_1796690154166.jpg',
  artisanalSlush: '/src/assets/images/kk_artisanal_slush_drinks_1796690156304.jpg',
  caramelCoulis: '/src/assets/images/kk_caramel_coulis_pour_1796690158203.jpg',
  cafeInterior: '/src/assets/images/babon_cafe_interior_ambience_1796514630218.jpg',
  coldCoffee: '/src/assets/images/babons_cold_coffee_swirl_1796515405072.jpg',
  hotCoffee: '/src/assets/images/babon_hero_coffee_cup_1796514625859.jpg',
} as const;

export const BABONS_CAFE_INFO: CafeContactInfo = {
  name: 'Babons Cafe',
  tagline: 'Whoops— Just way too good.',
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
    'Warm fluffy glazed brioche rolls, velvety specialty coffee, creamy soft serve, and artisanal slushies served daily on Ronaldsay Road, Ramnagar.',
  designerName: 'Brinta Deb',
  designerPortfolioUrl: 'https://brinta-deb-portfolio.onrender.com',
  giftPartnerName: 'Desi Muchads',
  giftPartnerUrl: 'https://desimuchads.in',
  hours: [
    { days: 'Monday', shortDay: 'MON', slots: '10:00 AM – 2:00 PM · 5:00 PM – 10:00 PM' },
    { days: 'Tuesday', shortDay: 'TUE', slots: '10:00 AM – 2:00 PM · 5:00 PM – 10:00 PM' },
    { days: 'Wednesday', shortDay: 'WED', slots: '10:00 AM – 2:00 PM · 5:00 PM – 10:00 PM' },
    { days: 'Thursday', shortDay: 'THU', slots: '10:00 AM – 2:00 PM · 5:00 PM – 10:00 PM' },
    { days: 'Friday', shortDay: 'FRI', slots: '10:00 AM – 2:00 PM · 5:00 PM – 10:00 PM' },
    { days: 'Saturday', shortDay: 'SAT', slots: '10:00 AM – 2:00 PM · 5:00 PM – 10:00 PM' },
    { days: 'Sunday', shortDay: 'SUN', slots: 'Closed' },
  ],
};

// Signature Krem Kanel alternating staggered pastel opening-hours cards with Babons Cafe's real hours
export const HERO_OPENING_CARDS: OpeningHourCard[] = [
  {
    id: 'hours-mon-tue',
    kicker: 'Opening Hours',
    dayLabel: 'Mon – Tue',
    timeLabel: '10:00 AM – 2:00 PM',
    subLabel: 'Evening · 5:00 PM – 10:00 PM',
    tone: 'glace',
    align: 'right',
  },
  {
    id: 'hours-wed-thu',
    dayLabel: 'Wed – Thu',
    timeLabel: '10:00 AM – 2:00 PM',
    subLabel: 'Evening · 5:00 PM – 10:00 PM',
    tone: 'soft-pink',
    align: 'left',
  },
  {
    id: 'hours-fri-sat',
    dayLabel: 'Fri – Sat',
    timeLabel: '10:00 AM – 2:00 PM',
    subLabel: 'Evening · 5:00 PM – 10:00 PM',
    tone: 'glace',
    align: 'right',
  },
  {
    id: 'hours-sun',
    dayLabel: 'Sunday',
    timeLabel: 'Closed',
    subLabel: 'Resting the ovens for Monday morning',
    tone: 'soft-pink',
    align: 'left',
  },
];

export const WARM_ROLLS: KremMenuItem[] = [
  {
    id: 'roll-classic',
    name: 'Classic',
    section: 'warm',
    subcategory: 'Our Famous Fluffy Rolls',
    description: 'Vanilla Cream Cheese Frosting',
    price: 190,
    highlight: 'House Icon',
    ingredients: [
      '24-hour cold-fermented butter brioche',
      'Ceylon cinnamon brown-sugar swirl',
      'Madagascar vanilla bean cream cheese glaze',
    ],
    craftNote:
      'Pulled pillowy-soft from our Ramnagar oven and generously swirled with warm vanilla cream cheese frosting.',
    pairingSuggestion: 'Pairs like magic with a hot Cortado or Classic Vanilla soft serve.',
    image: IMAGES.heroBrioche,
    imageAlt: 'Classic fluffy cinnamon brioche roll drizzled with vanilla cream cheese frosting',
  },
  {
    id: 'roll-pistachio',
    name: 'Pistachio Bliss',
    section: 'warm',
    subcategory: 'Our Famous Fluffy Rolls',
    description: 'Pistachio butter and crushed pistachios',
    price: 230,
    highlight: 'Fan Favorite',
    ingredients: [
      'Warm fluffy cinnamon brioche',
      'House-roasted emerald pistachio butter',
      'Crunchy toasted Sicilian pistachio crumble',
      'Touch of flaky sea salt',
    ],
    craftNote:
      'Slow-ground pistachio praline cascades over our warm brioche spiral for a rich, nutty melt-in-your-mouth finish.',
    pairingSuggestion: 'Enjoy alongside an Espresso or icy Matcha Lemonade slush.',
    image: IMAGES.pistachioLotusRolls,
    imageAlt: 'Fluffy brioche roll topped with glossy green pistachio butter and crushed pistachios',
  },
  {
    id: 'roll-lotus',
    name: 'Lotus Biscuit',
    section: 'warm',
    subcategory: 'Our Famous Fluffy Rolls',
    description: 'Lotus cream and Lotus biscuit crumble',
    price: 210,
    ingredients: [
      'Pillowy cinnamon brioche roll',
      'Warm melted Lotus Biscoff cookie butter',
      'Caramelized Lotus biscuit crumble',
    ],
    craftNote:
      'Double-layered with silky caramelized speculoos spread and finished with a crisp biscuit crunch.',
    pairingSuggestion: 'Try it with a cold Lotus Cup or velvety Flat Latte.',
    image: IMAGES.pistachioLotusRolls,
    imageAlt: 'Warm cinnamon brioche coated in golden Lotus cream and biscuit crumble',
  },
  {
    id: 'roll-tiramisu',
    name: 'Tiramisu',
    section: 'warm',
    subcategory: 'Our Famous Fluffy Rolls',
    description: 'Cream cheese icing, espresso and cocoa',
    price: 210,
    ingredients: [
      'Brioche brushed with fresh espresso syrup',
      'Whipped mascarpone cream cheese icing',
      'Dutch-processed dark cocoa dusting',
    ],
    craftNote:
      'Every coffee lover’s dream — delicate espresso soak meets cloud-like mascarpone frosting and bitter cocoa.',
    pairingSuggestion: 'Perfected next to a double Allongé or Affogato.',
    image: IMAGES.latteTiramisu,
    imageAlt: 'Cocoa-dusted tiramisu brioche roll beside a ceramic cup of microfoam latte',
  },
  {
    id: 'roll-moment',
    name: 'Fluffy Roll of the Moment',
    section: 'warm',
    subcategory: 'Our Famous Fluffy Rolls',
    description: 'Ask at the counter for today’s rotating baker special',
    price: 210,
    ingredients: [
      'Signature soft brioche dough',
      'Seasonal fruit compote or small-batch praline glaze',
      'Daily counter garnish',
    ],
    craftNote:
      'Our pastry team invents a playful new flavor glaze every week in small batches until sold out.',
    pairingSuggestion: 'Pair with a Cappuccino or our Twist of the Moment cone.',
    image: IMAGES.heroBrioche,
    imageAlt: 'Seasonal small-batch glazed brioche roll at Babons Cafe',
  },
  {
    id: 'roll-box-4',
    name: '4 Sweet Rolls',
    section: 'warm',
    subcategory: 'Our Famous Fluffy Rolls',
    description: 'Mix & match any four fluffy rolls to share',
    price: 720,
    ingredients: ['Any 4 signature or seasonal fluffy brioche rolls', 'Keepsake bakery take-out box'],
    craftNote: 'Packed warm straight from the cooling rack — ideal for evening adda in Agartala.',
    pairingSuggestion: 'Grab two Iced Lattes or Artisanal Slushies to go with the box.',
    image: IMAGES.heroBrioche,
    imageAlt: 'Box of four freshly glazed fluffy cinnamon rolls',
  },
  {
    id: 'roll-box-6',
    name: '6 Sweet Rolls',
    section: 'warm',
    subcategory: 'Our Famous Fluffy Rolls',
    description: 'The full take-out party box of six warm rolls',
    price: 1050,
    ingredients: ['Any 6 signature or seasonal fluffy brioche rolls', 'Full counter bakery box'],
    craftNote: 'Our most joyful share box — zero compromises, every glaze on the table.',
    pairingSuggestion: 'Best enjoyed warm within 30 minutes or gently reheated for 15 seconds.',
    image: IMAGES.pistachioLotusRolls,
    imageAlt: 'Assorted gourmet glazed brioche rolls for sharing',
  },
];

export const COFFEE_MENU: KremMenuItem[] = [
  {
    id: 'coffee-latte',
    name: 'Latte',
    section: 'warm',
    subcategory: 'Coffee Menu',
    price: 160,
    ingredients: ['Double house espresso', 'Silky steamed milk (12 oz)'],
    craftNote: 'Velvety microfoam poured over sweet, nutty medium-roast espresso.',
    pairingSuggestion: 'Classic match for our Vanilla Classic or Lotus Biscuit roll.',
    image: IMAGES.latteTiramisu,
    imageAlt: 'Creamy specialty latte art served in stoneware cup',
  },
  {
    id: 'coffee-cappuccino',
    name: 'Cappuccino',
    section: 'warm',
    subcategory: 'Coffee Menu',
    price: 150,
    ingredients: ['Double shot espresso', 'Rich textured milk foam'],
    craftNote: 'Balanced, aromatic, and crowned with glossy cappuccino foam.',
    pairingSuggestion: 'Ideal morning companion to Pistachio Bliss.',
    image: IMAGES.hotCoffee,
    imageAlt: 'Hot cappuccino with thick silky foam',
  },
  {
    id: 'coffee-cortado',
    name: 'Cortado',
    section: 'warm',
    subcategory: 'Coffee Menu',
    price: 130,
    ingredients: ['Equal parts double espresso & warm textured milk'],
    craftNote: 'Punchy espresso sweetness softened by just the right touch of velvety milk.',
    pairingSuggestion: 'Cuts cleanly through rich Tiramisu frosting.',
    image: IMAGES.hotCoffee,
    imageAlt: 'Balanced espresso cortado cup',
  },
  {
    id: 'coffee-espresso',
    name: 'Espresso',
    section: 'warm',
    subcategory: 'Coffee Menu',
    price: 95,
    ingredients: ['100% Arabica freshly ground double espresso'],
    craftNote: 'Syrupy tiger-striped crema with roasted hazelnut and dark cocoa notes.',
    pairingSuggestion: 'Sip alongside any warm glazed brioche.',
    image: IMAGES.hotCoffee,
    imageAlt: 'Rich double shot espresso with golden crema',
  },
  {
    id: 'coffee-allonge',
    name: 'Allongé',
    section: 'warm',
    subcategory: 'Coffee Menu',
    price: 95,
    ingredients: ['Long-pulled smooth Arabica espresso'],
    craftNote: 'Lighter, bright, and gently aromatic for slow sipping on Ronaldsay Road.',
    pairingSuggestion: 'Pairs wonderfully with a Lotus Biscuit roll.',
    image: IMAGES.hotCoffee,
    imageAlt: 'Freshly brewed aromatic espresso allongé',
  },
  {
    id: 'coffee-americano',
    name: 'Americano',
    section: 'warm',
    subcategory: 'Coffee Menu',
    price: 95,
    ingredients: ['Double espresso', 'Filtered hot water (12 oz)'],
    craftNote: 'Clean, crisp, and full-bodied from first sip to last.',
    pairingSuggestion: 'Great with our 4 Sweet Rolls share box.',
    image: IMAGES.hotCoffee,
    imageAlt: 'Fresh hot Americano coffee',
  },
  {
    id: 'coffee-affogato',
    name: 'Affogato',
    section: 'warm',
    subcategory: 'Coffee Menu',
    price: 175,
    highlight: 'Hot Meets Cold',
    ingredients: ['Hot double espresso', 'Swirl of Classic Vanilla soft serve'],
    craftNote: 'Piping-hot espresso drowned over our frosty creamy vanilla soft serve.',
    pairingSuggestion: 'Pure dessert magic — add a Belgian chocolate dip spoon!',
    image: IMAGES.caramelCoulis,
    imageAlt: 'Creamy vanilla soft serve drowned in dark espresso and chocolate',
  },
  {
    id: 'coffee-alt-milk',
    name: 'Alternative Milk',
    section: 'warm',
    subcategory: 'Coffee Menu',
    description: 'Oat or Almond – Your Choice!',
    price: 30,
    isAddon: true,
    ingredients: ['Barista-grade creamy oat milk or roasted almond milk'],
    craftNote: 'Steams silky smooth for lattes, cappuccinos, and iced drinks.',
    pairingSuggestion: 'Add to any hot coffee or milkshake.',
    image: IMAGES.coldCoffee,
    imageAlt: 'Creamy oat and almond milk coffee swirl',
  },
];

export const SOFT_SERVE_MENU: KremMenuItem[] = [
  {
    id: 'soft-twist',
    name: 'Twist of the Moment',
    section: 'frosty',
    subcategory: 'Soft Serve Ice Cream',
    description: 'Vanilla + fruity soft sorbet – One size only',
    price: 180,
    highlight: 'Bestseller',
    ingredients: ['Velvety Madagascar vanilla soft serve', 'Rotating bright fruit sorbet twist'],
    craftNote:
      'Half creamy vanilla cloud, half zingy fruit sorbet spun tall into a crisp waffle cone.',
    pairingSuggestion: 'Add a Sugar Cone upgrade or enjoy straight from the counter.',
    image: IMAGES.softServeSwirl,
    imageAlt: 'Swirled vanilla and berry sorbet twist soft serve cone',
  },
  {
    id: 'soft-vanilla',
    name: 'Classic Vanilla',
    section: 'frosty',
    subcategory: 'Soft Serve Ice Cream',
    sizes: [
      { label: 'Small (3 swirls)', price: 130 },
      { label: 'Medium (4 swirls)', price: 160 },
    ],
    ingredients: ['Fresh dairy cream', 'Real vanilla bean specks', 'Crisp cone or cup'],
    craftNote: 'Ultra-smooth, never icy, spun fresh to order in generous glossy swirls.',
    pairingSuggestion: 'Dip it in Dark Chocolate or Pistachio Belgian Dip!',
    image: IMAGES.softServeSwirl,
    imageAlt: 'Classic creamy vanilla soft-serve ice cream cone',
  },
  {
    id: 'soft-vegan',
    name: 'Vegan Delight',
    section: 'frosty',
    subcategory: 'Soft Serve Ice Cream',
    sizes: [
      { label: 'Small (2 swirls)', price: 130 },
      { label: 'Medium (3 swirls)', price: 185 },
    ],
    ingredients: ['100% plant-based coconut-oat soft serve base', 'Pure vanilla extract'],
    craftNote: 'Unbelievably creamy dairy-free soft serve that tastes pure indulgence.',
    pairingSuggestion: 'Top with Lotus crumble or pair with a fruit slush.',
    image: IMAGES.softServeSwirl,
    imageAlt: 'Plant-based creamy vegan soft serve swirl',
  },
  {
    id: 'soft-sugar-cone',
    name: 'Sugar Cone',
    section: 'frosty',
    subcategory: 'Soft Serve Ice Cream',
    description: 'Extra',
    price: 30,
    isAddon: true,
    ingredients: ['Crisp toasted golden waffle sugar cone'],
    craftNote: 'Fresh crunch down to the very last bite.',
    pairingSuggestion: 'Upgrade any Small or Medium soft serve.',
    image: IMAGES.softServeSwirl,
    imageAlt: 'Crispy golden waffle sugar cone',
  },
  {
    id: 'soft-belgian-dip',
    name: 'Belgian Dip',
    section: 'frosty',
    subcategory: 'Soft Serve Ice Cream',
    description: 'Dark chocolate, milk chocolate, pistachio or other',
    price: 75,
    isAddon: true,
    ingredients: ['Pure melted Belgian couverture chocolate or pistachio coating'],
    craftNote: 'Dipped hot so it snaps into a glossy crisp shell around cold soft serve.',
    pairingSuggestion: 'Must-try on Classic Vanilla or Vegan Delight.',
    image: IMAGES.caramelCoulis,
    imageAlt: 'Glossy Belgian chocolate and caramel coulis poured over soft serve',
  },
  {
    id: 'soft-sorbet',
    name: 'Soft Sorbet',
    section: 'frosty',
    subcategory: 'Soft Serve Ice Cream',
    sizes: [
      { label: 'Small', price: 115 },
      { label: 'Medium', price: 145 },
    ],
    ingredients: ['Real fruit purée', 'Zesty citrus brightness', 'Zero dairy'],
    craftNote: 'Refreshing, silky-smooth fruit sorbet spun softly for warm Agartala afternoons.',
    pairingSuggestion: 'Try it twisted with Classic Vanilla!',
    image: IMAGES.softServeSwirl,
    imageAlt: 'Fruity berry soft sorbet swirl',
  },
  {
    id: 'soft-combo',
    name: 'Brioche Roll & Soft Serve Combo',
    section: 'frosty',
    subcategory: 'Soft Serve Ice Cream',
    description: 'Cinnamon Roll + extra vanilla or vegan soft serve (+₹30)',
    price: 260,
    highlight: 'Signature Duo',
    ingredients: [
      'Warm glazed cinnamon brioche roll',
      'Generous swirl of Classic Vanilla or Vegan soft serve',
    ],
    craftNote: 'Why choose between warm pastry and cold soft serve when you can have both in one bowl?',
    pairingSuggestion: 'Add a drizzle of Lotus coulis or a shot of hot espresso.',
    image: IMAGES.caramelCoulis,
    imageAlt: 'Warm brioche paired with creamy vanilla soft serve and caramel sauce',
  },
  {
    id: 'soft-milkshake',
    name: 'Milkshake',
    section: 'frosty',
    subcategory: 'Soft Serve Ice Cream',
    description:
      'Made with vanilla or vegan soft serve (+₹30) · Choice of milk (dairy, oat, almond) · Topping of the moment',
    price: 230,
    ingredients: [
      'Classic Vanilla or Vegan soft serve',
      'Choice of dairy, oat, or almond milk',
      'Rotating gourmet topping',
    ],
    craftNote: 'Spun thick and velvety for effortless sipping on the walk down Ronaldsay Road.',
    pairingSuggestion: 'Awesome alongside a warm Classic Roll.',
    image: IMAGES.coldCoffee,
    imageAlt: 'Thick creamy gourmet milkshake swirled in cup',
  },
  {
    id: 'soft-lotus-cup',
    name: 'Lotus Cup',
    section: 'frosty',
    subcategory: 'Soft Serve Ice Cream',
    description: 'Vanilla ice cream, Lotus coulis and biscuit',
    price: 230,
    ingredients: [
      'Tall swirls of vanilla soft serve',
      'Warm golden Lotus Biscoff coulis',
      'Crushed caramelized Lotus biscuit',
    ],
    craftNote: 'Hot caramelized biscuit sauce melts gently into frosty vanilla ridges.',
    pairingSuggestion: 'Pure bliss with a short black Espresso.',
    image: IMAGES.caramelCoulis,
    imageAlt: 'Vanilla ice cream cup topped with golden Lotus coulis and biscuit crumble',
  },
];

export const SLUSH_MENU: KremMenuItem[] = [
  {
    id: 'slush-matcha',
    name: 'Matcha Lemonade',
    section: 'frosty',
    subcategory: 'Artisanal Slush',
    sizes: [
      { label: 'Small (12 oz)', price: 150 },
      { label: 'Large (16 oz)', price: 195 },
    ],
    highlight: 'Crisp & Bright',
    ingredients: ['Ceremonial green matcha', 'Fresh-squeezed lemon slush', 'Mint sprig & lime'],
    craftNote: 'Earthy smooth matcha layered over sparkling-tart icy lemonade slush.',
    pairingSuggestion: 'Crown it with a swirl of Classic Vanilla soft serve (+₹60)!',
    image: IMAGES.artisanalSlush,
    imageAlt: 'Vibrant green Matcha Lemonade artisanal slush topped with soft serve',
  },
  {
    id: 'slush-dragonfruit',
    name: 'Pink Lemonade / Dragon Fruit',
    section: 'frosty',
    subcategory: 'Artisanal Slush',
    sizes: [
      { label: 'Small (12 oz)', price: 140 },
      { label: 'Large (16 oz)', price: 185 },
    ],
    ingredients: ['Ruby dragon fruit purée', 'Zesty pink lemonade ice', 'Fresh lemon wheel'],
    craftNote: 'Electric pink, ultra-refreshing, and naturally sweet with crisp citrus zing.',
    pairingSuggestion: 'Add a Vanilla Soft Serve float for the ultimate sunset treat.',
    image: IMAGES.artisanalSlush,
    imageAlt: 'Vivid pink Dragon Fruit Lemonade slush crowned with soft serve',
  },
  {
    id: 'slush-moment',
    name: 'Slush of the Moment',
    section: 'frosty',
    subcategory: 'Artisanal Slush',
    sizes: [
      { label: 'Small (12 oz)', price: 140 },
      { label: 'Large (16 oz)', price: 185 },
    ],
    ingredients: ['Seasonal tropical fruit purée', 'Crushed crystal slush ice'],
    craftNote: 'A rotating burst of tropical citrus, mango, or berry crafted fresh every week.',
    pairingSuggestion: 'Ask our counter crew for today’s flavor!',
    image: IMAGES.artisanalSlush,
    imageAlt: 'Artisanal seasonal fruit slush cups',
  },
  {
    id: 'slush-add-soft',
    name: 'Soft Serve Float',
    section: 'frosty',
    subcategory: 'Artisanal Slush',
    description: 'Crown any slush with Classic Vanilla soft serve',
    price: 60,
    isAddon: true,
    ingredients: ['Tall swirl of Classic Vanilla soft serve'],
    craftNote: 'Turns any frosty slushie into a dreamy creamsicle float.',
    pairingSuggestion: 'Best on Pink Lemonade / Dragon Fruit.',
    image: IMAGES.artisanalSlush,
    imageAlt: 'Slush cup topped with creamy vanilla soft serve',
  },
  {
    id: 'slush-add-vegan',
    name: 'Vegan Soft Serve Float',
    section: 'frosty',
    subcategory: 'Artisanal Slush',
    description: 'Crown any slush with creamy plant-based soft serve',
    price: 90,
    isAddon: true,
    ingredients: ['Tall swirl of dairy-free Vegan Delight soft serve'],
    craftNote: '100% dairy-free silky swirl perched atop icy fruit slush.',
    pairingSuggestion: 'Best on Matcha Lemonade.',
    image: IMAGES.artisanalSlush,
    imageAlt: 'Slush cup topped with plant-based vanilla soft serve',
  },
];

export const ALL_KREM_ITEMS: KremMenuItem[] = [
  ...WARM_ROLLS,
  ...COFFEE_MENU,
  ...SOFT_SERVE_MENU,
  ...SLUSH_MENU,
];

export const WARM_TRIPTYCH = [
  {
    src: IMAGES.heroBrioche,
    alt: 'Warm fluffy cinnamon brioche rolls glistening with vanilla cream cheese frosting',
    caption: 'Warm Vanilla Glaze',
  },
  {
    src: IMAGES.pistachioLotusRolls,
    alt: 'Pistachio Bliss and Lotus Biscuit fluffy rolls on parchment paper',
    caption: 'Pistachio & Lotus',
  },
  {
    src: IMAGES.latteTiramisu,
    alt: 'Microfoam latte art next to cocoa-dusted Tiramisu brioche roll',
    caption: 'Tiramisu & Latte',
  },
];

export const FROSTY_TRIPTYCH = [
  {
    src: IMAGES.softServeSwirl,
    alt: 'Vanilla and berry sorbet twist soft serve cone on pastel sky-blue backdrop',
    caption: 'Twist of the Moment',
  },
  {
    src: IMAGES.caramelCoulis,
    alt: 'Golden caramel Lotus coulis and dark Belgian chocolate pouring over vanilla soft serve',
    caption: 'Belgian Dip & Coulis',
  },
  {
    src: IMAGES.artisanalSlush,
    alt: 'Matcha Lemonade and Pink Dragon Fruit artisanal slushies topped with soft serve',
    caption: 'Artisanal Slushies',
  },
];

export const FOOTER_GALLERY = [
  {
    src: IMAGES.pistachioLotusRolls,
    alt: 'Freshly glazed pistachio and Lotus brioche rolls at Babons Cafe',
  },
  {
    src: IMAGES.softServeSwirl,
    alt: 'Swirled vanilla and berry soft-serve ice cream cone',
  },
  {
    src: IMAGES.latteTiramisu,
    alt: 'Specialty latte and Tiramisu brioche on our sunny cafe counter',
  },
];
