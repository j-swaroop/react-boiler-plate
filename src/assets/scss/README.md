# SCSS Architecture Documentation

This document outlines the SCSS architecture for the React boilerplate project. The setup follows the 7-1 pattern and provides a comprehensive foundation for scalable styling.

## 📁 Current Folder Structure

```
src/assets/scss/
├── main.scss                 # Main entry point
├── abstracts/               # Tools and helpers
│   ├── _index.scss         # Forwards all abstract modules
│   ├── _variables.scss     # Variables, colors, fonts, etc.
│   ├── _functions.scss     # Custom functions
│   ├── _mixins.scss        # Mixins and reusable patterns
│   ├── _breakpoints.scss   # Responsive breakpoints
│   ├── variables/          # Additional variable files
│   ├── functions/          # Additional function files
│   └── mixins/             # Additional mixin files
├── base/                   # Base styles
│   ├── _reset.scss         # CSS reset/normalize
│   ├── _typography.scss    # Typography rules
│   └── _base.scss          # Base styles
├── components/             # Reusable components
│   ├── _navbar.scss        # Navigation component
│   └── sharedComponents/   # Shared UI components
│       ├── _circular-progress-bar.scss
│       └── _basic-popup.scss
├── pages/                  # Page-specific styles
│   ├── _home.scss          # Home page styles
│   ├── _auth.scss          # Authentication page styles
│   └── _not-found.scss     # 404 page styles
└── utilities/              # Utility classes
    └── _spacing.scss       # Margin and padding utilities
```

## 🎨 Design System

### Colors

The color system is built around a primary palette with semantic variations:

```scss
// Primary Colors
$primary-color: #007bff;
$secondary-color: #6c757d;
$success-color: #28a745;
$danger-color: #dc3545;
$warning-color: #ffc107;
$info-color: #17a2b8;
$light-color: #f8f9fa;
$dark-color: #343a40;

// Background Colors
$bg-white: #ffffff;
$bg-black: #000000;
$bg-primary: #007bff;
$bg-secondary: #6c757d;
$bg-success: #28a745;
$bg-danger: #dc3545;
$bg-warning: #ffc107;
$bg-info: #17a2b8;
$bg-light: #f8f9fa;
$bg-dark: #343a40;

// Border Colors
$border-white: #ffffff;
$border-black: #000000;
$border-primary: #007bff;
$border-secondary: #6c757d;
$border-success: #28a745;
$border-danger: #dc3545;
$border-warning: #ffc107;
$border-info: #17a2b8;
$border-light: #f8f9fa;
$border-dark: #343a40;
```

### Typography

```scss
// Font Families
$font-family-base:
  'Inter',
  -apple-system,
  BlinkMacSystemFont,
  'Segoe UI',
  Roboto,
  'Helvetica Neue',
  Arial,
  sans-serif;
$font-family-heading: $font-family-base;
$font-family-mono: 'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', Consolas, 'Courier New', monospace;
```

### Transitions

```scss
$transition-fast: 150ms ease-in-out;
$transition-base: 250ms ease-in-out;
$transition-slow: 350ms ease-in-out;
```

### Z-index Scale

```scss
$z-dropdown: 1000;
$z-sticky: 1020;
$z-fixed: 1030;
$z-modal-backdrop: 1040;
$z-modal: 1050;
$z-popover: 1060;
$z-tooltip: 1070;
```

## 🔧 Functions

### Z-index Management

```scss
// Get z-index value by layer name
@function z($layer) {
  $z-index-map: (
    'dropdown': $z-dropdown,
    'sticky': $z-sticky,
    'fixed': $z-fixed,
    'modal-backdrop': $z-modal-backdrop,
    'modal': $z-modal,
    'popover': $z-popover,
    'tooltip': $z-tooltip,
  );

  @if map.has-key($z-index-map, $layer) {
    @return map-get($z-index-map, $layer);
  }

  @warn "Z-index layer '#{$layer}' not found.";
  @return null;
}
```

### Usage

```scss
// In components
.navbar {
  z-index: z('sticky');
}

.modal {
  z-index: z('modal');
}
```

## 🎯 Mixins

### Responsive Mixins

The project includes comprehensive responsive mixins in `_breakpoints.scss`:

```scss
// Responsive breakpoints
@include respond-to('md') {
  .container {
    max-width: 960px;
  }
}

// Media queries
@include media-up('lg') {
  .sidebar {
    position: sticky;
  }
}

@include media-down('md') {
  .nav-menu {
    display: none;
  }
}
```

### Component Mixins

```scss
// Button variants
.btn {
  @include button-base;

  &.btn-primary {
    @include button-variant($primary-color);
  }

  &.btn-outline {
    @include button-outline($primary-color);
  }
}

// Form controls
.form-control {
  @include form-control;
}

// Cards
.card {
  @include card;
}
```

## 📱 Responsive Design

### Breakpoints

```scss
$breakpoints: (
  'xs': 0,
  'sm': 576px,
  'md': 768px,
  'lg': 992px,
  'xl': 1200px,
  'xxl': 1400px,
);
```

### Responsive Utilities

