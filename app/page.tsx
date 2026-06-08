"use client";

import { useEffect, useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";

import LoadingSpinner from "@/components/LoadingSpinner";
import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";

import { getPopularMovies } from "@/services/movies";

export default function Home() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 350);

    return () => window.clearTimeout(timer);
  }, [search]);

  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["popularMovies"],
    queryFn: ({ pageParam }) => getPopularMovies(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined,
  });

  if (isLoading) {
    return (
      <LoadingSpinner label="Carregando filmes..." />
    );
  }

  if (error) {
    return (
      <div className="p-10 text-center">
        Erro ao carregar filmes.
      </div>
    );
  }

  const movies = data?.pages.flatMap((page) => page.results) ?? [];

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const hasNoResults = filteredMovies.length === 0;

  return (
    <main className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-center mb-8">
        Filmes Populares
      </h1>

      <SearchBar
        value={search}
        onChange={setSearch}
      />

      {hasNoResults ? (
        <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-gray-600">
          Nenhum filme encontrado para &quot;{debouncedSearch}&quot;.
        </div>
      ) : (
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
            gap-6
          "
        >
          {filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
            />
          ))}
        </div>
      )}

      {hasNextPage && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {isFetchingNextPage ? "Carregando..." : "Carregar mais"}
          </button>
        </div>
      )}

      {isFetchingNextPage && (
        <LoadingSpinner label="Buscando mais filmes..." />
      )}
    </main>
  );
}
