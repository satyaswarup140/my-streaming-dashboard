import Image from 'next/image';
import { Movie } from '../../types/movie';


interface HeroBannerProps {
movie: Movie;
}


export default function HeroBanner({ movie }: HeroBannerProps) {
return (
<div className="relative h-[60vh] w-full">
<Image
src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
alt={movie.title}
fill
className="object-cover rounded-lg"
/>
<div className="absolute bottom-0 left-0 bg-gradient-to-t from-black via-transparent to-transparent p-6">
<h2 className="text-4xl font-bold mb-2">{movie.title}</h2>
<p className="max-w-2xl text-gray-200">{movie.overview}</p>
</div>
</div>
);
}
