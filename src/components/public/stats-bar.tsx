import { FadeIn } from "@/components/public/animate";

const items = [
  { value: "17+", label: "Років практики" },
  { value: "100+", label: "Успішних справ" },
  { value: "24/7", label: "На зв\u2019язку" },
  { value: "98%", label: "Задоволених клієнтів" },
];

export default function StatsBar() {
  return (
    <section className="bg-white border-b">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((s, i) => (
            <FadeIn key={s.label} delay={i * 100} direction="up">
              <div className="card-vizitka p-6 text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-800">{s.value}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
