# Tadix Artz: Store

A product catalog site with a real shopping cart for Tadix Artz. Checkout
collects the customer's details, then opens WhatsApp with the order
pre-filled so the sale is confirmed and paid for in chat, no payment
gateway needed.

Products are managed through Sanity, a free headless CMS, so the client
can add and edit products themselves without touching code.

## Brand details already wired in

- Logo: the hand-drawn skeleton-head character, used in the header,
  footer, homepage, and as the site favicon (see `/public/logo.png` and
  the `favicon-*.png` files)
- Palette: black and white only, no color, no gradients
- Currency: Zambian Kwacha (ZMW), shown as `K` amounts (`lib/currency.js`)
- Shipping: Southern Africa region (stated on the returns/shipping page)
- Returns: 14 to 30 day window (stated on the returns page)
- WhatsApp Business number: +260964371905, already set as the default in
  `.env.local.example`
- Socials: tadixartz_apparel on Instagram, TikTok, and YouTube, linked in
  the footer and contact page

## Front and back photos

Each product now has a `frontImage` and an optional `backImage` field in
Sanity. When both are set, the product page shows a Front/Back toggle so
customers can flip between views. If only a front photo is uploaded, the
Back button is shown but disabled until a back photo is added.

## Starter products already in the code

Six real products from the catalog are wired in as a fallback
(`lib/demo-products.js`) so the site is never empty while Sanity is still
being set up: Child of God Tee, Tadix Artz Crown Tee, Tadix Artz Dino Tee,
Saints in Struggle Tee, Faith It Tee, and one more graphic tee. All are set
to "Live" at K250 with sizes S through XXL. Once real products are
published in Sanity Studio, they take over automatically and these six
disappear on their own, so there is no need to delete this file, it is
safe to leave in place permanently as a fallback.

Flag before launch: the last graphic tee uses red and green on the print,
not black and white. Every other product and the site itself stay
monochrome as specified. Confirm with the client whether that one design
is an intentional exception or needs a black and white version before it
goes live for real customers.

## Pages, one file per page

- `/`: homepage
- `/shop`: full product grid
- `/product/[slug]`: product detail with size and color picker
- `/cart`: cart with quantity controls
- `/checkout`: customer details form, generates the WhatsApp order link
- `/terms`: Terms and Conditions (general template, needs legal review)
- `/privacy`: Privacy Policy (general template, needs legal review)
- `/returns`: Shipping and Returns policy
- `/contact`: WhatsApp and social links
- `/studio`: the Sanity Studio admin, embedded in this same site

## What was deliberately left out, per the brand brief

- No purple or colored gradients
- No vague hero copy, no fake counters, reviews, or metrics
- No pill-shaped buttons
- No scroll or cursor animation
- No emoji icons anywhere in the UI or WhatsApp message
- No AI-generated images
- No "made with AI" tag anywhere

## Setup

### 1. Create a Sanity project
Go to https://www.sanity.io, sign up free with the account email you plan
to manage the store with, and create a new project. Name it something
like "Tadix Artz", keep the dataset name as `production`. Note down the
Project ID it gives you, it is a short string of letters and numbers shown
right after creating the project and in the project settings page.

You do not need to install the Sanity CLI or run any command for this.
The Studio admin is already built into this website at the `/studio`
route, it uses the same login as your sanity.io account automatically.

### 2. Configure environment variables
Copy `.env.local.example` to `.env.local`. The WhatsApp number is already
filled in. Add your Sanity Project ID.

### 3. Install dependencies
```
npm install
```

### 4. Run locally
```
npm run dev
```
Visit http://localhost:3000 for the storefront and
http://localhost:3000/studio to add the first products.

### 5. Deploy
- Push this project to a GitHub repo
- Connect the repo to Vercel (free) at vercel.com
- Add the same environment variables in Vercel's project settings
- Deploy

### 6. Point the domain at it
In Cloudflare's DNS settings, add a record pointing the domain to the
Vercel deployment (Vercel's docs show the exact record to use). If
Cloudflare's proxy causes SSL issues, switch that record to DNS only.

## Adding products (for the client)

1. Go to `yoursite.com/studio` and log in
2. Click Product, then Create new
3. Fill in name, category, price (in ZMW), description
4. Upload one or more images
5. Add variants for size and color, toggle "In Stock" off for anything
   sold out
6. Set Status to Live to publish it, Draft to hide it, or Coming Soon
7. Click Publish, it appears on the live site within about a minute

## Before launch

- Have the Terms and Privacy pages reviewed by a lawyer
- Add a real "last updated" date to both legal pages
- Swap in real product photography once the catalog is ready
- Double check the WhatsApp number and social links are correct
