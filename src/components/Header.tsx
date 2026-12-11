type Props = {
  favoriteCount: number;
  showFavorites: boolean;
  onToggleFavorites: () => void;
};

export default function Header({
  favoriteCount,
  showFavorites,
  onToggleFavorites,
}: Props) {
  return (
    <header className="bg-[#81D8D0] px-6 py-8 text-center">
      <h1 className="text-3xl font-serif font-bold tracking-widest">
        MOVIE PICK
      </h1>
      <p className="mt-2 text-sm tracking-wider">
        AUDREY HEPBURN · CLASSIC FILMS
      </p>
      <button
        className="mt-4 cursor-pointer font-semibold"
        onClick={onToggleFavorites}
      >
        {showFavorites ? "전체 영화 보기" : `❤️ 찜 (${favoriteCount})`}
      </button>
    </header>
  );
}
