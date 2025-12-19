# Unique Greek Tours - Setup & Customization Guide

## 🚀 Quick Start (5 Minutes)

### Step 1: Install Dependencies
```bash
cd unique-greek-tours
npm install --legacy-peer-deps
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open Browser
Navigate to `http://localhost:3000`

You should see your new Unique Greek Tours website! 🎉

---

## 📋 Essential Customizations

### 1. Add Your Logos (REQUIRED)

Create these files in `/public/images/`:

- **unique-logo.svg** - Main logo (used in navigation)
- **unique-logo-white.svg** - White version for footer
- **tripadvisor-logo.png** - Your TripAdvisor badge
- **trustpilot-logo.png** - Your Trustpilot badge  
- **eot-logo.png** - Greek Tourism Organization logo
- **hatta-logo.png** - HATTA certification logo

**Temporary solution:** The site will work with placeholder paths, but images won't show until you add them.

### 2. Update Contact Information

Edit these files:

**components/Navigation.tsx** (lines 12-19)
```typescript
// Update phone and email
<a href="tel:+302751067616">YOUR PHONE</a>
<a href="mailto:info@uniquegreektours.com">YOUR EMAIL</a>
```

**components/Footer.tsx** (lines 137-168)
```typescript
// Update all contact details
<a href="tel:+302751067616">YOUR PHONE</a>
<a href="mailto:info@uniquegreektours.com">YOUR EMAIL</a>
// Update address, social media links
```

### 3. Replace Images with Your Own

Currently using Unsplash placeholders. To use your own images:

**Option A: Use /public/ folder**
```typescript
// In any page component
<Image src="/images/your-photo.jpg" ... />
```

**Option B: Keep external URLs**
```typescript
// Current approach (works but slower)
<Image src="https://images.unsplash.com/photo-xxx" ... />
```

### 4. Update Tour Listings

Edit `app/tours/page.tsx`:

- Change tour titles, descriptions, prices
- Update duration, group sizes
- Modify highlights
- Change tour slugs (URLs)

### 5. Customize Colors (Optional)

Edit `tailwind.config.ts`:

```typescript
colors: {
  amber: {
    500: '#f59e0b',  // Change this to your brand color
  }
}
```

---

## 🎨 Design Customization

### Change Hero Images

**Homepage Hero** (`app/page.tsx`, line 13):
```typescript
<Image
  src="/images/hero-peloponnese.jpg"  // Your image
  alt="Peloponnese"
  ...
/>
```

### Modify Font Styles

**Change Fonts** (`app/layout.tsx`):
```typescript
// Replace with your preferred Google Fonts
import { Montserrat, Lora } from "next/font/google";
```

### Adjust Spacing

All sections use Tailwind classes:
- `py-24` = padding top/bottom (24 = 6rem)
- `mb-6` = margin bottom (6 = 1.5rem)
- Change numbers: `py-32`, `py-16`, etc.

### Button Styles

Defined in `app/globals.css` (lines 39-53):
```css
.btn-primary {
  @apply px-8 py-3 bg-amber-500 ...
}
```

---

## 📄 Content Updates

### Homepage (`app/page.tsx`)

**Hero Text** (line 18):
```typescript
<h1>We design original journeys to
  <span>THE PELOPONNESE</span>  // Change destination
</h1>
```

**Stats** (lines 59-77):
```typescript
<div>500+</div>  // Update your numbers
<div>Happy Travelers</div>
```

**Tour Cards** (lines 165-228):
Add, remove, or modify tour cards.

### About Page (`app/about/page.tsx`)

**Company Story** (lines 45-58):
Rewrite with your actual company history.

**Team Members** (lines 93-125):
Update with your actual team photos and bios.

### Tours Page (`app/tours/page.tsx`)

**Tour Grid** (lines 70-200):
Each `<TourDetailCard>` is one tour listing.

**To add a new tour:**
```typescript
<TourDetailCard
  image="your-image.jpg"
  category="Private Tour"
  title="Your Tour Name"
  duration="Full Day"
  groupSize="Up to 8"
  price="From €95"
  rating={4.9}
  reviews={150}
  highlights={["Point 1", "Point 2"]}
  slug="your-tour-url"
/>
```

