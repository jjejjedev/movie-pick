import type { CastMember } from "../types";

type Props = {
  cast: CastMember[];
};

export default function CastList({ cast }: Props) {
  return (
    <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold">출연진</h2>

      {cast.length === 0 && (
        <p className="mt-4 text-stone-500">출연진 정보가 없습니다.</p>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {cast.map((member) => (
          <article key={member.name} className="rounded-xl bg-stone-50 p-4">
            <img
              src={member.image}
              alt={member.name}
              className="aspect-3/4 w-full rounded-lg object-cover"
            />
            <h3 className="mt-3 font-bold">{member.name}</h3>
            <p className="text-sm text-stone-500">{member.role} 역</p>
          </article>
        ))}
      </div>
    </section>
  );
}
