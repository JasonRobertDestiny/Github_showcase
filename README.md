# JasonRobert - React Portfolio

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS to showcase GitHub projects with advanced visualizations and interactions.

## 🌟 Features

- **🎨 Modern UI**: Beautiful dark theme with smooth animations and transitions
- **⚡ React 18**: Latest React with functional components and hooks
- **🎯 TypeScript**: Full type safety and better developer experience
- **📊 Data Visualization**: Charts and statistics using Recharts
- **🎮 3D Effects**: Three.js particle effects and interactive elements
- **🔍 Smart Filtering**: Filter projects by language, sort by stars/updated date
- **📱 Responsive Design**: Perfect on all devices
- **🌙 Dark/Light Theme**: Toggle between themes
- **⚡ Performance**: Optimized with React Query and lazy loading
- **🎭 Animations**: Smooth framer-motion animations

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd jasonrobert-portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your GitHub token (optional but recommended):
```env
VITE_GITHUB_TOKEN=your_github_token_here
```

4. **Start the development server**
```bash
npm run dev
```

5. **Open your browser**
Navigate to `http://localhost:3000`

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                    # Reusable UI components
│   │   ├── LoadingSpinner.tsx
│   │   ├── ErrorMessage.tsx
│   │   └── FloatingParticles.tsx
│   ├── projects/             # Project-related components
│   │   ├── ProjectCard.tsx
│   │   └── ProjectFilters.tsx
│   ├── layout/               # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── hooks/                # Custom React hooks
├── pages/                    # Route pages
├── utils/                    # Utility functions
├── services/                 # API services
│   └── github.ts
├── styles/                   # Global styles
│   └── globals.css
├── contexts/                 # React contexts
│   └── ThemeContext.tsx
└── types/                    # TypeScript definitions
    └── github.ts
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library with functional components
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library
- **React Query** - Data fetching and caching
- **React Router** - Client-side routing
- **Recharts** - Composable charting library
- **Three.js** - 3D graphics library
- **Headless UI** - Accessible UI components

### Backend API
- **Express.js** - Web framework (for GitHub API proxy)
- **GitHub API** - Data source for projects and user info

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 🎨 Components

### Core Components
- **Header** - Navigation with theme toggle
- **Hero** - Landing section with animated elements
- **Projects** - Project showcase with filtering
- **Skills** - Technical skills visualization
- **About** - Personal information and timeline
- **Contact** - Contact form and information
- **Footer** - Site footer with links

### UI Components
- **ProjectCard** - Individual project display
- **ProjectFilters** - Project filtering controls
- **LoadingSpinner** - Loading state indicator
- **ErrorMessage** - Error state display
- **FloatingParticles** - 3D background particles

## 📊 Features Overview

### 1. **Project Showcase**
- Display all GitHub repositories
- Filter by programming language
- Sort by stars, update date, or creation date
- Search functionality
- Featured projects highlighting

### 2. **Data Visualization**
- Language distribution charts
- Skills progress bars
- GitHub statistics
- Activity timeline

### 3. **Interactive Elements**
- Smooth scrolling navigation
- Hover effects on cards
- Animated statistics
- Theme switcher
- Mobile-responsive menu

### 4. **Performance Features**
- Lazy loading for components
- Efficient data caching with React Query
- Optimized bundle size
- Image optimization
- Service worker ready (PWA)

## 🎯 Customization

### Personal Information
Update the following components with your information:
- `src/components/Hero.tsx` - Name, title, description
- `src/components/About.tsx` - Personal story and timeline
- `src/components/Skills.tsx` - Technical skills
- `src/components/Contact.tsx` - Contact information

### Styling
- Modify `tailwind.config.js` for custom themes
- Update `src/styles/globals.css` for custom styles
- Change colors in the config to match your brand

### GitHub Integration
- Change username in `src/services/github.ts`
- Update featured projects logic
- Customize statistics display

## 📱 Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check

# Start backend server
npm run server

# Development with backend
npm run server:dev
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables
4. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder
3. Set up environment variables

### Static Hosting
1. Build the project: `npm run build`
2. Deploy the `dist` folder to any static hosting service

## 🔧 Environment Variables

Create a `.env` file based on `.env.example`:

```env
# GitHub API Token (optional)
VITE_GITHUB_TOKEN=your_github_token_here

# Server Configuration
PORT=3001
```

## 🎨 Theme Customization

The portfolio uses a customizable dark theme. You can modify:
- Colors in `tailwind.config.js`
- Fonts and typography in `src/styles/globals.css`
- Component styles in individual component files

## 📈 Performance

The portfolio is optimized for:
- **Fast loading** - Lazy loading and code splitting
- **SEO** - Meta tags and semantic HTML
- **Accessibility** - ARIA labels and keyboard navigation
- **Mobile** - Responsive design and touch interactions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **GitHub API** - For providing project data
- **React Team** - For the amazing React library
- **Tailwind CSS** - For the utility-first CSS framework
- **Framer Motion** - For smooth animations
- All open source libraries that made this project possible

---

Built with ❤️ by JasonRobert