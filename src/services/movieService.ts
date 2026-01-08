import axios from 'axios';
import type { Movie } from '../types/movie';

interface MoviesHttpResponse {
  readonly results: Movie[];
  readonly total_pages: number;
}

const API_KEY = import.meta.env.VITE_TMDB_TOKEN;

const axiosInstance = axios.create({
  baseURL: 'https://api.themoviedb.org',
  headers: {
    Authorization: `Bearer ${API_KEY}`,
  },
});

const SEARCH_URL = '/3/search/movie';

async function fetchMovies(
  query: string,
  page: number
): Promise<MoviesHttpResponse> {
  const params = {
    query,
    page,
    include_adult: false,
    language: 'en-US',
  };

  const { data } = await axiosInstance.get<MoviesHttpResponse>(SEARCH_URL, {
    params,
  });

  return data;
}

export { fetchMovies };