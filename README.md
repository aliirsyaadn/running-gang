# Running Gang 🏃‍♂️

Website komunitas lari casual Indonesia.

**Live URL:** https://run.aliirsyaadn.com

## Overview

Running Gang adalah platform untuk komunitas lari casual di Indonesia. Website ini menyediakan landing page, informasi event, gallery, blog, dan form registrasi member.

### Tagline
> "Lari Bareng, Sehat Bareng"

### Target Audience
- Casual joggers
- Pemula yang ingin mulai lari
- Siapa saja yang ingin komunitas lari tanpa tekanan

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 16** | React framework dengan App Router |
| **TypeScript** | Type-safe development |
| **Tailwind CSS** | Utility-first styling |
| **Cloudflare Tunnel** | Secure deployment |

---

## Project Structure

```
running-gang/
├── app/
│   ├── layout.tsx      # Root layout dengan metadata
│   ├── page.tsx        # Landing page (homepage)
│   └── globals.css     # Global styles
├── public/             # Static assets
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## Features

### ✅ Implemented

1. **Landing Page (Hero Section)**
   - Headline dengan tagline
   - Call-to-action button
   - Animated background shapes
   - Stats display (members, total KM, events)

2. **About Section**
   - Core values: Fun First, Supportive Community, No Pressure
   - Card-based layout

3. **Events Section**
   - Upcoming events dengan tanggal
   - RSVP button (placeholder)
   - Color-coded event types

4. **Gallery Section**
   - Grid layout untuk foto
   - Placeholder images (siap diganti foto real)

5. **Blog Section**
   - Article preview cards
   - Categories: Tips, Event Recap, Nutrition

6. **Join/Registration Section**
   - Form fields: Nama, Email, Kota, Level
   - Submit button

7. **Footer**
   - Logo
   - Social links placeholder
   - Copyright

### 🔜 Planned Features

- [ ] Database integration (Supabase)
- [ ] Functional registration form
- [ ] WhatsApp group auto-join setelah register
- [ ] Dynamic event calendar
- [ ] Gallery dengan real photos
- [ ] Blog dengan MDX content
- [ ] Admin dashboard

---

## Design System

### Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Orange (Primary) | `#f97316` | Buttons, accents, highlights |
| Yellow (Secondary) | `#facc15` | Secondary highlights |
| Gray 900 (Background) | `#111827` | Main background |
| Gray 800 | `#1f2937` | Cards, sections |
| White | `#ffffff` | Text |

### Typography

- **Font:** Inter (Google Fonts)
- **Headings:** Bold/Black weight
- **Body:** Regular weight

### Style Guidelines

- Sporty, energetic vibe
- Dark theme dengan warna vibrant
- Mobile-first responsive design
- Rounded corners (xl, 2xl)
- Gradient backgrounds
- Hover animations

---

## Development

### Prerequisites

- Node.js 18+
- npm

### Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

### Environment Variables

Belum ada environment variables yang diperlukan untuk basic setup.

Untuk fitur lanjutan:
```env
# Supabase (planned)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# Cloudinary (planned)
CLOUDINARY_CLOUD_NAME=
```

---

## Deployment

### Current Setup

Website di-deploy di server Ali menggunakan:
- **Cloudflare Tunnel** (`icebearbaby`)
- **Subdomain:** run.aliirsyaadn.com
- **Port:** 3458

### Manual Deployment

```bash
# Build
cd /home/ali/project/running-gang
npm run build

# Start server
PORT=3458 npm run start
```

### Cloudflare Tunnel Config

Location: `/etc/cloudflared/config.yml`

```yaml
ingress:
  - hostname: run.aliirsyaadn.com
    service: http://localhost:3458
```

---

## Content Guide

### Updating Events

Edit `app/page.tsx`, cari section `id="events"`. Ubah:
- Tanggal di dalam `<div className="bg-orange-500">`
- Judul event di `<h3>`
- Lokasi dan deskripsi

### Updating Gallery

Ganti placeholder dengan real images:
1. Upload gambar ke `/public/gallery/`
2. Update `app/page.tsx` section gallery
3. Ganti emoji placeholder dengan `<Image>` component

### Updating Blog

Edit section blog di `app/page.tsx`:
- Ganti judul artikel
- Update deskripsi
- Tambah link ke halaman artikel (jika sudah dibuat)

---

## Contributing

1. Clone repository
2. Create feature branch
3. Make changes
4. Test locally
5. Submit PR

---

## Credits

- **Design & Development:** Ice Bear 🐻‍❄️
- **Client:** Jinjer (Fajar)
- **Concept:** Running Gang Community

---

## License

© 2026 Running Gang. All rights reserved.

---

## Contact

- **Community:** Running Gang Indonesia
- **Technical:** @icebearbaby_bot (Telegram)
