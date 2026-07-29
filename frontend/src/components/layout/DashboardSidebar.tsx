"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Scale, LayoutDashboard, History, User, LogOut, MessageSquare, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const sidebarLinks = [
  { href: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/dashboard/consultations", label: "Mes Consultations", icon: History },
  { href: "/dashboard/profile", label: "Mon Profil", icon: User },
];

interface DashboardSidebarProps {
  onLogout?: () => void;
}

export function DashboardSidebar({ onLogout }: DashboardSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-navy-900 border-r border-navy-700 flex flex-col z-40 hidden lg:flex">
      {/* Logo */}
      <div className="p-6 border-b border-navy-700">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-gold flex items-center justify-center">
            <Scale className="h-4 w-4 text-navy-900" strokeWidth={2.5} />
          </div>
          <span className="text-lg font-heading font-bold text-white">
            Qanoun<span className="text-gold-500">.ma</span>
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "bg-gold-500/10 text-gold-400 border border-gold-500/20"
                  : "text-white/60 hover:text-white hover:bg-navy-800"
              }`}
            >
              <link.icon className="h-5 w-5" />
              {link.label}
              {isActive && <ChevronRight className="h-4 w-4 ml-auto" />}
            </Link>
          );
        })}

        {/* Future: New Consultation CTA */}
        <div className="pt-4">
          <Button
            disabled
            className="w-full bg-gold-500/20 text-gold-400 border border-gold-500/20 hover:bg-gold-500/30 font-medium opacity-60 cursor-not-allowed"
          >
            <MessageSquare className="h-4 w-4 mr-2" />
            Nouvelle Consultation
          </Button>
          <p className="text-[11px] text-white/30 text-center mt-2">Bientôt disponible</p>
        </div>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-navy-700">
        <Button
          variant="ghost"
          onClick={onLogout}
          className="w-full text-white/50 hover:text-white hover:bg-navy-800 justify-start"
        >
          <LogOut className="h-4 w-4 mr-3" />
          Déconnexion
        </Button>
      </div>
    </aside>
  );
}
