# Arshia Teotia | Personal Portfolio

A personal portfolio built with **React, TypeScript and Vite**, featuring interactive visual elements, selected projects, technical skills, IndiaAI Pulse, creative writing and professional experiences.

The visual experience combines custom canvas animation, CSS effects and interactive pointer and scroll behaviour without relying on dedicated 3D or animation libraries.

## Tech Stack

- React
- TypeScript
- Vite
- CSS
- HTML Canvas
- Lucide React
- Vite Plugin Single File
- Python and Playwright for browser testing

## Getting Started

### Prerequisites

For running and building the website:

- Node.js
- npm

Python 3 and Playwright are only required for browser testing.

### Installation

Clone the repository and navigate to its directory:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd YOUR_REPOSITORY_NAME
npm ci
```

### Run locally

```bash
npm run dev
```

Vite will provide a local development URL, usually `http://localhost:5173`.

### Production build

```bash
npm run build
```

This runs the TypeScript check and generates the production website in the `dist/` directory.

The project uses `vite-plugin-singlefile` to bundle the application into a self-contained `dist/index.html` file.

## Website Structure

The portfolio is organised into eight main sections:

| Section | Description |
|---|---|
| Home | Introduction and interactive blossom animation |
| About | Personal introduction and interests |
| Skills | Technical and creative skills |
| Projects | Selected projects and technical work |
| IndiaAI Pulse | AI developments and initiatives from India |
| Creative Corner | Creative writing, articles and visual interests |
| Experience | Education, achievements and professional journey |
| Contact | Contact form and social links |

Individual articles can also be opened from Creative Corner.

## Customising Content

Most portfolio content is maintained separately from the presentation components.

| Content | File |
|---|---|
| Name, introduction, email, portrait and contact configuration | `src/data/profile.ts` |
| LinkedIn, GitHub and IndiaAI Pulse links | `src/data/socialLinks.ts` |
| About text and personal journey | `src/data/about.ts` |
| Skills | `src/data/skills.ts` |
| Projects, descriptions, links and images | `src/data/projects.ts` |
| IndiaAI Pulse content and featured stories | `src/data/pulse.ts` |
| Creative Corner content | `src/data/creative.ts` |
| Articles and article content | `src/data/blog.ts` |
| Education, certificates and achievements | `src/data/experience.ts` |

For visual or layout changes, refer to the corresponding files in `src/sections/`, `src/components/` and `src/styles/`.

### Images and Assets

- Place publicly accessible static assets in `public/`.
- Place imported application assets in `src/assets/`.
- Reference assets using the appropriate public path or module import.
- Optimise large images before adding them to the project to keep the production bundle manageable.

## Browser Testing

The project includes a Playwright browser smoke test:

```text
scripts/check.py
```

It checks:

- All eight main sections.
- Desktop, tablet, mobile and small-screen layouts.
- Horizontal page overflow.
- Browser and JavaScript errors.
- Desktop and mobile navigation.
- Creative Corner book interactions.
- Article navigation.
- Reduced-motion behaviour.

### Install testing dependencies

```bash
python -m pip install playwright
python -m playwright install chromium
```

### Run the tests

Start the Vite development server in one terminal:

```bash
npm run dev
```

Then run the test in another terminal:

```bash
python scripts/check.py
```

Screenshots are saved in:

```text
artifacts/browser-check/
```

The test runs against the local development server. It does not require deployment.

## Deployment

The portfolio is intended to be deployed using **GitHub and Vercel**.

### GitHub

1. Create a GitHub repository.
2. Push the project source code to the repository.
3. Keep generated files and local dependencies out of version control using `.gitignore`.

### Vercel

1. Sign in to Vercel using your GitHub account.
2. Import the portfolio repository.
3. Configure the project with the following settings:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

4. Deploy the project.

Vercel can automatically rebuild and redeploy the website whenever changes are pushed to the connected GitHub repository.

## Contact Form

The contact form's delivery behaviour depends on its implementation and configuration.

Review `src/data/profile.ts` and the relevant contact form component to verify the configured email address, service endpoint and submission behaviour.

If an external form service or backend is used, configure its endpoint and verify message delivery after deployment. Never commit private API keys or secret credentials to the public repository.

## Before Deployment

- Replace any remaining placeholder text.
- Verify personal information and contact details.
- Check LinkedIn, GitHub and other external links.
- Verify all project descriptions and images.
- Configure and test the contact form.
- Review the website at desktop and mobile screen sizes.
- Run the production build.
- Run the browser smoke tests.
- Configure social preview metadata and the deployed domain in `index.html`.

---

**Built with curiosity, creativity and a little chaos.**