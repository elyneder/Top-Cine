"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";

import LoadingSpinner from "@/components/LoadingSpinner";
import { getMovieById } from "@/services/movies";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function MovieDetails({ params }: PageProps) {
  const { id } = use(params);

  const { data, isLoading, error } = useQuery({
    queryKey: ["movie", id],
    queryFn: () => getMovieById(id),
  });

  if (isLoading) {
    return <LoadingSpinner label="Carregando filme..." />;
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <h1 className="text-2xl text-red-500">
          Erro ao carregar filme.
        </h1>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-6">
      <Link
        href="/"
        className="mb-6 inline-flex text-sm font-semibold text-gray-700 underline-offset-4 transition hover:text-gray-950 hover:underline focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-4"
      >
        Retornar ao inicio
      </Link>

      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        <div className="mx-auto w-full max-w-[220px] sm:max-w-xs md:max-w-md">
          {data.poster_path ? (
            <Image
              src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
              alt={data.title}
              width={500}
              height={750}
              priority
              className="w-full rounded-xl object-contain shadow-lg"
            />
          ) : (
            <div className="flex aspect-[2/3] w-full items-center justify-center rounded-xl bg-gray-100 text-gray-500 shadow-lg">
              Poster indisponivel
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="mb-4 text-2xl font-bold sm:text-3xl md:text-4xl">
            {data.title}
          </h1>

          <p className="mb-4 text-gray-600">
            Lancamento: {data.release_date || "Data indisponivel"}
          </p>

          <h2 className="mb-2 text-xl font-semibold">
            Sinopse
          </h2>

          <p className="leading-relaxed text-gray-700">
            {data.overview || "Sinopse indisponivel."}
          </p>
        </div>
      </div>
    </main>
  );
}
