# Container Tracker

A modern web application for tracking and managing shipping containers, built with Next.js 14+, TypeScript, and Tailwind CSS.

## Features

- **Next.js 14+ App Router** - Modern React framework with server components
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Bilingual Support (en/es)** - Using next-intl for internationalization
- **Responsive Layout** - Sidebar navigation with Dashboard, Containers, Clients, and Settings pages
- **Language Switcher** - Easy switching between English and Spanish
- **ESLint + Prettier** - Code quality and formatting

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

The app will automatically redirect to your default language (English). You can also access:
- English version: [http://localhost:3000/en](http://localhost:3000/en)
- Spanish version: [http://localhost:3000/es](http://localhost:3000/es)

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the production application
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## Project Structure

```
container-tracker/
├── app/
│   ├── [locale]/          # Internationalized routes
│   │   ├── page.tsx       # Dashboard page
│   │   ├── clients/       # Clients management
│   │   ├── containers/    # Containers management
│   │   ├── settings/      # Settings page
│   │   └── layout.tsx     # Locale-specific layout
│   ├── globals.css        # Global styles
│   └── layout.tsx         # Root layout
├── components/
│   ├── Header.tsx         # Header with language switcher
│   ├── Sidebar.tsx        # Navigation sidebar
│   └── LanguageSwitcher.tsx # Language toggle component
├── i18n/
│   ├── routing.ts         # i18n routing configuration
│   └── request.ts         # i18n request configuration
├── messages/
│   ├── en.json           # English translations
│   └── es.json           # Spanish translations
└── middleware.ts         # Next.js middleware for i18n

```

## Routes

All routes are available in both English and Spanish:

- `/` - Dashboard (redirects to default locale)
- `/[locale]` - Dashboard
- `/[locale]/containers` - Container management
- `/[locale]/clients` - Client management
- `/[locale]/settings` - Application settings

## Internationalization

The app uses [next-intl](https://next-intl-docs.vercel.app/) for internationalization. Translation files are located in the `messages/` directory:

- `messages/en.json` - English translations
- `messages/es.json` - Spanish translations

To add a new language:
1. Create a new JSON file in `messages/` (e.g., `fr.json`)
2. Add the locale to `i18n/routing.ts`
3. Update the language switcher in `components/LanguageSwitcher.tsx`

## Technologies

- **Next.js 16.1.1** - React framework
- **React 19** - UI library
- **TypeScript 5** - Type safety
- **Tailwind CSS 4** - Styling
- **next-intl 4.6** - Internationalization
- **Heroicons** - Icon library
- **ESLint** - Code linting
- **Prettier** - Code formatting

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [next-intl Documentation](https://next-intl-docs.vercel.app/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
