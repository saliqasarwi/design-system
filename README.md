# Design System

A reusable UI component built with **React**, **TypeScript**, **Vite**, and **Storybook**.  
This repository serves as the foundation for a scalable design system, starting with a fully-featured **Button** component.

## Features

- ⚡ Powered by **Vite** for lightning-fast development
- 📚 Documented and showcased with **Storybook** (interactive controls, variants, and states)
- 🎨 Supports multiple **variants**, **sizes**, and **colors**
- ✅ Type-safe with **TypeScript**
- 🚀 Ready for publishing to **Chromatic** for visual testing and collaboration
- ♿ Accessibility-focused (a11y addon included)

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

```bash
git clone https://github.com/saliqasarwi/design-system.git
cd design-system

# Install dependencies
npm install

# Start the Vite development server (for app preview)
npm run dev

# Start Storybook (for component development)
npm run storybook
```

Storybook will be available at `http://localhost:6006`.

## Button Component

The repository includes a production-ready `Button` component with:

### Variants
- **Primary** – Solid background matching the border color
- **Secondary** – White background with colored border and text
- **Text** – No background/border, underline on hover

### Sizes
- `small`
- `medium` (default)
- `large`

### Colors
- `blue` (default)
- `green`
- `red`

### Usage Example

```tsx
import { Button } from './components/Button/Button';

function App() {
  return (
    <>
      <Button variant="primary" size="large" color="green">
        Primary Large Green
      </Button>

      <Button variant="secondary" color="red">
        Secondary Button
      </Button>

      <Button variant="text" size="small" color="blue">
        Text Link
      </Button>
    </>
  );
}
```

All combinations are interactively explorable in Storybook.

## Chromatic Integration

This project is fully set up for **Chromatic** – the official Storybook publishing and visual testing platform.

### Benefits
- Hosted, shareable Storybook for team reviews
- Automatic visual regression testing on every push
- Catch UI bugs early

### How to Publish

1. Push your changes to GitHub
2. Go to [https://www.chromatic.com](https://www.chromatic.com)
3. Sign in with GitHub and connect this repository
4. Create a new project (Chromatic will detect your Storybook config automatically)
5. Copy the **Project Token** from project settings

#### Option A: Publish Manually
```bash
npx chromatic --project-token <your-project-token>
```

#### Option B: Automatic Publishing (Recommended)
Add the token as a GitHub secret (`CHROMATIC_PROJECT_TOKEN`) and enable the built-in GitHub Action (already included in most Storybook setups). Every push to main will automatically publish and run visual tests.

Live Storybook link will be available in Chromatic dashboard and GitHub checks.

## Scripts

```bash
npm run dev               # Start Vite dev server
npm run build             # Build for production
npm run preview           # Preview production build
npm run storybook         # Start Storybook locally
npm run build-storybook   # Build static Storybook
```



