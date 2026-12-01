/** Brand-wide settings. This is the first file to edit. */
export const SITE = {
  brand: 'DHX 234',
  description: 'DHX 234 streetwear. Browse the collection and order on WhatsApp.',
  logo: { src: '/brand/dhx234.png', alt: 'DHX 234' },
  /**
   * WhatsApp number that receives orders: country code first, e.g. '2348012345678'.
   * While empty, checkout buttons are disabled and shoppers can only copy their order.
   */
  whatsappNumber: '',
  /** Shown in the footer. Replace it once real products are in. */
  footerNote: 'Preview: products and prices are placeholders, and pictures are stock photos.',
} as const;
