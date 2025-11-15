import HeroBanner from "./components/HeroBanner";
import MovieRow from "./components/MovieRow";
import { getPopularMovies, getTopRatedMovies } from "../lib/tmdb";

// 🔍 Debug: Check if .env.local is loading
console.log("TMDB KEY =", process.env.NEXT_PUBLIC_TMDB_API_KEY);

export default async function HomePage() {
  const [popular, topRated] = await Promise.all([
    getPopularMovies(),
    getTopRatedMovies(),
  ]);

  return (
    <div className="space-y-10">
      <HeroBanner movie={popular[0]} />
      <MovieRow title="Popular Movies" movies={popular} />
      <MovieRow title="Top Rated" movies={topRated} />
    </div>
  );
}
