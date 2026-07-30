"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { Scale, Clock, FileText, TrendingUp, ArrowRight, MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

// Mock data for the consultation history
const mockConsultations = [
  {
    id: "1",
    question: "Quels sont mes droits en cas de licenciement abusif selon le Code du Travail ?",
    status: "COMPLETED" as const,
    createdAt: "2026-07-28T10:30:00",
    legalRefs: "Art. 35-36, Code du Travail",
  },
  {
    id: "2",
    question: "كيفاش نقدر نسجل شركة في المغرب؟ شنو هي الإجراءات القانونية؟",
    status: "COMPLETED" as const,
    createdAt: "2026-07-27T14:15:00",
    legalRefs: "Loi 5-96, Code de Commerce",
  },
  {
    id: "3",
    question: "Quelle est la procédure de divorce au Maroc selon la Moudawana ?",
    status: "COMPLETED" as const,
    createdAt: "2026-07-25T09:00:00",
    legalRefs: "Art. 78-93, Code de la Famille",
  },
];

const stats = [
  { label: "Consultations", value: "12", icon: MessageSquare, change: "+3 ce mois" },
  { label: "Domaines explorés", value: "4", icon: FileText, change: "Travail, Commerce..." },
  { label: "Temps moyen", value: "8s", icon: Clock, change: "Par consultation" },
];

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-cream-50">
      <DashboardSidebar onLogout={handleLogout} />

      {/* Main Content */}
      <main className="lg:ml-64 p-6 sm:p-8">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between mb-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-gold flex items-center justify-center">
              <Scale className="h-4 w-4 text-navy-900" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-heading font-bold text-navy-900">
              Qanoun<span className="text-gold-500">.ma</span>
            </span>
          </Link>
          <Button variant="outline" size="sm" onClick={handleLogout} className="text-navy-500">
            Déconnexion
          </Button>
        </div>

        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-navy-900">
            Bienvenue{user?.fullName ? `, ${user.fullName}` : ""} 👋
          </h1>
          <p className="text-navy-500 mt-1">
            Voici un résumé de votre activité juridique.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="border-cream-200 hover:border-gold-400/30 hover:shadow-md transition-all">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-navy-500">{stat.label}</p>
                    <p className="text-3xl font-heading font-bold text-navy-900 mt-1">{stat.value}</p>
                    <p className="text-xs text-gold-500 mt-1 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      {stat.change}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center">
                    <stat.icon className="h-5 w-5 text-gold-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* New Consultation CTA */}
        <Card className="mb-8 bg-gradient-hero text-white border-0 overflow-hidden relative shadow-lg shadow-navy-900/10">
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle, rgba(212,168,83,0.5) 1px, transparent 1px)`,
              backgroundSize: '30px 30px',
            }}
          />
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-gold-500/20 rounded-full blur-3xl pointer-events-none" />
          <CardContent className="p-6 sm:p-8 relative z-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <Badge className="bg-gold-500/20 text-gold-300 border-0 mb-3 hover:bg-gold-500/30 transition-colors cursor-default">Nouvelle interface</Badge>
                <h3 className="text-xl sm:text-2xl font-heading font-bold mb-2">
                  Démarrer une consultation IA
                </h3>
                <p className="text-white/70 text-sm max-w-lg">
                  Posez vos questions juridiques en Darija, Arabe ou Français. Notre IA analyse la législation marocaine pour vous répondre instantanément.
                </p>
              </div>
              <Link href="/dashboard/consultation" className="shrink-0">
                <Button className="bg-gold-500 hover:bg-gold-600 text-white border-0 shadow-md transition-all group">
                  <MessageSquare className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                  Démarrer
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Recent Consultations */}
        <Card className="border-cream-200">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="text-lg font-heading font-bold text-navy-900">
              Historique récent
            </CardTitle>
            <Badge variant="secondary" className="bg-cream-200 text-navy-600">
              {mockConsultations.length} consultations
            </Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockConsultations.map((consultation) => (
              <div
                key={consultation.id}
                className="group p-4 rounded-xl border border-cream-200 hover:border-gold-400/30 hover:shadow-sm transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <p className={`text-navy-900 font-medium text-sm truncate ${
                      /[\u0600-\u06FF]/.test(consultation.question) ? "font-arabic text-right" : ""
                    }`}
                      dir={/[\u0600-\u06FF]/.test(consultation.question) ? "rtl" : "ltr"}
                    >
                      {consultation.question}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <Badge className="bg-green-100 text-green-700 border-0 text-xs">
                        Complété
                      </Badge>
                      <span className="text-xs text-navy-400">
                        {consultation.legalRefs}
                      </span>
                      <span className="text-xs text-navy-400">
                        {new Date(consultation.createdAt).toLocaleDateString("fr-FR")}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-navy-300 group-hover:text-gold-500 transition-colors flex-shrink-0 mt-1" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
