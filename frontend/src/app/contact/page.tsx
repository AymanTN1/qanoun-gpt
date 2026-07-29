"use client";

import { useState } from "react";
import { Send, MapPin, Mail, Phone, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/landing/Footer";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

export default function ContactPage() {
  const [form, setForm] = useState({ fullName: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  // Honeypot field for anti-spam
  const [honeypot, setHoneypot] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Bot detected

    setError("");
    setLoading(true);

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";
      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Échec de l'envoi du message.");

      setSuccess(true);
      setForm({ fullName: "", email: "", subject: "", message: "" });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 bg-cream-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-gold-500 text-sm font-semibold tracking-widest uppercase mb-4">
              Contact
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-navy-900 mb-6">
              Parlons{" "}
              <span className="text-gradient-gold">ensemble</span>
            </h1>
            <p className="text-lg text-navy-500 max-w-xl mx-auto">
              Une question, un partenariat, ou un besoin spécifique ? N&apos;hésitez pas à nous contacter.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Contact Info */}
            <AnimatedSection delay={0.1} className="space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-cream-200">
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center mb-4">
                  <Mail className="h-5 w-5 text-gold-500" />
                </div>
                <h3 className="font-heading font-bold text-navy-900 mb-1">Email</h3>
                <p className="text-navy-500 text-sm">contact@qanoun.ma</p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-cream-200">
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center mb-4">
                  <MapPin className="h-5 w-5 text-gold-500" />
                </div>
                <h3 className="font-heading font-bold text-navy-900 mb-1">Adresse</h3>
                <p className="text-navy-500 text-sm">Casablanca, Maroc</p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-cream-200">
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center mb-4">
                  <Phone className="h-5 w-5 text-gold-500" />
                </div>
                <h3 className="font-heading font-bold text-navy-900 mb-1">Téléphone</h3>
                <p className="text-navy-500 text-sm">+212 6XX XXX XXX</p>
              </div>
            </AnimatedSection>

            {/* Form */}
            <AnimatedSection delay={0.15} className="lg:col-span-2">
              {success ? (
                <div className="bg-white rounded-2xl p-12 border border-green-200 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-navy-900 mb-3">
                    Message envoyé !
                  </h3>
                  <p className="text-navy-500 mb-6">
                    Merci pour votre message. Nous vous répondrons dans les plus brefs délais.
                  </p>
                  <Button onClick={() => setSuccess(false)} variant="outline" className="border-navy-300 text-navy-700">
                    Envoyer un autre message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 border border-cream-200 space-y-5">
                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                      {error}
                    </div>
                  )}

                  {/* Honeypot (hidden) */}
                  <div className="hidden" aria-hidden="true">
                    <input
                      type="text"
                      name="website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="contactName" className="text-navy-700 font-medium">Nom complet</Label>
                      <Input
                        id="contactName"
                        required
                        placeholder="Votre nom"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="mt-1.5 h-12 border-cream-300 focus:border-gold-500"
                      />
                    </div>
                    <div>
                      <Label htmlFor="contactEmail" className="text-navy-700 font-medium">Email</Label>
                      <Input
                        id="contactEmail"
                        type="email"
                        required
                        placeholder="votre@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="mt-1.5 h-12 border-cream-300 focus:border-gold-500"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="contactSubject" className="text-navy-700 font-medium">Sujet</Label>
                    <Input
                      id="contactSubject"
                      required
                      placeholder="Objet de votre message"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="mt-1.5 h-12 border-cream-300 focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <Label htmlFor="contactMessage" className="text-navy-700 font-medium">Message</Label>
                    <Textarea
                      id="contactMessage"
                      required
                      rows={5}
                      placeholder="Décrivez votre demande..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="mt-1.5 border-cream-300 focus:border-gold-500 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-12 bg-navy-700 hover:bg-navy-800 text-white font-semibold text-base"
                  >
                    {loading ? "Envoi en cours..." : "Envoyer le message"}
                    {!loading && <Send className="ml-2 h-4 w-4" />}
                  </Button>
                </form>
              )}
            </AnimatedSection>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
