// 영화 타입 가져오기
import type { Movie } from "../types";

// 영화 목록
export const movies: Movie[] = [
    // 메인 영화
    {
        id: 1,
        title: "티파니에서 아침을",
        englishTitle: "Breakfast at Tiffany's",
        genre: "로맨스",
        ageRating: "12세",
        status: "상영 종료",
        year: 1961,
        runtime: 115,
        director: "블레이크 에드워즈",
        poster: "/images/tiffany.jpg",
        synopsis: "뉴욕에 사는 자유로운 영혼의 홀리와 작가 지망생 폴. 서로 다른 꿈을 가진 두 사람이 만나 사랑과 행복의 의미를 찾아가는 이야기.",

        cast: [
            {
                name: "오드리 헵번",
                role: "홀리 골라이틀리",
                image: "/images/audrey.jpg",
            },
            {
                name: "조지 페파드",
                role: "폴 바르작",
                image: "/images/george.jpg",
            },
            {
                name: "패트리샤 닐",
                role: "2E",
                image: "/images/patricia.jpg",
            },
        ],

        // 실습용 리뷰 데이터
        reviews: [
            {
                author: "Movie Lover",
                rating: 5,
                comment: "시간이 지나도 변하지 않는 아름다운 영화.",
            },
            {
                author: "Classic Film",
                rating: 4,
                comment: "오드리 헵번의 우아함이 인상적이다.",
            },
            {
                author: "Moon River",
                rating: 5,
                comment: "뉴욕의 분위기와 음악이 오래 기억에 남는다.",
            },
        ],
    },

    // 추천 영화 1
    {
        id: 2,
        title: "로마의 휴일",
        englishTitle: "Roman Holiday",
        genre: "로맨스",
        ageRating: "12세",
        status: "상영 종료",
        year: 1953,
        runtime: 118,
        director: "윌리엄 와일러",
        poster: "/images/roman-holiday.jpg",
        synopsis: "로마에서 자유를 꿈꾸는 앤 공주와 기자의 특별한 하루.",
        cast: [],
        reviews: [],
    },

    // 추천 영화 2
    {
        id: 3,
        title: "사브리나",
        englishTitle: "Sabrina",
        genre: "로맨스",
        ageRating: "15세",
        status: "상영 종료",
        year: 1954,
        runtime: 113,
        director: "빌리 와일더",
        poster: "/images/sabrina.jpg",
        synopsis: "파리에서 돌아온 사브리나가 새로운 사랑을 발견하는 이야기.",
        cast: [],
        reviews: [],
    },

    // 추천 영화 3
    {
        id: 4,
        title: "화니 페이스",
        englishTitle: "Funny Face",
        genre: "코미디",
        ageRating: "15세",
        status: "상영 종료",
        year: 1957,
        runtime: 103,
        director: "스탠리 도넌",
        poster: "/images/funny-face.jpg",
        synopsis: "서점에서 일하던 여성이 패션 모델이 되어 파리에서 펼치는 이야기.",
        cast: [],
        reviews: [],
    },
];