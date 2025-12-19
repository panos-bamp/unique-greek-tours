# Unique Greek Tours - Next.js Website

A modern, elegant website for Unique Greek Tours, inspired by Greeking.me's design aesthetic but tailored for Peloponnese tours and authentic Greek experiences.

## 🎨 Design Philosophy

This website follows the clean, sophisticated design language of successful Greek travel sites like Greeking.me, featuring:

- **Large hero sections** with immersive imagery
- **Elegant typography** using Playfair Display for headings
- **Warm color palette** featuring amber/gold tones representing Greek heritage
- **Smooth animations** and transitions throughout
- **Mobile-first responsive** design
- **High-quality imagery** showcasing Peloponnese destinations
- **Clear call-to-actions** encouraging user engagement

## 🚀 Features

- **Homepage** with hero section, tour showcase, testimonials, and how-it-works
- **About page** with company story and team profiles
- **Tours section** ready for expansion
- **Blog-ready** architecture for SEO content
- **Contact forms** and booking CTAs
- **Fully responsive** mobile design
- **SEO optimized** with proper meta tags
- **Fast performance** with Next.js optimization

## 📦 Tech Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icon library
- **Framer Motion** - Animations (ready to implement)

## 🛠️ Installation

1. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
unique-greek-tours/
├── app/
│   ├── about/
│   │   └── page.tsx          # About page
│   ├── layout.tsx             # Root layout with Nav/Footer
│   ├── page.tsx               # Homepage
│   └── globals.css            # Global styles
├── components/
│   ├── Navigation.tsx         # Header navigation
│   └── Footer.tsx             # Footer component
├── public/
│   └── images/               # Static images (add your logos here)
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

## 🎨 Customization Guide

### Colors
Edit `tailwind.config.ts` to change the color scheme:
```typescript
colors: {
  amber: { ... },  // Primary brand color
  azure: { ... },  // Secondary blue tones
}
```

### Fonts
Update in `app/layout.tsx`:
```typescript
const inter = Inter({ ... });
const playfair = Playfair_Display({ ... });
```

### Images
Replace placeholder images in `/public/images/`:
- `unique-logo.svg` - Main logo
- `unique-logo-white.svg` - White version for dark backgrounds
- `tripadvisor-logo.png` - TripAdvisor badge
- `trustpilot-logo.png` - Trustpilot badge
- `eot-logo.png` - Greek Tourism Organization
- `hatta-logo.png` - HATTA certification

### Content
- **Homepage**: Edit `app/page.tsx`
- **About**: Edit `app/about/page.tsx`
- **Navigation menu**: Edit `components/Navigation.tsx`
- **Footer**: Edit `components/Footer.tsx`

## 📄 Pages to Create

The following pages are referenced but need to be created:

### Tours Pages
- `/tours/experiences` - Experiences & Activities
- `/tours/private-tours` - Private tours listing
- `/tours/multi-day` - Multi-day tours
- `/tours/cruise-shore` - Cruise shore excursions
- `/tours/tailor-made` - Custom tour builder
- `/tours/[slug]` - Individual tour pages

### Destination Pages
- `/destinations/mycenae`
- `/destinations/epidaurus`
- `/destinations/nafplio`
- `/destinations/olympia`
- `/destinations/delphi`
- `/destinations/corinth`

### Other Pages
- `/transfers` - Transfer services
- `/fleet` - Vehicle fleet showcase
- `/blog` - Travel blog
- `/contact` - Contact form
- `/terms` - Terms and conditions
- `/privacy` - Privacy policy

## 🔧 Development Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 📱 Mobile Responsive Breakpoints

- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px
- **2xl**: 1536px

## 🎯 SEO Optimization

Built-in SEO features:
- Semantic HTML structure
- Meta tags in layout
- Open Graph tags
- Image alt text
- Clean URLs
- Fast loading times
- Mobile-first design

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Other Platforms
Compatible with any Next.js hosting:
- Netlify
- AWS Amplify
- Digital Ocean
- Self-hosted with Node.js

## 📞 Support & Contact

For questions about this implementation:
- Review the code comments
- Check Next.js documentation: https://nextjs.org/docs
- Tailwind CSS docs: https://tailwindcss.com/docs

## 📝 License

This is a custom implementation for Unique Greek Tours.

## 🙏 Credits

Design inspired by Greeking.me and modern Greek travel websites.
Built with Next.js, Tailwind CSS, and modern web technologies.
