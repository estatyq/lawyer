"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2, GripVertical, Pencil, Check, X } from "lucide-react";
import { toast } from "sonner";

interface MenuItem {
  id: string;
  label: string;
  url: string;
  order: number;
  parentId: string | null;
  children?: MenuItem[];
}

export default function AdminMenuPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [newLabel, setNewLabel] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [editLabel, setEditLabel] = useState("");
  const [editUrl, setEditUrl] = useState("");

  useEffect(() => {
    fetch("/api/admin/menu").then((r) => r.json()).then(setItems).finally(() => setLoading(false));
  }, []);

  const handleAdd = async () => {
    if (!newLabel || !newUrl) return;
    const res = await fetch("/api/admin/menu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ label: newLabel, url: newUrl, order: items.length }),
    });
    if (res.ok) {
      const item = await res.json();
      setItems([...items, item]);
      setNewLabel(""); setNewUrl("");
      toast.success("Пункт меню додано");
    }
  };

  const handleUpdate = async (id: string) => {
    const res = await fetch(`/api/admin/menu/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ label: editLabel, url: editUrl }),
    });
    if (res.ok) {
      setItems(items.map((i) => i.id === id ? { ...i, label: editLabel, url: editUrl } : i));
      setEditId(null);
      toast.success("Пункт оновлено");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Видалити пункт меню?")) return;
    const res = await fetch(`/api/admin/menu/${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems(items.filter((i) => i.id !== id));
      toast.success("Пункт видалено");
    }
  };

  const moveItem = async (index: number, direction: -1 | 1) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= items.length) return;
    const newItems = [...items];
    [newItems[index], newItems[newIndex]] = [newItems[newIndex], newItems[index]];
    newItems.forEach((item, i) => { item.order = i; });
    setItems(newItems);
    await fetch("/api/admin/menu", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItems.map((i) => ({ id: i.id, order: i.order, parentId: i.parentId }))),
    });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Управління меню</h1>
      <p className="text-sm text-gray-500 mb-6">Пункти навігації у шапці сайту. <strong>Назва</strong> — текст посилання, <strong>URL</strong> — куди веде (наприклад <code>/services</code>, <code>/about</code>, <code>/contacts</code>). Порядок змінюється стрілками ▲▼.</p>
      <Card>
        <CardHeader><CardTitle>Пункти меню</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input placeholder="Назва" value={newLabel} onChange={(e) => setNewLabel(e.target.value)} />
            <Input placeholder="URL (наприклад /services)" value={newUrl} onChange={(e) => setNewUrl(e.target.value)} />
            <Button onClick={handleAdd}><Plus className="h-4 w-4 mr-1" />Додати</Button>
          </div>
          {loading ? <p className="text-gray-500">Завантаження...</p> : (
            <div className="space-y-2">
              {items.map((item, index) => (
                <div key={item.id} className="flex items-center gap-2 rounded-lg border p-3">
                  <div className="flex flex-col">
                    <button onClick={() => moveItem(index, -1)} className="text-gray-400 hover:text-gray-600 text-xs">▲</button>
                    <GripVertical className="h-4 w-4 text-gray-400" />
                    <button onClick={() => moveItem(index, 1)} className="text-gray-400 hover:text-gray-600 text-xs">▼</button>
                  </div>
                  {editId === item.id ? (
                    <div className="flex gap-2 flex-1">
                      <Input value={editLabel} onChange={(e) => setEditLabel(e.target.value)} />
                      <Input value={editUrl} onChange={(e) => setEditUrl(e.target.value)} />
                      <Button size="sm" onClick={() => handleUpdate(item.id)}><Check className="h-4 w-4" /></Button>
                      <Button size="sm" variant="ghost" onClick={() => setEditId(null)}><X className="h-4 w-4" /></Button>
                    </div>
                  ) : (
                    <>
                      <div className="flex-1">
                        <span className="font-medium">{item.label}</span>
                        <span className="text-xs text-gray-500 ml-2">{item.url}</span>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => { setEditId(item.id); setEditLabel(item.label); setEditUrl(item.url); }}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete(item.id)}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
