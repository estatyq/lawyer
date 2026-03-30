"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface PageItem { id: string; title: string; slug: string; status: string; }

export default function AdminPagesPage() {
  const [pages, setPages] = useState<PageItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/pages").then((r) => r.json()).then(setPages).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Видалити сторінку?")) return;
    const res = await fetch(`/api/admin/pages/${id}`, { method: "DELETE" });
    if (res.ok) { setPages(pages.filter((p) => p.id !== id)); toast.success("Сторінку видалено"); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Сторінки</h1>
          <p className="text-sm text-gray-500 mt-1">Довільні сторінки з текстом (наприклад &laquo;Політика конфіденційності&raquo;, &laquo;Умови надання послуг&raquo;). Це НЕ пункти меню — меню керується окремо в розділі &laquo;Меню&raquo;.</p>
        </div>
        <Link href="/admin/pages/new"><Button><Plus className="h-4 w-4 mr-2" />Додати сторінку</Button></Link>
      </div>
      <Card>
        <CardHeader><CardTitle>Список сторінок</CardTitle></CardHeader>
        <CardContent>
          {loading ? <p className="text-gray-500">Завантаження...</p> : pages.length === 0 ? <p className="text-gray-500">Сторінок поки немає</p> : (
            <div className="space-y-2">
              {pages.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <h3 className="font-medium">{p.title}</h3>
                    <p className="text-xs text-gray-500">/{p.slug}</p>
                    <Badge variant={p.status === "published" ? "default" : "secondary"} className="mt-1">
                      {p.status === "published" ? "Опубліковано" : "Чернетка"}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/admin/pages/${p.id}`}><Button variant="outline" size="sm"><Pencil className="h-4 w-4" /></Button></Link>
                    <Button variant="outline" size="sm" onClick={() => handleDelete(p.id)}><Trash2 className="h-4 w-4 text-red-500" /></Button>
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
