/**
 * Mibo Café brand content.
 * Placeholder copy and products live here so they are easy to swap
 * once real product details are ready. Photos live in public/images.
 */
export type CharmKind =
  | 'octopus'
  | 'bear'
  | 'cupcake'
  | 'candle'
  | 'heart'
  | 'keychain';

export const MIBO = {
  tiktokUrl: 'https://www.tiktok.com/@mibocafe',
  tiktokHandle: '@mibocafe',
  announcement: 'Handmade in small batches. New drops land on TikTok first.',
  tagline:
    'Handmade resin charms, decoden keychains and cake jars, piped and poured in small batches.',
  footerBlurb: 'Handmade resin charms, keychains and cake jars.',

  lineup: [
    {kind: 'octopus', color: '#F59AC0'},
    {kind: 'bear', color: '#9FD3E6'},
    {kind: 'cupcake', color: '#A3BF45'},
    {kind: 'octopus', color: '#E6B95C'},
    {kind: 'bear', color: '#F7C6D9'},
  ] as Array<{kind: CharmKind; color: string}>,

  /** Collection handles to create in Shopify admin (Products > Collections). */
  categories: [
    {
      handle: 'charms',
      title: 'Charms and keychains',
      blurb:
        'Decoden octopus keychains and little bear charms topped with piped whipped cream and sparkle.',
      cta: 'Browse charms',
      image: '/images/octopus-keychain.jpg',
      alt: 'Blue octopus keychain topped with piped cream, navy roses and rhinestones',
    },
    {
      handle: 'cake-jars',
      title: 'Cake jars',
      blurb:
        'Ribbed pastel jars with lids piped like a real cake: roses, ruffles, pearls and sprinkles.',
      cta: 'Browse cake jars',
      image: '/images/rose-cake-jar.jpg',
      alt: 'Pink ribbed cake jar with piped roses and iridescent pearls on the lid',
    },
    {
      handle: 'seasonal',
      title: 'Seasonal specials',
      blurb:
        'Holiday batches in limited colors, here until they sell out.',
      cta: 'See this season',
      image: '/images/lattice-cake-jar.jpg',
      alt: 'Matcha green and lavender cake jars with black piped lattice lids',
    },
  ] as Array<{
    handle: string;
    title: string;
    blurb: string;
    cta: string;
    image: string;
    alt: string;
  }>,

  /** Shown on the homepage until real products exist in Shopify. */
  placeholderProducts: [
    {
      name: 'Rose Cake Jar',
      type: 'Cake jar',
      image: '/images/rose-cake-jar.jpg',
      alt: 'Pink ribbed cake jar with piped roses and pearls',
    },
    {
      name: 'Octopus Decoden Keychain',
      type: 'Keychain',
      image: '/images/octopus-keychain.jpg',
      alt: 'Blue octopus keychain with piped cream and a satin bow',
    },
    {
      name: 'Cinnamon Roll Cake Jar',
      type: 'Cake jar',
      image: '/images/cinnamon-roll-cake-jar.jpg',
      alt: 'Gold cake jar topped with an iced cinnamon roll and piped border',
    },
    {
      name: 'Bear Charm',
      type: 'Charm',
      image: '/images/bear-charm.jpg',
      alt: 'Small powder blue resin bear charm held in a hand',
    },
    {
      name: 'Lattice Cake Jar',
      type: 'Cake jar',
      image: '/images/lattice-cake-jar.jpg',
      alt: 'Matcha green cake jar with a black piped lattice lid',
    },
    {
      name: 'Heart Ornament Gift Tag',
      type: 'Seasonal',
      kind: 'heart',
      color: '#EC4F8F',
      tint: '#FDE3EE',
    },
  ] as Array<{
    name: string;
    type: string;
    image?: string;
    alt?: string;
    kind?: CharmKind;
    color?: string;
    tint?: string;
  }>,

  videos: [
    {
      title: 'Piping the rose cake jars',
      image: '/images/rose-cake-jar-tall.jpg',
    },
    {
      title: 'Octopus keychain up close',
      image: '/images/octopus-keychain-tall.jpg',
    },
    {
      title: 'Fresh batch of bear charms',
      image: '/images/bear-charm-tall.jpg',
    },
  ],
};
