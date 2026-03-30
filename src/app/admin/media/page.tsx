"use client";

import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Trash2, Copy } from "lucide-react";
import { toast } from "sonner";

interface MediaItem {
  id: string;
  filename: string;
  url: string;
  mimeType: string | null;
  size: number | null;
  createdAt: string;
}

export default function AdminMediaPage() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/admin/media").then((r) => r.json()).then(setMedia).finally(() => setLoading(false));
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    if (res.ok) {
      const item = await res.json();
      setMedia([item, ...media]);
      toast.success("Файл завантажено");
    } else {
      toast.error("Помилка завантаження");
    }
    setUploading(false);
    if (fileRef.current) fileRef.current.value = "";
  };

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    toast.success("URL скопійовано");
  };

  const formatSize = (bytes: number | null) => {
    if (!bytes) return "—";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Медіа-бібліотека</h1>
          <p className="text-sm text-gray-500 mt-1">Завантажуйте зображення, потім скопіюйте URL (іконка 📋 при наведенні) і вставте його в поле &laquo;URL зображення&raquo; при редагуванні послуги, кейса або статті.</p>
        </div>
        <div>
          <input ref={fileRef} type="file" className="hidden" onChange={handleUpload} accept="image/*,.pdf,.doc,.docx" />
          <Button onClick={() => fileRef.current?.click()} disabled={uploading}>
            <Upload className="h-4 w-4 mr-2" />{uploading ? "Завантаження..." : "Завантажити файл"}
          </Button>
        </div>
      </div>
      <Card>
        <CardHeader><CardTitle>Файли</CardTitle></CardHeader>
        <CardContent>
          {loading ? <p className="text-gray-500">Завантаження...</p> : media.length === 0 ? <p className="text-gray-500">Файлів немає</p> : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {media.map((item) => (
                <div key={item.id} className="group relative rounded-lg border overflow-hidden">
                  {item.mimeType?.startsWith("image/") ? (
                    <img src={item.url} alt={item.filename} className="w-full h-32 object-cover" />
                  ) : (
                    <div className="w-full h-32 flex items-center justify-center bg-gray-100 text-xs text-gray-500">{item.mimeType || "file"}</div>
                  )}
                  <div className="p-2">
                    <p className="text-xs font-medium truncate">{item.filename}</p>
                    <p className="text-xs text-gray-400">{formatSize(item.size)}</p>
                  </div>
                  <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 flex gap-1 transition-opacity">
                    <Button size="sm" variant="secondary" className="h-7 w-7 p-0" onClick={() => copyUrl(item.url)}>
                      <Copy className="h-3 w-3" />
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
