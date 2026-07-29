"use client";

import { BookOpen, MessageCircle, FileCheck, Shield, Zap, Globe } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const features = [
  {
    icon: BookOpen,
    title: "Sources Juridiques Réelles",
    description: "Chaque réponse est sourcée avec les articles exacts du droit marocain. Code Pénal, Code du Travail, D.O.C., et plus encore.",
    accent: "from-blue-500/10 to-navy-700/10",
    iconBg: "bg-blue-500/10 text-blue-400",
  },
  {
    icon: MessageCircle,
    title: "Disponible en Darija",
    titleAr: "متوفر بالدارجة",
    description: "Posez vos questions en Darija, en Arabe ou en Français. Notre IA comprend et répond dans votre langue préférée.",
    accent: "from-gold-500/10 to-gold-300/10",
    iconBg: "bg-gold-500/10 text-gold-500",
  },
  {
    icon: Zap,
    title: "Réponse Instantanée",
    description: "Obtenez une consultation juridique en quelques secondes, 24h/24 et 7j/7. Plus besoin d'attendre un rendez-vous.",
    accent: "from-amber-500/10 to-orange-500/10",
    iconBg: "bg-amber-500/10 text-amber-500",
  },
  {
    icon: Shield,
    title: "Confidentialité Totale",
    description: "Vos données et consultations sont chiffrées et protégées. Aucune information n'est partagée avec des tiers.",
    accent: "from-emerald-500/10 to-green-500/10",
    iconBg: "bg-emerald-500/10 text-emerald-500",
  },
  {
    icon: FileCheck,
    title: "Historique Complet",
    description: "Retrouvez toutes vos consultations dans votre espace personnel. Exportez vos réponses en PDF.",
    accent: "from-purple-500/10 to-indigo-500/10",
    iconBg: "bg-purple-500/10 text-purple-400",
  },
  {
    icon: Globe,
    title: "Multi-Domaines Juridiques",
    description: "Droit pénal, travail, famille, commerce, immobilier… Une couverture complète du droit marocain.",
    accent: "from-cyan-500/10 to-teal-500/10",
    iconBg: "bg-cyan-500/10 text-cyan-500",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block text-gold-500 text-sm font-semibold tracking-widest uppercase mb-4">
            Pourquoi Qanoun.ma
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-navy-900 mb-6">
            La justice à portée de{" "}
            <span className="text-gradient-gold">tous</span>
          </h2>
          <p className="text-lg text-navy-500 max-w-2xl mx-auto">
            Une plateforme conçue pour démocratiser l&apos;accès au droit marocain grâce à l&apos;intelligence artificielle.
          </p>
        </AnimatedSection>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <AnimatedSection key={feature.title} delay={index * 0.1}>
              <div className="group relative bg-white rounded-2xl p-7 border border-cream-200 hover:border-gold-400/40 hover:shadow-xl hover:shadow-gold-500/5 transition-all duration-500 h-full">
                {/* Gradient accent on hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${feature.iconBg} mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="h-6 w-6" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-heading font-bold text-navy-900 mb-2">
                    {feature.title}
                  </h3>
                  {feature.titleAr && (
                    <p className="text-sm font-arabic text-gold-500 mb-2" dir="rtl">
                      {feature.titleAr}
                    </p>
                  )}

                  {/* Description */}
                  <p className="text-navy-500 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
