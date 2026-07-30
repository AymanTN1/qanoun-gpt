"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { Scale, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChatInterface } from "@/components/chat/ChatInterface";

export default function ConsultationPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-cream-50 flex flex-col md:flex-row overflow-hidden">
      <DashboardSidebar onLogout={handleLogout} />

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 flex flex-col h-screen max-h-screen">
        {/* Header */}
        <div className="flex-shrink-0 p-4 sm:p-6 border-b border-cream-200 bg-white/50 backdrop-blur-md flex items-center justify-between z-20">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon" className="h-9 w-9 text-navy-400 hover:text-navy-900 rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex w-10 h-10 rounded-xl bg-gradient-gold items-center justify-center shadow-sm">
                <Scale className="h-5 w-5 text-navy-900" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-heading font-bold text-navy-900 leading-tight">
                  Nouvelle Consultation
                </h1>
                <p className="text-xs text-navy-400 hidden sm:block">
                  Assistant juridique propulsé par l'IA
                </p>
              </div>
            </div>
          </div>
          
          <div className="lg:hidden">
            <Button variant="outline" size="sm" onClick={handleLogout} className="text-navy-500">
              Déconnexion
            </Button>
          </div>
        </div>

        {/* Chat Area (Fills remaining height) */}
        <div className="flex-1 p-4 sm:p-6 overflow-hidden">
          <ChatInterface />
        </div>
      </main>
    </div>
  );
}
