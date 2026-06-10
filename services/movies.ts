const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export const MOVIE_CATEGORIES = [
  { id: "popular", label: "Filmes populares", endpoint: "/movie/popular" },
  { id: "releases", label: "Lancamentos", endpoint: "/movie/now_playing" },
] as const;

export type MovieCategoryId = (typeof MOVIE_CATEGORIES)[number]["id"];

function hasNonLatinCharacters(text: string) {
  return /[^\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}]/u.test(text);
}

function chooseReadableTitle(
  portugueseTitle: string,
  englishTitle?: string
) {
  if (
    englishTitle &&
    hasNonLatinCharacters(portugueseTitle) &&
    !hasNonLatinCharacters(englishTitle)
  ) {
    return englishTitle;
  }

  return portugueseTitle;
}

export interface MovieSummary {
  id: number;
  title: string;
  original_title?: string;
  poster_path: string | null;
  release_date: string;
}

export interface PopularMoviesResponse {
  page: number;
  results: MovieSummary[];
  total_pages: number;
  total_results: number;
}

export interface MovieDetails {
  id: number;
  title: string;
  poster_path: string | null;
  overview: string;
  release_date: string;
}

export async function getPopularMovies(
  page = 1
): Promise<PopularMoviesResponse> {
  return getMoviesByCategory("popular", page);
}

export async function getMoviesByCategory(
  categoryId: MovieCategoryId,
  page = 1
): Promise<PopularMoviesResponse> {
  const category =
    MOVIE_CATEGORIES.find((item) => item.id === categoryId) ??
    MOVIE_CATEGORIES[0];

  const [portugueseResponse, englishResponse] = await Promise.all([
    fetch(
      `${TMDB_BASE_URL}${category.endpoint}?api_key=${API_KEY}&language=pt-BR&page=${page}`
    ),
    fetch(
      `${TMDB_BASE_URL}${category.endpoint}?api_key=${API_KEY}&language=en-US&page=${page}`
    ),
  ]);

  if (!portugueseResponse.ok || !englishResponse.ok) {
    throw new Error("Erro ao buscar filmes");
  }

  const portugueseData: PopularMoviesResponse = await portugueseResponse.json();
  const englishData: PopularMoviesResponse = await englishResponse.json();
  const englishMoviesById = new Map(
    englishData.results.map((movie) => [movie.id, movie])
  );

  return {
    ...portugueseData,
    results: portugueseData.results.map((movie) => {
      const englishMovie = englishMoviesById.get(movie.id);

      return {
        ...movie,
        title: chooseReadableTitle(movie.title, englishMovie?.title),
      };
    }),
  };
}

export async function getMovieById(id: string): Promise<MovieDetails> {
  const [portugueseResponse, englishResponse] = await Promise.all([
    fetch(`${TMDB_BASE_URL}/movie/${id}?api_key=${API_KEY}&language=pt-BR`),
    fetch(`${TMDB_BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`),
  ]);

  if (!portugueseResponse.ok || !englishResponse.ok) {
    throw new Error("Erro ao buscar filme");
  }

  const portugueseData: MovieDetails = await portugueseResponse.json();
  const englishData: MovieDetails = await englishResponse.json();

  return {
    ...portugueseData,
    title: chooseReadableTitle(portugueseData.title, englishData.title),
    overview: portugueseData.overview || englishData.overview,
  };
}
