import Link from "next/link";
import { Swords, HeartHandshake, Gavel, Scale, Car, Briefcase, ChevronRight } from "lucide-react";

const directions = [
  { icon: Swords, label: "Військові спори" },
  { icon: HeartHandshake, label: "Сімейні справи" },
  { icon: Gavel, label: "Кримінальний захист" },
  { icon: Scale, label: "Цивільні справи" },
  { icon: Car, label: "ДТП та компенсації" },
  { icon: Briefcase, label: "Господарські спори" },
];

export default function DirectionsSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-3">Напрямки роботи</h2>
        <p className="text-gray-500 text-center mb-12 max-w-xl mx-auto">Спеціалізуюся на справах, де потрібен досвідчений захист</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {directions.map((d) => (
            <Link key={d.label} href="/services" className="group flex items-center gap-4 rounded-xl border p-5 hover:shadow-lg hover:border-blue-200 transition-all">
              <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                <d.icon className="h-6 w-6 text-blue-700" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold group-hover:text-blue-700 transition-colors">{d.label}</h3>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-blue-500 transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
