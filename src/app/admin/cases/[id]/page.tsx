"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import RichEditor from "@/components/admin/rich-editor";
import { toast } from "sonner";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

interface Category { id: string; name: string; slug: string; }

export default function CaseEditPage() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === "new";

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "", slug: "", categoryId: "", situation: "", actions: "", result: "",
    date: "", image: "", status: "draft",
  });

  useEffect(() => {
    fetch("/api/admin/categories?type=cases").then((r) => r.json()).then(setCategories);
    if (!isNew) {
      fetch(`/api/admin/cases/${params.id}`)
        .then((r) => r.json())
        .then((data) => {
          setForm({
            title: data.title || "", slug: data.slug || "",
            categoryId: data.categoryId || "", situation: data.situation || "",
            actions: data.actions || "", result: data.result || "",
            date: data.date ? data.date.split("T")[0] : "",
            image: data.image || "", status: data.status || "draft",
          });
        })
        .finally(() => setLoading(false));
    }
  }, [isNew, params.id]);

  const generateSlug = (title: string) => {
    const map: Record<string, string> = {
      а: "a", б: "b", в: "v", г: "h", ґ: "g", д: "d", е: "e", є: "ye",
      ж: "zh", з: "z", и: "y", і: "i", ї: "yi", й: "i", к: "k", л: "l",
      м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u",
      ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "shch", ь: "",
      ю: "yu", я: "ya",
    };
    return title.toLowerCase().split("").map((c) => map[c] || c).join("")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const url = isNew ? "/api/admin/cases" : `/api/admin/cases/${params.id}`;
    const method = isNew ? "POST" : "PUT";
    const body = {
      ...form,
      categoryId: form.categoryId || null,
      date: form.date ? new Date(form.date).toISOString() : null,
    };
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (res.ok) {
      toast.success(isNew ? "Кейс створено" : "Кейс оновлено");
      router.push("/admin/cases");
    } else { toast.error("Помилка збереження"); }
    setSaving(false);
  };

  if (loading) return <p>Завантаження...</p>;

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Link href="/admin/cases"><Button variant="ghost" size="sm"><ArrowLeft className="h-4 w-4 mr-1" />Назад</Button></Link>
        <h1 className="text-2xl font-bold">{isNew ? "Новий кейс" : "Редагування кейса"}</h1>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader><CardTitle>Основна інформація</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Назва</Label>
                  <Input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value, slug: generateSlug(e.target.value) }))} required />
                </div>
                <div className="space-y-2">
                  <Label>Slug (URL)</Label>
                  <Input value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} required />
                </div>
                <div className="space-y-2">
                  <Label>Ситуація</Label>
                  <RichEditor content={form.situation} onChange={(html) => setForm((f) => ({ ...f, situation: html }))} />
                </div>
                <div className="space-y-2">
                  <Label>Дії</Label>
                  <RichEditor content={form.actions} onChange={(html) => setForm((f) => ({ ...f, actions: html }))} />
                </div>
                <div className="space-y-2">
                  <Label>Результат</Label>
                  <RichEditor content={form.result} onChange={(html) => setForm((f) => ({ ...f, result: html }))} />
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-6">
            <Card>
              <CardHeader><CardTitle>Публікація</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Статус</Label>
                  <Select value={form.status} onValueChange={(v) => setForm((f) => ({ ...f, status: v ?? "draft" }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Чернетка</SelectItem>
                      <SelectItem value="published">Опубліковано</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Категорія</Label>
                  <Select value={form.categoryId} onValueChange={(v) => setForm((f) => ({ ...f, categoryId: v ?? "" }))}>
                    <SelectTrigger><SelectValue placeholder="Без категорії" /></SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (<SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Дата</Label>
                  <Input type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
                </div>
                <div className="space-y-2">
                  <Label>URL зображення</Label>
                  <Input value={form.image} onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))} />
                </div>
                <Button type="submit" className="w-full" disabled={saving}>
                  <Save className="h-4 w-4 mr-2" />{saving ? "Збереження..." : "Зберегти"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
