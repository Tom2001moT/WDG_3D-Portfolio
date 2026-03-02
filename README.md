# Thomas Francis | 3D Cyberpunk Portfolio

Welcome to my futuristic, cyberpunk-themed 3D portfolio! This project leverages the power of WebGL and React to create an interactive universe where my professional experience, skills, and GitHub repositories are displayed as an explorable galaxy.

## 🚀 Key Features

- **Interactive 3D Universe**: Navigate through a 3D space populated with projects and interactive elements using floating camera controls.
- **Dynamic GitHub Integration**: Automatically fetches and maps up to 100 of my latest public GitHub repositories as 3D geometric nodes floating in space.
- **Advanced Post-Processing**: Utilizes high-end visual effects including Bloom, Chromatic Aberration, Noise, and Vignette to achieve a deep-space cyberpunk aesthetic.
- **Responsive HTML Overlays**: Seamless integration of 2D UI elements over the 3D canvas, including a modern glass-morphic Navbar, an "About Us" page, and a functional "Contact Me" form—all fully responsive across desktop and mobile devices.
- **Framer Motion Animations**: Smooth page transitions and modal appearances.

## 🛠️ Technology Stack

- **Core Frameworks**: React 18, TypeScript, Vite
- **3D Rendering**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Post-Processing**: `@react-three/postprocessing`
- **Styling & UI**: Tailwind CSS, Framer Motion
- **Icons**: `lucide-react`
- **Routing**: `react-router-dom`

## 💻 Getting Started Locally

To run this project on your local machine, follow these steps:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository** (or navigate to the project directory if already cloned):
   ```bash
   cd 3d-portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```
   *Note: This project specifically uses `three@0.169.0` to ensure optimal compatibility with the React Three Fiber ecosystem.*

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **View the application**:
   Open your browser and navigate to the local URL provided in the terminal (usually `http://localhost:5173` or `http://localhost:5174`).

## 📦 Building for Production

To create an optimized production build:

```bash
npm run build
```

This will generate a `dist` folder containing the static assets ready for deployment. You can preview the production build locally using:

```bash
npm run preview
```

## 🌐 Deployment

This project is built using Vite and generates a static single-page application (SPA). It is fully compatible with static hosting services like GitHub Pages, Vercel, Netlify, or Firebase Hosting. 

To deploy to GitHub pages, you can use the `gh-pages` npm package or set up a GitHub Actions workflow that automatically publishes the `dist` directory to the `gh-pages` branch.

---
*Developed by Thomas Francis / WhiteDeathGaming (WDG)*
