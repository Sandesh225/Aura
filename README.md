# AURA | Digital Presence, Redefined

![AURA Hero](https://aura.example.com/placeholder-hero-image.png)

AURA is a next-generation identity layer for the internet. This repository contains the Awwwards-tier frontend landing page built to showcase the AURA ecosystem—combining WebGL-powered 3D rendering, cinematic scroll animations, and a rich, glassmorphic UI.

## 🌟 Features

- **3D Cinematic Hero:** Powered by React Three Fiber and GSAP, featuring a scroll-driven glass torus knot.
- **Micro-interactions:** Magnetic buttons, spotlight hover effects, and spring-based animations.
- **Bento Grid Layout:** Fully responsive, premium ecosystem feature showcase.
- **Dynamic Theming:** Seamless transition between dark (cinematic purple) and light (vibrant blue) modes.
- **Procedural Noise:** Film grain overlay with a soft breathing animation for a tactile, physical texture.

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **3D Graphics:** [Three.js](https://threejs.org/) + [@react-three/fiber](https://r3f.docs.pmnd.rs/) + [@react-three/drei](https://github.com/pmndrs/drei)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) + [GSAP](https://gsap.com/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Smooth Scrolling:** [Lenis](https://github.com/studio-freight/lenis)

## 🚀 Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

- `app/`: Next.js App Router endpoints, layout, and global CSS.
- `components/canvas/`: WebGL elements (Scene, GlassShape) driven by R3F.
- `components/layout/`: Global layout components like the Header and interactive Footer.
- `components/ui/`: Reusable interface primitives (BentoGrid, MagneticButtons, NoiseOverlay).
- `lib/`: Utility functions like `clsx` and `tailwind-merge`.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
