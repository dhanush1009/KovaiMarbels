# Kovai Marbles & Granites – Website Recreation

A faithful recreation of the official [Kovai Marbles & Granites](https://www.kovaimarblesandgranites.com/) website.

## 🏛️ Business Overview
* **Company Name:** Kovai Marbles & Granites (*KOVAI MARBLES GRANITES*)
* **Established:** 1999
* **Chief Executive Officer (CEO):** Mr. Abhishek Mehta
* **Business Type:** Trader, Wholesaler, Retailer and Supplier
* **Location:** SF.No.360/2, Near J.M Hospital, Thadagam Road, Edayarpalayam, Coimbatore – 641025, Tamil Nadu, India.
* **GST Number:** `33AEAPA8985N1Z5`
* **Direct Helpline:** `+91 73137 26756` / `+91 93631 02142`

---

## ✨ Features & Architecture

### 1. Header & Navigation
* Fixed/sticky header with top contact banner (`+91 73137 26756`, `+91 93631 02142`)
* Brand logo with `KM` emblem and gold accents
* Desktop dropdown menu for Products: All Products, Granite, Marble, Full Body Tiles
* Mobile responsive slide-out hamburger navigation
* Direct "Call Now" and "Get Quote" quick actions

### 2. Homepage Sections
1. **Hero Banner:** Premium granite texture background, headline, trust badges, and CTA buttons (Send Inquiry, Explore Products, Call Now).
2. **Featured Products:** Product grid featuring top stone varieties with specifications, price indicator, and inquiry triggers.
3. **Company Introduction:** Verbatim business profile highlighting 1999 establishment, Coimbatore operations, wholesale/retail capabilities, and residential/commercial applications.
4. **Product Categories:** Visual cards for Granite, Marble, and Full Body Tiles, plus listing of natural stones (Kota, Tandur, Shahabad, Mandana, Kadappa).
5. **New Arrivals:** Spotlight on *S White Polished Granite Slab* and *Black Galaxy Granite Slab*.
6. **Why Choose Us:** 6 key value propositions based on genuine business strengths (25+ years experience, wide selection, reliable quarry sourcing, bulk supply capabilities).
7. **Inquiry CTA:** "Find the Perfect Stone for Your Space" with instant Send Inquiry and Call Now buttons.
8. **Footer:** Comprehensive footer with company information, quick links, category navigation, full address, GST number, and social links.

### 3. Dedicated Pages & Routing
* `/` – Homepage
* `/company-profile` – Detailed company background, CEO leadership (Mr. Abhishek Mehta), infrastructure, quality assurance, and factsheet table.
* `/products` – Complete catalog with category filtering, real-time search, sorting (Featured, Newest, A-Z), and pagination / load more.
* `/granite` – Pre-filtered catalog for natural granite slabs and tiles.
* `/marble` – Pre-filtered catalog for Indian and imported marble.
* `/tiles` – Pre-filtered catalog for full-body, vitrified, and parking tiles.
* `/products/:slug` – Individual product detail pages with gallery, full specifications table (Color, Finish, Thickness, Size, Applications, Type, MOQ), embedded price quote form, and related products.
* `/contact` – Contact details, direct calling, executive contact, Google Maps location embed, and interactive requirement submission form.

### 4. Interactive Inquiry System
* Global `InquiryModal` triggered by any "Send Inquiry" button across product cards, hero, and CTA sections.
* Automatically pre-populates the selected product.
* Form validation for required fields (Name, Phone).
* Instant WhatsApp redirect with pre-formatted inquiry text.
* Phone call links dialed directly to `+91 73137 26756`.

---

## 🖼️ Original Images
All primary granite and marble images were downloaded directly from Kovai Marbles & Granites' trade CDN (`cpimg.tistatic.com`) and stored locally in `/public/images/`:
* `s-white.jpg` – S White Polished Granite Slab
* `black-galaxy.jpg` – Black Galaxy Granite Slab
* `sira-grey.jpg` – Sira Grey Granite Slab
* `ruby-red.jpg` – Ruby Red Granite Slab
* `green-hassan.jpg` – Green Hassan Granite Slab
* `zubrana.webp` – Zubrana Polished Granite
* `p-white.webp` – P White Granite
* `tan-brown.webp` – Tan Brown Granite
* `tumkur-red.webp` – Tumkur Red Granite
* `black-pearl.webp` – Black Pearl Granite
* `rajshree-red.webp` – Rajshree Red Granite
* `coffee-brown.webp` – Coffee Brown Granite
* `coin-black-lapotra.webp` – Coin Black Lapotra Granite Slab
* `cotton-white.webp` – Cotton White Granite
* `jakaranda-pink.webp` – Jakaranda Pink Granite
* `retro-white.webp` – Retro White Granite

---

## 🚀 Running the Project

### Development Server
```bash
npm run dev
```

### Production Build & Preview
```bash
npm run build
npm run preview
```
