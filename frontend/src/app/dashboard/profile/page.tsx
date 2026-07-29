"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { User, Shield, Save } from "lucide-react";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saved, setSaved] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock save — will connect to API later
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-cream-50">
      <DashboardSidebar onLogout={handleLogout} />

      <main className="lg:ml-64 p-6 sm:p-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-navy-900">
            Mon Profil
          </h1>
          <p className="text-navy-500 mt-1">
            Gérez vos informations personnelles et votre sécurité.
          </p>
        </div>

        {/* Profile Info */}
        <Card className="border-cream-200 mb-6">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-heading font-bold text-navy-900 flex items-center gap-2">
              <User className="h-5 w-5 text-gold-500" />
              Informations personnelles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSaveProfile} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="profileName" className="text-navy-700 font-medium">Nom complet</Label>
                  <Input
                    id="profileName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1.5 h-12 border-cream-300 focus:border-gold-500"
                  />
                </div>
                <div>
                  <Label htmlFor="profileEmail" className="text-navy-700 font-medium">Email</Label>
                  <Input
                    id="profileEmail"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 h-12 border-cream-300 focus:border-gold-500"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button type="submit" className="bg-navy-700 hover:bg-navy-800 text-white font-medium">
                  <Save className="h-4 w-4 mr-2" />
                  Sauvegarder
                </Button>
                {saved && (
                  <span className="text-sm text-green-600 font-medium animate-fade-in">
                    ✓ Profil mis à jour
                  </span>
                )}
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Security */}
        <Card className="border-cream-200">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-heading font-bold text-navy-900 flex items-center gap-2">
              <Shield className="h-5 w-5 text-gold-500" />
              Sécurité
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-5">
              <div>
                <Label htmlFor="currentPwd" className="text-navy-700 font-medium">Mot de passe actuel</Label>
                <Input
                  id="currentPwd"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 h-12 border-cream-300 focus:border-gold-500"
                />
              </div>
              <div>
                <Label htmlFor="newPwd" className="text-navy-700 font-medium">Nouveau mot de passe</Label>
                <Input
                  id="newPwd"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 h-12 border-cream-300 focus:border-gold-500"
                />
              </div>

              <Separator className="bg-cream-200" />

              <Button type="button" className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-medium">
                Changer le mot de passe
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
