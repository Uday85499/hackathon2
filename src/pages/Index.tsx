import { useEffect, useState } from "react";
import heroImage from "@/assets/hero-fitness.jpg";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Leaf, Sparkles, Heart, Apple, Sun } from "lucide-react";
import { WebhookSettings } from "@/components/WebhookSettings";
import { ChatbotWidget } from "@/components/ChatbotWidget";

const DEFAULT_WEBHOOK =
  "https://uday854992.app.n8n.cloud/webhook/29e4a275-bdf7-410b-923b-70d92b0506e0/chat";

const STORAGE_KEY = "getfit.webhook.url";

const tiers = [
  {
    name: "Starter",
    price: "$9",
    cadence: "/month",
    blurb: "Build your rhythm with guided everyday movement.",
    features: ["3 live classes weekly", "Beginner-friendly programs", "Healthy recipe library", "AI coach chat"],
  },
  {
    name: "Active",
    price: "$19",
    cadence: "/month",
    highlight: true,
    blurb: "Our most-loved plan — momentum that actually sticks.",
    features: ["Unlimited live classes", "Personalised weekly plan", "Sleep & recovery tracking", "Priority coach replies"],
  },
  {
    name: "Studio",
    price: "$39",
    cadence: "/month",
    blurb: "1:1 attention from a dedicated human coach.",
    features: ["Everything in Active", "Monthly 1:1 video session", "Custom nutrition guidance", "Injury-aware programming"],
  },
];

const quotes = [
  { text: "Take care of your body. It's the only place you have to live.", author: "Jim Rohn", icon: Heart },
  { text: "An apple a day keeps the doctor in good company.", author: "Get fit", icon: Apple },
  { text: "Movement is medicine — even five gentle minutes count.", author: "Get fit", icon: Leaf },
  { text: "Rest is not a reward. It's part of the work.", author: "Get fit", icon: Sun },
];

const Index = () => {
  const [webhookUrl, setWebhookUrl] = useState<string>(DEFAULT_WEBHOOK);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setWebhookUrl(saved);
  }, []);

  const handleWebhookChange = (url: string) => {
    setWebhookUrl(url);
    localStorage.setItem(STORAGE_KEY, url);
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Nav */}
      <header className="container py-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-display font-bold text-xl">
          <span className="w-9 h-9 rounded-xl bg-gradient-hero flex items-center justify-center shadow-soft">
            <Leaf className="w-5 h-5 text-primary-foreground" />
          </span>
          Get fit
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          <a href="#quotes" className="hover:text-foreground transition-colors">Inspiration</a>
          <a href="#settings" className="hover:text-foreground transition-colors">Coach Settings</a>
        </nav>
        <Button variant="hero" size="sm" asChild>
          <a href="#pricing">Start today</a>
        </Button>
      </header>

      {/* Hero */}
      <section className="container pt-10 pb-20 md:pt-16 md:pb-32 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full mb-6">
            <Sparkles className="w-4 h-4" /> A kinder way to get fit
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight">
            Move with joy.<br />
            <span className="bg-gradient-hero bg-clip-text text-transparent">Live well, daily.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-md">
            Get fit is the calm, joyful fitness companion built around your real life — not a punishing workout schedule.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="hero" size="lg" asChild>
              <a href="#pricing">See plans</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#quotes">A little inspiration</a>
            </Button>
          </div>
          <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> No fads</div>
            <div className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> No guilt</div>
            <div className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Cancel anytime</div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-hero rounded-3xl blur-3xl opacity-20 -z-10" />
          <img
            src={heroImage}
            alt="Woman doing a graceful yoga stretch in a sunlit studio with plants and fresh fruit"
            width={1536}
            height={1024}
            className="rounded-3xl shadow-glow w-full object-cover aspect-[4/3]"
          />
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="container py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
            Pricing
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4">Simple plans, no surprises</h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Three honest tiers. Pick what fits today — change your mind anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={`p-8 rounded-2xl flex flex-col ${
                tier.highlight
                  ? "border-primary border-2 shadow-glow relative bg-gradient-soft"
                  : "shadow-card"
              }`}
            >
              {tier.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-warm text-secondary-foreground text-xs font-semibold px-3 py-1 rounded-full shadow-soft">
                  Most loved
                </span>
              )}
              <h3 className="font-display text-2xl font-bold">{tier.name}</h3>
              <p className="text-sm text-muted-foreground mt-2 min-h-[40px]">{tier.blurb}</p>
              <div className="mt-6 mb-6 flex items-baseline gap-1">
                <span className="font-display text-5xl font-bold">{tier.price}</span>
                <span className="text-muted-foreground">{tier.cadence}</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Button variant={tier.highlight ? "hero" : "outline"} size="lg" className="w-full">
                Choose {tier.name}
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* Quotes */}
      <section id="quotes" className="bg-gradient-soft py-20 md:py-28">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
              Daily inspiration
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4">Words that nourish</h2>
            <p className="text-muted-foreground mt-4 text-lg">
              Healthy reminders for the days when motivation is quiet.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {quotes.map((q) => {
              const Icon = q.icon;
              return (
                <Card key={q.text} className="p-7 rounded-2xl shadow-card hover:shadow-soft transition-shadow">
                  <Icon className="w-8 h-8 text-primary mb-4" />
                  <p className="font-display text-xl leading-snug">"{q.text}"</p>
                  <p className="text-sm text-muted-foreground mt-4">— {q.author}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Settings */}
      <WebhookSettings webhookUrl={webhookUrl} onChange={handleWebhookChange} />

      {/* Footer */}
      <footer className="border-t border-border/60 py-10 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Get fit. Move kindly. Live fully.</p>
      </footer>

      <ChatbotWidget webhookUrl={webhookUrl} />
    </div>
  );
};

export default Index;
