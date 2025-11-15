'use client';
import { Movie } from '../../types/movie';
import MovieCard from './MovieCard';


interface MovieRowProps {
title: string;
movies: Movie[];
}


export default function MovieRow({ title, movies }: MovieRowProps) {
return (
<section>
<h3 className="text-2xl font-semibold mb-3">{title}</h3>
<div className="flex overflow-x-scroll space-x-4 pb-4">
{movies.map((m) => (
<MovieCard key={m.id} movie={m} />
))}
</div>
</section>
);
}
