import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import { useState, useEffect } from "react";
import type { Movie, LoadStatus } from "./types";
import GenreFilter from "./components/GenreFilter";
import Header from "./components/Header";
// import MovieInfo from "./components/MovieInfo";
// import Synopsis from "./components/Synopsis";
// import CastList from "./components/CastList";
// import ReviewList from "./components/ReviewList";
// import RecommendedMovies from "./components/RecommendedMovies";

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
      } catch (e) {
        setStatus("error");
      }
    }

    load();
  }, [retry]);

  // 영화 제목 검색
  const visibleMovies = movies.filter((movie) => {
    const matchKeyword =
      movie.title.includes(keyword.trim()) ||
      movie.englishTitle.toLowerCase().includes(keyword.trim().toLowerCase());

    const matchGenre = genre === "전체" || movie.genre === genre;

    return matchKeyword && matchGenre;
  });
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
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Header />

      <main className="mx-auto max-w-5xl p-6">
        <SearchBar keyword={keyword} onChange={setKeyword} />

        <GenreFilter genre={genre} onChange={setGenre} />

        {visibleMovies.length === 0 ? (
          <p>검색 결과가 없습니다.</p>
        ) : (
          <MovieList movies={visibleMovies} />
        )}
      </main>
    </div>
  );
}

export default App;
