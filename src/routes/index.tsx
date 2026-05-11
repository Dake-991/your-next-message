import { createFileRoute } from "@tanstack/react-router";
import { Phone, ShieldCheck, HandCoins, Search, Scale, MessageSquare, MapPin, Instagram } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/LeadForm";
import { trackEvent } from "@/lib/analytics";
import heroImg from "@/assets/hero-autolawyer.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Автокомек Астана — Автоюристы и помощь при ДТП" },
      { name: "description", content: "Автоюристы в Астане. Помощь при ДТП, страховые выплаты, независимая автоэкспертиза. Первая консультация бесплатно." },
      { property: "og:title", content: "Автокомек Астана — Автоюристы и помощь при ДТП" },
      { property: "og:description", content: "Защитим ваши права, поможем с страховой выплатой, проведём независимую экспертизу." },
      { property: "og:image", content: heroImg },
    ],
  }),
});

const services = [
  { icon: ShieldCheck, title: "Помощь при ДТП", desc: "Выезд и сопровождение на месте происшествия." },
  { icon: HandCoins, title: "Страховые выплаты", desc: "Помогаем получить максимум по ЖКО и КАСКО." },
  { icon: Search, title: "Независимая экспертиза", desc: "Автоэкспертиза №1 в Астане." },
  { icon: Scale, title: "Защита в судах", desc: "Представляем ваши интересы в любых инстанциях." },
  { icon: MessageSquare, title: "Консультации", desc: "Бесплатная первичная консультация." },
];

const stats = [
  { value: "№1", label: "по автоэкспертизе в Астане" },
  { value: "100%", label: "бесплатная первая консультация" },
  { value: "24/7", label: "поддержка при ДТП" },
];

function Index() {
  const [showPhones, setShowPhones] = useState(false);
  const [lang, setLang] = useState<"RU" | "KZ">("RU");

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="absolute top-0 inset-x-0 z-20">
        <div className="container mx-auto flex items-center justify-between px-6 py-5">
          <a href="#" className="flex items-center gap-3">
            <div className="size-11 rounded-xl bg-primary text-primary-foreground grid place-items-center font-bold text-xl shadow-lg">А</div>
            <div className="leading-tight">
              <div className="font-semibold text-foreground">Автокомек Астана</div>
              <div className="text-xs text-muted-foreground">Автоюристы • Автоэкспертиза</div>
            </div>
          </a>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex rounded-full bg-card border border-border p-1 text-sm font-medium">
              {(["RU", "KZ"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-3 py-1 rounded-full transition ${lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <Button asChild variant="default" className="rounded-full shadow-lg">
              <a href="#contacts" onClick={() => trackEvent("cta_click", { location: "header" })}><Phone className="size-4" />Бесплатная консультация</a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <img src={heroImg} alt="Автоюрист Астана — помощь при ДТП" width={1600} height={900} className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/55 to-transparent" />
        <div className="container mx-auto relative px-6 pt-32 pb-20 max-w-3xl text-primary-foreground">
          <span className="inline-block rounded-full bg-background/15 backdrop-blur px-4 py-1.5 text-xs font-semibold tracking-wider uppercase border border-background/20">№1 в Астане по автоэкспертизе</span>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
            Автоюристы в Астане. Помощь при ДТП и страховых спорах.
          </h1>
          <p className="mt-6 text-lg text-primary-foreground/90 max-w-xl">
            Защитим ваши права, поможем получить страховую выплату и проведём независимую экспертизу. Первая консультация — бесплатно.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild size="lg" className="rounded-full bg-background text-primary hover:bg-background/90 shadow-xl h-14 px-8 text-base">
              <a href="#contacts" onClick={() => trackEvent("cta_click", { location: "hero_primary" })}><Phone className="size-5" />Получить консультацию</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full h-14 px-8 text-base bg-transparent text-primary-foreground border-primary-foreground/40 hover:bg-background/10 hover:text-primary-foreground">
              <a href="#services" onClick={() => trackEvent("cta_click", { location: "hero_secondary" })}>Наши услуги</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Наши услуги</h2>
          <p className="mt-3 text-muted-foreground text-lg">Полный спектр юридической помощи автовладельцам.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="group rounded-2xl bg-card border border-border p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
                <div className="size-12 rounded-xl bg-accent text-primary grid place-items-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="size-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 grid sm:grid-cols-3 gap-10 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-5xl sm:text-6xl font-bold tracking-tight">{s.value}</div>
              <div className="mt-3 text-primary-foreground/80">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact + Form */}
      <section id="contacts" className="py-24 bg-secondary/40">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-start max-w-6xl">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Бесплатная консультация</h2>
            <p className="mt-3 text-muted-foreground text-lg">
              Оставьте заявку — перезвоним в течение 15 минут. Или позвоните сами.
            </p>
            <div className="mt-8 rounded-3xl bg-card border border-border p-6 shadow-lg">
              {!showPhones ? (
                <Button
                  onClick={() => {
                    setShowPhones(true);
                    trackEvent("phone_reveal", { location: "contacts" });
                  }}
                  size="lg"
                  className="w-full rounded-full h-14 text-base"
                >
                  <Phone className="size-5" />Показать номера телефонов
                </Button>
              ) : (
                <div className="space-y-3">
                  {["+7 700 123 45 67", "+7 701 765 43 21"].map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/\s/g, "")}`}
                      onClick={() => trackEvent("phone_click", { phone: p })}
                      className="flex items-center justify-center gap-3 rounded-xl bg-accent text-primary hover:bg-primary hover:text-primary-foreground transition py-4 text-lg font-semibold"
                    >
                      <Phone className="size-5" /> {p}
                    </a>
                  ))}
                </div>
              )}
              <div className="mt-6 pt-6 border-t border-border space-y-3 text-muted-foreground text-sm">
                <div className="flex items-center gap-2"><MapPin className="size-4 shrink-0" />г. Астана, ул. Иманова 19, 3 этаж, офис 303</div>
                <a
                  href="https://instagram.com/avtokomek01"
                  onClick={() => trackEvent("instagram_click")}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
                >
                  <Instagram className="size-4" />@avtokomek01
                </a>
              </div>
            </div>
          </div>
          <LeadForm source="contacts" />
        </div>
      </section>

      <footer className="py-8 border-t border-border text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Автокомек Астана
      </footer>
    </div>
  );
}
