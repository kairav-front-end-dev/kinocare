# Kinocare Physiotherapy

A modern, minimal, light-themed physiotherapy clinic website built with React, TypeScript, Tailwind CSS, and shadcn/ui components.

## ✨ Features

### Implemented Pages
- **Home** (`/`) - Hero section, services grid, testimonials section, and contact section
- **Booking** (`/booking`) - Full appointment booking form with service pre-selection and confirmation display
- **About**
  - Our Story (`/about/our-story`)
  - Team (`/about/team`)
  - Clinic Tour (`/about/clinic-tour`)
- **Contact** (`/contact`) - Contact form and location information with Google Maps
- **FAQ** (`/faq`) - Accordion-style frequently asked questions
- **404** (`*`) - Custom not found page

### Key Functionality
- **Service Selection**: Clicking any service from the grid or header menu redirects to booking page with service pre-selected
- **Appointment Confirmation**: After booking, displays detailed appointment confirmation with all information
- **Smooth Navigation**: Auto scroll-to-top with fade-in animation on route changes
- **Responsive Design**: Fully responsive with mobile-optimized hamburger menu

## 🛠 Tech Stack

### Core
- **React 18.3** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router v6** - Routing

### UI Components
- **shadcn/ui** - Component library
- **Radix UI** - Accessible primitives
- **Lucide React** - Icons
- **React Helmet** - SEO meta tags

### Forms & Validation
- **React Hook Form** - Form management
- **Zod** - Schema validation

### Utilities
- **date-fns** - Date formatting
- **clsx + tailwind-merge** - Class name utilities

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:8080`

### Build for Production

```bash
# Build the project
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/          # Header, Footer
│   ├── home/            # Home page components
│   └── ui/              # shadcn components
├── pages/               # Route pages
│   ├── Index.tsx        # Home page
│   ├── Booking.tsx
│   ├── Contact.tsx
│   ├── FAQ.tsx
│   ├── NotFound.tsx
│   └── about/           # About sub-pages
├── hooks/               # Custom React hooks
├── lib/                 # Utilities
├── App.tsx              # Root router
├── main.tsx             # Entry point
└── index.css            # Design tokens
```

## 🎨 Design System

### Color Palette
- **Primary**: Soft Teal (#2A9D8F) - Medical & calming
- **Secondary**: Warm Coral (#E76F51) - CTAs & accents
- **Background**: Light gray (#FAFBFC)
- **Foreground**: Dark text

### Typography
- **Font Family**: Inter (Google Fonts)
- **Base Size**: 14px (mobile), 16px (desktop)
- **Line Height**: 1.4-1.6

### Responsive Breakpoints
- `320px` - Small phones
- `360-414px` - Standard phones
- `768px` - Tablets (md:)
- `1024px` - Small desktop (lg:)
- `1280px+` - Large desktop (xl:)

## ♿ Accessibility

This project follows WCAG AA standards with:
- Semantic HTML elements
- Keyboard navigation support
- Screen reader friendly forms
- ARIA labels on interactive elements
- Color contrast >= 4.5:1
- Focus visible states
- Skip to content link

## 📊 SEO

Implemented features:
- Meta tags (title, description)
- Open Graph tags
- Twitter Card tags
- Structured data (JSON-LD) for local business
- Sitemap.xml
- Robots.txt
- Semantic HTML
- Canonical URLs

## 🚢 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository
2. Vercel will auto-detect the Vite project
3. Set build command: `npm run build`
4. Set output directory: `dist`

### Manual Deployment

```bash
npm run build
# Upload 'dist' folder to your hosting provider
```

## 📝 Environment Variables

No environment variables are required for basic functionality. The Google Maps embed uses a query-based URL that doesn't require an API key.

## 📍 Contact Information

- **Address**: Neminath Society, 10, opposite pinakin society, near shantivan, Ahmedabad, Gujarat 380007
- **Phone**: 099862 74264
- **Email**: info@kinocare.com
- **Google Maps**: [View Location](https://maps.app.goo.gl/jezZDSjma7vBdooX8)

## 🎨 Assets

- **Logo**: `/public/kinocare.jpg` - Displayed in header alongside text
- **Favicon**: `/public/favico.ico` - Browser tab icon

## 🧪 Development Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run build:dev     # Build in development mode
npm run preview       # Preview production build
npm run lint          # Run ESLint
```

## 📚 Documentation & Resources

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [React Router](https://reactrouter.com/)
- [Vite Guide](https://vitejs.dev/guide/)

## 🤝 Contributing

When contributing to this project:
1. Review the existing codebase before making changes
2. Maintain code standards and practices
3. Ensure changes don't break existing functionality
4. Test thoroughly before submitting

## 📞 Support

For questions or issues, please contact the development team.

## 🎯 Key Features & User Flow

### Booking Flow
1. User clicks on a service from the home page grid or header menu
2. Redirects to `/booking?service={serviceType}` with service pre-selected
3. User fills out the booking form
4. After submission, displays detailed appointment confirmation
5. User can book another appointment or return home

### Navigation
- Smooth scroll-to-top with fade-in animation on all route changes
- Mobile hamburger menu with full navigation
- Services in header menu redirect directly to booking page

### Removed Routes
The following routes have been removed (no longer accessible):
- `/blog`
- `/pricing`
- `/conditions`
- `/testimonials` (section remains on homepage)

---

**Version**: 1.0.0  
**Last Updated**: 2025-01-09

