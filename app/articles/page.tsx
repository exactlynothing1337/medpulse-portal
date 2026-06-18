import { Clock, UserRound } from "lucide-react";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicNav } from "@/components/PublicNav";
import { initialArticles } from "@/lib/data";

export default function ArticlesPage() {
  return (
    <main>
      <PublicNav />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="max-w-3xl">
          <p className="font-bold text-[#23c7a7]">База знаний</p>
          <h1 className="mt-3 text-4xl font-black sm:text-6xl">Понятные материалы о здоровье</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Редакционные статьи, памятки и профилактические рекомендации для пациентов.
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {initialArticles.map((article, index) => (
            <article key={article.id} className="panel rounded-3xl p-6 transition hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#edf4ff] px-3 py-1 text-xs font-black text-blue-700">{article.category}</span>
                <span className="text-sm text-slate-500">0{index + 1}</span>
              </div>
              <h2 className="mt-6 text-2xl font-black leading-tight">{article.title}</h2>
              <p className="mt-4 leading-7 text-slate-600">{article.summary}</p>
              <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5 text-sm text-slate-500">
                <span className="flex items-center gap-2"><UserRound size={16} /> {article.author}</span>
                <span className="flex items-center gap-2"><Clock size={16} /> {article.readTime}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
      <PublicFooter />
    </main>
  );
}
