"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FadeIn } from "@/components/public/animate";

const faqs = [
  {
    q: "Скільки коштує перша консультація?",
    a: "Перша консультація безкоштовна. Ви отримаєте оцінку ситуації та перспектив справи без жодних зобов'язань.",
  },
  {
    q: "Як швидко ви зможете взятись за мою справу?",
    a: "Відповідаю протягом 15 хвилин у робочий час. Термінові справи беру в роботу в день звернення.",
  },
  {
    q: "Ви працюєте тільки в Харкові?",
    a: "Ні, працюю по всій Україні. Представництво у судах будь-якого регіону, консультації онлайн.",
  },
  {
    q: "Які гарантії результату?",
    a: "Гарантувати результат суду не може жоден адвокат. Але я чесно оціню перспективи і розробляю найкращу стратегію захисту.",
  },
  {
    q: "Як забезпечується конфіденційність?",
    a: "Адвокатська таємниця захищена законом. Вся інформація, яку ви повідомляєте, залишається конфіденційною.",
  },
  {
    q: "Чи можна проконсультуватись онлайн?",
    a: "Так, проводжу консультації по телефону, через Telegram, Viber або відеозв'язок.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-3xl">
        <FadeIn direction="up">
          <h2 className="text-3xl font-bold text-center mb-3">Часті запитання</h2>
          <p className="text-gray-500 text-center mb-10">Відповіді на найпоширеніші питання клієнтів</p>
        </FadeIn>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FadeIn key={i} delay={i * 60} direction="up">
              <div className="card-vizitka overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50/50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                  <ChevronDown className={`h-5 w-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`} />
                </button>
                <div className={`accordion-content ${openIndex === i ? "open" : ""}`}>
                  <div>
                    <div className="px-5 pb-5 text-gray-600 leading-relaxed">{faq.a}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
