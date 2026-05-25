# React Boilerplate

A modern, scalable, and maintainable React boilerplate with SCSS, i18n, global context, authentication, and best practices for professional web development.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Folder Structure](#folder-structure)
- [Key Features](#key-features)
- [Getting Started](#getting-started)
- [SCSS Architecture](#scss-architecture)
- [Authentication & Routing](#authentication--routing)
- [State Management](#state-management)
- [Internationalization (i18n)](#internationalization-i18n)
- [Global Context (AppContext)](#global-context-appcontext)
- [Network Layer](#network-layer)
- [Utilities & Custom Hooks](#utilities--custom-hooks)
- [Linting & Formatting](#linting--formatting)
- [Scripts](#scripts)
- [Extending the Boilerplate](#extending-the-boilerplate)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

---

## Project Overview

This React boilerplate is designed for scalable, maintainable, and modern web applications. It features:

- **Vite** for lightning-fast development and optimized builds
- **SCSS** with a scalable 7-1 pattern architecture
- **React Router v7** with authentication-based routing
- **Zustand** for state management with user authentication
- **Global context** for app-wide data and utilities
- **Internationalization (i18n)** with `react-i18next`
- **Axios-based network layer** with centralized API management
- **Pre-configured ESLint and Prettier** for code quality
- **Path aliases** for clean imports

---

## Folder Structure

```
react-boiler-plate/
├── public/                # Static assets
├── src/
│   ├── assets/
│   │   ├── images/        # Image assets
│   │   ├── scss/          # SCSS (7-1 pattern)
│   │   │   ├── abstracts/ # Variables, functions, mixins, breakpoints
│   │   │   ├── base/      # Base styles (reset, typography, base)
│   │   │   ├── components/# Reusable components
│   │   │   ├── pages/     # Page-specific styles
│   │   │   ├── utilities/ # Utility classes
│   │   │   └── main.scss  # Main entry point
│   │   └── getAssets.js   # Dynamic asset imports
│   ├── components/        # Reusable React components
│   │   └── sharedComponents/ # Shared UI components
│   ├── constants/         # Application-wide constants
│   ├── context/           # AppContext and AppProvider
│   ├── customHooks/       # Custom React hooks
│   ├── i18n.js           # i18n configuration
│   ├── locales/          # Translation files
│   ├── main.jsx          # App entry point
│   ├── App.jsx           # Main App component
│   ├── network/          # API layer
│   │   ├── base/         # Base API configuration
│   │   └── project.service.js # API services
│   ├── pages/            # Page-level components
│   ├── router/           # React Router configuration
│   └── stores/           # Zustand stores
├── .prettierrc.json      # Prettier config
├── eslint.config.js      # ESLint config (flat config)
├── jsConfig.json         # JS path aliases
├── package.json          # Project metadata and scripts
├── vite.config.js        # Vite configuration
└── README.md             # Project documentation
```

---

## Key Features

- **Vite**: Lightning-fast dev server and build tool
- **SCSS**: Modular, scalable styling with 7-1 pattern
- **React Router v7**: Modern routing with authentication guards
- **Zustand**: Lightweight state management with user authentication
- **AppContext**: Global state and utility provider
- **i18n**: Internationalization with language detection
- **Axios**: Centralized API management with interceptors
- **ESLint & Prettier**: Enforced code quality and style
- **Path Aliases**: Clean and maintainable imports

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

### 3. Build for Production

```bash
npm run build
```

### 4. Preview Production Build

```bash
npm run preview
```

---

## SCSS Architecture

This project uses a **SCSS-only approach** with a comprehensive 7-1 pattern architecture. The SCSS structure is organized for scalability and maintainability.

### 7-1 Pattern Structure

- **abstracts/**: Variables, functions, mixins, breakpoints
- **base/**: Base styles (reset, typography, base)
- **components/**: Reusable components and shared components
- **pages/**: Page-specific styles
- **utilities/**: Utility classes
- **main.scss**: Main entry point

### Global Imports

All partials are imported in `main.scss`:

```scss
// Variables and Configuration
@import 'abstracts/variables';
@import 'abstracts/functions';
@import 'abstracts/mixins';
@import 'abstracts/breakpoints';

// Base Styles
@import 'base/reset';
@import 'base/typography';
@import 'base/base';

// Components
@import 'components/navbar';
@import 'components/sharedComponents/circular-progress-bar';
@import 'components/sharedComponents/basic-popup';

// Pages
@import 'pages/home';
@import 'pages/auth';
@import 'pages/not-found';

// Utilities
@import 'utilities/spacing';
```

### Available Features

#### Variables

- **Colors**: `$primary-color`, `$secondary-color`, `$success-color`, `$danger-color`
- **Background Colors**: `$bg-primary`, `$bg-secondary`, `$bg-success`, etc.
- **Border Colors**: `$border-primary`, `$border-secondary`, etc.
- **Typography**: `$font-family-base`, `$font-family-heading`, `$font-family-mono`
- **Transitions**: `$transition-fast`, `$transition-base`, `$transition-slow`
- **Z-index Scale**: `$z-dropdown`, `$z-sticky`, `$z-modal`, etc.

#### Functions

- **Z-index Management**: `z('dropdown')`, `z('modal')`, etc.

---

## Authentication & Routing

The project implements authentication-based routing using React Router v7 with loader functions.

### Router Configuration

```jsx
// src/router/index.jsx
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    loader: authLoader, // Redirects to /auth if not authenticated
    children: [
      {
        path: '/',
        index: true,
        element: <HomePage />,
      },
    ],
  },
  {
    path: '/auth',
    loader: publicLoader, // Redirects to / if already authenticated
    element: <AuthPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
```

### Authentication Loaders

- **authLoader**: Checks for Authorization token, redirects to `/auth` if not found
- **publicLoader**: Redirects authenticated users to home page

---

## State Management

### Zustand Store (User Authentication)

```jsx
// src/stores/useUser.store.js
export const useUserStore = create((set, get) => ({
  user: null,
  auth: null,

  login: userData => {
    localStorage.setItem('Authorization', userData.token);
    set({ user: userData, auth: true });
  },

  logout: () => {
    localStorage.removeItem('Authorization');
    set({ user: null, auth: false });
  },

  isLoggedIn: () => !!get().auth,
}));
```

### Usage

```jsx
import { useUserStore } from '@/stores/useUser.store';

const { user, login, logout, isLoggedIn } = useUserStore();
```

---

## Internationalization (i18n)

- **Library**: `react-i18next`
- **Config**: `src/i18n.js`
- **Locales**: `src/locales/en.json`, `src/locales/es.json`

### Configuration

```jsx
// src/i18n.js
i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    es: { translation: es },
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});
```

### Usage

```jsx
import { useTranslation } from 'react-i18next';

const { t, i18n } = useTranslation();
return <h1>{t('home.title')}</h1>;
```

---

## Global Context (AppContext)

Provides global access to constants and assets throughout the application.

### Provider Setup

```jsx
// src/context/AppProvider.jsx
export const AppProvider = ({ children }) => {
  const appData = {
    Constants,
    appImages: images,
  };

  return <AppContext.Provider value={appData}>{children}</AppContext.Provider>;
};
```

### Usage

```jsx
import { useAppContext } from '@/customHooks/useAppContext';

const { Constants, appImages } = useAppContext();
```

---

## Network Layer

Centralized API management using Axios with interceptors and service patterns.

### Base API Configuration

```jsx
// src/network/base/appAxios.js
// Configured with interceptors for authentication and error handling
```

### API Functions

```jsx
// src/network/base/api.js
export const getAPIResponse = async (url, config) => {
  /* ... */
};
export const postAPIResponse = async (url, obj, config) => {
  /* ... */
};
export const putAPIResponse = async (url, obj, config) => {
  /* ... */
};
export const deleteAPIResponse = async (url, obj) => {
  /* ... */
};
```

### Service Layer

```jsx
// src/network/project.service.js
// Project-specific API services
```

---

## Utilities & Custom Hooks

- **Location**: `src/customHooks/`
- **Examples**: `useAppContext`, `useCommonUtilities`

### Custom Hooks

```jsx
// src/customHooks/useAppContext.js
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
```

---

## Linting & Formatting

- **ESLint**: Configured with React, Prettier, and best practices
- **Prettier**: Enforces code style
- **Run Lint**: `npm run lint`
- **Format Code**: `npm run format`

---

## Scripts

| Script  | Description               |
| ------- | ------------------------- |
| dev     | Start Vite dev server     |
| build   | Build for production      |
| preview | Preview production build  |
| lint    | Run ESLint                |
| format  | Format code with Prettier |

---

## Extending the Boilerplate

### Adding New Pages

1. Create component in `src/pages/`
2. Add route in `src/router/index.jsx`
3. Add styles in `src/assets/scss/pages/`
4. Import styles in `main.scss`

### Adding New Components

1. Create component in `src/components/` or `src/components/sharedComponents/`
2. Add styles in `src/assets/scss/components/`
3. Import styles in `main.scss`

### Adding New API Services

1. Create service in `src/network/`
2. Use base API functions from `src/network/base/api.js`

### Adding New Translations

1. Add keys to `src/locales/en.json` and `src/locales/es.json`
2. Use `useTranslation` hook in components

---

## Best Practices

- Use path aliases (`@/`) for cleaner imports
- Keep components small and focused
- Use SCSS variables and functions for consistency
- Use Zustand for feature-specific state
- Use AppContext for truly global data
- Keep translations organized and up-to-date
- Run lint and format before committing code
- Follow the established folder structure

---

## Troubleshooting

- **SCSS Import Errors**: Ensure all partials exist and are imported in `main.scss`
- **i18n Not Working**: Make sure `i18n.js` is imported in `main.jsx` before rendering
- **Context Not Available**: Ensure components are wrapped in `<AppProvider>`
- **Path Alias Issues**: Check `jsConfig.json` and Vite config for correct alias setup
- **Authentication Issues**: Check localStorage for Authorization token
- **API Errors**: Verify network configuration and interceptors

---

## Example Usage

### Complete Component Example

```jsx
import { useTranslation } from 'react-i18next';
import { useAppContext } from '@/customHooks/useAppContext';
import { useUserStore } from '@/stores/useUser.store';

const ExampleComponent = () => {
  const { t } = useTranslation();
  const { Constants } = useAppContext();
  const { user, logout } = useUserStore();

  return (
    <div className="example-component">
      <h1>{t('home.title')}</h1>
      <p>{Constants.WELCOME_MESSAGE}</p>
      {user && (
        <button onClick={logout} className="btn btn-danger">
          {t('auth.logout')}
        </button>
      )}
    </div>
  );
};
```

---

## Contributing

1. Fork the repo and create a new branch
2. Make your changes
3. Run lint and format scripts
4. Submit a pull request with a clear description

---

**This boilerplate is ready for scalable, maintainable, and modern React development with authentication, internationalization, and a robust SCSS architecture. Happy coding! 🚀**
