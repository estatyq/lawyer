"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface Service {
  id: string;
  title: string;
  slug: string;
  status: string;
  order: number;
  category?: { name: string } | null;
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/services")
      .then((r) => r.json())
      .then(setServices)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Видалити послугу?")) return;
    const res = await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
    if (res.ok) {
      setServices(services.filter((s) => s.id !== id));
      toast.success("Послугу видалено");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Послуги</h1>
          <p className="text-sm text-gray-500 mt-1">Юридичні послуги з цінами. Відображаються на сторінках &laquo;Послуги&raquo; та &laquo;Ціни&raquo;. Щоб послуга з&apos;явилась на сайті — змініть статус на &laquo;Опубліковано&raquo;.</p>
        </div>
        <Link href="/admin/services/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Додати послугу
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Список послуг</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-gray-500">Завантаження...</p>
          ) : services.length === 0 ? (
            <p className="text-gray-500">Послуг поки немає</p>
          ) : (
            <div className="space-y-2">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div>
                    <h3 className="font-medium">{service.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      {service.category && (
                        <span className="text-xs text-gray-500">
                          {service.category.name}
                        </span>
                      )}
                      <Badge
                        variant={
                          service.status === "published"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {service.status === "published"
                          ? "Опубліковано"
                          : "Чернетка"}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/admin/services/${service.id}`}>
                      <Button variant="outline" size="sm">
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(service.id)}
                    >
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
