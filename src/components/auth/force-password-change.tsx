"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ShieldCheck, Lock, Eye, EyeOff, Loader2, LogOut, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/stores/auth";
import { auth as authApi } from "@/lib/api/xpApi";
import { XPayLogo } from "@/components/brand/XPayLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

export function ForcePasswordChange() {
  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);
  const clearMustChangePassword = useAuth((s) => s.clearMustChangePassword);

  const [currentPassword, setCurrentPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [showPass, setShowPass] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const checks = [
    { ok: newPassword.length >= 12, label: "Mínimo de 12 caracteres" },
    { ok: /[A-Z]/.test(newPassword) && /[a-z]/.test(newPassword), label: "Letras maiúsculas e minúsculas" },
    { ok: /\d/.test(newPassword), label: "Pelo menos um número" },
    { ok: /[^A-Za-z0-9]/.test(newPassword), label: "Pelo menos um símbolo especial" },
  ];

  const allChecksValid = checks.every((c) => c.ok);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!currentPassword.trim()) {
      setError("Informe a senha provisória atual.");
      return;
    }
    if (!allChecksValid) {
      setError("A nova senha deve atender a todos os requisitos de segurança.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("A confirmação da nova senha não coincide.");
      return;
    }
    if (newPassword === currentPassword) {
      setError("A nova senha deve ser diferente da senha provisória.");
      return;
    }

    setSubmitting(true);
    try {
      await authApi.changePassword(currentPassword, newPassword);
      clearMustChangePassword();
      toast.success("Senha atualizada com sucesso. Bem-vindo ao XPAY.");
    } catch (err: unknown) {
      const msg =
        (err as { message?: string })?.message ||
        "Não foi possível atualizar a senha. Verifique sua senha atual.";
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md"
      >
        <div className="mb-8 flex justify-center">
          <XPayLogo variant="full" size="md" />
        </div>

        <Card className="border-border bg-card p-6 sm:p-8 shadow-sm">
          <div className="mb-6 flex items-start gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-foreground">
                Defina sua nova senha
              </h1>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Por segurança, contas recém-provisionadas ({user?.email}) exigem a troca da senha provisória no primeiro acesso.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="current-password" className="text-xs font-medium">
                Senha provisória atual
              </Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="current-password"
                  type={showPass ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="pl-9 pr-9"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPass ? "Ocultar senhas" : "Mostrar senhas"}
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="new-password" className="text-xs font-medium">
                Nova senha
              </Label>
              <Input
                id="new-password"
                type={showPass ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                autoComplete="new-password"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="confirm-password" className="text-xs font-medium">
                Confirmar nova senha
              </Label>
              <Input
                id="confirm-password"
                type={showPass ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                required
              />
            </div>

            <ul className="space-y-1 rounded-lg border border-border bg-muted/40 p-3 text-[11px]">
              {checks.map((c) => (
                <li
                  key={c.label}
                  className={
                    c.ok
                      ? "flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400"
                      : "flex items-center gap-1.5 text-muted-foreground"
                  }
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  {c.label}
                </li>
              ))}
            </ul>

            {error && (
              <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
                {error}
              </p>
            )}

            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Atualizando senha…
                </>
              ) : (
                "Atualizar senha e continuar"
              )}
            </Button>
          </form>

          <div className="mt-5 border-t border-border pt-4 text-center">
            <button
              type="button"
              onClick={() => logout()}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition hover:text-foreground"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sair da conta
            </button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}

export default ForcePasswordChange;
