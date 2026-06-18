import {
  Activity,
  Ambulance,
  Brain,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

export type Service = {
  id: number;
  title: string;
  department: string;
  price: number;
  duration: string;
  status: "active" | "draft";
  description: string;
};

export type Article = {
  id: number;
  title: string;
  category: string;
  readTime: string;
  author: string;
  published: string;
  summary: string;
};

export type Patient = {
  id: number;
  name: string;
  age: number;
  risk: "low" | "medium" | "high";
  plan: string;
  lastVisit: string;
};

export type Appointment = {
  id: number;
  patient: string;
  service: string;
  date: string;
  doctor: string;
  status: "new" | "confirmed" | "completed";
};

export const brandStats = [
  { label: "врачей-экспертов", value: "42" },
  { label: "материалов в базе", value: "1.8k" },
  { label: "заявок обработано", value: "96%" },
];

export const features = [
  {
    icon: HeartPulse,
    title: "Проверенная медицинская база",
    text: "Статьи, услуги и памятки проходят редакционную проверку и разбиты по понятным направлениям.",
  },
  {
    icon: ShieldCheck,
    title: "Админка для клиники",
    text: "Контент, пациенты, записи и аналитика управляются из единой SPA-панели.",
  },
  {
    icon: Activity,
    title: "Живые показатели",
    text: "Дашборд помогает видеть спрос на услуги, динамику обращений и статус записей.",
  },
];

export const departments = [
  { icon: Stethoscope, title: "Терапия", accent: "#23c7a7" },
  { icon: Brain, title: "Неврология", accent: "#3977e5" },
  { icon: HeartPulse, title: "Кардиология", accent: "#ff6f61" },
  { icon: Ambulance, title: "Срочная помощь", accent: "#f5b84b" },
];

export const initialServices: Service[] = [
  {
    id: 1,
    title: "Комплексный чек-ап",
    department: "Терапия",
    price: 29000,
    duration: "2 дня",
    status: "active",
    description: "Персональный маршрут обследований с финальной консультацией врача.",
  },
  {
    id: 2,
    title: "Кардио-профиль",
    department: "Кардиология",
    price: 18500,
    duration: "4 часа",
    status: "active",
    description: "ЭКГ, УЗИ сердца, лабораторный профиль и оценка факторов риска.",
  },
  {
    id: 3,
    title: "Невро-консилиум",
    department: "Неврология",
    price: 22000,
    duration: "1 день",
    status: "draft",
    description: "Второе мнение по сложным неврологическим симптомам и план лечения.",
  },
];

export const initialArticles: Article[] = [
  {
    id: 1,
    title: "Как читать результаты общего анализа крови",
    category: "Диагностика",
    readTime: "6 мин",
    author: "д-р Айжан Муратова",
    published: "18.06.2026",
    summary: "Короткая памятка о показателях, которые чаще всего вызывают вопросы у пациентов.",
  },
  {
    id: 2,
    title: "Профилактика сердечно-сосудистых рисков",
    category: "Кардиология",
    readTime: "8 мин",
    author: "д-р Тимур Садыков",
    published: "12.06.2026",
    summary: "Сон, нагрузка, давление и питание: базовые привычки, которые реально влияют на прогноз.",
  },
  {
    id: 3,
    title: "Когда головная боль требует срочного осмотра",
    category: "Неврология",
    readTime: "5 мин",
    author: "д-р Елена Волкова",
    published: "05.06.2026",
    summary: "Красные флаги, при которых лучше не ждать планового приема.",
  },
];

export const initialPatients: Patient[] = [
  { id: 1, name: "Мария Соколова", age: 34, risk: "low", plan: "Check-up", lastVisit: "17.06.2026" },
  { id: 2, name: "Дамир Нурлан", age: 58, risk: "high", plan: "Cardio", lastVisit: "16.06.2026" },
  { id: 3, name: "Алина Громова", age: 41, risk: "medium", plan: "Neuro", lastVisit: "14.06.2026" },
];

export const initialAppointments: Appointment[] = [
  { id: 1, patient: "Мария Соколова", service: "Комплексный чек-ап", date: "19.06.2026 10:30", doctor: "Муратова", status: "confirmed" },
  { id: 2, patient: "Дамир Нурлан", service: "Кардио-профиль", date: "19.06.2026 13:00", doctor: "Садыков", status: "new" },
  { id: 3, patient: "Алина Громова", service: "Невро-консилиум", date: "20.06.2026 09:15", doctor: "Волкова", status: "completed" },
];

export const analytics = [
  { month: "Янв", visits: 420, leads: 112 },
  { month: "Фев", visits: 510, leads: 146 },
  { month: "Мар", visits: 680, leads: 188 },
  { month: "Апр", visits: 740, leads: 215 },
  { month: "Май", visits: 910, leads: 284 },
  { month: "Июн", visits: 1080, leads: 331 },
];
