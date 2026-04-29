# CTWEBPGL Web Programming - Long Exam 1

This repository contains a React frontend built with Vite, React Router, and Tailwind CSS.

The current project is **BulldogEx Shop**, a low-fidelity e-commerce wireframe for campus products. It includes a full-width hero banner, product catalog cards, product detail pages, store information pages, shared layouts, and authentication screens.

## Tech Stack

- React 19
- Vite
- React Router DOM
- Tailwind CSS 4
- ESLint

## Main Features

- Full-width e-commerce hero section with background image overlay
- Product listing page with reusable product cards
- Product detail page with price, category, stock, description, and action buttons
- Store-focused home, about, footer, and not found pages
- Authentication pages for sign in and sign up
- Shared layout, navbar, footer, and button components

## Fork and Clone Instructions

Fork the original repository first on GitHub. This creates your own copy of the repository under your GitHub account.

After the repository is forked, clone your forked repository to your local device:

1. Go to the root folder where you want to save the project.
2. Open that folder in **VS Code**.
3. Open the **VS Code Terminal**.
4. Run `git clone` using the URL of your forked repository:

```bash
git clone <forked-repository-url>
```

Example:

```bash
git clone https://github.com/your-username/surname-long-exam.git
```

After cloning the forked repository, go inside the cloned project folder:

```bash
cd surname-long-exam
```

## Project Setup

Install dependencies inside the client app:

```bash
cd valencia-client
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Run linting:

```bash
npm run lint
```

## Push to GitHub Using Git Bash

Open **Git Bash** or **VS Code Terminal**, then go to the project root folder:

Example
```bash
cd /c/Users/ACER/Desktop/cy.dev/cy.dev.reactjs/course-material/webprog/long-exam1
```

Check the files before committing:

```bash
git status
```

If this folder is not yet a Git repository, initialize it:

```bash
git init
```

Stage, commit, and push the project:

```bash
git add .
git commit -m "initial long-exam1"
git push origin main
```

For future updates after editing files:

```bash
git status
git add .
git commit -m "enhanced long-exam1"
git push
```

## Current Routes

- `/` - Home page
- `/about` - About page
- `/products` - Product list page
- `/products/:name` - Single product page
- `/auth/signin` - Sign in page
- `/auth/signup` - Sign up page

## Key Files

- `src/assets/product-content.js` - product data used by the catalog and product pages
- `src/components/ProductCard.jsx` - reusable product card component
- `src/components/ProductList.jsx` - product grid component
- `src/pages/LandingPages/ProductListPage.jsx` - product catalog page
- `src/pages/LandingPages/ProductPage.jsx` - single product detail page
- `src/pages/LandingPages/HomePage.jsx` - landing page with full-width hero banner

## Current File Structure

```text
valencia-webprog-longexam/
├── README.md
├── ENHANCEMENTS_SUMMARY.md
└── valencia-client/
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package-lock.json
    ├── package.json
    ├── public/
    │   ├── favicon.svg
    │   └── icons.svg
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── assets/
        │   ├── hero.png
        │   ├── product-content.js
        │   ├── react.svg
        │   ├── vite.svg
        │   ├── img/
        │   │   ├── nu_bulldogex_banner.jpg
        │   │   ├── nubdexchange_logo.png
        │   │   ├── collared_shirt.jpg
        │   │   ├── black_hoodie.avif
        │   │   ├── cap.jpeg
        │   │   ├── bag.jpeg
        │   │   ├── tumbler.jpg
        │   │   ├── umbrella.webp
        │   │   ├── notebook.jpeg
        │   │   ├── Pencil case.jpeg
        │   │   ├── Binder + refill papers.jpeg
        │   │   ├── Sticky notes.jpeg
        │   │   ├── Highlighters.webp
        │   │   └── Ballpens.jpeg
        │   └── styles/
        │       └── index.css
        ├── components/
        │   ├── Button.jsx
        │   ├── Footer.jsx
        │   ├── NavBar.jsx
        │   ├── ProductCard.jsx
        │   └── ProductList.jsx
        ├── layouts/
        │   ├── AuthLayout.jsx
        │   └── Layout.jsx
        └── pages/
            ├── NotFoundPage.jsx
            ├── AuthPages/
            │   ├── SignInPage.jsx
            │   └── SignUpPage.jsx
            └── LandingPages/
                ├── AboutPage.jsx
                ├── HomePage.jsx
                ├── ProductListPage.jsx
                ├── ProductPage.jsx
                └── NotFoundPage.jsx
```

## Notes

- `node_modules/` and `dist/` are not included in the structure above because they are generated folders.
- The application uses `Layout.jsx` for public pages and `AuthLayout.jsx` for authentication pages.
- Product routes use the product `name` value from `product-content.js` as the URL slug.

## Enhancement Instructions
- Enhancement 1: Develop an original product catalog with appropriate product names, descriptions, prices, categories, and images.
- Enhancement 2: Create a customized footer and notfoundpage that aligns with the website theme and ensure that all links function correctly.
- Enhancement 3: Provide accessible navigation links for both Sign In and Sign Up pages.
- Enhancement 4: Improve the overall visual design through consistent colors, typography, spacing, and imagery without changing the existing component order or page structure.
- Enhancement 5: Research and apply a custom font to the web application using an appropriate implementation method.

## Completed Enhancements Summary

### Phase 1: Initial Enhancements
✅ Created organized product catalog with 14 items across 3 categories (Daily Essentials, Study Supplies, Campus Apparel)
✅ Implemented customized footer and 404 error page matching store theme
✅ Added navigation links for Sign In and Sign Up in navbar
✅ Applied Poppins font globally with multiple font weights (400-900)
✅ Implemented consistent color scheme and professional visual design

### Phase 2: Product Reorganization & Authentication Redesign
✅ Expanded product catalog from 8 to 21 items with proper categorization
✅ Mapped all products to actual images from assets folder
✅ Converted authentication pages to full-screen glassmorphic design with NU banner background
✅ Added hover effects and improved interactivity

### Phase 3: Design System Implementation
✅ Established clear design philosophy with white sections and glasmorphic component cards
✅ Fixed button alignment using flex layout across all product cards
✅ Ensured uniform button positioning throughout the application

### Phase 4: Color Scheme Finalization
✅ Changed all buttons from black to blue (bg-blue-900)
✅ Updated all borders to black (border-black) for consistency
✅ Applied blue accents to NavBar and authentication buttons
✅ Finalized color palette: Blue (primary), Black (borders), White (backgrounds)

### Phase 5: Product Deduplication & Final Cleanup
✅ Reduced Campus Apparel from 10 to 3 unique products (removed 7 duplicates)
✅ Eliminated image duplication for cleaner product database
✅ Final product count: 14 items with zero duplicate images
✅ Verified responsive design across all breakpoints

## Design System

**Color Palette:**
- Primary Blue: `bg-blue-900`
- Borders: `border-black`
- Section Backgrounds: `bg-white`
- Component Cards: `bg-white/10 backdrop-blur-md` (glassmorphic)
- Text on Blue: `text-zinc-50`

**Typography:**
- Font Family: Poppins (400, 700, 900 weights)
- Headings: Poppins Black (font-black)
- Body: Poppins Regular (font-normal)

**Layout:**
- Responsive breakpoints: sm, md, lg
- Flex layout for component alignment
- Glasmorphic effects on component cards
- White backgrounds for major sections
