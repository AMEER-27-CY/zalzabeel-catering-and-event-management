import { siteImages, ImageAsset } from './images';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  image: ImageAsset;
  href: string;
}

export interface CuisineShowcaseItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: ImageAsset;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Weddings' | 'Catering Events';
  caption: string;
  image: ImageAsset;
}

export interface PackageTier {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  idealFor: string;
  included: string[];
  customisableOptions: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'wedding-catering',
    number: '01',
    title: 'Wedding Catering',
    shortDescription:
      'Traditional banana-leaf sadya, multi-course receptions, and thoughtful family hospitality tailored for every wedding ritual.',
    fullDescription:
      'From morning muhurtham breakfasts and traditional South Indian banana-leaf feasts to grand evening receptions, we plan menus and dining service around your family traditions and guest flow.',
    highlights: [
      'Traditional South Indian & North Indian wedding menus',
      'Live counters for dosa, chaat, appam & artisanal sweets',
      'Coordinated seated leaf service and reception buffets',
      'Dedicated hospitality stewards for elders and VIP families',
    ],
    image: siteImages.services.weddingCatering,
    href: '/services#wedding-catering',
  },
  {
    id: 'event-management',
    number: '02',
    title: 'Event Management',
    shortDescription:
      'Stage design, floral styling, vendor timelines, and calm on-the-day coordination so you can stay present with guests.',
    fullDescription:
      'Seamless celebrations require thoughtful structure behind the scenes. We coordinate venue layouts, floral mandap or stage styling, sound & lighting partners, and run-of-show timing.',
    highlights: [
      'End-to-end event timeline & floor-plan coordination',
      'Stage decor, floral backdrops & ambient table styling',
      'Vendor liaison across photography, audio, and hospitality',
      'On-site event directors from setup through farewell',
    ],
    image: siteImages.services.eventManagement,
    href: '/event-management',
  },
  {
    id: 'private-parties',
    number: '03',
    title: 'Private Parties',
    shortDescription:
      'Intimate anniversaries, housewarmings, engagements, and sangeet evenings served with personal attention.',
    fullDescription:
      'Smaller gatherings deserve the same editorial care as grand banquets. We curate bespoke tasting menus, passed appetisers, and relaxed table settings for home or boutique venues.',
    highlights: [
      'Housewarmings, engagements, naming & milestone dinners',
      'Curated pass-around starters & mocktail bars',
      'Tableware, linen & candlelight styling packages',
      'Discreet setup & complete post-event clearance',
    ],
    image: siteImages.services.privateParties,
    href: '/services#private-parties',
  },
  {
    id: 'outdoor-catering',
    number: '04',
    title: 'Outdoor Catering',
    shortDescription:
      'Fresh on-site cooking, covered buffet stations, and self-sufficient logistics for gardens, farmhouses, and marquees.',
    fullDescription:
      'Open-air venues bring unforgettable atmosphere. Our mobile kitchen teams handle power, water, hygienic covered service stations, and hot-off-the-tawa preparation anywhere you celebrate.',
    highlights: [
      'Self-contained mobile kitchen & live grill stations',
      'Weather-conscious marquee & buffet station layouts',
      'Hygienic chafing, temperature control & waste management',
      'Tailored logistics for lawns, resorts & heritage homes',
    ],
    image: siteImages.services.outdoorCatering,
    href: '/services#outdoor-catering',
  },
];

export const signatureCuisines: CuisineShowcaseItem[] = [
  {
    id: 'south-indian',
    number: '01',
    title: 'Traditional South Indian Cuisine',
    subtitle: 'Heritage recipes & banana-leaf hospitality',
    description:
      'Slow-simmered sambar, crispy ghee roast dosas, Chettinad delicacies, fluffy idlis, filter coffee counters, and festive payasam crafted with authentic regional spices.',
    highlights: [
      'Traditional Kalyana Virundhu (banana-leaf feast)',
      'Live tiffin & filter kaapi stations',
      'Chettinad, Kongunadu & Kerala inspired menus',
    ],
    image: siteImages.cuisines.southIndian,
  },
  {
    id: 'wedding-menus',
    number: '02',
    title: 'Wedding Menus',
    subtitle: 'Multi-day culinary storytelling',
    description:
      'Thoughtfully sequenced menus across Haldi brunches, Mehendi chaat evenings, Sangeet cocktail snacks, Muhurtham feasts, and grand Reception banquets.',
    highlights: [
      'Event-by-event non-repeating menu planning',
      'Dedicated Jain, Sattvic & allergen-safe prep',
      'Custom welcome drinks & dessert bars',
    ],
    image: siteImages.cuisines.weddingMenus,
  },
  {
    id: 'special-packages',
    number: '03',
    title: 'Special Food Packages',
    subtitle: 'Curated spreads for housewarmings & festivals',
    description:
      'Tailored meal boxes, intimate family feast hampers, festive lunch spreads, and flexible per-event menus shaped around your guest list and preferences.',
    highlights: [
      'Housewarming, baby shower & puja meal packages',
      'Festive executive gifting & meal boxes',
      'Customisable starter-to-dessert combinations',
    ],
    image: siteImages.cuisines.specialPackages,
  },
];

