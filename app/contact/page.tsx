"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CalendarCheck, Mail, Send } from "lucide-react";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicNav } from "@/components/PublicNav";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      toast.success("Заявка отправлена. Администратор свяжется с вами.");
      event.currentTarget.reset();
    }, 700);
  }

  return (
    <main>
      <PublicNav />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="font-bold text-[#ff6f61]">Связаться</p>
          <h1 className="mt-3 text-4xl font-black sm:text-6xl">Запись и вопросы в одном окне</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Оставьте контакты, выберите тему обращения, и менеджер клиники уточнит удобное время.
          </p>
          <div className="mt-8 grid gap-4">
            <div className="panel rounded-3xl p-5">
              <CalendarCheck className="text-[#23c7a7]" />
              <p className="mt-3 font-black">Пн-Сб, 08:00-20:00</p>
            </div>
            <div className="panel rounded-3xl p-5">
              <Mail className="text-[#3977e5]" />
              <p className="mt-3 font-black">hello@medpulse.local</p>
            </div>
          </div>
        </div>

        <form onSubmit={submit} className="glass rounded-3xl p-5 sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-bold">Имя</span>
              <input required className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:focus-ring" placeholder="Ваше имя" />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-bold">Телефон</span>
              <input required className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:focus-ring" placeholder="+7 ..." />
            </label>
            <label className="space-y-2 sm:col-span-2">
              <span className="text-sm font-bold">Тема</span>
              <select className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:focus-ring">
                <option>Запись на услугу</option>
                <option>Вопрос по статье</option>
                <option>Обратная связь</option>
              </select>
            </label>
            <label className="space-y-2 sm:col-span-2">
              <span className="text-sm font-bold">Комментарий</span>
              <textarea rows={6} className="w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:focus-ring" placeholder="Опишите запрос" />
            </label>
          </div>
          <button
            disabled={loading}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#12212f] px-5 py-4 font-bold text-white transition hover:-translate-y-1 disabled:opacity-70"
          >
            {loading ? "Отправка..." : "Отправить"} <Send size={18} />
          </button>
          {loading && <div className="skeleton mt-4 h-3 rounded-full" />}
        </form>
      </section>
      <PublicFooter />
    </main>
  );
}
