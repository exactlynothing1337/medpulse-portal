import Link from "next/link";
import { PublicNav } from "@/components/PublicNav";

export default function NotFound() {
  return (
    <main>
      <PublicNav />
      <section className="grid min-h-[70vh] place-items-center px-4 text-center">
        <div>
          <p className="text-8xl font-black text-[#23c7a7]">404</p>
          <h1 className="mt-4 text-3xl font-black">Страница не найдена</h1>
          <p className="mt-3 text-slate-600">Маршрут потерялся, но портал продолжает работать.</p>
          <Link href="/" className="mt-8 inline-flex rounded-2xl bg-[#12212f] px-6 py-4 font-bold text-white">
            На главную
          </Link>
        </div>
      </section>
    </main>
  );
}
