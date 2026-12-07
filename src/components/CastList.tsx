import { movies } from "../data/movies";

export default function CastList() {
    const cast = movies[0].cast;

    return (
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold">출연진</h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">

                {/* 첫 번째 배우 */}
                <article className="rounded-xl bg-stone-50 p-4">
                    <img
                        src={cast[0].image}
                        alt={cast[0].name}
                        className="aspect-3/4 w-full rounded-lg object-cover"
                    />
                    <h3 className="mt-3 font-bold">{cast[0].name}</h3>
                    <p className="text-sm text-stone-500">{cast[0].role} 역</p>
                </article>

                {/* 두 번째 배우 */}
                <article className="rounded-xl bg-stone-50 p-4">
                    <img
                        src={cast[1].image}
                        alt={cast[1].name}
                        className="aspect-3/4 w-full rounded-lg object-cover"
                    />
                    <h3 className="mt-3 font-bold">{cast[1].name}</h3>
                    <p className="text-sm text-stone-500">{cast[1].role} 역</p>
                </article>

                {/* 세 번째 배우 */}
                <article className="rounded-xl bg-stone-50 p-4">
                    <img
                        src={cast[2].image}
                        alt={cast[2].name}
                        className="aspect-3/4 w-full rounded-lg object-cover"
                    />
                    <h3 className="mt-3 font-bold">{cast[2].name}</h3>
                    <p className="text-sm text-stone-500">{cast[2].role} 역</p>
                </article>

            </div>
        </section>
    );
}