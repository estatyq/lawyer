import { Award, MapPin, FileCheck, Scale } from "lucide-react";
import CertificateBadge from "@/components/public/certificate-badge";

export default function Credentials() {
  return (
    <section className="py-16 bg-gradient-to-b from-slate-50 via-slate-50 to-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block bg-slate-800/5 text-slate-600 text-xs font-medium tracking-widest uppercase px-4 py-1.5 rounded-full mb-4 border border-slate-200">
            Офіційний документ
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Свідоцтво про право на заняття адвокатською діяльністю
          </h2>
        </div>

        {/* Certificate Card */}
        <div className="bg-white rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.08)] border border-slate-100 overflow-hidden mb-10">
          {/* Certificate SVG inside card */}
          <div className="w-full overflow-hidden" style={{ aspectRatio: '880 / 340' }}>
            <CertificateBadge className="w-full" />
          </div>
        </div>

        {/* Info Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          {/* Card 1 */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] p-5 flex items-start gap-4 hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-shadow">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-slate-800/5 flex items-center justify-center">
              <FileCheck className="h-5 w-5 text-slate-700" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Свідоцтво</p>
              <p className="text-base font-semibold text-slate-900">№ 1514</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] p-5 flex items-start gap-4 hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-shadow">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-slate-800/5 flex items-center justify-center">
              <Award className="h-5 w-5 text-slate-700" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Стаж</p>
              <p className="text-base font-semibold text-slate-900">Адвокат з 2008 року</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] p-5 flex items-start gap-4 hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-shadow">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-slate-800/5 flex items-center justify-center">
              <Scale className="h-5 w-5 text-slate-700" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Реєстрація</p>
              <p className="text-base font-semibold text-slate-900">Харківська обласна КДКА</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
