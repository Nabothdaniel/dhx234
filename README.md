# DHX 234 storefront

A streetwear shop that is nothing but static files. Shoppers browse, fill a bag, and send the order to
you on WhatsApp. There is no server, no database, no account system and no online payment.

## 1. How an order works

1. The shopper picks a colour, size and quantity.
2. They tap **Add to bag**, or **Buy now on WhatsApp** for that one item.
3. The bag is saved in their own browser, so it is still there if they come back.
4. **Checkout on WhatsApp** opens a chat with your number and this message already typed:

   ```
   Hello DHX 234, I would like to order:

   1. Ringer Tee (Red, XL) x3 = ₦84,000

   Subtotal: ₦84,000

   Name:
   Delivery address:
   ```

5. They send it. You agree stock, delivery and payment in the chat.

The site cannot know whether a message was actually sent, and it does not track stock. A shopper can
also edit the message before sending, so **check every price against your own list**.

## 2. Run it

Run these inside this folder.

| Command             | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `npm run dev`       | Preview while editing, at http://localhost:3000     |
| `npm test`          | Check the shop logic and that every picture exists  |
| `npm run typecheck` | Check the code for type mistakes                    |
| `npm run build`     | Write the finished site to `out/`                   |

This folder has no installed packages of its own. It uses the ones in the folder above. If you move it
somewhere else, run `npm install` here first.

## 3. Put it online

1. `npm run build`
2. Upload the **contents** of `out/` to the root of a static host (Netlify, Cloudflare Pages,
   Firebase Hosting, cPanel and so on). The site expects to sit at the top of a domain, not in a
   sub-folder.
3. Set the host to show `404.html` for missing pages (most do this by themselves).
4. Send yourself one test order.

Every change means building and uploading again.

## 4. Where things are

```
src/content/     what the shop says and sells    <- you edit these
  site.ts          brand name, logo, WhatsApp number, footer note
  catalog.ts       collections, products, prices, sizes, colours
  home.ts          landing page words and pictures
  navigation.ts    menu links
src/app/         one small file per page; it joins content to components
lib/commerce/    rules with no screen: prices, bag, filters, search, WhatsApp message
lib/ui/          reusable components, styles and animations
public/media/    pictures
out/             the built site (created by the build)
```

### Pages

| Address                    | Page                                                       |
| -------------------------- | ---------------------------------------------------------- |
| `/`                        | Landing page                                               |
| `/collections/all/`        | Every product, with filters, sort and two grid sizes       |
| `/collections/<handle>/`   | One collection                                             |
| `/products/<handle>/`      | One product, with related items                            |
| `/search/`                 | Search by name, collection or colour                       |

The landing page runs, top to bottom:

1. **Hero slideshow**: four slides that change by themselves.
2. **Ticker**: a yellow band of scrolling phrases.
3. **Headline** with portrait and the large "234".
4. **Statement text** whose words light up as you scroll.
5. **Two looks**, side by side.
6. **New arrivals row**: on large screens it holds still while scrolling moves it sideways; on phones
   you swipe it.
7. **Collection list** with a picture that follows the row you point at.
8. **Shop the look**: dots on a photo linked to products.
9. **Campaign banner**.
10. **Order in three steps**: cards that stack as you scroll.
11. **Closing line**.

## 5. Everyday changes

### WhatsApp number

In `src/content/site.ts`, set `whatsappNumber` with the country code first, for example
`'2348012345678'`. Do not start with `0`. While it is empty or invalid, the checkout buttons are
disabled and shoppers can only copy their order.

### Add or edit a product

1. Save the photos in `public/media/photos/products/`, ideally 4:5 (1200 x 1500), as `.webp`.
2. Add an entry to `PRODUCTS` in `src/content/catalog.ts`:

   ```ts
   {
     handle: 'club-tee',                 // becomes /products/club-tee/  (must be unique)
     title: 'Club Tee',
     price: 30000,                       // whole naira, no commas
     collections: ['new-arrivals', 'tees'],
     colours: [colour('Black', 'club-tee-1', 'club-tee-2')],   // file names without .webp
     sizes: APPAREL,                     // or WAIST, ONE, or your own list
     description: 'Short description.',
     addedAt: '2026-12-01',              // used by the "Newest" sort
     soldOut: false,                     // optional
   },
   ```

3. A new colour name needs a line in `SWATCH` first.
4. `npm test`, then `npm run build`.

The first photo of a colour is the card picture. The second, if there is one, appears on hover.
The order of the list is the "Featured" order.

### Collections

Edit `COLLECTIONS` in `catalog.ts`. A product joins a collection by listing its handle. The menu,
tabs, footer and landing page list update by themselves. `all` is built in. The landing page also
links to `new-arrivals`, `outerwear`, `tees` and `denim` (see `home.ts` and `src/app/page.tsx`), so
update those links if you rename any of them.

### Landing page

Everything is in `src/content/home.ts`.

| To change                  | Edit                                                                      |
| -------------------------- | ------------------------------------------------------------------------- |
| Slides                     | `hero.slides`: add, remove or reorder; each has a picture, headline, link |
| Slide speed                | `hero.seconds`                                                            |
| Scrolling band             | `ticker`                                                                  |
| Light-up text              | `manifesto`                                                               |
| Which products are in the row | `rail.collection`                                                      |
| Collection list pictures   | `dropCovers` (one per collection)                                         |
| Shop the look              | `shopTheLook`: the picture, and a product `handle` with `x` and `y` per dot |
| Ordering steps             | `ordering`                                                                |

