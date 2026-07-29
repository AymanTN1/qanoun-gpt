"use client";

import { useState } from "react";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/landing/Footer";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import Link from "next/link";

const plans = [
  {
    name: "Gratuit",
    nameAr: "مجاني",
    price: { monthly: 0, yearly: 0 },
    description: "Pour découvrir la plateforme",
    features: [
      "3 consultations / mois",
      "Réponses sourcées",
      "Français uniquement",
      "Historique 30 jours",
    ],
    cta: "Commencer gratuitement",
    highlighted: false,
  },
  {
    name: "Pro",
    nameAr: "بريميوم",
    price: { monthly: 99, yearly: 79 },
    description: "Pour les particuliers et petites entreprises",
    features: [
      "Consultations illimitées",
      "Darija + Arabe + Français",
      "Historique complet",
      "Export PDF",
      "Réponses approfondies",
      "Support prioritaire",
    ],
    cta: "Démarrer l'essai Pro",
    highlighted: true,
    badge: "Populaire",
  },
  {
    name: "Enterprise",
    nameAr: "للمؤسسات",
    price: { monthly: -1, yearly: -1 },
    description: "Pour les cabinets d'avocats et entreprises",
    features: [
      "Tout dans Pro",
      "API d'intégration",
      "Multi-utilisateurs",
      "Dashboard analytique",
      "SLA personnalisé",
      "Account manager dédié",
    ],
    cta: "Contactez-nous",
    highlighted: false,
  },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 bg-cream-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-gold-500 text-sm font-semibold tracking-widest uppercase mb-4">
              Tarification
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-navy-900 mb-6">
              Choisissez votre{" "}
              <span className="text-gradient-gold">plan</span>
            </h1>
            <p className="text-lg text-navy-500 max-w-xl mx-auto mb-8">
              Accédez au droit marocain à un prix accessible. Commencez gratuitement.
            </p>

            {/* Toggle */}
            <div className="inline-flex items-center gap-3 bg-white rounded-full p-1.5 border border-cream-200">
              <button
                onClick={() => setYearly(false)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${!yearly ? "bg-navy-700 text-white shadow-sm" : "text-navy-500 hover:text-navy-700"}`}
              >
                Mensuel
              </button>
              <button
                onClick={() => setYearly(true)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${yearly ? "bg-navy-700 text-white shadow-sm" : "text-navy-500 hover:text-navy-700"}`}
              >
                Annuel
                <Badge className="bg-gold-500/20 text-gold-600 text-xs border-0">-20%</Badge>
              </button>
            </div>
          </AnimatedSection>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <AnimatedSection key={plan.name} delay={index * 0.1}>
                <div className={`relative rounded-2xl p-7 h-full flex flex-col ${
                  plan.highlighted
                    ? "bg-navy-900 text-white border-2 border-gold-500/30 shadow-2xl shadow-gold-500/10"
                    : "bg-white border border-cream-200 hover:border-gold-400/30 hover:shadow-lg transition-all"
                }`}>
                  {plan.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-gold-500 text-navy-900 font-semibold px-4 py-1">
                        <Sparkles className="h-3 w-3 mr-1" />
                        {plan.badge}
                      </Badge>
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className={`text-xl font-heading font-bold ${plan.highlighted ? "text-white" : "text-navy-900"}`}>
                      {plan.name}
                    </h3>
                    <span className={`text-xs font-arabic ${plan.highlighted ? "text-gold-400" : "text-gold-500"}`}>
                      {plan.nameAr}
                    </span>
                    <p className={`text-sm mt-1 ${plan.highlighted ? "text-white/50" : "text-navy-500"}`}>
                      {plan.description}
                    </p>
                  </div>

                  <div className="mb-6">
                    {plan.price.monthly === -1 ? (
                      <span className={`text-3xl font-heading font-bold ${plan.highlighted ? "text-white" : "text-navy-900"}`}>
                        Sur devis
                      </span>
                    ) : (
                      <>
                        <span className={`text-4xl font-heading font-bold ${plan.highlighted ? "text-white" : "text-navy-900"}`}>
                          {yearly ? plan.price.yearly : plan.price.monthly}
                        </span>
                        {plan.price.monthly > 0 && (
                          <span className={`text-sm ml-1 ${plan.highlighted ? "text-white/50" : "text-navy-500"}`}>
                            MAD / mois
                          </span>
                        )}
                      </>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          plan.highlighted ? "bg-gold-500/20" : "bg-gold-500/10"
                        }`}>
                          <Check className={`h-3 w-3 ${plan.highlighted ? "text-gold-400" : "text-gold-600"}`} />
                        </div>
                        <span className={`text-sm ${plan.highlighted ? "text-white/70" : "text-navy-600"}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link href={plan.price.monthly === -1 ? "/contact" : "/register"}>
                    <Button
                      className={`w-full h-12 font-semibold ${
                        plan.highlighted
                          ? "bg-gold-500 hover:bg-gold-600 text-navy-900"
                          : "bg-navy-700 hover:bg-navy-800 text-white"
                      }`}
                    >
                      {plan.cta}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
