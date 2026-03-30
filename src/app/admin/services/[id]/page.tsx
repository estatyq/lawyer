"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import RichEditor from "@/components/admin/rich-editor";
import { toast } from "sonner";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

interface Category {
  id: string;
  name: string;
  slug: string;
}

export default function ServiceEditPage() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === "new";

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    categoryId: "",
    shortDescription: "",
    content: "",
    image: "",
    price: "",
    seoTitle: "",
    seoDescription: "",
    status: "draft",
    order: 0,
  });

  useEffect(() => {
    fetch("/api/admin/categories?type=services")
      .then((r) => r.json())
      .then(setCategories);

    if (!isNew) {
      fetch(`/api/admin/services/${params.id}`)
        .then((r) => r.json())
        .then((data) => {
          setForm({
            title: data.title || "",
            slug: data.slug || "",
            categoryId: data.categoryId || "",
            shortDescription: data.shortDescription || "",
            content: data.content || "",
            image: data.image || "",
            price: data.price || "",
            seoTitle: data.seoTitle || "",
            seoDescription: data.seoDescription || "",
            status: data.status || "draft",
            order: data.order || 0,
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
    return title
      .toLowerCase()
      .split("")
      .map((c) => map[c] || c)
      .join("")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  };

  const handleTitleChange = (title: string) => {
    setForm((f) => ({ ...f, title, slug: generateSlug(title) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const url = isNew
      ? "/api/admin/services"
      : `/api/admin/services/${params.id}`;
    const method = isNew ? "POST" : "PUT";

    const body = {
      ...form,
      categoryId: form.categoryId || null,
      order: Number(form.order),
    };

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      toast.success(isNew ? "Послугу створено" : "Послугу оновлено");
      router.push("/admin/services");
    } else {
      toast.error("Помилка збереження");
    }
    setSaving(false);
  };

  if (loading) return <p>Завантаження...</p>;

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Link href="/admin/services">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Назад
          </Button>
        </Link>
        <h1 className="text-2xl font-bold">
          {isNew ? "Нова послуга" : "Редагування послуги"}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Основна інформація</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Назва</Label>
                  <Input
                    value={form.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Slug (URL)</Label>
                  <Input
                    value={form.slug}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, slug: e.target.value }))
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Короткий опис</Label>
                  <Textarea
                    value={form.shortDescription}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        shortDescription: e.target.value,
                      }))
                    }
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Повний опис</Label>
                  <RichEditor
                    content={form.content}
                    onChange={(html) =>
                      setForm((f) => ({ ...f, content: html }))
                    }
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>SEO</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>SEO Заголовок</Label>
                  <Input
                    value={form.seoTitle}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, seoTitle: e.target.value }))
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>SEO Опис</Label>
                  <Textarea
                    value={form.seoDescription}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        seoDescription: e.target.value,
                      }))
                    }
                    rows={2}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Публікація</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Статус</Label>
                  <Select
                    value={form.status}
                    onValueChange={(v) =>
                      setForm((f) => ({ ...f, status: v ?? "draft" }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Чернетка</SelectItem>
                      <SelectItem value="published">Опубліковано</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Категорія</Label>
                  <Select
                    value={form.categoryId}
                    onValueChange={(v) =>
                      setForm((f) => ({ ...f, categoryId: v ?? "" }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Без категорії" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Порядок</Label>
                  <Input
                    type="number"
                    value={form.order}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        order: parseInt(e.target.value) || 0,
                      }))
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Ціна</Label>
                  <Input
                    value={form.price}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, price: e.target.value }))
                    }
                    placeholder="від 5000 грн"
                  />
                </div>
                <div className="space-y-2">
                  <Label>URL зображення</Label>
                  <Input
                    value={form.image}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, image: e.target.value }))
                    }
                    placeholder="/uploads/image.jpg"
                  />
                </div>
                <Button type="submit" className="w-full" disabled={saving}>
                  <Save className="h-4 w-4 mr-2" />
                  {saving ? "Збереження..." : "Зберегти"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
