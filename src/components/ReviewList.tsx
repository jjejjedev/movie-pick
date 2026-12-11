import type { Review } from "../types";
import { getAverageRating } from "../utils/movie";

type Props = {
  reviews: Review[];
};

export default function ReviewList({ reviews }: Props) {
  const average = getAverageRating(reviews);
  return (
    <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
      {/* 리뷰 제목 및 평균 평점 */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">관람객 리뷰</h2>
        <p className="text-xl font-bold text-amber-500">
          {reviews.length === 0 ? "리뷰 없음" : `★ ${average.toFixed(1)} / 5`}
        </p>
      </div>

      <p className="mt-2 text-sm text-stone-500">리뷰 {reviews.length}개</p>

      <div className="mt-4 space-y-4">
        {reviews.map((review, index) => (
          <article key={index} className="rounded-xl bg-stone-50 p-4">
            <h3 className="font-bold">{review.author}</h3>
            <p className="text-amber-500">★ {review.rating}</p>
            <p className="mt-2">{review.comment}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
