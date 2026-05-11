import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { submitLead } from "@/lib/leads.functions";
import { trackEvent } from "@/lib/analytics";

export function LeadForm({ source = "hero" }: { source?: string }) {
  const submit = useServerFn(submitLead);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    trackEvent("lead_form_submit_attempt", { source });
    try {
      await submit({ data: { ...form, source } });
      setDone(true);
      trackEvent("lead_form_submit_success", { source });
      setForm({ name: "", phone: "", message: "" });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Ошибка отправки";
      setError(msg);
      trackEvent("lead_form_submit_error", { source, msg });
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl bg-card border border-border p-8 text-center space-y-3">
        <CheckCircle2 className="size-12 mx-auto text-primary" />
        <h3 className="text-xl font-semibold">Заявка принята!</h3>
        <p className="text-muted-foreground">Мы свяжемся с вами в ближайшее время.</p>
        <Button variant="outline" onClick={() => setDone(false)} className="rounded-full">
          Отправить ещё одну
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl bg-card border border-border p-6 sm:p-8 shadow-lg space-y-4 text-left">
      <div className="space-y-2">
        <Label htmlFor="name">Имя</Label>
        <Input id="name" required minLength={2} maxLength={100} value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          placeholder="Ваше имя" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Телефон</Label>
        <Input id="phone" required type="tel" maxLength={30} value={form.phone}
          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          placeholder="+7 (___) ___-__-__" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Сообщение (необязательно)</Label>
        <Textarea id="message" maxLength={1000} value={form.message} rows={4}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          placeholder="Опишите ситуацию" />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button type="submit" size="lg" disabled={loading} className="w-full rounded-full h-12 text-base">
        {loading ? <><Loader2 className="size-4 animate-spin" />Отправка…</> : "Отправить заявку"}
      </Button>
      <p className="text-xs text-muted-foreground text-center">Нажимая кнопку, вы соглашаетесь на обработку персональных данных.</p>
    </form>
  );
}
