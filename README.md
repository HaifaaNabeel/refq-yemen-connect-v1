# Refq Yemen Connect

This is the official web application for Refq Yemen Connect, an organization dedicated to making a positive impact in Yemen.

## Technologies Used

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

You need to have Node.js and npm installed on your machine. You can install them using [nvm (Node Version Manager)](https://github.com/nvm-sh/nvm#installing-and-updating).

### Installation

1.  Clone the repository:
    ```sh
    git clone <YOUR_GIT_URL>
    ```
2.  Navigate to the project directory:
    ```sh
    cd refq-yemen-connect
    ```
3.  Install the dependencies:
    ```sh
    npm install
    ```
4.  Start the development server:
    ```sh
    npm run dev
    ```
    The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## Environment Variables

Create a `.env` file in the project root (or copy from `.env.example`) and set:

```env
VITE_SUPABASE_URL="https://your-project-ref.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="your-anon-key"
```

## Building for Production

To build manually:

```sh
npm run build
```

This generates a `dist` folder with static files.

## GitHub Pages Deployment (Automated)

This repository includes a workflow at `.github/workflows/deploy-pages.yml` that deploys on every push to `main` or `master`.

1. Push your project to GitHub.
2. In your repository, open **Settings → Secrets and variables → Actions**.
3. Add these repository secrets:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
4. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
5. Push to `main` (or run the workflow manually from Actions).

After deployment, your site URL will be shown in the workflow run.

## Routing Note for GitHub Pages

The app uses `HashRouter` for GitHub Pages compatibility, so internal paths look like:

- `/#/about`
- `/#/programs`

This avoids 404 errors on page refresh and direct links.

