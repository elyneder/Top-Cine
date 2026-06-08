import Link from "next/link";
import Image from "next/image";

import type { MovieSummary } from "@/services/movies";

interface MovieCardProps {
  movie: MovieSummary;
}

export default function MovieCard({
  movie,
}: MovieCardProps) {
  const year = movie.release_date?.split("-")[0];

  return (
    <Link href={`/movie/${movie.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition cursor-pointer">

        <div className="relative h-80 w-full bg-gray-100">
          {movie.poster_path ? (
            <Image
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center px-4 text-center text-sm text-gray-500">
              Poster indisponivel
            </div>
          )}
        </div>

        <div className="p-4">
          <h2 className="font-bold text-lg">
            {movie.title}
          </h2>

          <p className="text-gray-500">
            {year}
          </p>
        </div>

      </div>
    </Link>
  );
}
