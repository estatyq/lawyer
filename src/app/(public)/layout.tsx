import Header from "@/components/public/header";
import Footer from "@/components/public/footer";
import StickyCTA from "@/components/public/sticky-cta";
import { getSettings } from "@/lib/settings";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();

  return (
    <>
      <Header />
      <main className="flex-1 pb-16 lg:pb-0">{children}</main>
      <Footer />
      <StickyCTA phone={settings.phone} telegram={settings.telegram} />
    </>
  );
}
