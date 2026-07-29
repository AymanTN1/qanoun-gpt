"use client";

import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { MessageSquare, Brain, FileText, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Posez votre question",
    titleAr: "طرح سؤالك",
    description: "Décrivez votre situation juridique en Darija, Arabe ou Français. Soyez aussi précis que possible.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
  },
  {
    number: "02",
    icon: Brain,
    title: "L'IA analyse votre cas",
    titleAr: "الذكاء الاصطناعي كيحلل",
    description: "Notre moteur RAG multi-agents recherche les textes de loi pertinents dans notre base de données juridique complète.",
    color: "text-gold-500",
    bg: "bg-gold-500/10",
    borderColor: "border-gold-500/20",
  },
  {
    number: "03",
    icon: FileText,
    title: "Recevez une réponse sourcée",
    titleAr: "تلقى جواب مع المصادر",
    description: "Obtenez une réponse claire avec les articles de loi exacts, les références légales, et des explications compréhensibles.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-navy-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(212,168,83,0.5) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-20">
          <span className="inline-block text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Comment ça marche
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Trois étapes{" "}
            <span className="text-gradient-gold">simples</span>
          </h2>
          <p className="text-lg text-white/50 max-w-xl mx-auto">
            Pas besoin d&apos;être juriste. Notre IA rend le droit accessible à tous.
          </p>
        </AnimatedSection>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connection line (desktop) */}
          <div className="hidden md:block absolute top-24 left-[20%] right-[20%] h-[2px] bg-gradient-to-r from-blue-500/20 via-gold-500/30 to-emerald-500/20" />

          {steps.map((step, index) => (
            <AnimatedSection key={step.number} delay={index * 0.15}>
              <div className="relative flex flex-col items-center text-center">
                {/* Step Number + Icon */}
                <div className={`relative w-20 h-20 rounded-2xl ${step.bg} border ${step.borderColor} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                  <step.icon className={`h-8 w-8 ${step.color}`} />
                  <span className={`absolute -top-3 -right-3 w-8 h-8 rounded-full bg-navy-800 border-2 ${step.borderColor} flex items-center justify-center text-xs font-bold ${step.color}`}>
                    {step.number}
                  </span>
                </div>

                {/* Arrow (mobile only) */}
                {index < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-2">
                    <ArrowRight className="h-5 w-5 text-gold-500/30 rotate-90" />
                  </div>
                )}

                {/* Content */}
                <h3 className="text-xl font-heading font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm font-arabic text-gold-400/60 mb-3" dir="rtl">
                  {step.titleAr}
                </p>
                <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
