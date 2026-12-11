type Props = {
  synopsis: string;
};

export default function Synopsis({ synopsis }: Props) {
  return (
    <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold">줄거리</h2>

      <p className="mt-4 leading-relaxed text-stone-600">{synopsis}</p>
    </section>
  );
}
