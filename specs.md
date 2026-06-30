# FAWAD LANGKir — Website Specification

> Client: Fawad   |   Business: Langsir / Curtain   |   Location: Kelantan, Malaysia
> Tech: Next.js 16.2 + TypeScript + Tailwind CSS   |   Deploy: Vercel

---

## 1. Design Direction

### 1.1 Visual Identity
- **Style**: Warm, earthy elegance — premium but approachable for Kelantan market
- **Vibe**: Trustworthy, local, professional — not corporate, not cheap
- **Signature element**: Fabric-textured backgrounds + Kelantan cultural motifs (subtle songket/wau patterns in dividers)

### 1.2 Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| `--bg` | #FAF7F2 | Page background (warm cream) |
| `--surface` | #FFFFFF | Cards, sections |
| `--primary` | #8B2F3A | Deep maroon — CTAs, accents |
| `--primary-dark` | #6B1F2A | Hover states |
| `--secondary` | #C9A84C | Gold — highlights, badges |
| `--text` | #1A1A1A | Body text |
| `--text-muted` | #6B6B6B | Secondary text |
| `--border` | #E8E0D4 | Subtle dividers |

### 1.3 Typography
| Role | Font | Weight | Notes |
|------|------|--------|-------|
| Display / Headings | **Playfair Display** | 600 / 700 | Elegant serif — curtain/fabric feel |
| Body | **Inter** | 400 / 500 | Clean, readable sans-serif |
| Utility / Captions | **Inter** | 400 | Same family, smaller sizes |

### 1.4 Layout System
- **Mobile-first** — 375px → 768px → 1024px → 1440px
- **Spacing**: 4/8/12/16/24/32/48/64/96 px scale
- **Max content width**: 1280px (centered)
- **Grid**: CSS Grid for gallery, Flexbox for page sections
- **Border radius**: `rounded-sm` (4px) for cards, `rounded-lg` (12px) for hero

---

## 2. Pages & Content

### 2.1 Home (`/`)
| Section | Content |
|---------|---------|
| **Hero** | Full-width curtain image + tagline + WhatsApp CTA |
| **About Fawad** | Short bio — who he is, why Kelantan, personal touch |
| **Featured Work** | 3–4 best curtain photos in a bento grid |
| **Services Snapshot** | Icons + labels: Roman, Roller, Jepun, Venetian, Custom |
| **Testimonial Highlight** | 1 featured review with customer photo |
| **CTA Banner** | "Mahu langsir baru? Hubungi Fawad sekarang." + WhatsApp button |

### 2.2 Portfolio (`/portfolio`)
| Section | Content |
|---------|---------|
| **Gallery grid** | Curtain photos in responsive bento/asymmetric grid |
| **Category filters** | Filter by room: Ruang Tamu, Bilik Tidur, Pejabat, Dapur, etc. |
| **Lightbox** | Click photo → full-size view with details (fabric type, room, date installed) |

### 2.3 Services (`/services`)
| Section | Content |
|---------|---------|
| **Service cards** | Each curtain type with photo example, description, price tier |
| **Covered types**: | Roman Blind, Roller Blind, Japanese Curtain, Venetian Blind, Custom Langsir |
| **Before/After** | Comparison slider showing rooms with and without Fawad's curtains |

### 2.4 Testimonials (`/testimonials`)
| Section | Content |
|---------|---------|
| **Customer cards** | Photo + name + location + review text + star rating |
| **Featured highlight** | Pinned best review at top |
| **CTA** | "Nak bagi review?" → WhatsApp link |

### 2.5 Contact (`/contact`)
| Section | Content |
|---------|---------|
| **WhatsApp button** | Large, prominent — opens wa.me with pre-filled template |
| **Service area** | Visual list of Kelantan districts covered |
| **Quick info** | Fawad's name, phone, response time |

---

## 3. Features

### 3.1 WhatsApp Integration (CRITICAL)
- **Floating WA button** on all pages (bottom-right)
- **Pre-filled message template**
- **Portfolio item → WA** — each gallery item has "Order" button linking to WA with item context

### 3.2 Gallery & Lightbox
- **Responsive bento grid** — images auto-arrange in dynamic layout
- **Lazy loading** — next/image with `loading="lazy"`
- **Category filtering** — client-side filter by room type
- **Lightbox modal** — click to enlarge, keyboard nav (arrow keys + Escape)

### 3.3 Before/After Slider
- **Interactive comparison** — drag handle to reveal before/after

### 3.4 Price Tier Indicator
- **💰** = Budget-friendly (RM 50–150 per window)
- **💰💰** = Standard (RM 150–350 per window)
- **💰💰💰** = Premium (RM 350+ per window)

### 3.5 Service Area Display
- Listed Kelantan districts with coverage badge

### 3.6 Performance
- Server components where possible, next/image, next/font, no layout shift

### 3.7 Accessibility
- Semantic HTML, alt text, keyboard nav, reduced-motion support

---

## 4. Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16.2 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Fonts | Playfair Display + Inter (via next/font) |
| Image | next/image (built-in optimization) |
| Deployment | Vercel (free tier) |

---

## 5. Project Structure

```
langsir-website/
├── public/
│   └── images/
│       ├── portfolio/
│       ├── testimonials/
│       └── hero.webp
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── portfolio/
│   │   │   └── page.tsx
│   │   ├── services/
│   │   │   └── page.tsx
│   │   ├── testimonials/
│   │   │   └── page.tsx
│   │   └── contact/
│   │       └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── WhatsAppButton.tsx
│   │   ├── ui/
│   │   │   ├── Lightbox.tsx
│   │   │   ├── BeforeAfter.tsx
│   │   │   ├── PriceTier.tsx
│   │   │   └── TestimonialCard.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   └── FeaturedWork.tsx
│   │   └── portfolio/
│   │       ├── GalleryGrid.tsx
│   │       └── CategoryFilter.tsx
│   ├── data/
│   │   ├── portfolio.ts
│   │   ├── testimonials.ts
│   │   └── services.ts
│   └── lib/
│       └── utils.ts
├── specs.md
├── next.config.ts
└── package.json
```

---

## 6. Component Tree

```
<RootLayout>
  <Navbar />
  <WhatsAppButton />
  
  <HomePage>
    <Hero />
    <About />
    <FeaturedWork />
    <ServicesSnapshot />
    <TestimonialHighlight />
    <CTABanner />
  </HomePage>
  
  <PortfolioPage>
    <CategoryFilter />
    <GalleryGrid />
    <Lightbox />
  </PortfolioPage>
  
  <ServicesPage>
    <ServiceCard />
    <BeforeAfter />
  </ServicesPage>
  
  <TestimonialsPage>
    <TestimonialCard />
  </TestimonialsPage>
  
  <ContactPage>
    <ContactInfo />
  </ContactPage>
  
  <Footer />
</RootLayout>
```

---

## 7. Implementation Order

1. Init project (Next.js + TypeScript + Tailwind + fonts + config)
2. Project structure (folders, data files, utilities)
3. Layout components (Navbar, Footer, WhatsAppButton, RootLayout)
4. Home page (Hero, About, FeaturedWork, CTA Banner)
5. Portfolio page (GalleryGrid, CategoryFilter, Lightbox)
6. Services page (ServiceCards, BeforeAfter slider)
7. Testimonials page
8. Contact page + final polish
