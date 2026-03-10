# 🌌 Divyansh.code — High-End Engineering Portfolio

A premium, immersive, and 3D-integrated developer portfolio architected for the modern web. This project serves as a showcase of technical mastery, blending high-performance 3D graphics (Three.js) with sophisticated UI/UX design (Tailwind/GSAP) and a robust backend (Node.js/MongoDB).

![Portfolio Preview](/FMimg.png)

---

## 💎 Project Philosophy: "Visual Identity & Architecture"

The core objective of this portfolio is to provide a **Premium SaaS Aesthetic** while maintaining **Scalable Engineering Patterns**. Every pixel is considered, from the glassmorphic containers to the physically accurate 3D materials.

---

## ✨ Extensive Feature Breakdown

### 🎨 1. Immersive 3D Graphics (React Three Fiber)
*   **HackerRoom Scene**: A meticulously refined 3D environment including:
    *   **Custom Materials**: Integrated metallic and roughness maps for realistic reflections.
    *   **Terminal Texture**: A real `terminal.png` texture applied to the main screen mesh with emissive properties.
    *   **Dynamic Lighting**: A layered lighting system including `ambientLight` (1.5), `directionalLight` (1.5) with shadows, themed `pointLight` (Indigo/Emerald), and a focused `spotLight`.
*   **Holographic Globe**: An interactive distortion-sphere with:
    *   `MeshDistortMaterial`: distorts over time for a holographic feel.
    *   Emissive glowing core (`#6366f1`).
    *   Dual-point lighting for Emerald and Indigo highlights.
*   **Thematically Reactive Assets**:
    *   **Target**: Icosahedron geometry with high emissive intensity.
    *   **Rings**: Nested torus geometry with alternating primary/accent colors.
    *   **Cube**: Rotating mesh with reflective materials.
    *   **React Logo**: 3D representation of the React icon.

### 💎 2. Premium UI/UX Design System (Tailwind CSS)
*   **Glassmorphism**: Extensive use of `backdrop-blur-xl` and `bg-white/5` for a translucent, high-end feel.
*   **Aura Glow System**: A background layer (`.bg-aura`) using radial gradients at specific coordinates to create a "mood lighting" effect.
*   **Grainy Texture Overlay**: A noise SVG overlay (`grainy-gradients`) applied globally at low opacity to provide depth and a tactile feel to the dark UI.
*   **Custom Design Tokens**:
    *   `primary`: Indigo (#6366f1)
    *   `accent`: Emerald (#10b981)
    *   `black-pure`: Pure pitch black (#000000)
    *   `shadow-glow`: A specialized drop-shadow for Indigo elements.
*   **Interactive Components**:
    *   **Custom Cursor**: A GSAP-less, performance-focused cursor that scales and glows specifically when hovering over pointers.
    *   **Scroll Progress**: A gradient bar located at the top of the `Navbar` tracked via `window.scrollY`.

### ⚡ 3. Advanced Interactivity & Animation
*   **GSAP Integrations**: Smooth entry animations and coordinated transitions across sections.
*   **Scroll-Aware Navbar**: Dynamically applies glassmorphism and blurs only once the user scrolls beyond the Hero section.
*   **Responsive 3D Scaling**: Custom logic (`calculateSizes`) that adjusts 3D camera positions, scales, and transforms based on Mobile, Tablet, and Small Screen media queries.

---

## 🚀 Tech Stack

### Frontend Architecture
| Tech | Purpose |
| :--- | :--- |
| **React 18** | Core Framework & State Management |
| **Three.js** | WebGL Rendering Engine |
| **R3F & Drei** | React Abstractions for Three.js |
| **Tailwind CSS** | Custom Utility-First Design System |
| **GSAP** | Programmatic Animations |
| **Vite** | Next-Generation Build Tooling |

### Backend Infrastructure
| Tech | Purpose |
| :--- | :--- |
| **Node.js** | Runtime Environment |
| **Express** | REST API for Contact Management |
| **Mongoose** | MongoDB Object Modeling |
| **CORS/DOTENV** | Security and Environment Resolution |

---

## 📂 Codebase Structure

### `/src` - The Frontend Core
*   `components/`: Reusable 3D primitives and UI loaders.
    *   `HackerRoom.jsx`: The main 3D canvas stage.
    *   `Globe.jsx`: The holographic distortion sphere.
    *   `CanvasLoader.jsx`: A minimalist glowing progress bar for asset loading.
*   `section/`: Discrete, single-responsibility page sections.
    *   `Hero.jsx`: Landing section with full 3D canvas integration.
    *   `Projects.jsx`: Interactive project showcase with state-driven spotlight images.
    *   `About.jsx`: Grid-based layout for professional profile.
    *   `Experience.jsx` & `Education.jsx`: Vertical timelines with gradient borders.
    *   `Contact.jsx`: Integrated transmission form with API feedback states.
*   `constants/`: Centralized database for site content (projects, skills, social links).

### `/backend` - Database & Transmission
*   `server.js`: Entry point, Express configuration, and MongoDB connection.
*   `models/Contact.js`: Schema definition for form submissions.
*   `routes/contact.js`: Transactional logic for saving contact messages.

---

## 🛠️ Detailed Setup & Installation

### Step 1: Frontend Configuration
1.  Navigate to the portfolio directory:
    ```bash
    cd Potfolio/Potfolio
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Launch the development environment:
    ```bash
    npm run dev
    ```

### Step 2: Backend & Database Setup
1.  Navigate to the backend directory:
    ```bash
    cd ../backend
    ```
2.  Install backend dependencies:
    ```bash
    npm install
    ```
3.  Configure environment variables (`.env`):
    ```env
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    ```
4.  Start the API server:
    ```bash
    node server.js
    ```

---

## 📦 Build & Deployment
*   **Optimization**: Static assets are preloaded (GLTF, Textures) to ensure smooth 3D rendering.
*   **PostCSS**: Tailwind is processed through PostCSS with explicit `.cjs` configuration for ES Module compatibility.
*   **Vite Build**: Running `npm run build` generates a highly optimized production bundle.

---

## 👨‍💻 Author

**Divyansh Singh**  
*Full Stack Developer & 3D Enthusiast*

-   **LinkedIn**: [divyansh-singh](https://www.linkedin.com/in/divyansh-singh-29102993d)
-   **GitHub**: [@divyanshsing-ds](https://github.com/divyanshsing-ds)
-   **Email**: [divyanshsingh.tbsm@gmail.com](mailto:divyanshsingh.tbsm@gmail.com)

---

> "Engineered with precision. Architected for the future."
