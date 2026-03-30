import { Award, CheckCircle, MapPin, Clock, Shield, Users } from "lucide-react";

const items = [
  { icon: Award, title: "17+ років практики", desc: "Свідоцтво №1514 від 2008 року" },
  { icon: CheckCircle, title: "100+ виграних справ", desc: "Скасовані рішення, виграні суди" },
  { icon: MapPin, title: "По всій Україні", desc: "Суди будь-якого регіону, онлайн-консультації" },
  { icon: Clock, title: "Відповідь в день звернення", desc: "Консультація сьогодні, а не через тижні" },
  { icon: Shield, title: "Супровід від А до Я", desc: "Від консультації до виконання рішення" },
  { icon: Users, title: "Конфіденційність", desc: "Адвокатська таємниця гарантується" },
];

export default function WhyChoose() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-3">Чому обирають мене</h2>
        <p className="text-gray-500 text-center mb-12 max-w-xl mx-auto">Конкретні переваги для кожного клієнта</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div key={item.title} className="bg-white rounded-xl border p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4 mb-3">
                <div className="flex-shrink-0 h-14 w-14 rounded-xl bg-blue-50 flex items-center justify-center">
                  <item.icon className="h-7 w-7 text-blue-700" />
                </div>
                <h3 className="font-bold text-xl">{item.title}</h3>
              </div>
              <p className="text-gray-500 text-base">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