---

## 🔗 Pages to Create Next

These pages are linked but don't exist yet:

### 1. Individual Tour Pages
Create: `app/tours/[slug]/page.tsx`

Template for single tour detail page with:
- Large photo gallery
- Detailed itinerary
- Pricing breakdown
- Booking form
- Reviews section

### 2. Destination Pages
Create: `app/destinations/[slug]/page.tsx`

One page for each destination:
- Mycenae
- Epidaurus  
- Nafplio
- Ancient Olympia
- Delphi

### 3. Utility Pages
- `app/terms/page.tsx` - Terms & Conditions
- `app/privacy/page.tsx` - Privacy Policy
- `app/transfers/page.tsx` - Transfer services
- `app/fleet/page.tsx` - Vehicle showcase
- `app/blog/page.tsx` - Travel blog

---

## 🚢 Deployment

### Deploy to Vercel (Recommended - FREE)

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/unique-greek-tours.git
git push -u origin main
```

2. **Deploy on Vercel:**
- Go to [vercel.com](https://vercel.com)
- Click "Import Project"
- Select your GitHub repo
- Click "Deploy"

**Your site will be live in 2 minutes!**

### Custom Domain Setup

In Vercel dashboard:
1. Go to Settings → Domains
2. Add `uniquegreektours.com`
3. Update DNS records at your registrar
4. Vercel handles SSL automatically

---

## 🎯 SEO Optimization

### Update Meta Tags

Edit `app/layout.tsx` (lines 18-36):
```typescript
export const metadata = {
  title: "Your Custom Title",
  description: "Your custom description",
  // Add keywords, Open Graph, etc.
}
```

### Add Structured Data

For better Google search results, add JSON-LD:
```typescript
// In any page component
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "name": "Unique Greek Tours",
  ...
}
</script>
```

### Image Alt Text

Always include descriptive alt text:
```typescript
<Image 
  src="..."
  alt="Ancient theater of Epidaurus with tourists"  // Descriptive!
/>
```

---

## 📱 Mobile Optimization

The site is already mobile-responsive, but test on actual devices:

### Testing Checklist
- [ ] Navigation menu works on mobile
- [ ] Contact form is easy to fill
- [ ] Images load quickly
- [ ] Buttons are large enough to tap
- [ ] Text is readable without zooming

### Mobile-Specific Adjustments

Hide/show elements:
```typescript
<div className="hidden md:block">Desktop only</div>
<div className="block md:hidden">Mobile only</div>
```

---

## 🔧 Common Customizations

### Change Primary Color Throughout Site

Find/Replace in all files:
- `amber-500` → `blue-500` (or your color)
- `amber-600` → `blue-600`
- `amber-400` → `blue-400`

### Add Google Analytics

In `app/layout.tsx`:
```typescript
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```

### Add Live Chat (Tawk.to, Intercom, etc.)

Add script in `app/layout.tsx` before closing `</body>`

### Integrate Booking System

Replace contact forms with:
- FareHarbor
- Bokun
- TrekkSoft
- Custom booking API

---

## 🐛 Troubleshooting

### Images Not Showing
1. Check file paths in `/public/images/`
2. Verify Next.js config allows domain in `next.config.mjs`

### Styling Looks Wrong
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

### Build Errors
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Font Issues
Make sure Google Fonts are loaded in `app/layout.tsx`

---

## 📚 Additional Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Lucide Icons**: https://lucide.dev/icons
- **Image Optimization**: Use WebP format, compress before upload

---

## ✅ Final Checklist Before Launch

- [ ] All logos replaced
- [ ] Contact info updated
- [ ] Social media links working
- [ ] Tour prices correct
- [ ] Images optimized (WebP, compressed)
- [ ] Mobile tested
- [ ] Forms working
- [ ] SSL certificate active
- [ ] Google Analytics installed
- [ ] 404 page created
- [ ] Sitemap generated
- [ ] robots.txt configured

---

## 🆘 Need Help?

If you need assistance:
1. Check error messages in browser console
2. Review Next.js documentation
3. Search error messages on Stack Overflow
4. Verify all file paths are correct

---

**You're all set! Your Unique Greek Tours website is ready to go live! 🇬🇷**
