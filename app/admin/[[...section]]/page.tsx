import { AdminShell } from "@/components/AdminShell";

export default async function AdminPage({
  params,
}: {
  params: Promise<{ section?: string[] }>;
}) {
  const { section } = await params;
  return <AdminShell section={section?.[0] ?? "overview"} />;
}
