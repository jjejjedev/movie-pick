import { movies } from "../data/movies";
import { formatRuntime, getAgeRatingClass } from "../utils/movie";

export default function MovieInfo() {
    const movie = movies[0];

    return (
        <section className="grid gap-8 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2">

            {/* 영화 포스터 */}
            <img
                src={movie.poster}
                alt={movie.title}
                className="w-full max-w-xs rounded-xl"
            />

            {/* 영화 기본 정보 */}
            <div className="flex flex-col justify-center">
                <p className="text-sm text-stone-500">
                    {movie.year} · CLASSIC ROMANCE
                </p>

                <h2 className="mt-3 text-3xl font-bold">
                    {movie.title}
                </h2>

                <p className="mt-2 font-serif italic text-stone-500">
                    {movie.englishTitle}
                </p>

                {/* 관람 등급 */}
                <div className="mt-4 flex gap-2">
                    <span className={`rounded-full px-3 py-1 ${getAgeRatingClass(movie.ageRating)}`}>
                        {movie.ageRating}
                    </span>

                    <span className={`rounded-full px-3 py-1 ${movie.status === "상영 중" ? "bg-green-100" : "bg-stone-100"}`}>
                        {movie.status}
                    </span>
                </div>

                <div className="mt-6 space-y-2">
                    <p>장르: {movie.genre}</p>
                    <p>감독: {movie.director}</p>
                    <p>상영 시간: {formatRuntime(movie.runtime)}</p>
                </div>
            </div>
        </section>
    );
}