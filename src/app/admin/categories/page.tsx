"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Pencil, Trash2, Check, X } from "lucide-react";
import { toast } from "sonner";

interface Category { id: string; name: string; slug: string; }

function CategoryList({ type, label }: { type: string; label: string }) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editSlug, setEditSlug] = useState("");

  useEffect(() => {
    fetch(`/api/admin/categories?type=${type}`).then((r) => r.json()).then(setCategories).finally(() => setLoading(false));
  }, [type]);

  const generateSlug = (name: string) => {
    const map: Record<string, string> = {
      а: "a", б: "b", в: "v", г: "h", ґ: "g", д: "d", е: "e", є: "ye",
      ж: "zh", з: "z", и: "y", і: "i", ї: "yi", й: "i", к: "k", л: "l",
      м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u",
      ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "shch", ь: "",
      ю: "yu", я: "ya",
    };
    return name.toLowerCase().split("").map((c) => map[c] || c).join("")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  };

  const handleAdd = async () => {
    if (!newName) return;
    const slug = newSlug || generateSlug(newName);
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, name: newName, slug }),
    });
    if (res.ok) {
      const cat = await res.json();
      setCategories([...categories, cat]);
      setNewName(""); setNewSlug("");
      toast.success("Категорію додано");
    }
  };

  const handleUpdate = async (id: string) => {
    const res = await fetch(`/api/admin/categories/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, name: editName, slug: editSlug }),
    });
    if (res.ok) {
      setCategories(categories.map((c) => c.id === id ? { ...c, name: editName, slug: editSlug } : c));
      setEditId(null);
      toast.success("Категорію оновлено");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Видалити категорію?")) return;
    const res = await fetch(`/api/admin/categories/${id}?type=${type}`, { method: "DELETE" });
    if (res.ok) {
      setCategories(categories.filter((c) => c.id !== id));
      toast.success("Категорію видалено");
    }
  };

  if (loading) return <p className="text-gray-500">Завантаження...</p>;

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input placeholder="Назва" value={newName} onChange={(e) => { setNewName(e.target.value); setNewSlug(generateSlug(e.target.value)); }} />
        <Input placeholder="Slug" value={newSlug} onChange={(e) => setNewSlug(e.target.value)} />
        <Button onClick={handleAdd}><Plus className="h-4 w-4 mr-1" />Додати</Button>
      </div>
      <div className="space-y-2">
        {categories.length === 0 ? <p className="text-gray-500">Категорій немає</p> : categories.map((cat) => (
          <div key={cat.id} className="flex items-center justify-between rounded-lg border p-3">
            {editId === cat.id ? (
              <div className="flex gap-2 flex-1">
                <Input value={editName} onChange={(e) => setEditName(e.target.value)} />
                <Input value={editSlug} onChange={(e) => setEditSlug(e.target.value)} />
                <Button size="sm" onClick={() => handleUpdate(cat.id)}><Check className="h-4 w-4" /></Button>
                <Button size="sm" variant="ghost" onClick={() => setEditId(null)}><X className="h-4 w-4" /></Button>
              </div>
            ) : (
              <>
                <div>
                  <span className="font-medium">{cat.name}</span>
                  <span className="text-xs text-gray-500 ml-2">/{cat.slug}</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => { setEditId(cat.id); setEditName(cat.name); setEditSlug(cat.slug); }}><Pencil className="h-4 w-4" /></Button>
                  <Button variant="outline" size="sm" onClick={() => handleDelete(cat.id)}><Trash2 className="h-4 w-4 text-red-500" /></Button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminCategoriesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Категорії</h1>
      <p className="text-sm text-gray-500 mb-6">Групування послуг, кейсів та статей. Спочатку створіть категорії тут, потім обирайте їх при створенні послуги/кейса/статті.</p>
      <Card>
        <CardContent className="pt-6">
          <Tabs defaultValue="services">
            <TabsList>
              <TabsTrigger value="services">Послуги</TabsTrigger>
              <TabsTrigger value="cases">Кейси</TabsTrigger>
              <TabsTrigger value="articles">Статті</TabsTrigger>
            </TabsList>
            <TabsContent value="services"><CategoryList type="services" label="послуг" /></TabsContent>
            <TabsContent value="cases"><CategoryList type="cases" label="кейсів" /></TabsContent>
            <TabsContent value="articles"><CategoryList type="articles" label="статей" /></TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
