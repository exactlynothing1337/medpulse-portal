"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  BarChart3,
  CalendarDays,
  Check,
  ClipboardList,
  Edit3,
  FileText,
  LayoutDashboard,
  LogOut,
  Moon,
  Plus,
  Search,
  Settings,
  Stethoscope,
  Sun,
  Trash2,
  UsersRound,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import clsx from "clsx";
import { analytics, type Patient, type Service } from "@/lib/data";
import { usePortalStore } from "@/lib/store";

const sections = [
  { id: "overview", label: "Дашборд", icon: LayoutDashboard },
  { id: "services", label: "Услуги", icon: Stethoscope },
  { id: "patients", label: "Пациенты", icon: UsersRound },
  { id: "appointments", label: "Записи", icon: CalendarDays },
  { id: "articles", label: "Контент", icon: FileText },
  { id: "settings", label: "Настройки", icon: Settings },
];

type AdminShellProps = {
  section: string;
};

export function AdminShell({ section }: AdminShellProps) {
  const active = sections.some((item) => item.id === section) ? section : "overview";
  const router = useRouter();
  const {
    isAuthed,
    userName,
    theme,
    login,
    logout,
    toggleTheme,
    services,
    patients,
    appointments,
    articles,
    upsertService,
    deleteService,
    upsertPatient,
    deletePatient,
    setAppointmentStatus,
  } = usePortalStore();

  const [loginName, setLoginName] = useState("Администратор MedPulse");
  const [query, setQuery] = useState("");
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [layout, setLayout] = useState<"table" | "cards">("table");

  function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    login(loginName);
    toast.success("Вход выполнен");
  }

  function signOut() {
    logout();
    toast.info("Сессия завершена");
    router.push("/admin");
  }

  const filteredServices = useMemo(
    () => services.filter((item) => item.title.toLowerCase().includes(query.toLowerCase())),
    [query, services],
  );

  const filteredPatients = useMemo(
    () => patients.filter((item) => item.name.toLowerCase().includes(query.toLowerCase())),
    [patients, query],
  );

  if (!isAuthed) {
    return (
      <main className="grid min-h-screen place-items-center px-4">
        <form onSubmit={handleLogin} className="glass w-full max-w-md rounded-3xl p-7">
          <div className="grid size-14 place-items-center rounded-2xl bg-[#12212f] text-white">
            <Activity size={28} />
          </div>
          <h1 className="mt-6 text-3xl font-black">Вход в MedPulse Admin</h1>
          <p className="mt-3 leading-7 text-slate-600">
            Имитация авторизации для учебного проекта. Данные сохраняются в Zustand persist.
          </p>
          <label className="mt-6 block space-y-2">
            <span className="text-sm font-bold">Имя администратора</span>
            <input
              value={loginName}
              onChange={(event) => setLoginName(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:focus-ring"
            />
          </label>
          <button className="mt-5 w-full rounded-2xl bg-[#23c7a7] px-5 py-4 font-black text-white transition hover:-translate-y-1">
            Войти
          </button>
          <Link href="/" className="mt-4 block text-center text-sm font-bold text-slate-500">
            Вернуться на сайт
          </Link>
        </form>
      </main>
    );
  }

  return (
    <main className={clsx("min-h-screen", theme === "dark" && "bg-[#0f1b27] text-white")}>
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className={clsx("border-r p-4", theme === "dark" ? "border-white/10 bg-white/5" : "border-slate-200 bg-white/80")}>
          <div className="flex items-center gap-3 px-2 py-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-[#12212f] text-white">
              <Activity size={24} />
            </span>
            <div>
              <p className="font-black">MedPulse</p>
              <p className="text-xs text-slate-500">Admin SPA</p>
            </div>
          </div>
          <nav className="mt-6 grid gap-2">
            {sections.map((item) => (
              <Link
                key={item.id}
                href={`/admin/${item.id}`}
                className={clsx(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition",
                  active === item.id ? "bg-[#23c7a7] text-white shadow-lg shadow-teal-200/40" : "hover:bg-slate-100",
                  theme === "dark" && active !== item.id && "hover:bg-white/10",
                )}
              >
                <item.icon size={19} />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 grid gap-2">
            <button onClick={toggleTheme} className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold">
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              Тема
            </button>
            <button onClick={signOut} className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold text-rose-600">
              <LogOut size={18} />
              Выйти
            </button>
          </div>
        </aside>

        <section className="p-4 sm:p-6">
          <header className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/80 p-5 text-[#12212f] shadow-sm md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-bold text-[#3977e5]">Здравствуйте, {userName}</p>
              <h1 className="text-2xl font-black">{sections.find((item) => item.id === active)?.label}</h1>
            </div>
            <label className="flex min-w-72 items-center gap-3 rounded-2xl bg-slate-100 px-4 py-3">
              <Search size={18} className="text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Поиск в разделе"
                className="w-full bg-transparent text-sm outline-none"
              />
            </label>
          </header>

          <div className="mt-6">
            {active === "overview" && (
              <Overview services={services.length} patients={patients.length} appointments={appointments.length} articles={articles.length} />
            )}
            {active === "services" && (
              <ServicesManager
                services={filteredServices}
                editing={editingService}
                setEditing={setEditingService}
                save={(service) => {
                  upsertService(service);
                  setEditingService(null);
                  toast.success("Услуга сохранена");
                }}
                remove={(id) => {
                  deleteService(id);
                  toast.error("Услуга удалена");
                }}
              />
            )}
            {active === "patients" && (
              <PatientsManager
                patients={filteredPatients}
                editing={editingPatient}
                setEditing={setEditingPatient}
                save={(patient) => {
                  upsertPatient(patient);
                  setEditingPatient(null);
                  toast.success("Пациент сохранен");
                }}
                remove={(id) => {
                  deletePatient(id);
                  toast.error("Пациент удален");
                }}
              />
            )}
            {active === "appointments" && (
              <AppointmentsManager appointments={appointments} setStatus={setAppointmentStatus} />
            )}
            {active === "articles" && <ArticlesManager articles={articles} layout={layout} setLayout={setLayout} />}
            {active === "settings" && <SettingsPanel theme={theme} toggleTheme={toggleTheme} />}
          </div>
        </section>
      </div>
    </main>
  );
}

function Overview({ services, patients, appointments, articles }: { services: number; patients: number; appointments: number; articles: number }) {
  const cards = [
    { label: "Услуги", value: services, icon: Stethoscope },
    { label: "Пациенты", value: patients, icon: UsersRound },
    { label: "Записи", value: appointments, icon: CalendarDays },
    { label: "Материалы", value: articles, icon: FileText },
  ];

  return (
    <div className="grid gap-5">
      <div className="grid gap-4 md:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="panel rounded-3xl p-5">
            <card.icon className="text-[#23c7a7]" />
            <p className="mt-5 text-3xl font-black">{card.value}</p>
            <p className="text-sm text-slate-500">{card.label}</p>
          </div>
        ))}
      </div>
      <div className="panel rounded-3xl p-5">
        <div className="flex items-center gap-2">
          <BarChart3 className="text-[#3977e5]" />
          <h2 className="text-xl font-black">Аналитика посещений</h2>
        </div>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analytics}>
              <defs>
                <linearGradient id="visits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#23c7a7" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="#23c7a7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#d9e4ea" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area dataKey="visits" stroke="#23c7a7" fill="url(#visits)" strokeWidth={3} />
              <Area dataKey="leads" stroke="#3977e5" fill="transparent" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function ServicesManager({
  services,
  editing,
  setEditing,
  save,
  remove,
}: {
  services: Service[];
  editing: Service | null;
  setEditing: (service: Service | null) => void;
  save: (service: Omit<Service, "id"> & { id?: number }) => void;
  remove: (id: number) => void;
}) {
  return (
    <div className="grid gap-5 xl:grid-cols-[390px_1fr]">
      <ServiceForm key={editing?.id ?? "new-service"} editing={editing} save={save} />
      <div className="panel overflow-hidden rounded-3xl">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <h2 className="text-xl font-black">CRUD услуг</h2>
          <button onClick={() => setEditing(null)} className="inline-flex items-center gap-2 rounded-2xl bg-[#12212f] px-4 py-2 text-sm font-bold text-white">
            <Plus size={16} /> Новая
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="p-4">Название</th>
                <th className="p-4">Отдел</th>
                <th className="p-4">Цена</th>
                <th className="p-4">Статус</th>
                <th className="p-4">Действия</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id} className="border-t border-slate-100">
                  <td className="p-4 font-bold">{service.title}</td>
                  <td className="p-4">{service.department}</td>
                  <td className="p-4">{service.price.toLocaleString("ru-RU")} ₸</td>
                  <td className="p-4">{service.status}</td>
                  <td className="flex gap-2 p-4">
                    <button onClick={() => setEditing(service)} className="grid size-9 place-items-center rounded-xl bg-blue-50 text-blue-700"><Edit3 size={16} /></button>
                    <button onClick={() => remove(service.id)} className="grid size-9 place-items-center rounded-xl bg-rose-50 text-rose-700"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ServiceForm({ editing, save }: { editing: Service | null; save: (service: Omit<Service, "id"> & { id?: number }) => void }) {
  const [draft, setDraft] = useState<Omit<Service, "id"> & { id?: number }>(
    editing ?? {
      title: "",
      department: "Терапия",
      price: 0,
      duration: "1 час",
      status: "active",
      description: "",
    },
  );

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        save(draft);
      }}
      className="panel rounded-3xl p-5"
    >
      <h2 className="text-xl font-black">{draft.id ? "Редактировать услугу" : "Создать услугу"}</h2>
      <Input label="Название" value={draft.title} onChange={(value) => setDraft({ ...draft, title: value })} />
      <Input label="Отдел" value={draft.department} onChange={(value) => setDraft({ ...draft, department: value })} />
      <Input label="Цена" type="number" value={String(draft.price)} onChange={(value) => setDraft({ ...draft, price: Number(value) })} />
      <Input label="Длительность" value={draft.duration} onChange={(value) => setDraft({ ...draft, duration: value })} />
      <label className="mt-4 block space-y-2">
        <span className="text-sm font-bold">Описание</span>
        <textarea value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none" />
      </label>
      <button className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#23c7a7] px-4 py-3 font-black text-white">
        <Check size={18} /> Сохранить
      </button>
    </form>
  );
}

function PatientsManager({
  patients,
  editing,
  setEditing,
  save,
  remove,
}: {
  patients: Patient[];
  editing: Patient | null;
  setEditing: (patient: Patient | null) => void;
  save: (patient: Omit<Patient, "id"> & { id?: number }) => void;
  remove: (id: number) => void;
}) {
  return (
    <div className="grid gap-5 xl:grid-cols-[360px_1fr]">
      <PatientForm key={editing?.id ?? "new-patient"} editing={editing} save={save} />
      <div className="grid gap-4 md:grid-cols-2">
        {patients.map((patient) => (
          <article key={patient.id} className="panel rounded-3xl p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-black">{patient.name}</h2>
                <p className="mt-1 text-sm text-slate-500">{patient.age} лет, план {patient.plan}</p>
              </div>
              <span className={clsx("rounded-full px-3 py-1 text-xs font-black", patient.risk === "high" ? "bg-rose-100 text-rose-700" : patient.risk === "medium" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700")}>
                {patient.risk}
              </span>
            </div>
            <p className="mt-5 text-sm text-slate-500">Последний визит: {patient.lastVisit}</p>
            <div className="mt-5 flex gap-2">
              <button onClick={() => setEditing(patient)} className="rounded-xl bg-blue-50 px-3 py-2 text-sm font-bold text-blue-700">Изменить</button>
              <button onClick={() => remove(patient.id)} className="rounded-xl bg-rose-50 px-3 py-2 text-sm font-bold text-rose-700">Удалить</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function PatientForm({ editing, save }: { editing: Patient | null; save: (patient: Omit<Patient, "id"> & { id?: number }) => void }) {
  const [draft, setDraft] = useState<Omit<Patient, "id"> & { id?: number }>(
    editing ?? { name: "", age: 18, risk: "low", plan: "Check-up", lastVisit: "18.06.2026" },
  );

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        save(draft);
      }}
      className="panel rounded-3xl p-5"
    >
      <h2 className="text-xl font-black">{draft.id ? "Редактировать пациента" : "Добавить пациента"}</h2>
      <Input label="ФИО" value={draft.name} onChange={(value) => setDraft({ ...draft, name: value })} />
      <Input label="Возраст" type="number" value={String(draft.age)} onChange={(value) => setDraft({ ...draft, age: Number(value) })} />
      <Input label="План" value={draft.plan} onChange={(value) => setDraft({ ...draft, plan: value })} />
      <label className="mt-4 block space-y-2">
        <span className="text-sm font-bold">Риск</span>
        <select value={draft.risk} onChange={(event) => setDraft({ ...draft, risk: event.target.value as Patient["risk"] })} className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none">
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>
      </label>
      <button className="mt-5 w-full rounded-2xl bg-[#23c7a7] px-4 py-3 font-black text-white">Сохранить</button>
    </form>
  );
}

function AppointmentsManager({ appointments, setStatus }: { appointments: ReturnType<typeof usePortalStore.getState>["appointments"]; setStatus: (id: number, status: "new" | "confirmed" | "completed") => void }) {
  return (
    <div className="panel overflow-hidden rounded-3xl">
      <div className="border-b border-slate-100 p-5">
        <h2 className="text-xl font-black">Записи пациентов</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="p-4">Пациент</th>
              <th className="p-4">Услуга</th>
              <th className="p-4">Дата</th>
              <th className="p-4">Врач</th>
              <th className="p-4">Статус</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((item) => (
              <tr key={item.id} className="border-t border-slate-100">
                <td className="p-4 font-bold">{item.patient}</td>
                <td className="p-4">{item.service}</td>
                <td className="p-4">{item.date}</td>
                <td className="p-4">{item.doctor}</td>
                <td className="p-4">
                  <select value={item.status} onChange={(event) => setStatus(item.id, event.target.value as typeof item.status)} className="rounded-xl border border-slate-200 px-3 py-2">
                    <option value="new">new</option>
                    <option value="confirmed">confirmed</option>
                    <option value="completed">completed</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ArticlesManager({ articles, layout, setLayout }: { articles: ReturnType<typeof usePortalStore.getState>["articles"]; layout: "table" | "cards"; setLayout: (layout: "table" | "cards") => void }) {
  return (
    <div className="grid gap-5">
      <div className="panel flex flex-col gap-3 rounded-3xl p-5 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-black">Контент-план</h2>
        <div className="flex rounded-2xl bg-slate-100 p-1">
          {(["table", "cards"] as const).map((item) => (
            <button key={item} onClick={() => setLayout(item)} className={clsx("rounded-xl px-4 py-2 text-sm font-bold", layout === item && "bg-white shadow")}>{item}</button>
          ))}
        </div>
      </div>
      {layout === "cards" ? (
        <div className="grid gap-4 md:grid-cols-3">
          {articles.map((article) => (
            <article key={article.id} className="panel rounded-3xl p-5">
              <ClipboardList className="text-[#3977e5]" />
              <h3 className="mt-5 text-xl font-black">{article.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{article.summary}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="panel overflow-hidden rounded-3xl">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr><th className="p-4">Материал</th><th className="p-4">Категория</th><th className="p-4">Автор</th><th className="p-4">Дата</th></tr>
            </thead>
            <tbody>
              {articles.map((article) => (
                <tr key={article.id} className="border-t border-slate-100">
                  <td className="p-4 font-bold">{article.title}</td>
                  <td className="p-4">{article.category}</td>
                  <td className="p-4">{article.author}</td>
                  <td className="p-4">{article.published}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function SettingsPanel({ theme, toggleTheme }: { theme: string; toggleTheme: () => void }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="panel rounded-3xl p-5">
        <h2 className="text-xl font-black">UX-настройки</h2>
        <p className="mt-3 text-slate-600">Темная тема, toasts, persist-состояние и адаптивные layout-переключатели уже включены.</p>
        <button onClick={toggleTheme} className="mt-6 rounded-2xl bg-[#12212f] px-5 py-3 font-bold text-white">
          Переключить тему: {theme}
        </button>
      </div>
      <div className="panel rounded-3xl p-5">
        <h2 className="text-xl font-black">Системный статус</h2>
        <div className="mt-5 space-y-3">
          {["Mock API online", "Zustand persist active", "Next routing ready"].map((item) => (
            <p key={item} className="flex items-center gap-2 text-sm font-bold text-emerald-700"><Check size={16} /> {item}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

function Input({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (value: string) => void; type?: string }) {
  return (
    <label className="mt-4 block space-y-2">
      <span className="text-sm font-bold">{label}</span>
      <input type={type} value={value} onChange={(event) => onChange(event.target.value)} required className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:focus-ring" />
    </label>
  );
}
