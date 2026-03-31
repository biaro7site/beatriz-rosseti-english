"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";

import { Container } from "@/components/site/container";
import { useLanguage } from "@/components/site/language-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ResetSenhaPage() {
  const router = useRouter();
  const { locale } = useLanguage();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;

    async function loadSession() {
      const response = await fetch("/api/student-auth", { cache: "no-store" });
      const data = (await response.json()) as { loggedIn?: boolean };

      if (active) {
        setHasAccess(Boolean(data.loggedIn));
      }
    }

    void loadSession();

    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (password.length < 6) {
      setStatus(locale === "pt" ? "A senha precisa ter pelo menos 6 caracteres." : "Password must have at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setStatus(locale === "pt" ? "As senhas não coincidem." : "Passwords do not match.");
      return;
    }

    setLoading(true);
    setStatus(null);

    const response = await fetch("/api/student-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "update-password", password }),
    });

    const data = (await response.json()) as { ok?: boolean; message?: string };
    setStatus(data.message ?? null);
    setLoading(false);

    if (data.ok) {
      setTimeout(() => {
        router.push("/login");
      }, 1200);
    }
  }

  return (
    <Container className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <Card className="text-center">
          <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">
            {locale === "pt" ? "Redefinir senha" : "Reset password"}
          </p>
          <h1 className="mt-4 font-serif text-4xl text-[--foreground]">
            {locale === "pt" ? "Crie uma nova senha para sua área do aluno." : "Create a new password for your student area."}
          </h1>
          <p className="mt-4 text-sm leading-7 text-[--foreground-muted]">
            {locale === "pt"
              ? "Depois de atualizar a senha, você poderá entrar novamente normalmente."
              : "After updating your password, you will be able to sign in normally again."}
          </p>

          {hasAccess === false ? (
            <div className="mt-8 rounded-[2rem] border border-[--border] bg-[--surface-alt] p-8 text-left">
              <p className="text-sm leading-7 text-[--foreground-muted]">
                {locale === "pt"
                  ? "Esse link expirou ou já não está mais válido. Solicite um novo link de redefinição."
                  : "This link has expired or is no longer valid. Request a new reset link."}
              </p>
              <div className="mt-6">
                <Link href="/login">
                  <Button>{locale === "pt" ? "Voltar para login" : "Back to login"}</Button>
                </Link>
              </div>
            </div>
          ) : hasAccess ? (
            <form className="mx-auto mt-8 max-w-xl space-y-4 text-left" onSubmit={handleSubmit}>
              <div>
                <Input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={locale === "pt" ? "Nova senha" : "New password"}
                />
              </div>
              <div>
                <Input
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder={locale === "pt" ? "Confirmar nova senha" : "Confirm new password"}
                />
              </div>
              <Button className="w-full" disabled={loading}>
                {loading
                  ? locale === "pt"
                    ? "Atualizando..."
                    : "Updating..."
                  : locale === "pt"
                    ? "Salvar nova senha"
                    : "Save new password"}
              </Button>
              {status ? <p className="text-sm text-[--foreground-muted]">{status}</p> : null}
            </form>
          ) : (
            <div className="mt-8 text-sm text-[--foreground-muted]">
              {locale === "pt" ? "Validando seu acesso..." : "Validating your access..."}
            </div>
          )}
        </Card>
      </div>
    </Container>
  );
}
