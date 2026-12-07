import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";

function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Header />

      <main className="mx-auto max-w-5xl p-6">
        <MovieInfo />
        <Synopsis />
        <CastList />
        <ReviewList />
        <RecommendedMovies />
      </main>
    </div>
  );
}

export default App;