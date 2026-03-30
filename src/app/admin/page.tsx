import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Scale, BookOpen, MessageSquare } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [servicesCount, casesCount, articlesCount, leadsCount, newLeadsCount] =
    await Promise.all([
      safeQuery(() => prisma.service.count(), 0),
      safeQuery(() => prisma.case.count(), 0),
      safeQuery(() => prisma.article.count(), 0),
      safeQuery(() => prisma.leadRequest.count(), 0),
      safeQuery(() => prisma.leadRequest.count({ where: { status: "new" } }), 0),
    ]);

  const recentLeads = await safeQuery(() => prisma.leadRequest.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  }), []);

  const stats = [
    {
      title: "Послуги",
      value: servicesCount,
      icon: Briefcase,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Кейси",
      value: casesCount,
      icon: Scale,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Статті",
      value: articlesCount,
      icon: BookOpen,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      title: "Заявки",
      value: leadsCount,
      icon: MessageSquare,
      color: "text-orange-600",
      bg: "bg-orange-50",
      extra: newLeadsCount > 0 ? `${newLeadsCount} нових` : undefined,
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Дашборд</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">
                {stat.title}
              </CardTitle>
              <div className={`rounded-lg p-2 ${stat.bg}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
              {stat.extra && (
                <p className="text-xs text-orange-600 mt-1">{stat.extra}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Останні заявки</CardTitle>
        </CardHeader>
        <CardContent>
          {recentLeads.length === 0 ? (
            <p className="text-gray-500 text-sm">Заявок поки немає</p>
          ) : (
            <div className="space-y-3">
              {recentLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="font-medium">{lead.name}</p>
                    <p className="text-sm text-gray-500">{lead.phone}</p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-block rounded-full px-2 py-1 text-xs font-medium ${
                        lead.status === "new"
                          ? "bg-orange-100 text-orange-700"
                          : lead.status === "processing"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {lead.status === "new"
                        ? "Нова"
                        : lead.status === "processing"
                        ? "В обробці"
                        : "Оброблена"}
                    </span>
                    <p className="text-xs text-gray-400 mt-1">
                      {lead.createdAt.toLocaleDateString("uk-UA")}
                    </p>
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
