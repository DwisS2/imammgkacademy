import { redirect } from "next/navigation";
import { auth } from "@/auth";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // C-1: server-side auth guard — block non-admin before any HTML is sent
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  if ((session.user as { role?: string }).role !== "admin") {
    redirect("/access-denied?admin=true");
  }

  return (
    <div className="min-h-screen bg-[#f5f7f8] flex flex-col lg:flex-row font-sans text-slate-900">
      <AdminSidebar />
      <main id="main-content" className="min-w-0 flex-grow p-4 sm:p-8 lg:max-h-screen lg:overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
