import { movies } from "../data/movies";

export default function RecommendedMovies() {
    return (
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold">추천 영화</h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">

                {/* 추천 영화 1 */}
                <article className="rounded-xl bg-stone-50 p-4">
                    <img
                        src={movies[1].poster}
                        alt={movies[1].title}
                        className="aspect-2/3 w-full rounded-lg object-cover"
                    />
                    <h3 className="mt-3 font-bold">{movies[1].title}</h3>
                    <p className="text-sm text-stone-500">
                        {movies[1].year} · {movies[1].genre}
                    </p>
                </article>

                {/* 추천 영화 2 */}
                <article className="rounded-xl bg-stone-50 p-4">
                    <img
                        src={movies[2].poster}
                        alt={movies[2].title}
                        className="aspect-2/3 w-full rounded-lg object-cover"
                    />
                    <h3 className="mt-3 font-bold">{movies[2].title}</h3>
                    <p className="text-sm text-stone-500">
                        {movies[2].year} · {movies[2].genre}
                    </p>
                </article>

                {/* 추천 영화 3 */}
                <article className="rounded-xl bg-stone-50 p-4">
                    <img
                        src={movies[3].poster}
                        alt={movies[3].title}
                        className="aspect-2/3 w-full rounded-lg object-cover"
                    />
                    <h3 className="mt-3 font-bold">{movies[3].title}</h3>
                    <p className="text-sm text-stone-500">
                        {movies[3].year} · {movies[3].genre}
                    </p>
                </article>

            </div>
        </section>
    );
}