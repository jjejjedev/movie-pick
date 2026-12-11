import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import { useState, useEffect } from "react";
import type { Movie, LoadStatus, Genre, ReviewInput } from "./types";
import GenreFilter from "./components/GenreFilter";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import ReviewForm from "./components/ReviewForm";
import RecommendedMovies from "./components/RecommendedMovies";

function App() {
  // 영화 목록 상태
  const [movies, setMovies] = useState<Movie[]>([]);

  // 데이터 불러오기 상태
  const [status, setStatus] = useState<LoadStatus>("loading");

  // 다시 시도 상태
  const [retry, setRetry] = useState(0);

  // 검색어 상태
  const [keyword, setKeyword] = useState("");

  // 장르 선택 상태
  const [genre, setGenre] = useState<Genre | "전체">("전체");

  // 선택한 영화 상태
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // 찜 목록 보기 상태 (추가)
  const [showFavorites, setShowFavorites] = useState(false);

  // 찜한 영화 상태 (새로 추가)
  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => {
    const saved = localStorage.getItem("movie-pick-favorites");
    return saved ? JSON.parse(saved) : [];
  });

  // 서버에서 영화 데이터 불러오기
  useEffect(() => {
    async function load() {
      setStatus("loading");

      try {
        const res = await fetch("/api/movies.json");

        if (!res.ok) {
          throw new Error("영화 요청 실패");
        }

        const data: Movie[] = await res.json();

        setMovies(data);
        console.log(data);
        setStatus("success");
      } catch {
        setStatus("error");
      }
    }

    load();
  }, [retry]);

  // 찜한 영화 저장 (새로 추가)
  useEffect(() => {
    localStorage.setItem("movie-pick-favorites", JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  // 영화 제목 검색
  const visibleMovies = movies.filter((movie) => {
    const matchKeyword =
      movie.title.includes(keyword.trim()) ||
      movie.englishTitle.toLowerCase().includes(keyword.trim().toLowerCase());

    const matchGenre = genre === "전체" || movie.genre === genre;

    const matchFavorite = !showFavorites || favoriteIds.includes(movie.id);

    return matchKeyword && matchGenre && matchFavorite;
  });

  const selectedMovie = movies.find((movie) => movie.id === selectedId);

  // 찜하기 및 찜 취소 (새로 추가)
  function toggleFavorite(id: number) {
    setFavoriteIds((prev) =>
      prev.includes(id)
        ? prev.filter((favoriteId) => favoriteId !== id)
        : [...prev, id],
    );
  }

  // 영화 리뷰 추가
  function addReview(id: number, review: ReviewInput) {
    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === id
          ? { ...movie, reviews: [...movie.reviews, review] }
          : movie,
      ),
    );
  }

  // 데이터를 불러오는 중
  if (status === "loading") {
    return <p>불러오는 중...</p>;
  }

  // 데이터를 불러오지 못한 경우
  if (status === "error") {
    return (
      <div>
        <p>영화를 불러오지 못했습니다.</p>
        <button onClick={() => setRetry((prev) => prev + 1)}>다시 시도</button>
      </div>
    );
  }
  // 영화 상세 화면
  if (selectedMovie) {
    return (
      <div className="min-h-screen bg-stone-50 text-stone-900">
        <Header
          favoriteCount={favoriteIds.length}
          showFavorites={showFavorites}
          onToggleFavorites={() => {
            setShowFavorites((prev) => !prev);
            setSelectedId(null);
          }}
        />

        <main className="mx-auto max-w-5xl p-6">
          <button
            className="mb-6 cursor-pointer"
            onClick={() => setSelectedId(null)}
          >
            ← 목록으로
          </button>
          <button
            className="ml-4 cursor-pointer text-xl text-red-500"
            onClick={() => toggleFavorite(selectedMovie.id)}
          >
            {favoriteIds.includes(selectedMovie.id) ? "❤️" : "🤍"} 찜하기
          </button>

          <MovieInfo movie={selectedMovie} />
          <Synopsis synopsis={selectedMovie.synopsis} />
          <CastList cast={selectedMovie.cast} />
          <ReviewList reviews={selectedMovie.reviews} />

          <ReviewForm
            onSubmit={(review) => addReview(selectedMovie.id, review)}
          />

          <RecommendedMovies
            movies={movies.filter((movie) => movie.id !== selectedMovie.id)}
          />
        </main>
      </div>
    );
  }

  // 영화 목록 화면
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Header
        favoriteCount={favoriteIds.length}
        showFavorites={showFavorites}
        onToggleFavorites={() => {
          setShowFavorites((prev) => !prev);
          setSelectedId(null);
        }}
      />

      <main className="mx-auto max-w-5xl p-6">
        <SearchBar keyword={keyword} onChange={setKeyword} />

        <GenreFilter genre={genre} onChange={setGenre} />

        {visibleMovies.length === 0 ? (
          <p>검색 결과가 없습니다.</p>
        ) : (
          <MovieList
            movies={visibleMovies}
            onSelect={setSelectedId}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
          />
        )}
      </main>
    </div>
  );
}

export default App;
