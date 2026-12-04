# Drone Racing NZ Website

Warning: vibe coded garbage below


A modern, responsive website for the New Zealand drone racing community. Built with Astro and Tailwind CSS.

## Tech Stack

- [Astro](https://astro.build/) - Static site generator
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Date-fns](https://date-fns.org/) - Date utilities

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd drone-racing-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:4321`

### Building for Production

```bash
npm run build
```

The built site will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Global/         # Header, Footer, Navigation
│   ├── Sections/       # Page sections
│   └── UI/            # UI components
├── layouts/            # Page layouts
├── pages/             # Astro pages
├── assets/            # Static assets
└── utils/             # Utility functions
```

## Customization

### Colors

The color scheme can be customized in `tailwind.config.cjs`:

```javascript
colors: {
  primary: {
    // Your primary color palette
  },
  secondary: {
    // Your secondary color palette
  },
  accent: {
    // Your accent color palette
  }
}
```

### Content

- Update page content in the respective `.astro` files
- Modify navigation in `src/components/Global/Navigation.astro`
- Update footer links in `src/components/Global/Footer.astro`

### Images

- Place images in the `public/uploads/` directory
- Update image references in components and pages

## Deployment

This site can be deployed to any static hosting service:

- **Netlify**: Connect your repository and build with `npm run build`
- **Vercel**: Connect your repository and build with `npm run build`
- **GitHub Pages**: Use the GitHub Actions workflow
- **AWS S3**: Upload the `dist/` folder contents

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support or questions, please contact us at info@droneracing.nz
