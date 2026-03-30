import { Shield, Phone, MessageCircle, Clock, MapPin } from "lucide-react";
import LeadForm from "@/components/public/lead-form";
import { FadeIn } from "@/components/public/animate";

export default function HeroSection({ s }: { s: Record<string, string> }) {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,.15),transparent_60%)]" />
      <div className="container mx-auto px-4 py-10 md:py-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
          <div>
            {s.heroBadge && (
              <FadeIn delay={0} direction="up">
                <div className="inline-flex items-center gap-2 bg-blue-800/50 border border-blue-700/50 rounded-full px-4 py-1.5 text-sm text-blue-200 mb-5">
                  <Shield className="h-4 w-4" />
                  {s.heroBadge}
                </div>
              </FadeIn>
            )}

            <FadeIn delay={100} direction="up">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4">
                {s.heroTitle || "Адвокат"} {s.heroAccent && <span className="text-blue-400">{s.heroAccent}</span>}
              </h1>
            </FadeIn>

            {s.heroSubtitle && (
              <FadeIn delay={200} direction="up">
                <p className="text-lg sm:text-xl md:text-2xl text-white font-semibold mb-3 leading-snug">
                  {s.heroSubtitle}
                </p>
              </FadeIn>
            )}

            {s.heroDescription && (
              <FadeIn delay={300} direction="up">
                <p className="text-blue-300 mb-6 max-w-lg text-sm sm:text-base leading-relaxed">
                  {s.heroDescription}
                </p>
              </FadeIn>
            )}

            <FadeIn delay={400} direction="up">
              <div className="flex flex-wrap gap-3 mb-5">
                <a href={`tel:${(s.phone || "").replace(/\s+/g, "")}`} className="inline-flex items-center gap-2 rounded-2xl bg-white hover:bg-blue-50 text-blue-900 px-6 py-3 sm:px-7 sm:py-3.5 font-bold transition-all shadow-lg hover:shadow-xl hover:scale-[1.02] text-sm sm:text-base">
                  <Phone className="h-5 w-5" />
                  Безкоштовна консультація
                </a>
                <a href={s.telegram || "#"} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-2xl border-2 border-white/30 hover:bg-white/10 text-white px-6 py-3 sm:px-7 sm:py-3.5 font-semibold transition-all hover:border-white/50 text-sm sm:text-base">
                  <MessageCircle className="h-5 w-5" />
                  Написати в Telegram
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={500} direction="up">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-blue-200">
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-blue-400" />Відповім протягом 15 хвилин</span>
                <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-blue-400" />Працюю по всій Україні</span>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={300} direction="right">
            <div className="bg-white rounded-3xl p-5 sm:p-6 md:p-8 text-gray-900 shadow-2xl">
              <div className="text-center mb-2">
                <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">Безкоштовна консультація</span>
              </div>
              <LeadForm source="hero" title="Опишіть вашу ситуацію" />
              <p className="text-center text-xs text-gray-400 mt-3">Відповімо протягом 15 хвилин у робочий час</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
