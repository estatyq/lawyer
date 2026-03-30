import { FileText, Search, Lightbulb, Shield } from "lucide-react";

const steps = [
  { num: "01", icon: FileText, title: "Залишаєте заявку", desc: "Телефоном, через Telegram або форму на сайті" },
  { num: "02", icon: Search, title: "Аналіз ситуації", desc: "Вивчаю документи та оцінюю перспективи справи" },
  { num: "03", icon: Lightbulb, title: "Пропозиція рішення", desc: "Розробляю стратегію захисту та узгоджую з вами" },
  { num: "04", icon: Shield, title: "Супровід справи", desc: "Представництво у суді до повного вирішення" },
];

export default function ProcessSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-3">Як проходить робота</h2>
        <p className="text-gray-500 text-center mb-12 max-w-xl mx-auto">Від першого звернення до результату — 4 простих кроки</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.num} className="relative text-center">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-blue-50 mb-4 mx-auto">
                <step.icon className="h-7 w-7 text-blue-700" />
              </div>
              <div className="text-xs font-bold text-blue-600 mb-1">КРОК {step.num}</div>
              <h3 className="font-bold text-lg mb-1">{step.title}</h3>
              <p className="text-gray-500 text-sm">{step.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-3 text-gray-300 text-2xl">→</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
