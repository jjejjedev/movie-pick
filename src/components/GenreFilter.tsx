import type { Genre } from "../types";

type Props = {
  genre: Genre | "전체";
  onChange: (value: Genre | "전체") => void;
};

const GENRES: (Genre | "전체")[] = ["전체", "로맨스", "코미디", "드라마"];

export default function GenreFilter({ genre, onChange }: Props) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {GENRES.map((item) => (
        <button
          key={item}
          onClick={() => onChange(item)}
          className={
            genre === item
              ? "rounded-xl bg-teal-600 px-4 py-2 text-white"
              : "rounded-xl bg-white px-4 py-2 text-stone-600 border"
          }
        >
          {item}
        </button>
      ))}
    </div>
  );
}
