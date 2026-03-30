"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import RichEditor from "@/components/admin/rich-editor";
import { toast } from "sonner";
import { Save } from "lucide-react";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings").then((r) => r.json()).then(setSettings).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) toast.success("Налаштування збережено");
    else toast.error("Помилка збереження");
    setSaving(false);
  };

  const update = (key: string, value: string) => {
    setSettings((s) => ({ ...s, [key]: value }));
  };

  if (loading) return <p>Завантаження...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Налаштування сайту</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader><CardTitle>Контактна інформація</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label>Телефон</Label><Input value={settings.phone || ""} onChange={(e) => update("phone", e.target.value)} placeholder="+380 XX XXX XX XX" /></div>
              <div className="space-y-2"><Label>Email</Label><Input value={settings.email || ""} onChange={(e) => update("email", e.target.value)} placeholder="advokat@example.com" /></div>
              <div className="space-y-2"><Label>Адреса</Label><Input value={settings.address || ""} onChange={(e) => update("address", e.target.value)} placeholder="м. Харків, вул. ..." /></div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Соціальні мережі</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label>Telegram</Label><Input value={settings.telegram || ""} onChange={(e) => update("telegram", e.target.value)} placeholder="tg://resolve?domain=username" /></div>
              <div className="space-y-2"><Label>Viber</Label><Input value={settings.viber || ""} onChange={(e) => update("viber", e.target.value)} /></div>
              <div className="space-y-2"><Label>Facebook</Label><Input value={settings.facebook || ""} onChange={(e) => update("facebook", e.target.value)} /></div>
              <div className="space-y-2"><Label>Instagram</Label><Input value={settings.instagram || ""} onChange={(e) => update("instagram", e.target.value)} /></div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Загальні</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label>Назва сайту</Label><Input value={settings.siteName || ""} onChange={(e) => update("siteName", e.target.value)} placeholder="Адвокат Жупинський М.А." /></div>
              <div className="space-y-2"><Label>Опис сайту (SEO)</Label><Input value={settings.siteDescription || ""} onChange={(e) => update("siteDescription", e.target.value)} placeholder="Професійний захист ваших прав" /></div>
              <div className="space-y-2"><Label>Логотип (URL)</Label><Input value={settings.logo || ""} onChange={(e) => update("logo", e.target.value)} /></div>
            </CardContent>
          </Card>
        </div>

        <h2 className="text-xl font-bold pt-4">Головна сторінка (Hero)</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader><CardTitle>Тексти Hero-секції</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label>Бейдж (верхній рядок)</Label><Input value={settings.heroBadge || ""} onChange={(e) => update("heroBadge", e.target.value)} placeholder="Адвокат з 2008 року · Свідоцтво №1514" /></div>
              <div className="space-y-2"><Label>Заголовок (ім&apos;я)</Label><Input value={settings.heroTitle || ""} onChange={(e) => update("heroTitle", e.target.value)} placeholder="Жупинський Микола" /></div>
              <div className="space-y-2"><Label>Акцент (виділений колір)</Label><Input value={settings.heroAccent || ""} onChange={(e) => update("heroAccent", e.target.value)} placeholder="Андрійович" /></div>
              <div className="space-y-2"><Label>Підзаголовок</Label><Input value={settings.heroSubtitle || ""} onChange={(e) => update("heroSubtitle", e.target.value)} placeholder="Професійний захист прав у суді" /></div>
              <div className="space-y-2"><Label>Опис</Label><Textarea value={settings.heroDescription || ""} onChange={(e) => update("heroDescription", e.target.value)} rows={3} placeholder="Військові спори, цивільні справи..." /></div>
            </CardContent>
          </Card>
        </div>

        <h2 className="text-xl font-bold pt-4">Сторінка &laquo;Про адвоката&raquo;</h2>
        <div className="grid grid-cols-1 gap-6">
          <Card>
            <CardHeader><CardTitle>Контент сторінки &laquo;Про адвоката&raquo;</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label>Заголовок (ПІБ)</Label><Input value={settings.aboutTitle || ""} onChange={(e) => update("aboutTitle", e.target.value)} placeholder="Жупинський Микола Андрійович" /></div>
              <div className="space-y-2">
                <Label>Текст про адвоката (HTML)</Label>
                <RichEditor content={settings.aboutContent || ""} onChange={(html) => update("aboutContent", html)} />
              </div>
              <div className="space-y-2">
                <Label>Спеціалізації (кожна з нового рядка)</Label>
                <Textarea value={settings.aboutSpecializations || ""} onChange={(e) => update("aboutSpecializations", e.target.value)} rows={6} placeholder={"Кримінальне право та процес\nЦивільне право та процес\nСімейне право\nВійськове право"} />
              </div>
            </CardContent>
          </Card>
        </div>

        <Button type="submit" size="lg" disabled={saving}><Save className="h-4 w-4 mr-2" />{saving ? "Збереження..." : "Зберегти всі налаштування"}</Button>
      </form>
    </div>
  );
}
