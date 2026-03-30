import AuthSessionProvider from "@/lib/session-provider";
import AdminSidebar from "@/components/admin/sidebar";
import { Toaster } from "@/components/ui/sonner";

export const metadata = {
  title: "Адмін-панель",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthSessionProvider>
      <div className="flex h-screen bg-gray-50">
        <AdminSidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-8">{children}</div>
        </main>
      </div>
      <Toaster />
    </AuthSessionProvider>
  );
}
