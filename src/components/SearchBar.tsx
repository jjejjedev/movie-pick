type Props = {
  keyword: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ keyword, onChange }: Props) {
  return (
    <input
      className="mb-4 w-full rounded-xl border border-stone-300 bg-white p-3"
      placeholder="영화 제목 검색"
      value={keyword}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
