import { Shield, Award, Users, BookOpen, Scale, MapPin, Calendar } from "lucide-react";
import Credentials from "@/components/public/credentials";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Про адвоката — Жупинський Микола Андрійович",
  description: "Адвокат Жупинський М.А. — свідоцтво №1514, досвід з 2008 року. Кримінальне, цивільне, сімейне, військове право. Харків.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Про адвоката</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Жупинський Микола Андрійович</h2>
          <div className="prose max-w-none text-gray-600">
            <p>
              Адвокат з 2008 року, свідоцтво про право на заняття адвокатською діяльністю №1514,
              видане Харківською обласною кваліфікаційно-дисциплінарною комісією адвокатури.
            </p>
            <p>
              Спеціалізуюсь на кримінальному захисті, цивільних та сімейних справах, військовому праві
              та господарських спорах. Представляю інтереси клієнтів у судах усіх інстанцій по всій Україні.
            </p>
            <p>
              Кожна справа — це індивідуальна стратегія, побудована на глибокому аналізі ситуації та
              багаторічному досвіді судової практики. Моя мета — досягти найкращого результату для клієнта
              законними методами.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-gray-500">
            <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-blue-600" />Практика з 2008 р.</span>
            <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-blue-600" />м. Харків</span>
            <span className="flex items-center gap-1.5"><Scale className="h-4 w-4 text-blue-600" />Свідоцтво №1514</span>
          </div>
        </div>
        <div>
          <Credentials />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {[
          { icon: Award, title: "17+", desc: "Років практики" },
          { icon: Users, title: "1000+", desc: "Клієнтів" },
          { icon: Shield, title: "95%", desc: "Успішних справ" },
          { icon: BookOpen, title: "Свідоцтво", desc: "№1514 від 2008 р." },
        ].map((stat) => (
          <div key={stat.desc} className="text-center rounded-xl border p-6">
            <stat.icon className="h-8 w-8 text-blue-700 mx-auto mb-3" />
            <div className="text-3xl font-bold text-blue-700">{stat.title}</div>
            <p className="text-sm text-gray-600 mt-1">{stat.desc}</p>
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-6">Спеціалізація</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            "Кримінальне право та процес",
            "Цивільне право та процес",
            "Сімейне право",
            "Військове право",
            "Господарське право",
            "Адміністративне право",
            "Земельне та спадкове право",
            "Виконавче провадження",
          ].map((spec) => (
            <div key={spec} className="flex items-center gap-3 rounded-lg border p-4">
              <div className="h-2 w-2 rounded-full bg-blue-700" />
              <span className="font-medium">{spec}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
