import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader, getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const LeadSchema = z.object({
  name: z.string().trim().min(2, "Имя слишком короткое").max(100),
  phone: z
    .string()
    .trim()
    .min(6, "Укажите телефон")
    .max(30)
    .regex(/^[+()\d\s-]+$/, "Некорректный телефон"),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
  source: z.string().trim().max(50).optional(),
});

async function notifyTelegram(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return { sent: false, reason: "not_configured" };

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });
    if (!res.ok) {
      console.error("Telegram send failed:", res.status, await res.text());
      return { sent: false, reason: "api_error" };
    }
    return { sent: true };
  } catch (err) {
    console.error("Telegram send error:", err);
    return { sent: false, reason: "network_error" };
  }
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]!));

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => LeadSchema.parse(input))
  .handler(async ({ data }) => {
    const ua = getRequestHeader("user-agent") ?? null;
    const ip = getRequestIP({ xForwardedFor: true }) ?? null;

    const { error } = await supabaseAdmin.from("leads").insert({
      name: data.name,
      phone: data.phone,
      message: data.message || null,
      source: data.source || "website",
      user_agent: ua,
      ip,
    });

    if (error) {
      console.error("Insert lead failed:", error);
      throw new Error("Не удалось сохранить заявку. Попробуйте позже.");
    }

    const text =
      `🆕 <b>Новая заявка</b>\n\n` +
      `<b>Имя:</b> ${escapeHtml(data.name)}\n` +
      `<b>Телефон:</b> ${escapeHtml(data.phone)}\n` +
      (data.message ? `<b>Сообщение:</b> ${escapeHtml(data.message)}\n` : "") +
      `<b>Источник:</b> ${escapeHtml(data.source || "website")}`;

    const tg = await notifyTelegram(text);
    return { ok: true, telegram: tg };
  });
