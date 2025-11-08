# AI Website Builder Landing Page

A creative, UX-optimized landing page for aisitebuilder.io built with Next.js 16 and shadcn/ui.

## Features

- **Modern Design**: Eye-catching gradients, animations, and interactive elements
- **Fully Responsive**: Mobile-first design that looks great on all devices
- **Performance Optimized**: Built with Next.js for optimal loading speed
- **shadcn/ui Components**: Beautiful, accessible UI components
- **Framer Motion Animations**: Smooth, engaging animations throughout
- **SEO Optimized**: Proper metadata and semantic HTML structure

## Sections

1. **Hero Section**: Attention-grabbing headline with animated CTA buttons
2. **What Is**: Explains AI website builders with feature cards
3. **How It Works**: Interactive 5-step workflow visualization
4. **Comparison**: Side-by-side comparison of popular AI builders
5. **Benefits & Use Cases**: Tabbed interface for different user personas
6. **Features**: Grid of key features with icons and descriptions
7. **Testimonials**: Social proof with customer reviews and ratings
8. **FAQ**: Accordion-style frequently asked questions
9. **CTA**: Final call-to-action with gradient background

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS 3
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles and CSS variables
├── components/
│   ├── ui/                 # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── accordion.tsx
│   │   └── tabs.tsx
│   └── sections/           # Landing page sections
│       ├── hero.tsx
│       ├── what-is.tsx
│       ├── how-it-works.tsx
│       ├── comparison.tsx
│       ├── benefits.tsx
│       ├── features.tsx
│       ├── testimonials.tsx
│       ├── faq.tsx
│       └── cta.tsx
├── lib/
│   └── utils.ts            # Utility functions
└── tailwind.config.ts      # Tailwind configuration
```

## Customization

### Colors

Edit the CSS variables in `app/globals.css` to change the color scheme:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --secondary: 210 40% 96.1%;
  /* ... more colors */
}
```

### Content

Each section is a separate component in `components/sections/`. Edit the content directly in these files.

### Animations

Framer Motion animations can be customized in each section component. Adjust the `initial`, `animate`, and `transition` props.

## Performance

- Static page generation for optimal loading speed
- Optimized images and assets
- Code splitting and lazy loading
- Minimal JavaScript bundle size

## SEO

- Semantic HTML structure
- Proper heading hierarchy
- Meta tags and Open Graph data
- Schema.org structured data ready

## License

MIT

## Author

Built with AI assistance for aisitebuilder.io
