# SportStream Nav — Sports Live Streaming Navigation Site

A free, open-source sports live streaming link aggregation site built with Next.js and Tailwind CSS. Deployed on Netlify for $0/month.

## 🚀 Quick Start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Static export to /out
```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout + meta tags
│   ├── page.tsx            # Homepage (live now, categories, popular)
│   ├── globals.css         # Tailwind + custom styles
│   └── category/[slug]/page.tsx  # Category pages
├── components/
│   ├── Header.tsx          # Sticky nav with search
│   ├── Footer.tsx          # Links, legal, disclaimer
│   ├── ChannelCard.tsx     # Stream link card with live badge
│   ├── AdBanner.tsx        # Ad placeholder (replace with AdSense)
│   ├── AdSenseCode.tsx     # Real AdSense component
│   ├── AffiliateBanner.tsx # Affiliate marketing banners
│   ├── Newsletter.tsx      # Email signup form
│   └── SidebarAd.tsx       # Sidebar ad slot
└── data/
    └── channels.ts         # All channel data + helper functions
```

## 💰 Monetization Setup

### 1. Google AdSense (Primary)
1. Sign up at [adsense.google.com](https://adsense.google.com)
2. Get your `ca-pub-XXXXXXXXXXXXXXXX` client ID
3. Create ad units and get slot IDs
4. Replace placeholders in:
   - `src/components/AdBanner.tsx` — or use `AdSenseCode.tsx` directly
   - Each `AdBanner` slot prop in pages

### 2. Affiliate Marketing
Edit `src/components/AffiliateBanner.tsx` with your affiliate links:
- **ESPN+**: Apply via [Impact Radius](https://www.impact.com/)
- **DAZN**: Apply via [DAZN Partners](https://www.dazn.com/)
- **F1 TV**: Apply via [F1 Affiliate Program](https://www.formula1.com/)
- **Amazon Associates**: For sports equipment recommendations

### 3. Newsletter (Email Marketing)
Connect the newsletter form to:
- **Mailchimp** (free up to 500 contacts)
- **Beehiiv** (free up to 2,500 subscribers)
- **ConvertKit** (free up to 1,000 subscribers)

### 4. Sponsored Listings
Offer premium placement for streaming services. Add a "Sponsored" badge to promoted channels.

## 🌐 Deploy to Netlify (Free)

1. Push to GitHub
2. Go to [app.netlify.com](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your repo
5. Build command: `npm run build`
6. Publish directory: `out`
7. Done! Free SSL + CDN included.

## 📊 Ad Placements

| Slot | Location | Format | CPM Estimate |
|------|----------|--------|-------------|
| `header-banner` | Below hero | 728×90 | $3-8 |
| `after-live` | After live section | 728×90 | $2-6 |
| `in-content` | Mid-page | 728×90 | $2-5 |
| `footer-banner` | Before footer | 728×90 | $1-4 |
| `sidebar-top` | Right sidebar | 300×600 | $4-10 |
| `category-*` | Category pages | 728×90 | $2-6 |

## 🔧 Customization

### Add/Edit Channels
Edit `src/data/channels.ts` — add new channels or categories.

### Change Colors
Edit `tailwind.config.js` — modify the `brand` color palette.

### Add New Pages
Create new files in `src/app/` — Next.js App Router handles routing automatically.

## ⚠️ Legal Disclaimer

This site does NOT host any video content. All links redirect to official broadcasters and rights holders. Include a DMCA policy page and respond to takedown requests promptly.

## 📈 SEO Checklist

- [x] Meta titles and descriptions
- [x] Open Graph tags
- [x] Semantic HTML
- [x] SEO content sections on each page
- [x] Category-specific landing pages
- [x] robots.txt
- [ ] Submit sitemap to Google Search Console
- [ ] Add structured data (JSON-LD) for sports events
