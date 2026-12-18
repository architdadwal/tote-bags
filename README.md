# The Tote Spot — React storefront

A mobile-first Vite + React storefront built from the supplied product images.

## Run locally

```bash
npm install
npm run dev
```

## Build for hosting

```bash
npm run build
```

Upload the contents of `dist/` to your hosting public folder (for example, `public_html`).

## Connect the brand's WhatsApp

Open `src/main.jsx` and set `WHATSAPP_NUMBER` near the top to the business number in international format, with digits only. Example: `919876543210`. This updates the product enquiry buttons, floating WhatsApp button and cart checkout link. Leave it blank to let the visitor choose a WhatsApp contact.

## Edit products

Product names, categories, descriptions, image paths and sample prices are in the `products` array in `src/main.jsx`. Sample prices currently range from ₹2,090 to ₹3,990 and can be changed at any time.
