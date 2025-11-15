'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Movie } from '../../types/movie';


interface Props {
movie: Movie;
}


export default function MovieCard({ movie }: Props) {
return (
<Link href={`/movie/${movie.id}`} className="block w-40 flex-shrink-0">
<Image
src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
alt={movie.title}
width={160}
height={240}
className="rounded-lg hover:scale-105 transition-transform"
/>
<p className="mt-2 text-sm text-center">{movie.title}</p>
</Link>
);
}
