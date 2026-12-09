import type { Movie } from "../types";
import MovieCard from "./MovieCard";

type Props = {
  movies: Movie[];
};

export default function MovieList({ movies }: Props) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </section>
  );
}
