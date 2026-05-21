"use client";

import { Turnstile } from "@marsidev/react-turnstile";
import { Send } from "lucide-react";
import { useTheme } from "next-themes";
import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type SubmitState = {
  type: "idle" | "success" | "error";
  message: string;
};

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function ContactForm() {
  const { resolvedTheme } = useTheme();
  const [token, setToken] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [state, setState] = useState<SubmitState>({
    type: "idle",
    message: "",
  });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (siteKey && !token) {
      setState({
        type: "error",
        message: "Verifikasi keamanan belum selesai.",
      });
      return;
    }

    setSubmitting(true);
    setState({ type: "idle", message: "" });

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        subject: formData.get("subject"),
        message: formData.get("message"),
        turnstileToken: token,
      }),
    });

    const payload = (await response.json().catch(() => null)) as {
      message?: string;
    } | null;

    setSubmitting(false);

    if (!response.ok) {
      setState({
        type: "error",
        message: payload?.message ?? "Pesan belum terkirim.",
      });
      return;
    }

    form.reset();
    setToken("");
    setState({
      type: "success",
      message: "Pesan terkirim. Saya akan membalas secepatnya.",
    });
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="name">Nama</Label>
        <Input id="name" name="name" autoComplete="name" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="subject">Subjek</Label>
        <Input id="subject" name="subject" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message">Pesan</Label>
        <Textarea id="message" name="message" rows={6} required />
      </div>

      {siteKey ? (
        <Turnstile
          siteKey={siteKey}
          onSuccess={setToken}
          onExpire={() => setToken("")}
          options={{
            theme: resolvedTheme === "light" ? "light" : "dark",
            language: "id",
            size: "flexible",
          }}
        />
      ) : null}

      {state.message ? (
        <p
          className={
            state.type === "success"
              ? "text-sm font-medium text-success"
              : "text-sm font-medium text-danger"
          }
          aria-live="polite"
        >
          {state.message}
        </p>
      ) : null}

      <Button type="submit" disabled={submitting} className="w-full">
        {submitting ? "Mengirim..." : "Kirim pesan"}
        <Send className="h-4 w-4" aria-hidden />
      </Button>
    </form>
  );
}
