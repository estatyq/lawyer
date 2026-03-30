"use client";

import { Phone, MessageCircle } from "lucide-react";

export default function StickyCTA({ phone, telegram }: { phone?: string; telegram?: string }) {
  if (!phone && !telegram) return null;
  const phoneClean = (phone || "").replace(/\s+/g, "");

  return (
    <>
      {/* Mobile — full-width bar at bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t shadow-[0_-4px_20px_rgba(0,0,0,0.1)] p-2.5">
        <div className="flex gap-2 max-w-lg mx-auto">
          {phone && (
            <a href={`tel:${phoneClean}`} className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white py-3 font-semibold transition-colors text-sm">
              <Phone className="h-4 w-4" />Подзвонити
            </a>
          )}
          {telegram && (
            <a href={telegram} target="_blank" rel="noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white py-3 font-semibold transition-colors text-sm">
              <MessageCircle className="h-4 w-4" />Telegram
            </a>
          )}
        </div>
      </div>

      {/* Desktop — floating buttons bottom-right */}
      <div className="hidden lg:flex fixed bottom-6 right-6 z-50 flex-col gap-3">
        {phone && (
          <a href={`tel:${phoneClean}`} className="flex items-center gap-2.5 bg-blue-700 hover:bg-blue-800 text-white pl-5 pr-6 py-3.5 rounded-full font-semibold shadow-xl shadow-blue-700/30 transition-all hover:scale-105 text-sm">
            <Phone className="h-5 w-5" />Безкоштовна консультація
          </a>
        )}
        {telegram && (
          <a href={telegram} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 bg-sky-500 hover:bg-sky-600 text-white pl-5 pr-6 py-3 rounded-full font-semibold shadow-xl shadow-sky-500/30 transition-all hover:scale-105 text-sm">
            <MessageCircle className="h-5 w-5" />Написати в Telegram
          </a>
        )}
      </div>
    </>
  );
}
