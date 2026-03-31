"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type ScheduleItem = {
  id: string;
  startsAt: string;
  status: "available" | "processing" | "confirmed" | "cancelled";
  booking: null | {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    paymentMethod: string;
    status: "processing" | "confirmed" | "cancelled";
    createdAt: string;
  };
};

function toInputDateTime(dateString: string) {
  const date = new Date(dateString);
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60_000);
  return local.toISOString().slice(0, 16);
}

function formatDateTime(dateString: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(dateString));
}

export function AdminSchedulePanel() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loginStatus, setLoginStatus] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [newSlot, setNewSlot] = useState("");

  async function loadSchedule() {
    setLoading(true);
    const response = await fetch("/api/admin/schedule", { cache: "no-store" });

    if (response.status === 401) {
      setIsAuthenticated(false);
      setLoading(false);
      return;
    }

    const data = (await response.json()) as { schedule?: ScheduleItem[] };
    setSchedule(data.schedule ?? []);
    setIsAuthenticated(true);
    setLoading(false);
  }

  useEffect(() => {
    void loadSchedule();
  }, []);

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginStatus(null);

    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    const data = (await response.json()) as { ok?: boolean; message?: string };
    if (!data.ok) {
      setLoginStatus(data.message ?? "Não foi possível entrar.");
      return;
    }

    setCredentials({ email: "", password: "" });
    await loadSchedule();
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setIsAuthenticated(false);
    setSchedule([]);
    setStatusMessage(null);
  }

  async function refreshFromResponse(response: Response) {
    const data = (await response.json()) as { ok?: boolean; message?: string; schedule?: ScheduleItem[] };
    setStatusMessage(data.message ?? null);
    if (data.schedule) {
      setSchedule(data.schedule);
    }
  }

  async function handleCreateSlot() {
    if (!newSlot) return;

    const response = await fetch("/api/admin/schedule", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ startsAt: new Date(newSlot).toISOString() }),
    });

    await refreshFromResponse(response);
    setNewSlot("");
  }

  async function handleUpdateSlot(slotId: string, startsAt: string) {
    if (!startsAt) return;

    const response = await fetch("/api/admin/schedule", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slotId, startsAt: new Date(startsAt).toISOString() }),
    });

    await refreshFromResponse(response);
  }

  async function handleDeleteSlot(slotId: string) {
    const response = await fetch("/api/admin/schedule", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slotId }),
    });

    await refreshFromResponse(response);
  }

  async function handleBookingStatus(
    bookingId: string,
    status: "processing" | "confirmed" | "cancelled",
  ) {
    const response = await fetch("/api/admin/schedule", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId, status }),
    });

    await refreshFromResponse(response);
  }

  if (loading) {
    return <Card>Carregando painel...</Card>;
  }

  if (!isAuthenticated) {
    return (
      <Card>
        <form className="space-y-4" onSubmit={handleLogin}>
          <h2 className="font-serif text-3xl text-[--foreground]">Acesso da Beatriz</h2>
          <p className="text-sm leading-7 text-[--foreground-muted]">
            Somente a Beatriz pode alterar horários, remover datas e confirmar pagamentos.
          </p>
          <Input
            placeholder="E-mail administrativo"
            value={credentials.email}
            onChange={(event) =>
              setCredentials((current) => ({ ...current, email: event.target.value }))
            }
          />
          <Input
            type="password"
            placeholder="Senha"
            value={credentials.password}
            onChange={(event) =>
              setCredentials((current) => ({ ...current, password: event.target.value }))
            }
          />
          <Button>Entrar no painel</Button>
          {loginStatus ? <p className="text-sm text-red-600">{loginStatus}</p> : null}
        </form>
      </Card>
    );
  }

  return (
    <div className="grid gap-8">
      <Card>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-serif text-3xl text-[--foreground]">Disponibilidade da Beatriz</h2>
            <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
              Adicione, edite ou remova horários. Os clientes verão apenas os horários disponíveis.
            </p>
          </div>
          <Button type="button" variant="secondary" onClick={handleLogout}>
            Sair do painel
          </Button>
        </div>
        <div className="mt-6 flex flex-col gap-3 md:flex-row">
          <Input type="datetime-local" value={newSlot} onChange={(event) => setNewSlot(event.target.value)} />
          <Button type="button" onClick={handleCreateSlot}>
            Adicionar horário
          </Button>
        </div>
      </Card>

      {schedule.length === 0 ? (
        <Card>Nenhum horário cadastrado ainda.</Card>
      ) : (
        <div className="grid gap-6">
          {schedule.map((slot) => (
            <Card key={slot.id}>
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-3">
                  <p className="text-lg font-semibold text-[--foreground]">
                    {formatDateTime(slot.startsAt)}
                  </p>
                  <p className="text-sm text-[--foreground-muted]">
                    Status atual:{" "}
                    <span className="font-medium text-[--foreground]">
                      {slot.status === "available"
                        ? "disponível"
                        : slot.status === "processing"
                          ? "em processamento"
                          : slot.status === "confirmed"
                            ? "confirmado"
                            : "cancelado"}
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Input
                      type="datetime-local"
                      defaultValue={toInputDateTime(slot.startsAt)}
                      onBlur={(event) => void handleUpdateSlot(slot.id, event.target.value)}
                    />
                    <Button type="button" variant="secondary" onClick={() => void handleDeleteSlot(slot.id)}>
                      Remover horário
                    </Button>
                  </div>
                </div>

                {slot.booking ? (
                  <div className="rounded-[1.5rem] border border-[--border] bg-[--surface] p-4 text-sm leading-7 text-[--foreground-muted] lg:min-w-[320px]">
                    <p className="font-medium text-[--foreground]">
                      {slot.booking.firstName} {slot.booking.lastName}
                    </p>
                    <p>{slot.booking.email}</p>
                    <p>{slot.booking.phone}</p>
                    <p>Pagamento: {slot.booking.paymentMethod}</p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Button
                        type="button"
                        onClick={() => void handleBookingStatus(slot.booking!.id, "processing")}
                        variant="secondary"
                      >
                        Em processamento
                      </Button>
                      <Button
                        type="button"
                        onClick={() => void handleBookingStatus(slot.booking!.id, "confirmed")}
                      >
                        Confirmar
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => void handleBookingStatus(slot.booking!.id, "cancelled")}
                      >
                        Cancelar
                      </Button>
                    </div>
                  </div>
                ) : null}
              </div>
            </Card>
          ))}
        </div>
      )}

      {statusMessage ? <p className="text-sm text-[--foreground-muted]">{statusMessage}</p> : null}
    </div>
  );
}
