"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Scale, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const passwordChecks = [
    { label: "Au moins 8 caractères", valid: password.length >= 8 },
    { label: "Au moins une majuscule", valid: /[A-Z]/.test(password) },
    { label: "Au moins un chiffre", valid: /\d/.test(password) },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(fullName, email, password);
      router.push("/dashboard");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left: Visual */}
      <div className="hidden lg:flex flex-1 bg-gradient-hero items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(212,168,83,0.4) 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
          }}
        />
        <div className="relative z-10 text-center max-w-md">
          <div className="w-20 h-20 rounded-2xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mx-auto mb-8">
            <Scale className="h-10 w-10 text-gold-400" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-white mb-4">
            Rejoignez Qanoun.ma
          </h2>
          <p className="text-white/50 leading-relaxed">
            Créez votre compte gratuitement et accédez à des consultations juridiques instantanées basées sur le droit marocain.
          </p>
          <div className="mt-8 space-y-3 text-left max-w-xs mx-auto">
            {["Consultations illimitées", "Réponses sourcées", "Disponible en Darija"].map((item) => (
              <div key={item} className="flex items-center gap-3 text-white/60 text-sm">
                <div className="w-5 h-5 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                  <Check className="h-3 w-3 text-gold-400" />
                </div>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-cream-50">
        <div className="w-full max-w-md">
          <Link href="/" className="flex items-center gap-2 mb-10">
            <div className="w-9 h-9 rounded-lg bg-gradient-gold flex items-center justify-center">
              <Scale className="h-5 w-5 text-navy-900" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-heading font-bold text-navy-900">
              Qanoun<span className="text-gold-500">.ma</span>
            </span>
          </Link>

          <h1 className="text-3xl font-heading font-bold text-navy-900 mb-2">
            Créer un compte
          </h1>
          <p className="text-navy-500 mb-8">
            Inscrivez-vous pour accéder à la plateforme.
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="fullName" className="text-navy-700 font-medium">Nom complet</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Ahmed El Amrani"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="mt-1.5 h-12 border-cream-300 focus:border-gold-500 focus:ring-gold-500/20"
              />
            </div>

            <div>
              <Label htmlFor="email" className="text-navy-700 font-medium">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1.5 h-12 border-cream-300 focus:border-gold-500 focus:ring-gold-500/20"
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-navy-700 font-medium">Mot de passe</Label>
              <div className="relative mt-1.5">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-12 border-cream-300 focus:border-gold-500 focus:ring-gold-500/20 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-500 hover:text-navy-700"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {password && (
                <div className="mt-3 space-y-1.5">
                  {passwordChecks.map((check) => (
                    <div key={check.label} className={`flex items-center gap-2 text-xs ${check.valid ? "text-green-600" : "text-navy-400"}`}>
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center ${check.valid ? "bg-green-100" : "bg-cream-200"}`}>
                        {check.valid && <Check className="h-3 w-3" />}
                      </div>
                      {check.label}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold text-base transition-all"
            >
              {loading ? "Inscription..." : "Créer mon compte"}
              {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
          </form>

          <p className="mt-8 text-center text-navy-500 text-sm">
            Déjà un compte ?{" "}
            <Link href="/login" className="text-gold-500 hover:text-gold-600 font-semibold">
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
