/**
 * Mibo Café brand content.
 * Placeholder copy and products live here so they are easy to swap
 * once real product photos and details are ready.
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
  footerBlurb: 'Handmade resin charms, keychains and cake candles.',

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
      title: 'Charms',
      blurb:
        'Decoden octopus, bear and cupcake charms topped with piped whipped cream.',
      cta: 'Browse charms',
      kind: 'octopus',
      color: '#F59AC0',
      tint: '#FDE3EE',
    },
    {
      handle: 'candles',
      title: 'Candles',
      blurb:
        'Cake candles poured into ribbed pastel jars and finished with wax frosting.',
      cta: 'Browse candles',
      kind: 'candle',
      color: '#9FD3E6',
      tint: '#E4F3F9',
    },
    {
      handle: 'seasonal',
      title: 'Seasonal specials',
      blurb:
        'Holiday batches like heart ornaments and gift tags, here until they sell out.',
      cta: 'See this season',
      kind: 'heart',
      color: '#EC4F8F',
      tint: '#EEF4DC',
    },
  ] as Array<{
    handle: string;
    title: string;
    blurb: string;
    cta: string;
    kind: CharmKind;
    color: string;
    tint: string;
  }>,

  /** Shown on the homepage until real products exist in Shopify. */
  placeholderProducts: [
    {name: 'Octopus Decoden Charm', type: 'Charm', kind: 'octopus', color: '#F59AC0', tint: '#FDE3EE'},
    {name: 'Pink Texture Cake Candle', type: 'Candle', kind: 'candle', color: '#F7C6D9', tint: '#FCE9F1'},
    {name: 'Bear Cupcake Charm', type: 'Charm', kind: 'bear', color: '#9FD3E6', tint: '#E4F3F9'},
    {name: 'Heart Ornament Gift Tag', type: 'Seasonal', kind: 'heart', color: '#EC4F8F', tint: '#FDE3EE'},
    {name: 'Squishy Keychain', type: 'Keychain', kind: 'keychain', color: '#A3BF45', tint: '#EEF4DC'},
    {name: 'Mini Cupcake Charm', type: 'Charm', kind: 'cupcake', color: '#E6B95C', tint: '#FBF0D9'},
  ] as Array<{
    name: string;
    type: string;
    kind: CharmKind;
    color: string;
    tint: string;
  }>,

  videos: [
    {title: 'Pink Texture candle pour', tile: '#F7C6D9'},
    {title: 'Valentine heart ornament', tile: '#9FD3E6'},
    {title: 'Piping whipped cream charms', tile: '#A3BF45'},
  ],
};
