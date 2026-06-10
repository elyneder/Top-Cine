"use client";

import { useEffect, useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";

import LoadingSpinner from "@/components/LoadingSpinner";
import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";

import {
  getMoviesByCategory,
  MOVIE_CATEGORIES,
  type MovieCategoryId,
} from "@/services/movies";

function normalizeSearchText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function Home() {
  const [activeCategory, setActiveCategory] =
    useState<MovieCategoryId>("popular");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  function handleCategoryChange(categoryId: MovieCategoryId) {
    setActiveCategory(categoryId);
    setSearch("");
    setDebouncedSearch("");
  }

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
    queryKey: ["movies", activeCategory],
    queryFn: ({ pageParam }) =>
      getMoviesByCategory(activeCategory, pageParam),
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
  const uniqueMovies = movies.filter(
    (movie, index, list) =>
      list.findIndex((item) => item.id === movie.id) === index
  );

  const isSearching = debouncedSearch.length > 0;
  const normalizedSearch = normalizeSearchText(debouncedSearch);
  const filteredMovies = uniqueMovies.filter((movie) => {
    if (!isSearching) {
      return true;
    }

    const normalizedTitle = normalizeSearchText(movie.title);
    const normalizedOriginalTitle = normalizeSearchText(
      movie.original_title ?? ""
    );

    return (
      normalizedTitle.startsWith(normalizedSearch) ||
      normalizedOriginalTitle.startsWith(normalizedSearch)
    );
  });

  const hasNoResults = filteredMovies.length === 0;

  return (
    <main className="mx-auto max-w-7xl p-4 sm:p-6">
      <h1 className="mb-5 text-center text-3xl font-bold sm:text-4xl">
        Catalogo de Filmes
      </h1>

      <nav
        aria-label="Categorias de filmes"
        className="mb-6 overflow-x-auto pb-2"
      >
        <div className="mx-auto flex w-max gap-2">
          {MOVIE_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryChange(category.id)}
                className={
                  isActive
                    ? "rounded-full bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm"
                    : "rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-800 transition hover:border-gray-900 hover:text-gray-950"
                }
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </nav>

      <SearchBar
        value={search}
        onChange={setSearch}
      />

      {hasNoResults ? (
        <div
          role="status"
          className="mx-auto flex max-w-xl flex-col items-center rounded-lg border border-blue-200 bg-blue-50 p-8 text-center text-blue-950 shadow-sm"
        >
          <div
            aria-hidden="true"
            className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white"
          >
            i
          </div>

          <h2 className="text-xl font-bold">
            Filme nao encontrado
          </h2>

          <p className="mt-2 text-sm font-medium text-blue-900">
            Nenhum filme corresponde a busca por &quot;{debouncedSearch}&quot;.
          </p>
        </div>
      ) : (
        <div
          className={
            isSearching
              ? "grid grid-cols-[repeat(auto-fit,minmax(110px,160px))] justify-center gap-3 sm:grid-cols-[repeat(auto-fit,minmax(150px,190px))] sm:gap-4"
              : "grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 md:grid-cols-5 lg:grid-cols-6"
          }
        >
          {filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
            />
          ))}
        </div>
      )}

      {hasNextPage && !hasNoResults && !isSearching && (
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
