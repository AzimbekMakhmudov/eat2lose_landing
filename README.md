# eat2lose Landing Page

A modern, high-conversion landing page for the eat2lose app - an AI-powered meal planning and weight loss application.

## 🚀 Features

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **TailwindCSS v4** for styling
- **shadcn/ui** components
- **Framer Motion** for smooth animations
- **Mobile-first responsive** design
- **SEO optimized** with meta tags and Open Graph support

## 📋 Sections

1. **Hero Section** - Eye-catching headline with CTAs and app store buttons
2. **How It Works** - 3-step process with icons and arrows
3. **Features** - Showcase of key app features with cards
4. **Testimonials** - User success stories with ratings
5. **Pricing** - Three pricing tiers with 7-day free trial
6. **FAQ** - Collapsible questions and answers
7. **Footer** - Links, newsletter signup, and social media icons

## 🎨 Design

- **Color Scheme**: Clean white background with green (#10B981) accents
- **Typography**: Inter font family
- **Style**: Modern, minimal design with rounded corners
- **Animations**: Smooth scroll-triggered animations using Framer Motion

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
landing/
├── app/
│   ├── page.tsx          # Main landing page
│   ├── layout.tsx        # Root layout with SEO meta tags
│   └── globals.css       # Global styles
├── components/
│   ├── Hero.tsx          # Hero section
│   ├── HowItWorks.tsx    # How it works section
│   ├── FeatureSection.tsx # Features showcase
│   ├── Testimonials.tsx  # User testimonials
│   ├── Pricing.tsx       # Pricing plans
│   ├── FAQ.tsx           # FAQ section
│   ├── Footer.tsx        # Footer with links
│   └── ui/               # shadcn/ui components
├── data/
│   └── testimonials.ts   # Testimonial data
└── lib/
    └── utils.ts          # Utility functions
```

## 🔧 Customization

### Update Content

- **Testimonials**: Edit `data/testimonials.ts`
- **Pricing**: Edit `components/Pricing.tsx`
- **FAQ**: Edit `components/FAQ.tsx`
- **Meta Tags**: Edit `app/layout.tsx`

### Update Colors

The main brand color is green (#10B981). To change it, search and replace throughout the components:
- `green-600` → your color
- `green-500` → your color
- `green-700` → your color

### Add Google Analytics

Replace `GA_MEASUREMENT_ID` in `app/layout.tsx` with your actual Google Analytics ID.

## 📱 Responsive Design

The landing page is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)
- Large screens (1280px+)

## 🎯 Conversion Optimization

- Clear value proposition in hero section
- Multiple CTAs strategically placed
- Social proof through testimonials
- Transparent pricing with free trial
- FAQ to address objections
- Newsletter signup in footer

## 📊 Analytics Setup

To enable analytics tracking:

1. **Google Analytics**: Replace `GA_MEASUREMENT_ID` in `app/layout.tsx`
2. **Alternative (Plausible)**: Add the script in `app/layout.tsx`

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy with one click

### Deploy to Netlify

```bash
npm run build
# Upload the .next folder to Netlify
```

## 📝 SEO Checklist

- ✅ Meta title and description
- ✅ Open Graph tags for social sharing
- ✅ Twitter Card tags
- ✅ Semantic HTML structure
- ✅ Alt tags for images
- ✅ Mobile-friendly design
- ✅ Fast loading times
- ✅ Structured data (can be added)

## 🤝 Contributing

Feel free to customize this landing page for your needs. Some suggestions:

- Add more testimonials
- Include demo videos
- Add blog section
- Implement A/B testing
- Add live chat widget

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Credits

- Built with [Next.js](https://nextjs.org)
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide](https://lucide.dev)
- Animations with [Framer Motion](https://www.framer.com/motion)

---

**Note**: Remember to replace placeholder content (like GA_MEASUREMENT_ID) with your actual values before deploying to production.
