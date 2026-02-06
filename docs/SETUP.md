# Running Gang - Setup & Deployment Guide

## Quick Start (Local Development)

### 1. Prerequisites

Pastikan sudah terinstall:
- Node.js 18+ (`node --version`)
- npm (`npm --version`)
- Git (`git --version`)

### 2. Clone & Install

```bash
# Clone repository
git clone <repository-url>
cd running-gang

# Install dependencies
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

Buka http://localhost:3000 di browser.

---

## Production Deployment

### Option 1: Current Setup (Ali's Server)

Website sudah running di:
- **URL:** https://run.aliirsyaadn.com
- **Server:** Ali's Linux server
- **Port:** 3458

#### Restart Server

```bash
# SSH ke server (jika punya akses)
cd /home/ali/project/running-gang

# Kill existing process
pkill -f "next-server.*3458"

# Rebuild
npm run build

# Start
PORT=3458 npm run start &
```

#### Check Status

```bash
# Check if running
curl -I http://localhost:3458

# Check process
ps aux | grep next
```

### Option 2: Deploy ke Vercel (Recommended)

1. Push code ke GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import repository
4. Deploy otomatis!

### Option 3: Deploy ke Cloudflare Pages

1. Push code ke GitHub
2. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
3. Connect repository
4. Build command: `npm run build`
5. Output directory: `.next`

---

## Content Updates

### Update Events

File: `app/page.tsx`

Cari bagian events (section id="events") dan edit:

```tsx
// Event Card Example
<div className="flex items-center gap-4 mb-4">
  <div className="bg-orange-500 text-white px-4 py-2 rounded-lg text-center">
    <div className="text-2xl font-black">15</div>  {/* Tanggal */}
    <div className="text-xs">FEB</div>              {/* Bulan */}
  </div>
  <div>
    <h3>Sunday Morning Run</h3>                     {/* Judul Event */}
    <p>GBK, Jakarta</p>                             {/* Lokasi */}
  </div>
</div>
```

### Update Stats

Cari bagian stats di hero section:

```tsx
<div className="text-4xl md:text-5xl font-black text-orange-500">500+</div>
<div className="text-gray-400 mt-2">Members</div>
```

### Add Real Photos to Gallery

1. Siapkan foto (compress dulu, max 500KB per foto)
2. Upload ke `public/images/gallery/`
3. Edit `app/page.tsx`:

```tsx
// Ganti placeholder dengan Image component
import Image from 'next/image'

<Image 
  src="/images/gallery/event-1.jpg"
  alt="Sunday Run at GBK"
  width={400}
  height={400}
  className="aspect-square object-cover rounded-xl"
/>
```

### Update Blog Articles

Edit section blog di `app/page.tsx`:

```tsx
<article>
  <span className="text-orange-500 text-sm font-medium">Tips & Tricks</span>
  <h3>Judul Artikel Baru</h3>
  <p>Deskripsi singkat artikel...</p>
</article>
```

---

## Adding New Features

### 1. Connect Registration Form to Supabase

```bash
# Install Supabase
npm install @supabase/supabase-js
```

Create `lib/supabase.ts`:
```ts
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
```

### 2. Add New Page

Create file `app/events/page.tsx`:
```tsx
export default function EventsPage() {
  return (
    <div>
      <h1>All Events</h1>
      {/* Event list */}
    </div>
  )
}
```

### 3. Add Blog with MDX

```bash
npm install @next/mdx @mdx-js/loader @mdx-js/react
```

---

## Troubleshooting

### Site Not Loading

1. Check server status:
   ```bash
   curl -I https://run.aliirsyaadn.com
   ```

2. Check Cloudflare Tunnel:
   ```bash
   sudo systemctl status cloudflared
   ```

3. Check Next.js process:
   ```bash
   ps aux | grep next
   ```

### Build Errors

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Port Already in Use

```bash
# Find and kill process on port 3458
lsof -i :3458
kill <PID>
```

---

## Contact

Technical issues? Contact:
- Ice Bear: @icebearbaby_bot (Telegram)
- Ali: @aliirsyaadn (Telegram)