export const galleryCategories = [
  'All',
  'Weddings',
  'Catering Events',
] as const;

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Floral Mandap & Warm Reception Lighting',
    category: 'Weddings',
    caption: 'Rich floral garlands and warm evening lighting staged for traditional vows and receptions.',
    image: siteImages.services.weddingCatering,
  },
  {
    id: 'gal-2',
    title: 'Authentic South Indian Dosa & Chutney Spread',
    category: 'Catering Events',
    caption: 'Crisp golden dosas accompanied by coconut, tomato, and mint chutneys with traditional sambar.',
    image: siteImages.cuisines.southIndian,
  },
  {
    id: 'gal-3',
    title: 'Styled Stage & Reception Decor',
    category: 'Weddings',
    caption: 'Floral arches, backdrop drapery, and warm ambient styling tailored for your celebration.',
    image: siteImages.services.eventManagement,
  },
  {
    id: 'gal-4',
    title: 'Fresh Kitchen & Culinary Preparation',
    category: 'Catering Events',
    caption: 'Disciplined kitchen prep and authentic regional cooking by our dedicated culinary team.',
    image: siteImages.storyMain,
  },
  {
    id: 'gal-5',
    title: 'Traditional Indian Festive Thali Presentation',
    category: 'Catering Events',
    caption: 'Balanced regional courses served together with crisp papad, pickles, breads, and sweets.',
    image: siteImages.storyAccent,
  },
];

export const whyChooseUsItems = [
  {
    number: '01',
    title: 'Uncompromising Food Quality',
    description:
      'Freshly sourced produce, authentic spice blends, and disciplined kitchen hygiene ensure every dish reaches the table vibrant and hot.',
  },
  {
    number: '02',
    title: 'Professional Hospitality',
    description:
      'Uniformed, courteous service teams trained in both traditional Indian leaf etiquette and contemporary banquet service.',
  },
  {
    number: '03',
    title: 'Coordinated Event Planning',
    description:
      'One cohesive point of contact aligning menu timings, decor setup, seating layouts, and vendor schedules.',
  },
  {
    number: '04',
    title: 'Customised Packages',
    description:
      'Every celebration is quoted around your exact guest count, cuisine preferences, dietary requirements, and venue format.',
  },
  {
    number: '05',
    title: 'Attention to Detail',
    description:
      'From welcome drinks and crisp buffet signage to elder-friendly seating access, small touches define the guest experience.',
  },
  {
    number: '06',
    title: 'Customer Satisfaction First',
    description:
      'Transparent communication, tasting discussions, and calm on-site execution so hosts can genuinely enjoy their own occasion.',
  },
];

export const testimonialPlaceholders = [
  {
    slotLabel: 'Client Reviews 01',
    occasion: 'Wedding Reception & Muhurtham Feast',
    quote:
      'Yup,one of the best catering services I had in my last relative marriage... They were serving with hand gloves and head cover with budget friendly amount...',
    attribution: 'Mr.HAIRUL · Ramanathapuram',
  },
  {
    slotLabel: 'Client Reviews 02',
    occasion: 'Engagement & Sangeet Evening',
    quote:
      'One of the best Event management and Catering service business in ramanathapuram who is serving all over tamilnadu and our best of luck for your successful journey',
    attribution: 'Mr. Udagam digital · Ramanathapuram',
  },
  {
    slotLabel: 'Client Reviews 03',
    occasion: 'Housewarming & Family Celebration',
    quote:
      'தங்கள் நிருவணம் சிரப்புடன் செயல் படுகிறது மேலும் சிறந்து விளங்க வாழ்த்துக்கள்.',
    attribution: 'Mrs.Mumtaj Begum · Ramanathapuram',
  },
];

