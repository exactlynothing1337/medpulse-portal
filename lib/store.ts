"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  initialAppointments,
  initialArticles,
  initialPatients,
  initialServices,
  type Appointment,
  type Article,
  type Patient,
  type Service,
} from "./data";

type Theme = "light" | "dark";

type PortalState = {
  isAuthed: boolean;
  userName: string;
  theme: Theme;
  services: Service[];
  articles: Article[];
  patients: Patient[];
  appointments: Appointment[];
  login: (name: string) => void;
  logout: () => void;
  toggleTheme: () => void;
  upsertService: (service: Omit<Service, "id"> & { id?: number }) => void;
  deleteService: (id: number) => void;
  upsertPatient: (patient: Omit<Patient, "id"> & { id?: number }) => void;
  deletePatient: (id: number) => void;
  setAppointmentStatus: (id: number, status: Appointment["status"]) => void;
};

const nextId = <T extends { id: number }>(items: T[]) =>
  items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1;

export const usePortalStore = create<PortalState>()(
  persist(
    (set) => ({
      isAuthed: false,
      userName: "Администратор",
      theme: "light",
      services: initialServices,
      articles: initialArticles,
      patients: initialPatients,
      appointments: initialAppointments,
      login: (name) => set({ isAuthed: true, userName: name || "Администратор" }),
      logout: () => set({ isAuthed: false }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
      upsertService: (service) =>
        set((state) => ({
          services: service.id
            ? state.services.map((item) =>
                item.id === service.id ? ({ ...service, id: item.id } as Service) : item,
              )
            : [{ ...service, id: nextId(state.services) }, ...state.services],
        })),
      deleteService: (id) =>
        set((state) => ({ services: state.services.filter((item) => item.id !== id) })),
      upsertPatient: (patient) =>
        set((state) => ({
          patients: patient.id
            ? state.patients.map((item) =>
                item.id === patient.id ? ({ ...patient, id: item.id } as Patient) : item,
              )
            : [{ ...patient, id: nextId(state.patients) }, ...state.patients],
        })),
      deletePatient: (id) =>
        set((state) => ({ patients: state.patients.filter((item) => item.id !== id) })),
      setAppointmentStatus: (id, status) =>
        set((state) => ({
          appointments: state.appointments.map((item) =>
            item.id === id ? { ...item, status } : item,
          ),
        })),
    }),
    { name: "medpulse-store" },
  ),
);
