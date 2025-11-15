import { getMovieDetails } from "../../../lib/tmdb";
import Image from "next/image";


interface Params {
params: { id: string };
}


export default async function MovieDetailPage({ params }: Params) {
const movie = await getMovieDetails(params.id);


return (
<div className="max-w-5xl mx-auto">
<div className="relative h-[500px] w-full mb-6">
<Image
src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
alt={movie.title}
fill
className="object-cover rounded-lg"
/>
</div>
<h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
<p className="text-gray-300 mb-4">{movie.overview}</p>
<p>⭐ Rating: {movie.vote_average}</p>
</div>
);
}
