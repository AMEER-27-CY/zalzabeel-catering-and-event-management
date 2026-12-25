/**
 * Central Image Configuration
 * ---------------------------
 * Every photograph used across the site is referenced from this single file.
 * To replace stock photography with your own business photography:
 *   1. Place your compressed WebP/JPG images inside `public/images/` (e.g. `public/images/hero.webp`).
 *   2. Update the `src` values below to `/images/your-file.webp`.
 *
 * Guidelines:
 * - Only genuine stock or real business photography should be used for food, events, venues, and hospitality.
 * - Stock photos are clearly noted as visual references until your own portfolio photographs are added.
 */

export interface ImageAsset {
  src: string;
  alt: string;
  label?: string;
}

export interface SiteImages {
  logo: ImageAsset;
  hero: ImageAsset;
  founderPortrait: ImageAsset;
  storyMain: ImageAsset;
  storyAccent: ImageAsset;
  services: {
    weddingCatering: ImageAsset;
    eventManagement: ImageAsset;
    privateParties: ImageAsset;
    outdoorCatering: ImageAsset;
  };
  cuisines: {
    southIndian: ImageAsset;
    northIndian: ImageAsset;
    multiCuisine: ImageAsset;
    weddingMenus: ImageAsset;
    buffetArrangements: ImageAsset;
    specialPackages: ImageAsset;
  };
  banners: {
    menusHero: ImageAsset;
    aboutHero: ImageAsset;
    eventManagementHero: ImageAsset;
    packagesHero: ImageAsset;
  };
}

export const siteImages: SiteImages = {
  logo: {
    src: process.env.NEXT_PUBLIC_LOGO_IMAGE || '/images/logo1.jpeg',
    alt: 'Business brand logo',
  },
  hero: {
    src: '/images/backdrop1.jpeg',
    alt: 'Zalzabeel Catering & Event Management celebration setup',
  },
  founderPortrait: {
    src: process.env.NEXT_PUBLIC_FOUNDER_IMAGE || '/images/founder.png',
    alt: 'Founder & CEO portrait',
  },
  storyMain: {
    src: '/images/kitchen.jpg',
    alt: 'Culinary team preparing fresh regional dishes in our kitchen',
  },
  storyAccent: {
    src: '/images/thali.jpg',
    alt: 'Traditional Indian festive thali meal arranged for guests',
  },
  services: {
    weddingCatering: {
      src: '/images/wedding.jpeg',
      alt: 'Indian wedding mandap and ceremonial dining ambiance',
    },
    eventManagement: {
      src: '/images/decor.jpeg',
      alt: 'Floral stage decor and ambient lighting arranged for an evening reception',
    },
    privateParties: {
      src: '/images/party.jpeg',
      alt: 'Guests enjoying a festive buffet spread at a family and community celebration',
    },
    outdoorCatering: {
      src: '/images/outdoor.jpeg',
      alt: 'Outdoor catering preparation with steamed rice, side dishes, and banana leaves ready for service',
    },
  },
  cuisines: {
    southIndian: {
      src: '/images/dosa.jpeg',
      alt: 'Traditional South Indian crisp golden dosa served on a banana leaf with sambar and chutneys',
    },
    northIndian: {
      src: 'https://images.pexels.com/photos/29148133/pexels-photo-29148133.jpeg?auto=compress&cs=tinysrgb&w=1400',
      alt: 'North Indian feast platter with naan, rich curries and accompaniments',
      label: 'Stock reference · Replace',
    },
    multiCuisine: {
      src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=85&fit=crop',
      alt: 'Contemporary multi-cuisine plated dining presentation',
      label: 'Stock reference · Replace',
    },
    weddingMenus: {
      src: '/images/biriyani.jpeg',
      alt: 'Aromatic mutton biryani served on a banana leaf with dhalcha and onion raita',
    },
    buffetArrangements: {
      src: 'https://images.pexels.com/photos/39212606/pexels-photo-39212606/free-photo-of-elegant-buffet-table-with-varied-cuisine.jpeg?auto=compress&cs=tinysrgb&w=1400',
      alt: 'Well-organised buffet arrangement with chafing dishes and floral accents',
      label: 'Stock reference · Replace',
    },
    specialPackages: {
      src: '/images/feast.jpeg',
      alt: 'Uniformed Zalzabeel hospitality team serving guests at a traditional banana-leaf feast',
    },
  },
  banners: {
    menusHero: {
      src: '/images/thali.jpg',
      alt: 'Traditional Indian thali curated for festive dining',
    },
    aboutHero: {
      src: '/images/kitchen1.jpg',
      alt: 'Our kitchen and culinary team at work',
    },
    eventManagementHero: {
      src: '/images/decor.jpeg',
      alt: 'Styled banquet hall and celebration decor prepared for guests',
    },
    packagesHero: {
      src: '/images/biriyani.jpeg',
      alt: 'Aromatic mutton biryani and festive accompaniments arranged for service',
    },
  },
};
