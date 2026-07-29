"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/landing/Footer";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

const categories = ["Tout", "Général", "Juridique", "Technique", "Facturation"];

const faqData = [
  {
    category: "Général",
    question: "Qu'est-ce que Qanoun.ma ?",
    answer: "Qanoun.ma est une plateforme LegalTech marocaine qui utilise l'intelligence artificielle pour fournir des consultations juridiques automatisées, fiables et sourcées, basées sur le droit marocain. Notre technologie RAG (Retrieval-Augmented Generation) analyse vos questions et les confronte aux textes de loi réels pour vous donner des réponses précises.",
  },
  {
    category: "Général",
    question: "Est-ce que Qanoun.ma remplace un avocat ?",
    answer: "Non, Qanoun.ma est un outil d'information juridique, pas un cabinet d'avocats. Nos réponses sont sourcées et fiables, mais ne constituent pas un avis juridique officiel. Pour les affaires complexes ou les procédures judiciaires, nous recommandons toujours de consulter un avocat qualifié.",
  },
  {
    category: "Général",
    question: "Puis-je poser mes questions en Darija ?",
    questionAr: "واش نقدر نسأل بالدارجة؟",
    answer: "Oui ! Qanoun.ma comprend et répond en Darija (arabe dialectal marocain), en Arabe standard et en Français. Vous pouvez même mélanger les langues dans votre question — notre IA s'adapte.",
  },
  {
    category: "Juridique",
    question: "Quels domaines du droit marocain sont couverts ?",
    answer: "Nous couvrons actuellement : le Code Pénal, le Code du Travail, le Dahir des Obligations et Contrats (D.O.C.), le Code de la Famille (Moudawana), le Code de Commerce, le droit immobilier, et le droit administratif. Notre base de données est constamment enrichie.",
  },
  {
    category: "Juridique",
    question: "Les réponses sont-elles fiables ?",
    answer: "Chaque réponse est accompagnée des références exactes aux articles de loi (numéro d'article, code, date de promulgation). Notre système vérifie systématiquement les sources avant de répondre. Le taux de précision est supérieur à 95% sur nos tests internes.",
  },
  {
    category: "Technique",
    question: "Comment fonctionne la technologie derrière Qanoun.ma ?",
    answer: "Nous utilisons un système RAG (Retrieval-Augmented Generation) multi-agents. Concrètement, quand vous posez une question, notre IA : 1) Recherche les textes de loi pertinents dans notre base vectorielle, 2) Analyse le contexte juridique, 3) Génère une réponse claire avec les références exactes.",
  },
  {
    category: "Technique",
    question: "Mes données sont-elles sécurisées ?",
    answer: "Absolument. Toutes les données sont chiffrées en transit (TLS) et au repos (AES-256). Nous ne partageons jamais vos informations avec des tiers. Votre historique de consultations est privé et accessible uniquement par vous.",
  },
  {
    category: "Facturation",
    question: "Le plan gratuit est-il vraiment gratuit ?",
    answer: "Oui, 100% gratuit avec 3 consultations par mois. Aucune carte bancaire requise pour l'inscription. Vous pouvez passer au plan Pro à tout moment si vous avez besoin de plus de consultations.",
  },
  {
    category: "Facturation",
    question: "Comment puis-je payer au Maroc ?",
    answer: "Nous acceptons les cartes bancaires marocaines (CMI), les cartes internationales (Visa, Mastercard), et les virements bancaires. Le paiement par mobile money (CashPlus, Inwi Money) sera bientôt disponible.",
  },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("Tout");
  const [search, setSearch] = useState("");

  const filtered = faqData.filter((item) => {
    const matchCategory = activeCategory === "Tout" || item.category === activeCategory;
    const matchSearch = !search || item.question.toLowerCase().includes(search.toLowerCase()) || item.answer.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 bg-cream-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block text-gold-500 text-sm font-semibold tracking-widest uppercase mb-4">
              FAQ
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-navy-900 mb-6">
              Questions{" "}
              <span className="text-gradient-gold">fréquentes</span>
            </h1>
            <p className="text-lg text-navy-500 max-w-xl mx-auto">
              Trouvez rapidement les réponses à vos questions sur Qanoun.ma.
            </p>
          </AnimatedSection>

          {/* Search */}
          <AnimatedSection delay={0.1} className="mb-8">
            <div className="relative max-w-lg mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-navy-400" />
              <Input
                type="text"
                placeholder="Rechercher une question..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-12 pl-12 border-cream-300 focus:border-gold-500 focus:ring-gold-500/20 rounded-xl bg-white"
              />
            </div>
          </AnimatedSection>

          {/* Categories */}
          <AnimatedSection delay={0.15} className="mb-10">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-navy-700 text-white shadow-sm"
                      : "bg-white text-navy-500 border border-cream-200 hover:border-gold-400/30 hover:text-gold-600"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Accordion */}
          <AnimatedSection delay={0.2}>
            <Accordion type="single" collapsible className="space-y-3">
              {filtered.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-white rounded-xl border border-cream-200 px-6 overflow-hidden data-[state=open]:border-gold-400/30 data-[state=open]:shadow-md transition-all"
                >
                  <AccordionTrigger className="text-left font-heading font-semibold text-navy-900 hover:text-gold-600 py-5 text-base [&[data-state=open]]:text-gold-600">
                    <div>
                      {item.question}
                      {item.questionAr && (
                        <span className="block text-sm font-arabic text-gold-500/60 mt-1 font-normal" dir="rtl">
                          {item.questionAr}
                        </span>
                      )}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-navy-600 leading-relaxed pb-5">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {filtered.length === 0 && (
              <div className="text-center py-12 text-navy-500">
                <p className="text-lg font-medium mb-2">Aucun résultat trouvé</p>
                <p className="text-sm">Essayez un autre terme de recherche ou une autre catégorie.</p>
              </div>
            )}
          </AnimatedSection>
        </div>
      </main>
      <Footer />
    </>
  );
}