export const packageTiers: PackageTier[] = [
  {
    id: 'intimate-ZALZABEEL',
    badge: 'Package Direction 01',
    title: 'Intimate Gathering & Home Celebration',
    subtitle: 'Designed for housewarmings, anniversaries, engagements & family dinners',
    idealFor: 'Ideal for 25–80 guests at homes, terraces, or boutique halls',
    included: [
      'Choice of South Indian or blended signature menu',
      'Welcome beverages, 2–3 starters, curated mains & desserts',
      'Clean chafing setup or traditional serving presentation',
      'Trained service staff and post-event dining clearance',
    ],
    customisableOptions: [
      'Live dosa, appam, or chaat counter add-on',
      'Table linen, florals & candlelit backdrop styling',
      'Pure vegetarian, Jain, or regional specialty menu tuning',
    ],
  },
  {
    id: 'grand-wedding',
    badge: 'Package Direction 02',
    title: 'Signature Wedding & Multi-Ritual Suite',
    subtitle: 'Comprehensive culinary and event coordination across wedding ceremonies',
    idealFor: 'Ideal for 150–1,000+ guests across Haldi, Sangeet, Muhurtham & Reception',
    included: [
      'Dedicated menu planning across every ritual without dish repetition',
      'Traditional banana-leaf sadya service and/or multi-island reception buffet',
      'Multiple live culinary stations & welcome beverage bar',
      'Full stage/mandap styling coordination & on-site hospitality directors',
    ],
    customisableOptions: [
      'VIP family table service & elder hospitality stewards',
      'Regional sweet hampers & return-gift culinary boxes',
      'Pre-event menu tasting session by appointment',
    ],
  },
];

export const faqItems: FaqItem[] = [
  {
    question: 'How far in advance should we book catering and event management?',
    answer:
      'For weddings and large outdoor celebrations, we recommend reaching out 2 to 6 months ahead so preferred dates, kitchen teams, and decor partners can be reserved. For engagements, housewarmings, and intimate family gatherings, 2 to 4 weeks notice is ideal, though we accommodate shorter timelines subject to availability.',
  },
  {
    question: 'Do you offer both pure vegetarian and non-vegetarian menus?',
    answer:
      'Yes. We prepare pure vegetarian and non-vegetarian menus using strictly separated cooking vessels, preparation surfaces, and service stations whenever both are requested for different ceremonies.',
  },
  {
    question: 'Can we customise dishes or combine South Indian, North Indian, and global cuisines?',
    answer:
      'Completely. Rather than locking you into rigid templates, we start with your occasion, guest demographics, and favourite regional dishes to build a bespoke menu suited to your celebration.',
  },
  {
    question: 'How is pricing calculated for catering and event packages?',
    answer:
      'Because every event varies by guest count, menu complexity, live counters, service style (banana-leaf vs. buffet vs. plated), venue location, and decor scope, we prepare a transparent, itemised quotation tailored to your brief after your initial enquiry.',
  },
  {
    question: 'Do you handle decor, stage styling, and vendor coordination as well as food?',
    answer:
      'Yes. You can book us purely for catering, or partner with our event management team for floral decor, stage backdrops, table styling, lighting, and complete event-day coordination.',
  },
];

export const menuCatalogue = [
  {
    category: 'Tiffin & Veg Meals',
    description:
      'Crafted for traditional Muhurtham feasts, housewarmings, and lovers of authentic coastal and temple-style flavours.',
    sections: [
      {
        title: 'Tiffin',
        items: [
          'Idli, Pongal, Chutney, Sambar, Medu Vadai',
          'Coffee & Almond Milk',
          'welcome-juice',
        ],
      },
      {
        title: 'Banana-Leaf & Main Course (Veg-Style)',
        items: [
          'Kalyana Sambar, Rasam & Mor Kuzhambu',
          'Avial, Poriyal & Kootu Selection',
        ],
      },
    ],
  },
  {
    category: 'Non-Veg & Dinner Specials',
    description:
      'Rich non-vegetarian banana-leaf mains, tandoori starters, and comforting evening dinner spreads.',
    sections: [
      {
        title: 'Banana-leaf & Main Course (Non-Veg Style)',
        items: [
          'Mutton Biriyani, Chicken 65,Raita',
          'Dhalcha,Bread Halwa,sweets,Beeda',
          'Popcorn,Cotton Candy & Ice Cream',
        ],
      },
      {
        title: 'Dinner',
        items: [
          'Idli, Idiyappam, Onion Uthappam',
          'Chutney, Chilli-Parotta',
          'Coffee, Sweets & Almond Milk',
        ],
      },
    ],
  },
];
  