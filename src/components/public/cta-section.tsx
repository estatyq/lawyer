import { Phone, MessageCircle, CheckCircle } from "lucide-react";
import LeadForm from "@/components/public/lead-form";
import { FadeIn } from "@/components/public/animate";

const benefits = ["Аналіз вашої ситуації", "Оцінка перспектив справи", "Стратегія захисту"];

export default function CTASection({ s }: { s: Record<string, string> }) {
  const phoneClean = (s.phone || "").replace(/\s+/g, "");
  return (
    <section className="py-16 bg-gradient-to-br from-blue-900 to-slate-900 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeIn direction="left">
            <div>
              <h2 className="text-3xl font-bold mb-4">Потрібна юридична допомога?</h2>
              <p className="text-blue-200 mb-6">Залиште заявку — перша консультація безкоштовна. Відповімо протягом 15 хвилин.</p>
              <div className="space-y-3 mb-8">
                {benefits.map((t) => (
                  <div key={t} className="flex items-center gap-2 text-blue-100">
                    <CheckCircle className="h-4 w-4 text-green-400" />{t}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                {s.phone && (
                  <a href={`tel:${phoneClean}`} className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 rounded-2xl px-5 py-3 font-semibold transition-all hover:scale-[1.02]">
                    <Phone className="h-5 w-5" />{s.phone}
                  </a>
                )}
                {s.telegram && (
                  <a href={s.telegram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 rounded-2xl px-5 py-3 font-semibold transition-all hover:scale-[1.02]">
                    <MessageCircle className="h-5 w-5" />Telegram
                  </a>
                )}
              </div>
            </div>
          </FadeIn>
          <FadeIn direction="right" delay={200}>
            <div className="bg-white rounded-3xl p-6 md:p-8 text-gray-900 shadow-2xl">
              <div className="text-center mb-2">
                <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">Безкоштовна консультація</span>
              </div>
              <LeadForm source="cta" title="Залишити заявку" />
              <p className="text-center text-xs text-gray-400 mt-3">Відповімо протягом 15 хвилин у робочий час</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
