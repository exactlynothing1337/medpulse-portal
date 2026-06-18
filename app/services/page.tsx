"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicNav } from "@/components/PublicNav";
import { initialServices } from "@/lib/data";

export default function ServicesPage() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("Все");
  const departments = ["Все", ...Array.from(new Set(initialServices.map((item) => item.department)))];

  const filtered = useMemo(
    () =>
      initialServices.filter((service) => {
        const matchesQuery = `${service.title} ${service.description}`
          .toLowerCase()
          .includes(query.toLowerCase());
        const matchesDepartment = department === "Все" || service.department === department;
        return matchesQuery && matchesDepartment;
      }),
    [department, query],
  );

  return (
    <main>
      <PublicNav />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="max-w-3xl">
          <p className="font-bold text-[#3977e5]">Каталог услуг</p>
          <h1 className="mt-3 text-4xl font-black sm:text-6xl">Медицинские маршруты без лишней путаницы</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Фильтруйте услуги по направлению и быстро находите обследования, консультации и программы профилактики.
          </p>
        </div>

        <div className="glass mt-8 grid gap-4 rounded-3xl p-4 md:grid-cols-[1fr_auto]">
          <label className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3">
            <Search size={20} className="text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Поиск услуги"
              className="w-full bg-transparent outline-none"
            />
          </label>
          <label className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3">
            <SlidersHorizontal size={20} className="text-slate-400" />
            <select value={department} onChange={(event) => setDepartment(event.target.value)} className="bg-transparent outline-none">
              {departments.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {filtered.map((service) => (
            <article key={service.id} className="panel rounded-3xl p-6 transition hover:-translate-y-1">
              <span className="rounded-full bg-[#e9fbf6] px-3 py-1 text-xs font-black text-teal-700">{service.department}</span>
              <h2 className="mt-5 text-2xl font-black">{service.title}</h2>
              <p className="mt-3 min-h-20 leading-7 text-slate-600">{service.description}</p>
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                <p className="font-black">{service.price.toLocaleString("ru-RU")} ₸</p>
                <p className="text-sm text-slate-500">{service.duration}</p>
              </div>
            </article>
          ))}
        </div>

        {!filtered.length && (
          <div className="panel mt-8 rounded-3xl p-10 text-center">
            <p className="text-2xl font-black">Ничего не найдено</p>
            <p className="mt-2 text-slate-600">Попробуйте изменить запрос или выбрать другое направление.</p>
          </div>
        )}
      </section>
      <PublicFooter />
    </main>
  );
}
