"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface Article {
  id: string;
  title: string;
  status: string;
  category?: { name: string } | null;
  createdAt: string;
}

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/articles").then((r) => r.json()).then(setArticles).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Видалити статтю?")) return;
    const res = await fetch(`/api/admin/articles/${id}`, { method: "DELETE" });
    if (res.ok) { setArticles(articles.filter((a) => a.id !== id)); toast.success("Статтю видалено"); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Статті</h1>
          <p className="text-sm text-gray-500 mt-1">Блог-статті для SEO та клієнтів. Відображаються на сторінці &laquo;Блог&raquo;. Статус &laquo;Опубліковано&raquo; — видно на сайті.</p>
        </div>
        <Link href="/admin/articles/new"><Button><Plus className="h-4 w-4 mr-2" />Додати статтю</Button></Link>
      </div>
      <Card>
        <CardHeader><CardTitle>Список статей</CardTitle></CardHeader>
        <CardContent>
          {loading ? <p className="text-gray-500">Завантаження...</p> : articles.length === 0 ? <p className="text-gray-500">Статей поки немає</p> : (
            <div className="space-y-2">
              {articles.map((a) => (
                <div key={a.id} className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <h3 className="font-medium">{a.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      {a.category && <span className="text-xs text-gray-500">{a.category.name}</span>}
                      <Badge variant={a.status === "published" ? "default" : "secondary"}>{a.status === "published" ? "Опубліковано" : "Чернетка"}</Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/admin/articles/${a.id}`}><Button variant="outline" size="sm"><Pencil className="h-4 w-4" /></Button></Link>
                    <Button variant="outline" size="sm" onClick={() => handleDelete(a.id)}><Trash2 className="h-4 w-4 text-red-500" /></Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
