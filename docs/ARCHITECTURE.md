# Running Gang - Architecture Documentation

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        INTERNET                              │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                   CLOUDFLARE EDGE                            │
│  • SSL/TLS termination                                       │
│  • DDoS protection                                           │
│  • CDN caching                                               │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│              CLOUDFLARE TUNNEL (icebearbaby)                 │
│  • Secure connection to origin                               │
│  • No exposed ports                                          │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                    ALI'S SERVER                              │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Next.js Application                     │    │
│  │  • Port: 3458                                        │    │
│  │  • Static generation (SSG)                           │    │
│  │  • React Server Components                           │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

## Component Architecture

### Frontend Components

```
app/
├── layout.tsx          # Root layout
│   ├── Metadata        # SEO tags
│   ├── Font loading    # Inter font
│   └── Body wrapper    # HTML structure
│
└── page.tsx            # Homepage
    ├── Navigation      # Fixed top nav
    ├── Hero Section    # Main landing
    ├── About Section   # Core values
    ├── Events Section  # Upcoming runs
    ├── Gallery Section # Photo grid
    ├── Blog Section    # Article previews
    ├── Join Section    # Registration form
    └── Footer          # Links & copyright
```

### Styling Architecture

```
globals.css
├── Tailwind imports
├── CSS variables
│   └── --font-inter
├── Custom scrollbar
├── Animation overrides
└── Selection color
```

## Data Flow (Current)

```
Static Content (hardcoded in page.tsx)
         │
         ▼
    React Render
         │
         ▼
    HTML Output
         │
         ▼
   Client Browser
```

## Data Flow (Planned with Supabase)

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Supabase   │────▶│   Next.js    │────▶│   Browser    │
│   Database   │     │   API/SSR    │     │              │
└──────────────┘     └──────────────┘     └──────────────┘
       ▲                                         │
       │                                         │
       └─────────────────────────────────────────┘
                    Form Submissions
```

## Deployment Architecture

### Files Involved

| File | Location | Purpose |
|------|----------|---------|
| Application | `/home/ali/project/running-gang` | Source code |
| Tunnel Config | `/etc/cloudflared/config.yml` | Route mapping |
| Tunnel Creds | `/home/ali/.cloudflared/*.json` | Authentication |

### Service Management

```bash
# Cloudflared (systemd)
sudo systemctl status cloudflared
sudo systemctl restart cloudflared

# Next.js (manual)
PORT=3458 npm run start
```

## Performance Considerations

### Current Optimizations

1. **Static Generation (SSG)**
   - Pages pre-rendered at build time
   - Fast TTFB (Time to First Byte)

2. **Tailwind CSS**
   - Only used classes included
   - Minimal CSS bundle

3. **Next.js Image Optimization**
   - Automatic WebP conversion (when using next/image)
   - Lazy loading

4. **Cloudflare CDN**
   - Edge caching
   - Brotli compression

### Future Optimizations

- [ ] Image optimization for gallery
- [ ] Font subsetting
- [ ] Critical CSS extraction
- [ ] Service Worker for offline support

## Security

### Current Measures

1. **Cloudflare Tunnel**
   - No open ports on server
   - All traffic through Cloudflare

2. **HTTPS Only**
   - SSL/TLS at Cloudflare edge
   - HSTS headers

3. **No Sensitive Data**
   - Static site, no database yet
   - No authentication required

### Future Security (when adding features)

- [ ] Form validation & sanitization
- [ ] Rate limiting for API routes
- [ ] CSRF protection
- [ ] Supabase Row Level Security (RLS)

## Monitoring

### Currently Available

- Cloudflare Analytics (traffic, requests)
- Server logs via journalctl

### Recommended Additions

- [ ] Vercel Analytics or Plausible
- [ ] Error tracking (Sentry)
- [ ] Uptime monitoring

## Scaling Considerations

### Current Capacity

- Single server deployment
- Suitable for: < 10,000 daily visitors

### If Traffic Grows

1. **Option A: Stay on Current Server**
   - Add pm2 for process management
   - Increase server resources

2. **Option B: Move to Platform**
   - Vercel (recommended for Next.js)
   - Cloudflare Pages

3. **Option C: Containerize**
   - Docker + Docker Compose
   - Easy horizontal scaling
