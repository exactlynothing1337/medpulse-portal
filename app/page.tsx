import Link from "next/link";
import { ArrowRight, CalendarCheck, Search, Sparkles } from "lucide-react";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicNav } from "@/components/PublicNav";
import { brandStats, departments, features } from "@/lib/data";

export default function HomePage() {
  return (
    <main className="medical-cursor">
      <PublicNav />
      <section className="pulse-grid overflow-hidden">
        <div className="mx-auto grid min-h-[calc(100vh-68px)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-4 py-2 text-sm font-bold text-teal-700">
              <Sparkles size={16} /> Новый стандарт медицинского контента
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[1.02] tracking-normal text-[#12212f] sm:text-7xl">
              MedPulse
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Информационный портал клиники, где пациенты быстро находят услуги,
              читают проверенные материалы и оставляют заявки, а команда управляет
              контентом через современную SPA-панель.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#12212f] px-6 py-4 font-bold text-white shadow-xl shadow-slate-300 transition hover:-translate-y-1"
              >
                Найти услугу <ArrowRight size={18} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-4 font-bold text-slate-700 transition hover:border-teal-300 hover:text-teal-700"
              >
                Записаться <CalendarCheck size={18} />
              </Link>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {brandStats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/70 bg-white/70 p-4 backdrop-blur">
                  <p className="text-3xl font-black text-[#3977e5]">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="floaty glass rounded-[2rem] p-5">
              <div className="rounded-[1.5rem] bg-[#12212f] p-5 text-white">
                <div className="flex items-center justify-between">
                  <p className="font-bold">Pulse Monitor</p>
                  <span className="rounded-full bg-emerald-400 px-3 py-1 text-xs font-black text-slate-900">LIVE</span>
                </div>
                <div className="mt-8 h-32 rounded-2xl bg-[linear-gradient(90deg,transparent_0_8%,rgba(35,199,167,.7)_9%,transparent_10%_18%,rgba(57,119,229,.8)_19%,transparent_20%_32%,rgba(255,111,97,.8)_33%,transparent_34%_46%,rgba(35,199,167,.8)_47%,transparent_48%_100%)]" />
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-sm text-slate-300">Заявки сегодня</p>
                    <p className="mt-2 text-3xl font-black">28</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-sm text-slate-300">Средний ответ</p>
                    <p className="mt-2 text-3xl font-black">7м</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="glass absolute -bottom-7 -left-2 hidden max-w-xs rounded-3xl p-5 shadow-2xl md:block">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-[#e9fbf6] text-teal-700">
                  <Search size={20} />
                </span>
                <div>
                  <p className="font-black">Realtime-поиск</p>
                  <p className="text-sm text-slate-500">по услугам и статьям</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="panel rounded-3xl p-6 transition hover:-translate-y-1 hover:shadow-2xl">
              <feature.icon className="text-[#23c7a7]" size={34} />
              <h2 className="mt-5 text-xl font-black">{feature.title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-bold text-[#3977e5]">Направления</p>
              <h2 className="mt-2 text-3xl font-black">Единый вход в сервисы клиники</h2>
            </div>
            <Link href="/services" className="font-bold text-teal-700">Все услуги</Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {departments.map((department) => (
              <div key={department.title} className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1">
                <department.icon style={{ color: department.accent }} size={36} />
                <p className="mt-8 text-xl font-black">{department.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <PublicFooter />
    </main>
  );
}
