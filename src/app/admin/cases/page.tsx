"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface CaseItem {
  id: string;
  title: string;
  slug: string;
  status: string;
  category?: { name: string } | null;
  createdAt: string;
}

export default function AdminCasesPage() {
  const [cases, setCases] = useState<CaseItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/cases")
      .then((r) => r.json())
      .then(setCases)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Видалити кейс?")) return;
    const res = await fetch(`/api/admin/cases/${id}`, { method: "DELETE" });
    if (res.ok) {
      setCases(cases.filter((c) => c.id !== id));
      toast.success("Кейс видалено");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Кейси (Практика)</h1>
          <p className="text-sm text-gray-500 mt-1">Реальні справи: ситуація → ваші дії → результат. Відображаються на сторінці &laquo;Практика&raquo;. Статус &laquo;Опубліковано&raquo; — видно на сайті.</p>
        </div>
        <Link href="/admin/cases/new">
          <Button><Plus className="h-4 w-4 mr-2" />Додати кейс</Button>
        </Link>
      </div>
      <Card>
        <CardHeader><CardTitle>Список кейсів</CardTitle></CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-gray-500">Завантаження...</p>
          ) : cases.length === 0 ? (
            <p className="text-gray-500">Кейсів поки немає</p>
          ) : (
            <div className="space-y-2">
              {cases.map((c) => (
                <div key={c.id} className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <h3 className="font-medium">{c.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      {c.category && <span className="text-xs text-gray-500">{c.category.name}</span>}
                      <Badge variant={c.status === "published" ? "default" : "secondary"}>
                        {c.status === "published" ? "Опубліковано" : "Чернетка"}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/admin/cases/${c.id}`}>
                      <Button variant="outline" size="sm"><Pencil className="h-4 w-4" /></Button>
                    </Link>
                    <Button variant="outline" size="sm" onClick={() => handleDelete(c.id)}>
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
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
