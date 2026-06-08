"use client";

import { use } from "react";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";

import LoadingSpinner from "@/components/LoadingSpinner";
import { getMovieById } from "@/services/movies";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function MovieDetails({
  params,
}: PageProps) {
  const { id } = use(params);

  const { data, isLoading, error } = useQuery({
    queryKey: ["movie", id],
    queryFn: () => getMovieById(id),
  });

  if (isLoading) {
    return (
      <LoadingSpinner label="Carregando filme..." />
    );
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
    <main className="mx-auto max-w-6xl p-6">

      <div className="grid gap-8 md:grid-cols-2">

        <div className="mx-auto w-full max-w-md">
          {data.poster_path ? (
            <Image
              src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
              alt={data.title}
              width={500}
              height={750}
              priority
              className="w-full rounded-xl object-cover shadow-lg"
            />
          ) : (
            <div className="flex aspect-[2/3] w-full items-center justify-center rounded-xl bg-gray-100 text-gray-500 shadow-lg">
              Poster indisponivel
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">

          <h1 className="mb-4 text-4xl font-bold">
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
