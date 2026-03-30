"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Send, CheckCircle } from "lucide-react";

interface LeadFormProps {
  source?: string;
  title?: string;
  className?: string;
}

export default function LeadForm({
  source = "website",
  title = "Залишити заявку",
  className = "",
}: LeadFormProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const body = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      message: formData.get("message"),
      source,
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setSuccess(true);
      } else {
        const data = await res.json();
        setError(data.error || "Помилка. Спробуйте пізніше.");
      }
    } catch {
      setError("Помилка з'єднання");
    }
    setLoading(false);
  };

  if (success) {
    return (
      <div className={`text-center py-8 ${className}`}>
        <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-2">Дякуємо за заявку!</h3>
        <p className="text-gray-600">Ми зв&apos;яжемося з вами протягом 15 хвилин.</p>
      </div>
    );
  }

  return (
    <div className={className}>
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{error}</div>
        )}
        <div className="space-y-2">
          <Label htmlFor="lead-name">Ваше ім&apos;я</Label>
          <Input id="lead-name" name="name" required placeholder="Іван Іванов" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lead-phone">Телефон</Label>
          <Input id="lead-phone" name="phone" type="tel" required placeholder="+380 XX XXX XX XX" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lead-message">Повідомлення</Label>
          <Textarea id="lead-message" name="message" rows={3} placeholder="Опишіть вашу ситуацію..." />
        </div>
        <Button type="submit" className="w-full bg-blue-700 hover:bg-blue-800" disabled={loading}>
          <Send className="h-4 w-4 mr-2" />
          {loading ? "Відправлення..." : "Отримати консультацію"}
        </Button>
        <div className="flex items-center justify-center gap-4 text-xs text-gray-400 mt-2">
          <span className="flex items-center gap-1"><CheckCircle className="h-3 w-3 text-green-500" />Безкоштовно</span>
          <span className="flex items-center gap-1"><CheckCircle className="h-3 w-3 text-green-500" />15 хвилин</span>
        </div>
      </form>
    </div>
  );
}
