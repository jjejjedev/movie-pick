# MOVIE PICK

AUDREY HEPBURN · CLASSIC FILMS

오드리 헵번의 클래식 영화를 소개하는 영화 정보 웹 애플리케이션입니다.

## 사용 기술

- React
- TypeScript
- Tailwind CSS
- Vite
- Python HTTP Server

## 주요 기능

- 영화 목록 및 상세 정보
- 영화 제목 검색
- 장르별 필터
- 영화 찜하기 및 찜 목록 확인
- localStorage를 활용한 찜 목록 저장
- 리뷰 작성 및 평균 평점 갱신

## 실행 방법

### 1. Python 서버 실행

```bash
cd server
uv run python -m http.server 8000
```

### 2. React 개발 서버 실행

새로운 터미널에서 프로젝트 폴더로 이동한 후 실행합니다.

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:5173 에 접속합니다.
