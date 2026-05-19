# Clinton.dev Portfolio

A modern, responsive portfolio website built with React + TypeScript and Vite. Inspired by the design at [allwell.click](https://allwell.click/), featuring a clean, minimalist aesthetic with smooth animations and dark mode support.

## 🚀 Features

- **Modern Design**: Clean, minimalist interface with bold typography
- **Responsive**: Fully responsive design that works on all devices
- **Dark Mode**: Theme toggle with light/dark modes
- **Smooth Animations**: Elegant fade-in and hover effects
- **Project Showcase**: Filterable projects section (Web, Mobile, All)
- **Performance**: Built with Vite for fast development and production builds
- **TypeScript**: Full TypeScript support for type safety

## 📋 Project Structure

```
src/
├── components/              # React components
│   ├── Navigation.tsx      # Header navigation
│   ├── Navigation.css      
│   ├── Hero.tsx           # Hero section
│   ├── Hero.css
│   ├── Projects.tsx       # Projects showcase with filters
│   ├── Projects.css
│   ├── Footer.tsx         # Footer
│   └── Footer.css
├── context/
│   └── ThemeContext.tsx   # Dark mode theme provider
├── App.tsx                # Main app component
├── App.css
├── index.css              # Global styles
└── main.tsx               # Entry point
```

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

## 🏗️ Build

To build for production:

```bash
npm run build
```

The build output will be in the `dist/` directory.

## 📝 Customization

### Update Personal Information

**Navigation & Hero Section** - Edit `src/components/Navigation.tsx` and `src/components/Hero.tsx`:

```tsx
// Navigation.tsx
<a href="#" className="nav-logo">
  Clinton.dev  // Change this to your name/site
</a>

// Hero.tsx
<h1 className="hero-title">
  Hi. I'm Clinton.     // Update name
  <br />
  Full-Stack Dev.
</h1>
<p className="hero-description">
  Passionate developer focused on... // Update bio
</p>
```

### Add Your Projects

Edit `src/components/Projects.tsx` and update the `PROJECTS` array:

```tsx
const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Your Project Title',
    category: 'web',  // or 'mobile'
    description: 'Project description',
    tags: ['React', 'TypeScript'],
  },
  // Add more projects...
];
```

### Update Social Links

Edit `src/components/Footer.tsx`:

```tsx
<a href="https://github.com/yourprofile" target="_blank" rel="noopener noreferrer">
  GitHub
</a>
```

### Customize Colors & Typography

Edit `src/index.css` to modify the color scheme:

```css
:root {
  --primary: #000;      /* Main color */
  --text: #333;         /* Text color */
  --text-light: #666;   /* Light text */
  --bg: #fff;           /* Background */
  --bg-light: #f5f5f5;  /* Light background */
  --border: #eee;       /* Border color */
}
```

## 🎨 Component Details

### Navigation
- Fixed header with navigation links
- Active link indicator
- Dark mode toggle button
- Responsive mobile menu ready

### Hero Section
- Large, responsive heading with line breaks
- Descriptive subtitle
- Call-to-action button
- Fade-in animation on page load

### Projects
- Filterable projects by category (All, Web, Mobile)
- Project cards with description and tags
- Hover animations
- Responsive grid layout

### Footer
- Copyright information
- Social media links
- Dark background with light text

## 📱 Responsive Breakpoints

The site is optimized for:
- Desktop (1200px and above)
- Tablet (768px - 1199px)
- Mobile (below 768px)

## 🌙 Dark Mode

The theme context manages dark mode state across the application. To add dark mode styles, extend the CSS with:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --text: #f0f0f0;
    --bg: #1a1a1a;
  }
}
```

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 📦 Dependencies

- **React 19**: UI library
- **React DOM 19**: React rendering
- **Vite 8**: Build tool
- **TypeScript**: Type safety

## 🤝 Contributing

Feel free to customize and extend this template for your own portfolio!

## 📄 License

This project is open source and available for personal use.

---

**Happy coding!** 🎉

Built with ❤️ by Clinton.dev

import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
