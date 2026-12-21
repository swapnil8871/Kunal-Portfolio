# Creative Cuts by CineVibes

Luxury cinematography & film production studio portfolio website built with **React + Vite + Tailwind CSS + Framer Motion + Lucide React + Express.js**.

- **Creative Team:** Kunal Bhongale (`9309081515`) & Aniket Bhondave (`7058853614`)
- **WhatsApp Business:** `9309081575` — https://wa.me/919309081575
- **Instagram:** `@cinevibes_with_ak` — https://www.instagram.com/cinevibes_with_ak/
- **Instagram:** `@dreamyyy_frames` — https://www.instagram.com/dreamyyy_frames/

---

## Quick Start in VS Code

1. Open the project folder:
   ```bash
   cd creative-cuts-cinevibes
   ```
2. Install dependencies (already installed if you used this workspace):
   ```bash
   npm install
   ```
   *(On Windows PowerShell if scripts are restricted, use `npm.cmd install`.)*
3. Run both frontend (`http://localhost:5173`) and Express backend (`http://localhost:5000`) together:
   ```bash
   npm run dev:all
   ```
   Or run them in separate terminals:
   ```bash
   npm run server   # Express API on :5000
   npm run dev      # Vite dev server on :5173
   ```
4. Build for production:
   ```bash
   npm run build
   npm start        # Serves the built app + API from Express on :5000
   ```

---

## How to Add or Replace Videos

Open **`src/data/portfolioData.js`** (and **`server/data/portfolio.json`** if running the Express backend).

### 1. Add a Hero Background or Main Showreel Video
In `src/data/portfolioData.js`:
```js
export const STUDIO_INFO = {
  // Supports YouTube URL, Vimeo URL, or local/direct MP4
  heroVideoUrl: '/videos/hero-reel.mp4',
  showreelVideoUrl: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID',
  ...
};
```

### 2. Add New Portfolio Projects
Add a new object inside `initialPortfolioProjects` in `src/data/portfolioData.js` **or** click **"Add New Video"** directly inside the Portfolio section on the website (persisted via `POST /api/portfolio` when the Express server is running):

```js
{
  id: 9,
  title: 'Wedding Cinematic',
  category: 'Wedding', // Wedding | Model Shoot | Marketing | Documentary | Corporate
  thumbnail: '/videos/wedding-cover.jpg',
  videoUrl: '/videos/wedding.mp4', // Or YouTube / Vimeo link
  description: 'A beautiful cinematic wedding story.',
  client: 'Royal Heritage',
  year: '2026',
  duration: '04:20',
  camera: 'FX3 · 35mm GM',
  isSample: false,
}
```

Supported video formats:
- Google Drive links (`drive.google.com/file/d/.../view` or `/preview`)
- Local MP4 placed in `/public/videos/your-film.mp4`
- Direct MP4/WebM URL
- YouTube links (`youtube.com/watch?v=...`, `youtu.be/...`, `youtube.com/shorts/...`)
- Vimeo links (`vimeo.com/...`)

---

## Project Structure

```text
creative-cuts-cinevibes/
├── public/
│   ├── images/          # Studio posters, thumbnails & team portraits
│   └── videos/          # Drop local MP4 files & covers here
├── server/
│   ├── data/
│   │   ├── portfolio.json
│   │   └── inquiries.json
│   └── index.js         # Express REST API (/api/portfolio, /api/contact)
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Loader.jsx
│   │   ├── MotionPrimitives.jsx
│   │   ├── Navbar.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Services.jsx
│   │   ├── Showreel.jsx
│   │   ├── VideoModal.jsx
│   │   ├── WhatsAppButton.jsx
│   │   └── WhyChooseUs.jsx
│   ├── data/
│   │   └── portfolioData.js   # Centralized portfolio & brand data
│   ├── utils/
│   │   └── videoUtils.js      # YouTube / Vimeo / MP4 parser
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── tailwind.config.js
└── vite.config.js
```
