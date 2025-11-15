async function fetchFromTMDB(endpoint: string) {
  const res = await fetch(`/api/tmdb?endpoint=${endpoint}`);

  if (!res.ok) throw new Error("Local Proxy Error");
  return res.json();
}

export async function getPopularMovies() {
  const data = await fetchFromTMDB("/movie/popular");
  return data.results;
}

export async function getTopRatedMovies() {
  const data = await fetchFromTMDB("/movie/top_rated");
  return data.results;
}

export async function getMovieDetails(id: string) {
  return fetchFromTMDB(`/movie/${id}`);
}