```scss
// Responsive spacing
.m-md-lg {
  margin: 1.5rem !important;
}
.p-lg-xl {
  padding: 2rem !important;
}

// Responsive display
.d-md-none {
  display: none !important;
}
.d-lg-block {
  display: block !important;
}

// Responsive text alignment
.text-sm-center {
  text-align: center !important;
}
.text-lg-left {
  text-align: left !important;
}
```

## 🧩 Current Components

### Navigation

```scss
// Navbar component
.navbar {
  background-color: $bg-white;
  border-bottom: 1px solid $border-light;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: z('sticky');
}
```

### Shared Components

- **Circular Progress Bar**: `_circular-progress-bar.scss`
- **Basic Popup**: `_basic-popup.scss`

## 🛠️ Utilities

### Spacing Utilities

```scss
// Margin
.m-md {
  margin: 1rem !important;
}
.mt-lg {
  margin-top: 1.5rem !important;
}
.mx-auto {
  margin-left: auto !important;
  margin-right: auto !important;
}

// Padding
.p-xl {
  padding: 2rem !important;
}
.py-md {
  padding-top: 1rem !important;
  padding-bottom: 1rem !important;
}

// Gap
.gap-sm {
  gap: 0.5rem !important;
}
.gap-x-lg {
  column-gap: 1.5rem !important;
}

// Space between children
.space-y-md > * + * {
  margin-top: 1rem !important;
}
.space-x-sm > * + * {
  margin-left: 0.5rem !important;
}
```

## 🎨 Usage Guidelines

### 1. Component Styling

Always use the provided variables and functions:

```scss
// ✅ Good
.my-component {
  background-color: $bg-primary;
  color: $color-white;
  padding: 1rem;
  z-index: z('dropdown');

  @include respond-to('md') {
    padding: 1.5rem;
  }
}

// ❌ Avoid
.my-component {
  background: #007bff;
  color: white;
  padding: 16px;
  z-index: 1000;

  @media (min-width: 768px) {
    padding: 24px;
  }
}
```

### 2. Responsive Design

Use the responsive mixins consistently:

```scss
// ✅ Good
.responsive-component {
  width: 100%;

  @include respond-to('md') {
    width: 50%;
  }

  @include respond-to('lg') {
    width: 33.333%;
  }
}
```

### 3. Utility Classes

Prefer utility classes for simple styling:

```scss
// ✅ Good
<div className="card p-md mb-lg">
  <h2 className="text-center mb-md">Title</h2>
  <p className="text-muted">Content</p>
</div>

// ❌ Avoid
<div className="custom-card">
  <h2 className="custom-title">Title</h2>
  <p className="custom-text">Content</p>
</div>
```

### 4. Custom Components

When creating custom components, follow the established patterns:

```scss
// ✅ Good
.custom-button {
  @include button-base;
  @include button-variant($custom-color);

  &.custom-button--large {
    padding: 1.5rem 2rem;
    font-size: 1.125rem;
  }

  @include respond-to('md') {
    border-radius: 0.5rem;
  }
}
```

## 🔄 Maintenance

### Adding New Variables

1. Add to `abstracts/_variables.scss`
2. Update documentation
3. Consider adding corresponding functions/mixins

### Adding New Components

1. Create file in appropriate folder (`components/` or `components/sharedComponents/`)
2. Import in `main.scss`
3. Follow naming conventions
4. Add documentation

### Adding New Utilities

1. Create file in `utilities/` folder
2. Import in `main.scss`
3. Follow utility naming patterns
4. Add responsive variants if needed

## 📚 Best Practices

1. **Use semantic naming**: Choose names that describe purpose, not appearance
2. **Follow BEM methodology**: Block\_\_Element--Modifier
3. **Keep specificity low**: Avoid deep nesting and `!important`
4. **Use CSS custom properties**: For dynamic theming
5. **Test across breakpoints**: Ensure responsive behavior works
6. **Document complex patterns**: Add comments for non-obvious code
7. **Maintain consistency**: Use established patterns and conventions
8. **Use the reml function**: For all size units as per project preference

## 🚀 Performance Tips

1. **Minimize nesting**: Keep selectors shallow
2. **Use efficient selectors**: Avoid universal selectors
3. **Optimize for critical path**: Load critical styles first
4. **Use CSS containment**: For isolated components
5. **Leverage CSS Grid/Flexbox**: For modern layouts
6. **Consider CSS-in-JS**: For dynamic styling needs

## 📋 Import Order

The main.scss file follows this import order:

```scss
// 1. Variables and Configuration
@import 'abstracts/variables';
@import 'abstracts/functions';
@import 'abstracts/mixins';
@import 'abstracts/breakpoints';

// 2. Base Styles
@import 'base/reset';
@import 'base/typography';
@import 'base/base';

// 3. Components
@import 'components/navbar';
@import 'components/sharedComponents/circular-progress-bar';
@import 'components/sharedComponents/basic-popup';

// 4. Pages
@import 'pages/home';
@import 'pages/auth';
@import 'pages/not-found';

// 5. Utilities (should be last for specificity)
@import 'utilities/spacing';
```

This SCSS architecture provides a solid foundation for the React boilerplate while maintaining flexibility and scalability. The structure is designed to grow with your project needs while keeping styles organized and maintainable.
