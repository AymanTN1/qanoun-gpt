"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section id="cta" className="py-24 bg-gradient-hero relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-gold-500/5 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-navy-600/20 blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-8">
            <Sparkles className="h-4 w-4 text-gold-400" />
            <span className="text-sm font-medium text-gold-300">
              Commencez maintenant — c&apos;est gratuit
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-6 leading-tight">
            Prêt à comprendre{" "}
            <span className="text-gradient-gold">vos droits</span> ?
          </h2>

          <p className="text-lg text-white/50 max-w-xl mx-auto mb-10">
            Rejoignez des milliers de Marocains qui utilisent Qanoun.ma pour accéder au droit simplement et rapidement.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <Button
                size="lg"
                className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold text-base px-10 py-6 shadow-2xl shadow-gold-500/20 hover:shadow-gold-500/30 transition-all duration-300 hover:scale-105"
              >
                Créer mon compte gratuitement
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>

          <p className="mt-6 text-sm text-white/30">
            Aucune carte bancaire requise • Consultation gratuite
          </p>
        </motion.div>
      </div>
    </section>
  );
}
