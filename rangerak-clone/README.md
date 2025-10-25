# RangeRAK Clone - Luxury Real Estate Website

A React-based clone of the RangeRAK luxury real estate website (https://www.rangerak.org) featuring modern UI design, smooth animations, and responsive layouts.

## Features

- **Modern Design**: Clean and elegant UI matching the original RangeRAK website
- **Responsive Layout**: Fully responsive design for desktop, tablet, and mobile devices
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **Property Search**: Interactive property search with filters (Property Type, Bedroom, Starting Price)
- **Real Estate Showcase**: Beautiful property development and resort sections
- **Navigation**: Responsive header with dropdown menus and mobile navigation

## Tech Stack

- **React 18.2** - UI library
- **Vite 4.4** - Build tool and dev server
- **TailwindCSS 3.3** - Utility-first CSS framework
- **Framer Motion 10.16** - Animation library
- **Lucide React** - Icon library

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd rangerak-clone
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Project Structure

```
rangerak-clone/
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Main navigation header
│   │   ├── Hero.jsx         # Hero section with property search
│   │   ├── Developments.jsx # Property developments showcase
│   │   ├── Resorts.jsx      # Luxury resorts section
│   │   └── Footer.jsx       # Footer with links and info
│   ├── App.jsx              # Main application component
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles and Tailwind imports
├── public/                  # Static assets
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
└── index.html               # HTML template
```

## Components Overview

### Header
- Fixed navigation with dark background
- Dropdown menus for About, Developments, and Resorts sections
- Mobile responsive menu with hamburger icon
- "Get in Touch" CTA button with rounded border

### Hero Section
- Full-screen background with luxury property image
- Property search form with filters:
  - Property Type (Any, Apartment, Villa, Townhouse)
  - Bedroom count (Any, Studio, 1-4+)
  - Starting Price (AED options)
- Animated scroll indicator at bottom
- Glassmorphism design for search panel

### Developments
- 4-column responsive grid layout
- Property cards with hover effects
- High-quality real estate images
- Detailed descriptions for each development
- "Learn More" links with arrow icons

### Resorts
- Luxury resort listings with feature tags
- 2-column responsive grid layout
- Location and property information
- Interactive cards with smooth hover transitions

### Footer
- Company branding with RANGE RAS AL KHAIMAH logo
- Resort quick links
- Contact information with icons
- Social media integration
- Copyright and legal links

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```javascript
colors: {
  primary: { ... },
  gold: { ... }
}
```

### Images
Replace image URLs in component files:
- Hero background: `src/components/Hero.jsx` (line 10)
- Property images: `src/components/Developments.jsx` and `src/components/Resorts.jsx`

### Content
Update text content, property descriptions, and links in respective component files.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Notes

The CSS lint warnings about `@tailwind` and `@apply` directives are expected IDE warnings and do not affect functionality. These are standard TailwindCSS directives that work correctly at runtime.

## License

This is a clone project created for educational purposes only.
