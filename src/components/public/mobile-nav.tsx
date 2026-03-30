"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Menu, X, Phone, MessageCircle } from "lucide-react";

interface MobileNavProps {
  items: { id: string; label: string; url: string }[];
  phone?: string;
  telegram?: string;
}

export default function MobileNav({ items, phone, telegram }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      {/* Burger button — visible only on mobile */}
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white shadow-sm hover:bg-gray-50 transition-colors"
        aria-label="Відкрити меню"
      >
        <Menu className="h-6 w-6 text-gray-700" />
      </button>

      {mounted &&
        createPortal(
          <>
            {/* Overlay */}
            {open && (
              <div
                className="fixed inset-0 z-[60] bg-black/50 lg:hidden"
                onClick={() => setOpen(false)}
              />
            )}

            {/* Slide-out panel */}
            <div
              className={`fixed top-0 right-0 z-[70] h-screen w-72 overflow-y-auto bg-white shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden ${
                open ? "translate-x-0" : "translate-x-full"
              }`}
            >
              {/* Close button */}
              <div className="flex items-center justify-between p-4 border-b">
                <span className="font-bold text-gray-900">Меню</span>
                <button
                  onClick={() => setOpen(false)}
                  className="h-10 w-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
                  aria-label="Закрити меню"
                >
                  <X className="h-5 w-5 text-gray-500" />
                </button>
              </div>

              {/* Nav links */}
              <nav className="p-4 space-y-1">
                {items.map((item) => (
                  <Link
                    key={item.id}
                    href={item.url}
                    onClick={() => setOpen(false)}
                    className="flex items-center rounded-lg px-3 py-3 text-sm font-semibold text-gray-900 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* Contact buttons */}
              <div className="p-4 border-t space-y-3">
                {phone && (
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="flex items-center justify-center gap-2 w-full rounded-xl bg-green-600 hover:bg-green-700 text-white py-3 font-semibold transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    {phone}
                  </a>
                )}
                {telegram && (
                  <a
                    href={telegram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 w-full rounded-xl bg-blue-500 hover:bg-blue-600 text-white py-3 font-semibold transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Написати в Telegram
                  </a>
                )}
              </div>
            </div>
          </>,
          document.body
        )}
    </>
  );
}
