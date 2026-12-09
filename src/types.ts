// 영화 장르
export type Genre = "로맨스" | "코미디" | "드라마";
// 관람 등급
export type AgeRating = "전체관람가" | "12세" | "15세" | "청소년관람불가";
// 상영 상태
export type ShowStatus = "상영 중" | "상영 종료" | "개봉 예정";

// 출연진 정보
export type CastMember = {
  name: string;
  role: string;
  image: string;
};

// 리뷰 정보
export type Review = {
  author: string;
  rating: number;
  comment: string;
};

// 영화 정보
export type Movie = {
  id: number;
  title: string;
  englishTitle: string;
  genre: Genre;
  ageRating: AgeRating;
  status: ShowStatus;
  year: number;
  runtime: number;
  director: string;
  poster: string;
  synopsis: string;
  cast: CastMember[];
  reviews: Review[];
};

// 데이터 불러오기 상태
export type LoadStatus = "loading" | "success" | "error";

// 화면 전환 상태
export type viewMode = "list" | "detail";

// 리뷰 작성 입력값
export type ReviewInput = {
  author: string;
  rating: number;
  comment: string;
};
