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
    <Link
      href={`/movie/${movie.id}`}
      className="group block h-full rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-md transition group-hover:-translate-y-1 group-hover:shadow-xl">

        <div className="relative aspect-[2/3] w-full bg-gray-100">
          {movie.poster_path ? (
            <Image
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              fill
              sizes="(min-width: 1024px) 16vw, (min-width: 768px) 20vw, (min-width: 640px) 25vw, 33vw"
              className="object-contain"
            />
          ) : (
            <div className="flex h-full items-center justify-center px-4 text-center text-sm text-gray-500">
              Poster indisponivel
            </div>
          )}
        </div>

        <div className="flex min-h-20 flex-1 flex-col justify-between border-t border-gray-100 bg-white p-2 sm:min-h-24 sm:p-3">
          <h2 className="line-clamp-2 text-xs font-bold leading-snug text-gray-950 sm:text-sm">
            {movie.title}
          </h2>

          <p className="mt-2 inline-flex rounded-md bg-gray-900 px-2 py-1 text-[11px] font-semibold text-white sm:text-xs">
            {year || "Ano indisponivel"}
          </p>
        </div>

      </div>
    </Link>
  );
}
