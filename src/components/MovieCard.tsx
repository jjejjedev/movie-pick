import type { Movie } from "../types";
import { getAverageRating } from "../utils/movie";

type Props = {
  movie: Movie;
};

export default function MovieCard({ movie }: Props) {
  const average = getAverageRating(movie.reviews);
  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm">
      <img
        src={movie.poster}
        alt={movie.title}
        className="h-80 w-full rounded-xl object-cover"
      />

      <h2 className="mt-3 text-xl font-bold">{movie.title}</h2>

      <p className="text-stone-500">
        {movie.genre} · {movie.runtime}분
      </p>
      <p className="mt-2 text-amber-600">
        {movie.reviews.length === 0 ? "리뷰 없음" : `★ ${average.toFixed(1)}`}
      </p>
    </article>
  );
}
