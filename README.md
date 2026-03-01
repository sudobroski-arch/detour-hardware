# Detour Hardware E-commerce

An intuitive e-commerce platform for a construction hardware store, catering to both DIY enthusiasts and professional contractors with a focus on the industrial aesthetic.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- [npm](https://www.npmjs.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd detour-hardware
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## 🛠️ Development

To start the development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## 🏗️ Production

### Local Build

To create an optimized production build:

```bash
npm run build
```

The output will be generated in the `dist/` directory.

### Preview Build

To preview the production build locally:

```bash
npm run preview
```

## 🌐 Deployment

### Vercel (Free Tier)

This project is optimized for deployment on Vercel.

#### Option 1: Vercel CLI (Recommended for speed)

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project root.
3. Follow the prompts to link and deploy.

#### Option 2: Vercel Dashboard (Connected to GitHub/GitLab/Bitbucket)

1. Push your code to a Git repository.
2. Import the project in the [Vercel Dashboard](https://vercel.com/new).
3. Vercel will automatically detect Vite and configure the build settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

## 🛠️ Tech Stack

- **React 19**
- **TypeScript**
- **Vite**
- **Vanilla CSS** (Industrial Aesthetic)
- **React Context API** (Cart Management)

## 📄 License

This project is private and for internal use only.
