"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface Lead {
  id: string;
  name: string;
  phone: string;
  message: string | null;
  status: string;
  source: string | null;
  createdAt: string;
}

const statusLabels: Record<string, string> = {
  new: "Нова",
  processing: "В обробці",
  done: "Оброблена",
};

const statusColors: Record<string, string> = {
  new: "bg-orange-100 text-orange-700",
  processing: "bg-blue-100 text-blue-700",
  done: "bg-green-100 text-green-700",
};

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/leads").then((r) => r.json()).then(setLeads).finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/admin/leads/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setLeads(leads.map((l) => (l.id === id ? { ...l, status } : l)));
      toast.success("Статус оновлено");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Заявки</h1>
      <p className="text-sm text-gray-500 mb-6">Заявки від клієнтів з форм на сайті. Змінюйте статус: Нова → В обробці → Оброблена. Також приходять у Telegram (якщо налаштовано).</p>
      <Card>
        <CardHeader><CardTitle>Список заявок</CardTitle></CardHeader>
        <CardContent>
          {loading ? <p className="text-gray-500">Завантаження...</p> : leads.length === 0 ? <p className="text-gray-500">Заявок поки немає</p> : (
            <div className="space-y-3">
              {leads.map((lead) => (
                <div key={lead.id} className="rounded-lg border p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium">{lead.name}</h3>
                      <p className="text-sm text-blue-600">{lead.phone}</p>
                      {lead.message && <p className="text-sm text-gray-600 mt-1">{lead.message}</p>}
                      <p className="text-xs text-gray-400 mt-2">
                        {new Date(lead.createdAt).toLocaleString("uk-UA")}
                        {lead.source && ` · ${lead.source}`}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={statusColors[lead.status]}>{statusLabels[lead.status]}</Badge>
                      <Select value={lead.status} onValueChange={(v) => updateStatus(lead.id, v ?? "new")}>
                        <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new">Нова</SelectItem>
                          <SelectItem value="processing">В обробці</SelectItem>
                          <SelectItem value="done">Оброблена</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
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
