import type { Movie } from "../types";
import MovieCard from "./MovieCard";

type Props = {
  movies: Movie[];
  onSelect: (id: number) => void;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
};

export default function MovieList({
  movies,
  onSelect,
  favoriteIds,
  onToggleFavorite,
}: Props) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onSelect={onSelect}
          isFavorite={favoriteIds.includes(movie.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  );
}
