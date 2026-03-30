import { CheckCircle } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "@/components/public/animate";

const wins = [
  {
    result: "Скасовано рішення ВЛК",
    outcome: "Клієнт визнаний непридатним до служби",
    desc: "Оскаржено висновок військово-лікарської комісії",
    tag: "Військове право",
    year: "2024",
  },
  {
    result: "Закрито кримінальну справу",
    outcome: "Провадження повністю закрито",
    desc: "Досудове розслідування припинено за відсутністю складу злочину",
    tag: "Кримінальне право",
    year: "2024",
  },
  {
    result: "Відновлено виплати військовому",
    outcome: "Стягнуто заборгованість за 8 місяців",
    desc: "Через суд повернуто грошове забезпечення",
    tag: "Військове право",
    year: "2023",
  },
  {
    result: "Компенсація 380 000 грн за ДТП",
    outcome: "Повне відшкодування шкоди",
    desc: "Моральна та матеріальна компенсація для потерпілого",
    tag: "Цивільне право",
    year: "2023",
  },
  {
    result: "Поділ майна на 2 млн грн",
    outcome: "Інтереси клієнтки захищено",
    desc: "Справедливий поділ спільного майна після розлучення",
    tag: "Сімейне право",
    year: "2022",
  },
];

export default function WonCases({ hasDbCases }: { hasDbCases: boolean }) {
  return (
    <section className="py-16 bg-slate-900 text-white">
      <div className="container mx-auto px-4">
        <FadeIn direction="up">
          <div className="text-center mb-12">
            <span className="inline-block bg-green-500/20 text-green-400 text-sm font-semibold px-4 py-1 rounded-full mb-4">
              Реальні результати
            </span>
            <h2 className="text-3xl font-bold mb-3">Виграні справи</h2>
            <p className="text-gray-400 max-w-xl mx-auto">Кожен кейс — це реальна допомога людині у складній ситуації</p>
          </div>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wins.map((w, i) => (
            <FadeIn key={i} delay={i * 100} direction="up">
              <div className="card-vizitka-dark p-6 h-full">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-block bg-blue-500/20 text-blue-300 text-xs font-medium px-2.5 py-1 rounded-full">
                    {w.tag}
                  </span>
                  <span className="text-xs text-gray-500">{w.year}</span>
                </div>
                <div className="flex items-start gap-3 mb-2">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <h3 className="font-bold text-lg">{w.result}</h3>
                </div>
                <p className="text-green-300 font-semibold text-sm mb-1">{w.outcome}</p>
                <p className="text-gray-400 text-sm">{w.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
        {hasDbCases && (
          <FadeIn delay={600} direction="up">
            <div className="text-center mt-8">
              <Link href="/cases" className="inline-flex items-center gap-1 text-blue-400 font-medium hover:text-blue-300 transition-colors">Всі кейси →</Link>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
