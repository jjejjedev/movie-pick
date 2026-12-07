import type { Review, AgeRating } from "../types";
export function getAverageRating(reviews: Review[]): number {
    if (reviews.length === 0) {
        return 0;
    }

    let total = 0;

    for (const review of reviews) {
        total += review.rating;
    }

    return total / reviews.length;
}
export function formatRuntime(runtime: number): string {
    const hours = Math.floor(runtime / 60);
    const minutes = runtime % 60;

    return `${hours}시간 ${minutes}분`;
}

export function getAgeRatingClass(ageRating: AgeRating): string {
    if (ageRating === "전체관람가") {
        return "bg-green-100 text-green-700";
    } else if (ageRating === "12세") {
        return "bg-yellow-100 text-yellow-700"
    } else if (ageRating === "15세") {
        return "bg-orange-100 text-orange-700";
    } else {
        return "bg-red-100 text-red-700"
    }
}