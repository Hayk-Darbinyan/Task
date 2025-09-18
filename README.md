# Ashstone Task – React + TypeScript + Vite

A modern React application using TypeScript, Vite, and Tailwind CSS.  
Features include a responsive navigation, search/filter for posts, and modal post details.

## Project Structure

```
src/
  App.tsx                # Main app component
  main.tsx               # Entry point
  index.css              # Global styles (Tailwind + fonts)
  api/Posts.ts           # Fetch posts from API
  assets/                # SVG icons and images
  components/
    layouts/Main.tsx     # Main layout with header/nav/grid
    shared/              # Reusable UI components (Input, PostCard, PostGrid, PostModal, Navigation)
      Navigation/        # Desktop & mobile navigation
  constants/menu.ts      # Navigation menu items
  context/               # Search context/provider
  hooks/                 # Custom hooks (debounce, scroll navigation)
  routes/Routes.tsx      # App routing
  types/Card.ts          # Post type definition
```

## Getting Started

1. **Install dependencies:**

   ```sh
   npm install
   ```

2. **Run the development server:**

   ```sh
   npm run dev
   ```

   The app will be available at [http://localhost:3000](http://localhost:3000).

3. **Build for production:**
   ```sh
   npm run build
   ```

## Features

- **Responsive Navigation:** Desktop and mobile menus with dropdowns.
- **Search:** Filter posts by title or text.
- **Post Modal:** Click a post to view details in a modal.
- **API Integration:** Fetches posts from `VITE_API_URL` (see [.env](.env)).
- **Type Safety:** All components and hooks use TypeScript.
- **Styling:** Tailwind CSS and custom styles.

## Environment Variables

Set your API endpoint in `.env`:

```
VITE_API_URL=https://cloud.codesupply.co/endpoint/react/data.json
```

## Linting

Run ESLint:

```sh
npm run lint
```

## Customization

- Update navigation items in [`src/constants/menu.ts`](src/constants/menu.ts).
- Modify post card/modal UI in [`src/components/shared/PostCard.tsx`](src/components/shared/PostCard.tsx) and [`src/components/shared/PostModal.tsx`](src/components/shared/PostModal.tsx).
- Change API logic in [`src/api/Posts.ts`](src/api/Posts.ts).

---

**Tech Stack:**  
React 19 · TypeScript · Vite · Tailwind CSS · ESLint

**License:** MIT
