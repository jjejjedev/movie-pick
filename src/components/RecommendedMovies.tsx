import type { Movie } from "../types";

type Props = {
  movies: Movie[];
};

export default function RecommendedMovies({ movies }: Props) {
  return (
    <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold">추천 영화</h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {movies.map((movie) => (
          <article key={movie.id} className="rounded-xl bg-stone-50 p-4">
            <img
              src={movie.poster}
              alt={movie.title}
              className="aspect-2/3 w-full rounded-lg object-cover"
            />
            <h3 className="mt-3 font-bold">{movie.title}</h3>
            <p className="text-sm text-stone-500">
              {movie.year} · {movie.genre}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
