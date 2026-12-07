import { movies } from "../data/movies";
import { getAverageRating } from "../utils/movie";

export default function ReviewList() {
    const reviews = movies[0].reviews;
    const average = getAverageRating(reviews);

    return (
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">

            {/* 리뷰 제목 및 평균 평점 */}
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">관람객 리뷰</h2>
                <p className="text-xl font-bold text-amber-500">
                    ★ {average.toFixed(1)} / 5
                </p>
            </div>

            <p className="mt-2 text-sm text-stone-500">실습용 리뷰</p>

            <div className="mt-4 space-y-4">

                {/* 첫 번째 리뷰 */}
                <article className="rounded-xl bg-stone-50 p-4">
                    <h3 className="font-bold">{reviews[0].author}</h3>
                    <p className="text-amber-500">★ {reviews[0].rating}</p>
                    <p className="mt-2">{reviews[0].comment}</p>
                </article>

                {/* 두 번째 리뷰 */}
                <article className="rounded-xl bg-stone-50 p-4">
                    <h3 className="font-bold">{reviews[1].author}</h3>
                    <p className="text-amber-500">★ {reviews[1].rating}</p>
                    <p className="mt-2">{reviews[1].comment}</p>
                </article>

                {/* 세 번째 리뷰 */}
                <article className="rounded-xl bg-stone-50 p-4">
                    <h3 className="font-bold">{reviews[2].author}</h3>
                    <p className="text-amber-500">★ {reviews[2].rating}</p>
                    <p className="mt-2">{reviews[2].comment}</p>
                </article>

            </div>
        </section>
    );
}