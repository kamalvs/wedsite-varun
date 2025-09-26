# React + TypeScript + Vite + Tailwind CSS

A modern React application built with Vite, TypeScript, and Tailwind CSS for fast development and beautiful styling.

## Features

- ⚡ **Vite** - Lightning fast build tool and dev server
- ⚛️ **React 19** - Latest React with hooks and modern features
- 🔷 **TypeScript** - Type-safe JavaScript for better development experience
- 🎨 **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- 📦 **PostCSS + Autoprefixer** - CSS processing and vendor prefixing
- 🔍 **ESLint** - Code linting with TypeScript support
- 💅 **Prettier** - Code formatting for consistent style
- 🚀 **Hot Module Replacement (HMR)** - Instant updates during development

## Quick Start

### Prerequisites

- Node.js (version 18.19.1 or higher)
- npm or yarn

**Note:** This project uses Vite 5.x which is compatible with Node.js 18+. For Vite 7.x, you would need Node.js 20.19+ or 22.12+.

### Installation

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173` to see your application.

## Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check for code issues
- `npm run lint:fix` - Run ESLint and automatically fix issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check if code is properly formatted

## Project Structure

```
src/
├── App.tsx          # Main application component
├── main.tsx         # Application entry point
├── index.css        # Global styles with Tailwind directives
└── vite-env.d.ts    # Vite type definitions
```

## Tailwind CSS Configuration

The project is configured with Tailwind CSS v3.4 with the following content paths:

- `./index.html`
- `./src/**/*.{js,ts,jsx,tsx}`

## Development

The application includes a sample page demonstrating:

- Responsive design with Tailwind CSS
- Interactive button with hover and active states
- Modern gradient background
- TypeScript integration

## Building for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Code Quality

This project includes:

- **ESLint** configuration for TypeScript and React
- **Prettier** for consistent code formatting
- **TypeScript** for type safety

Run `npm run lint` to check for issues and `npm run format` to format your code.

## Learn More

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
