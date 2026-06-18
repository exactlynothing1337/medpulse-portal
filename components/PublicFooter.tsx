import { Mail, MapPin, Phone } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 bg-[#12212f] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-black">MedPulse</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
            Медицинский информационный портал для пациентов и команды клиники:
            понятные материалы, онлайн-заявки и управляемый каталог услуг.
          </p>
        </div>
        <div className="space-y-3 text-sm text-slate-300">
          <p className="flex items-center gap-2"><Phone size={16} /> +7 700 245 18 18</p>
          <p className="flex items-center gap-2"><Mail size={16} /> hello@medpulse.local</p>
          <p className="flex items-center gap-2"><MapPin size={16} /> Астана, пр. Кабанбай батыра, 18</p>
        </div>
        <div className="text-sm text-slate-300">
          <p className="font-semibold text-white">Для учебного проекта</p>
          <p className="mt-3">Mock API, Zustand, Next.js, TailwindCSS, адаптивная верстка и SPA-админка.</p>
        </div>
      </div>
    </footer>
  );
}
