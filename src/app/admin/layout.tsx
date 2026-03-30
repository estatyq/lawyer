import { headers } from "next/headers";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import AuthSessionProvider from "@/lib/session-provider";
import AdminSidebar from "@/components/admin/sidebar";
import { Toaster } from "@/components/ui/sonner";

export const metadata = {
  title: "Адмін-панель",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers();
  const pathname = headersList.get("x-next-pathname") || headersList.get("x-invoke-path") || "";
  const isLoginPage = pathname.includes("/admin/login");

  let session = null;
  try {
    session = await getServerSession(authOptions);
  } catch {
    // DB not ready yet — allow login page to render
  }

  if (isLoginPage || !session) {
    return (
      <AuthSessionProvider>
        {children}
        <Toaster />
      </AuthSessionProvider>
    );
  }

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
