import { z } from "zod";

import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  subject: z.string().trim().min(3).max(160),
  message: z.string().trim().min(10).max(4000),
  turnstileToken: z.string().optional(),
});

async function verifyTurnstile(request: Request, token?: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    return process.env.NODE_ENV !== "production";
  }

  if (!token) {
    return false;
  }

  const ipAddress =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();

  const formData = new URLSearchParams();
  formData.append("secret", secret);
  formData.append("response", token);

  if (ipAddress) {
    formData.append("remoteip", ipAddress);
  }

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body: formData,
    },
  );

  const result = (await response.json()) as {
    success?: boolean;
    id?: string;
  };

  return Boolean(result.success);
}

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(payload);

  if (!parsed.success) {
    return Response.json(
      { message: "Data kontak belum lengkap." },
      { status: 400 },
    );
  }

  const isHuman = await verifyTurnstile(request, parsed.data.turnstileToken);

  if (!isHuman) {
    return Response.json(
      { message: "Verifikasi Cloudflare Turnstile gagal." },
      { status: 400 },
    );
  }

  const ipAddress =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    null;

  await prisma.contactMessage.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject,
      message: parsed.data.message,
      turnstileId: parsed.data.turnstileToken ?? null,
      ipAddress,
      userAgent: request.headers.get("user-agent"),
    },
  });

  return Response.json({ ok: true });
}
