const items = [
  { value: "17+", label: "Років практики" },
  { value: "100+", label: "Успішних справ" },
  { value: "24/7", label: "На зв\u2019язку" },
  { value: "98%", label: "Задоволених клієнтів" },
];

export default function StatsBar() {
  return (
    <section className="bg-white border-b">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-800">{s.value}</div>
              <div className="text-sm text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
