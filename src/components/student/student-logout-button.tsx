"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { useLanguage } from "@/components/site/language-provider";
import { Button } from "@/components/ui/button";

export function StudentLogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { locale } = useLanguage();

  async function handleLogout() {
    setLoading(true);
    await fetch("/api/student-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "logout" }),
    });
    router.push("/login");
    router.refresh();
  }

  return (
    <Button type="button" variant="secondary" onClick={handleLogout} disabled={loading}>
      {loading
        ? locale === "pt"
          ? "Saindo..."
          : "Logging out..."
        : locale === "pt"
          ? "Sair da área do aluno"
          : "Leave student area"}
    </Button>
  );
}
