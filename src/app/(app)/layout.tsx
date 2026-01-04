import { AppNavbar } from "@/components/layout/AppNavbar";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      <AppNavbar />
      <main className="container py-6">{children}</main>
    </div>
  );
}
