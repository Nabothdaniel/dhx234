/** Landing page copy and pictures. Replace the files in public/media/ with real photos. */
export const HOME = {
  hero: {
    /** How long each slide stays up. */
    seconds: 6,
    /**
     * `focus` is the part of the picture that stays visible when it is cropped (CSS object-position).
     * On wide screens the words sit on the right, so use pictures with open space there.
     */
    slides: [
      {
        image: '/media/photos/hero.webp',
        focus: '45% 25%',
        title: 'Gear up for the bold and the fearless',
        place: 'Lagos',
        cta: { label: 'Shop now', href: '/collections/all/' },
      },
      {
        image: '/media/photos/slide-orange.webp',
        focus: '30% 40%',
        title: 'Colour that does the talking',
        place: 'Tees',
        cta: { label: 'Shop tees', href: '/collections/tees/' },
      },
      {
        image: '/media/photos/slide-blue.webp',
        focus: '34% 30%',
        title: 'Denim made to be noticed',
        place: 'Denim',
        cta: { label: 'Shop denim', href: '/collections/denim/' },
      },
      {
        image: '/media/photos/slide-sunset.webp',
        focus: '34% 35%',
        title: 'Own the evening, keep your edge',
        place: 'Headwear',
        cta: { label: 'Shop headwear', href: '/collections/headwear/' },
      },
    ],
  },
  ticker: ['Gear up for the bold', 'Order on WhatsApp', 'Drop 234', 'Wear the future', 'Lagos'],
  statement: {
    title: 'Redefine your style, discover the latest',
    pill: 'Drop 234',
    hashtag: 'Wear the future',
    body: 'Sharp cuts, bold colour and a vibe that speaks for itself.',
    number: '234',
    image: '/media/photos/portrait.webp',
    cardTitle: 'The Ringer Series',
    cardLink: { label: 'Explore', href: '/products/ringer-tee/' },
    cta: { label: 'Shop now', href: '/collections/new-arrivals/' },
  },
  manifesto: {
    eyebrow: 'What we stand for',
    text: 'DHX 234 is for people who dress like they mean it. Bold colour, easy cuts and pieces you can wear all week. Choose yours, send the order on WhatsApp and we take it from there.',
  },
  looks: [
    { label: "Hustler's Dream", href: '/collections/outerwear/', image: '/media/photos/look-blue.webp' },
    { label: 'Sunset Serenade', href: '/collections/tees/', image: '/media/photos/look-orange.webp' },
  ],
  rail: { title: 'New arrivals', collection: 'new-arrivals' },
  dropsTitle: ['Fresh drops.', 'Fresh vibes.'],
  /** The picture shown for each collection in the list, by collection handle. */
  dropCovers: {
    'new-arrivals': '/media/photos/products/sand-hoodie-1.webp',
    tees: '/media/photos/products/everyday-tee-green.webp',
    outerwear: '/media/photos/products/leather-jacket-2.webp',
    denim: '/media/photos/products/washed-denim-1.webp',
    headwear: '/media/photos/products/brim-hat-tan-1.webp',
    accessories: '/media/photos/products/mini-bag-1.webp',
  } as Readonly<Record<string, string>>,
  shopTheLook: {
    title: 'Shop the look',
    body: 'Tap a dot to find the piece.',
    image: '/media/photos/shop-look.webp',
    /** x and y are percentages from the left and top of the picture. */
    pins: [
      { handle: 'mini-bag', x: 47, y: 70 },
      { handle: 'washed-jeans', x: 46, y: 89 },
    ],
  },
  campaign: {
    image: '/media/photos/campaign.webp',
    number: '08',
    cta: { label: 'Shop now', href: '/collections/denim/' },
    panel: {
      title: 'Ready to step out?',
      body: 'Pick your pieces, send the order on WhatsApp and set your own pace.',
      cta: { label: 'Shop now', href: '/collections/all/' },
    },
  },
  ordering: {
    title: 'Order in three steps',
    steps: [
      { title: 'Pick your pieces', body: 'Choose a colour and size, then add each piece to your bag.' },
      { title: 'Send it on WhatsApp', body: 'Checkout opens a chat with your order already written out. Add your name and address.' },
      { title: 'Agree delivery', body: 'Stock, delivery and payment are confirmed with you in the chat.' },
    ],
  },
  closing: {
    eyebrow: 'Make a statement. Own the moment.',
    title: 'Be bold, be different. Shop the pieces that set you apart.',
    cta: { label: 'See all products', href: '/collections/all/' },
  },
} as const;
