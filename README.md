# AI/ML Developer Portfolio - Nallapati Yallaiah

This is a modern, responsive, and highly interactive AI/ML Developer Portfolio, built with React, Tailwind CSS, and Framer Motion. It features a futuristic **Glassmorphism UI**, dark gradient backgrounds, and smooth scroll animations.

## Features
- **Hero Section**: Animated gradient background with floating elements.
- **Glassmorphism UI**: Beautiful semi-transparent frosted glass cards.
- **Dynamic Projects**: Filters for AI, Web, and Cloud projects.
- **Experience Timeline**: A responsive vertical timeline of internships and projects.
- **AI Chatbot**: A mock floating AI assistant.
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices.

## Tech Stack
- **Frontend Framework**: [React.js](https://reactjs.org/) (via [Vite](https://vitejs.dev/))
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## Local Development Setup

To run this portfolio locally on your machine:

1. **Install dependencies**:
   Ensure you have Node.js installed. Run:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```
   This will start a local server, usually at `http://localhost:5173`. Open this URL in your browser to view the portfolio.

3. **Build for production**:
   ```bash
   npm run build
   ```
   This compiles the React application into the `dist/` folder, ready for deployment.

---

## Deployment Instructions

You can easily deploy this portfolio for free using **Vercel** or **Netlify**.

### Deploying to Vercel (Recommended)
1. Initialize a Git repository and commit your files:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of AI Portfolio"
   ```
2. Create a repository on [GitHub](https://github.com/) and push your code to it.
3. Go to [Vercel](https://vercel.com/), sign up/in, and click **New Project**.
4. Import your newly created GitHub repository.
5. Vercel will automatically detect that it's a Vite (React) project.
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Click **Deploy**. Vercel will generate a live public URL for you.

### Deploying to Netlify
1. Go to [Netlify](https://www.netlify.com/) and log in.
2. Under "Sites", click **Add new site** -> **Import an existing project**.
3. Connect your GitHub account and select your portfolio repository.
4. Netlify will auto-detect the configuration. Provide the following if it doesn't:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click **Deploy site**.

---

## How to Update Content
- **Personal Details**: Open `src/components/About.jsx` and `src/components/Hero.jsx` to tweak your bio and summaries.
- **Skills**: Update the array `skillsData` inside `src/components/Skills.jsx`.
- **Projects**: Update the `projects` array inside `src/components/Projects.jsx` to add new projects.
- **Interests**: Modify the `InterstsData` array in `src/components/Interests.jsx`.
- **Experience**: Edit the `expData` array in `src/components/Experience.jsx`.
- **Styling Config**: Tailwind settings, including colors (neon blue/purple) and gradients, are located in `tailwind.config.js` and `src/index.css`.
