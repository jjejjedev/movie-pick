import { useState } from "react";
import type { FormEvent } from "react";
import type { ReviewInput } from "../types";

type Props = {
  onSubmit: (review: ReviewInput) => void;
};

export default function ReviewForm({ onSubmit }: Props) {
  // 닉네임 상태
  const [author, setAuthor] = useState("");

  // 별점 상태
  const [rating, setRating] = useState(5);

  // 리뷰 내용 상태
  const [comment, setComment] = useState("");

  // 오류 메시지 상태
  const [error, setError] = useState("");

  // 리뷰 등록 함수
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!author.trim() || !comment.trim()) {
      setError("닉네임과 리뷰 내용을 입력해주세요.");
      return;
    }

    onSubmit({
      author: author.trim(),
      rating,
      comment: comment.trim(),
    });

    setAuthor("");
    setRating(5);
    setComment("");
    setError("");
  }

  return (
    <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-bold">리뷰 작성</h2>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* 닉네임 입력 */}
        <input
          className="w-full rounded-lg border p-3"
          placeholder="닉네임"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        {/* 별점 선택 */}
        <select
          className="w-full rounded-lg border p-3"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
        >
          <option value={5}>★★★★★ 5점</option>
          <option value={4}>★★★★ 4점</option>
          <option value={3}>★★★ 3점</option>
          <option value={2}>★★ 2점</option>
          <option value={1}>★ 1점</option>
        </select>

        {/* 리뷰 내용 입력 */}
        <textarea
          className="w-full rounded-lg border p-3"
          placeholder="영화 감상평을 작성하세요."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        {/* 등록 버튼 */}
        <button
          type="submit"
          className="w-full cursor-pointer rounded-lg bg-[#81D8D0] p-3 font-bold"
        >
          리뷰 등록
        </button>
        {error && <p className="text-red-500">{error}</p>}
      </form>
    </section>
  );
}