`x` and `y` are percentages from the left and top of the picture (the picture is shown 5:6). On each
slide, `focus` chooses which part survives cropping: `'45% 25%'` means 45% from the left and 25% from
the top. The headline sits on the right on wide screens, so use photos with open space there.

To reorder or remove whole sections, edit `src/app/page.tsx`.

### Colours and fonts

The design values are at the top of `lib/ui/theme.css` (`--dhx-bg`, `--dhx-accent` and so on). The
font is set in `src/app/layout.tsx`.

## 6. The reusable library

`lib/` knows nothing about DHX 234. Everything brand-specific is passed in, so another shop can reuse
it by writing its own `src/content/`.

**`@dhx/commerce`**: `formatNaira`, bag functions (`addItem`, `setQuantity`, `toLines`, `subtotal`),
`inCollection`, `filterProducts`, `sortProducts`, `searchProducts`, `orderMessage`, `whatsappUrl`.
Currency is fixed to naira.

**`@dhx/ui`**

| Group   | Components                                                                          |
| ------- | ----------------------------------------------------------------------------------- |
| Frame   | `Header`, `Footer`                                                                  |
| Landing | `HeroSlider`, `Ticker`, `Statement`, `Manifesto`, `LookPair`, `DropList`           |
| Landing | `ShopTheLook`, `CampaignSplit`, `Steps`, `Closing`                                 |
| Shop    | `ProductGrid`, `ProductRail`, `CollectionView`, `ProductDetail`, `SearchView`, `SectionHeading` |
| Bag     | `CartProvider`, `useCart`, `CartDrawer`, `CheckoutButton`                           |
| Basics  | `ArrowLink`, `Pill`, `Button`, `Stepper`, `Drawer`                                  |
| Motion  | `ScrollReveal`, `step`, `onScrollFrame`                                             |

The bag stores only what was chosen. Names and prices are always read from the current catalogue, so
a price change shows up in saved bags, and removed or sold-out items drop out.

## 7. Animations

All of it is plain CSS plus one small component, with no animation package.

| Where            | What moves                                                                   |
| ---------------- | ---------------------------------------------------------------------------- |
| Hero             | Slides wipe across, photo slowly zooms out, headline rises word by word      |
| Ticker           | Scrolls without end; pauses on hover                                         |
| Statement text   | Words light up with scrolling                                                |
| New arrivals row | Moves sideways with scrolling on large screens, with a progress line         |
| Shop the look    | Dots pulse; dot and product highlight each other                             |
| Ordering steps   | Cards stack on top of one another                                            |
| Headline section | Text rises, portrait wipes upward, the big number slides in                  |
| Two looks        | Photos wipe in one after the other; zoom on hover                            |
| Collection list  | Rows appear in sequence; text and arrow shift on hover                       |
| Campaign         | Photo wipes in, number slides, blue panel rises; zoom on hover               |
| Product grids    | Cards rise in a short stagger; second photo and zoom on hover                |
| Collection page  | Title rises; the grid replays when you re-sort or change availability        |
| Product page     | Photos settle in, again when the colour changes; buy panel rises             |
| Header           | Bag count pops when it changes                                               |
| Menu and bag     | Panels slide in and out; menu links stagger                                  |

How to use it (rules in `lib/ui/motion.css`):

```tsx
<h2 data-enter>Plays when it appears</h2>
<h2 data-reveal>Plays when scrolled into view</h2>
<div data-reveal="wipe"><img src="..." alt="" /></div>
<p data-reveal style={step(2)}>Two beats later</p>
```

- `data-enter`: rise by default, or `"fade"`, `"settle"`, `"pop"`.
- `data-reveal`: rise by default, or `"slide"`, `"wipe"` (wraps an image).
- `--dhx-step` sets the gap between staggered items.

**Slideshow controls:** the bars jump to a slide, the round button pauses, arrow keys work when the
slideshow has keyboard focus, and phones can swipe. It also holds still while someone is using it
from the keyboard.

Visitors who turn on "reduce motion" on their device get no automatic movement: the slideshow only
changes when they ask, and the product row scrolls normally. Text and pictures stay visible if
JavaScript fails. Very old browsers may skip the panel slide.

## 8. Photos

The pictures are free stock photos from Burst, listed in [CREDITS.md](CREDITS.md). **They are not
photos of your products.** Replace the product pictures, names and prices with your real items before
taking orders, otherwise buyers will expect what they see. Burst also does not guarantee model or
brand permissions, which is one more reason to use your own shoot for anything promotional.

## 9. Before launch

- [ ] WhatsApp number added and one test order received
- [ ] Real products, prices, sizes, descriptions and photos
- [ ] `sand-tee` is marked sold out only to show the badge
- [ ] Footer note in `site.ts` updated
- [ ] Delivery, returns and contact details added (the site has none yet)
- [ ] Checked on a real phone

## 10. Limits

No card payments, stock counts, customer accounts, order history, discount codes or admin screen. Each
of those needs a server or an outside service.
