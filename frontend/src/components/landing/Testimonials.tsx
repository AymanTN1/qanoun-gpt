"use client";

import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Karim Benani",
    role: "Entrepreneur, Casablanca",
    content: "Qanoun.ma m'a permis de comprendre mes droits en tant qu'employeur en quelques minutes. Les références aux articles du Code du Travail sont précises et fiables.",
    rating: 5,
  },
  {
    name: "Fatima Zahra El Idrissi",
    role: "Étudiante en Droit, Rabat",
    content: "Un outil incroyable pour mes recherches juridiques. Le fait de pouvoir poser des questions en Darija et recevoir des réponses sourcées est un vrai game-changer.",
    rating: 5,
  },
  {
    name: "Youssef Amrani",
    role: "Commerçant, Marrakech",
    content: "كنت محتاج نفهم حقوقي فالتجارة. Qanoun.ma عطاني أجوبة واضحة مع المواد القانونية بالضبط. شكراً!",
    rating: 5,
    isArabic: true,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block text-gold-500 text-sm font-semibold tracking-widest uppercase mb-4">
            Témoignages
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-navy-900 mb-6">
            Ils font confiance à{" "}
            <span className="text-gradient-gold">Qanoun.ma</span>
          </h2>
          <p className="text-lg text-navy-500 max-w-xl mx-auto">
            Découvrez comment notre plateforme transforme l&apos;accès au droit au Maroc.
          </p>
        </AnimatedSection>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={testimonial.name} delay={index * 0.1}>
              <div className="bg-white rounded-2xl p-7 border border-cream-200 hover:border-gold-400/30 hover:shadow-lg transition-all duration-500 h-full flex flex-col">
                {/* Quote Icon */}
                <Quote className="h-8 w-8 text-gold-300 mb-4" />

                {/* Content */}
                <p className={`text-navy-700 leading-relaxed flex-1 mb-6 ${testimonial.isArabic ? "font-arabic text-right" : ""}`}
                   dir={testimonial.isArabic ? "rtl" : "ltr"}>
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-gold-500 fill-gold-500" />
                  ))}
                </div>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-navy-700 to-navy-900 flex items-center justify-center text-white font-bold text-sm">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-navy-900 text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-navy-500 text-xs">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
