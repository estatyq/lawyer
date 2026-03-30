"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
              <div className="space-y-2"><Label>Телефон</Label><Input value={settings.phone || ""} onChange={(e) => update("phone", e.target.value)} /></div>
              <div className="space-y-2"><Label>Email</Label><Input value={settings.email || ""} onChange={(e) => update("email", e.target.value)} /></div>
              <div className="space-y-2"><Label>Адреса</Label><Input value={settings.address || ""} onChange={(e) => update("address", e.target.value)} /></div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Соціальні мережі</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label>Telegram</Label><Input value={settings.telegram || ""} onChange={(e) => update("telegram", e.target.value)} placeholder="https://t.me/username" /></div>
              <div className="space-y-2"><Label>Viber</Label><Input value={settings.viber || ""} onChange={(e) => update("viber", e.target.value)} /></div>
              <div className="space-y-2"><Label>Facebook</Label><Input value={settings.facebook || ""} onChange={(e) => update("facebook", e.target.value)} /></div>
              <div className="space-y-2"><Label>Instagram</Label><Input value={settings.instagram || ""} onChange={(e) => update("instagram", e.target.value)} /></div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Загальні</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label>Назва сайту</Label><Input value={settings.siteName || ""} onChange={(e) => update("siteName", e.target.value)} /></div>
              <div className="space-y-2"><Label>Опис сайту</Label><Input value={settings.siteDescription || ""} onChange={(e) => update("siteDescription", e.target.value)} /></div>
              <div className="space-y-2"><Label>Логотип (URL)</Label><Input value={settings.logo || ""} onChange={(e) => update("logo", e.target.value)} /></div>
            </CardContent>
          </Card>
        </div>
        <Button type="submit" disabled={saving}><Save className="h-4 w-4 mr-2" />{saving ? "Збереження..." : "Зберегти"}</Button>
      </form>
    </div>
  );
}
