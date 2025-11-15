📺 My Streaming Dashboard

A modern movie & TV streaming dashboard built using Next.js 14 (App Router), Tailwind CSS, TMDB API, and a custom CORS Proxy for safe API access.

🚀 Features

✔️ Browse popular movies
✔️ View trending content
✔️ Clean and responsive UI using TailwindCSS
✔️ Server-side fetching with caching
✔️ Separate TMDB API layer (lib/tmdb.ts)
✔️ Error handling for timeout, network issues
✔️ Reusable components for movie cards, lists, and layout
✔️ Environment-based API configuration

🗂️ Project Structure

my-streaming-dashboard/
│── app/
│   ├── layout.tsx
│   ├── page.tsx
│── components/
│   ├── MovieCard.tsx
│   └── MovieList.tsx
│── lib/
│   └── tmdb.ts
│── public/
│── styles/
│   └── globals.css
│── .env.local
│── next.config.js
│── package.json
│── tailwind.config.js

🔑 Environment Variables

Create a file named .env.local in your project root:

TMDB_API_KEY=YOUR_TMDB_API_KEY_HERE
PROXY_URL=https://thingproxy.freeboard.io/fetch/https://api.themoviedb.org/3

🔹 You can replace the proxy with your own if needed.
🔹 TMDB requests go via the proxy to avoid CORS and timeout issues.

📡 TMDB API Integration

All API requests are handled inside:
lib/tmdb.ts
const API_KEY = process.env.TMDB_API_KEY!;
const PROXY_URL = process.env.PROXY_URL!;

export async function fetchFromTMDB(endpoint: string) {
  const res = await fetch(`${PROXY_URL}${endpoint}`);
  if (!res.ok) throw new Error(`TMDB Proxy Error: ${res.statusText}`);
  return res.json();
}

export async function getPopularMovies() {
  return fetchFromTMDB(`/movie/popular?api_key=${API_KEY}`);
}

💻 Installation & Setup
1. Install Dependencies
   npm install

2. Run the development server
   npm run dev

Now open:
👉 http://localhost:3000

🧪 Build for Production
   npm run build
   npm start

📄 License
MIT License.

If you want, I can customize the README with screenshots, badges, contribution guidelines, or deployment instructions.
