"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShieldPlus } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

const links = [
  { href: "/", label: "Главная" },
  { href: "/services", label: "Услуги" },
  { href: "/articles", label: "Материалы" },
  { href: "/contact", label: "Контакты" },
];

export function PublicNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-white/72 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3 font-black tracking-tight">
          <span className="grid size-10 place-items-center rounded-2xl bg-[#12212f] text-white shadow-lg shadow-slate-300">
            <ShieldPlus size={22} />
          </span>
          <span className="text-xl">MedPulse</span>
        </Link>

        <button
          type="button"
          aria-label="Открыть меню"
          onClick={() => setOpen((value) => !value)}
          className="grid size-10 place-items-center rounded-xl border border-slate-200 bg-white md:hidden"
        >
          <Menu size={20} />
        </button>

        <div
          className={clsx(
            "absolute left-4 right-4 top-16 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl md:static md:flex md:items-center md:gap-2 md:border-0 md:bg-transparent md:p-0 md:shadow-none",
            open ? "block" : "hidden md:flex",
          )}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "block rounded-xl px-4 py-2 text-sm font-semibold transition hover:bg-[#e9fbf6]",
                pathname === link.href ? "bg-[#12212f] text-white" : "text-slate-600",
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className="mt-2 block rounded-xl bg-[#23c7a7] px-4 py-2 text-center text-sm font-bold text-white shadow-lg shadow-teal-200 transition hover:-translate-y-0.5 md:mt-0"
          >
            Админка
          </Link>
        </div>
      </nav>
    </header>
  );
}
