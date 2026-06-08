const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

export interface MovieSummary {
  id: number;
  title: string;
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
  const response = await fetch(
    `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=pt-BR&page=${page}`
  );

  if (!response.ok) {
    throw new Error("Erro ao buscar filmes");
  }

  return response.json();
}

export async function getMovieById(id: string): Promise<MovieDetails> {
  const response = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=pt-BR`
  );

  if (!response.ok) {
    throw new Error("Erro ao buscar filme");
  }

  return response.json();
}
