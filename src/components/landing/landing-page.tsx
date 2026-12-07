"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Menu,
  Moon,
  Sun,
  X,
  Lock,
  ShieldCheck,
  Terminal,
  Webhook,
  Layers,
  Database,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUi } from "@/stores/ui";
import { XPayLogo } from "@/components/brand/XPayLogo";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { sdkSnippets } from "@/lib/sdk-snippets";
import { CONTACTS } from "@/config/contacts";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const EASE_ARCH: [number, number, number, number] = [0.16, 1, 0.3, 1];

const NAV_ITEMS = [
  { label: "Arquitetura", href: "#architecture" },
  { label: "Métodos", href: "#methods" },
  { label: "Developers", href: "#developers" },
  { label: "Segurança", href: "#security" },
  { label: "Docs", href: "/doc" },
  { label: "Suporte", href: "/support" },
] as const;

const ORCHESTRATION_STAGES = [
  {
    step: "01",
    id: "checkout",
    title: "Checkout Session",
    subtitle: "POST /api/v1/checkout/sessions",
    badge: "201 Created",
    icon: Terminal,
    description:
      "Sua aplicação cria uma sessão autenticada com moeda, valor e storeCode. O XPAY retorna a URL hospedada em checkout.xpay.expert.",
    payload: `{
  "success": true,
  "data": {
    "sessionId": "cs_live_9f4a2e81c0b3",
    "checkoutUrl": "https://checkout.xpay.expert/pay/cs_live_9f4a2e81c0b3",
    "amount": 49.90,
    "currency": "EUR",
    "status": "pending"
  }
}`,
  },
  {
    step: "02",
    id: "orchestrator",
    title: "XPAY Orchestrator",
    subtitle: "Routing & Idempotency Engine",
    badge: "Isolated Store",
    icon: Layers,
    description:
      "Validação multi-tenant por Merchant e Store, deduplicação por chave de idempotência e seleção automática dos métodos autorizados.",
    payload: `{
  "storeCode": "main",
  "idempotencyKey": "idem_2026_09482",
  "allowedMethods": ["card", "mb_way", "multibanco", "bizum"],
  "riskCheck": "passed",
  "vaultProvider": "stripe_live"
}`,
  },
  {
    step: "03",
    id: "provider",
    title: "Provider Execution",
    subtitle: "Stripe Live · Encrypted Vault",
    badge: "TLS 1.3",
    icon: ShieldCheck,
    description:
      "Credenciais descriptografadas apenas em memória (AES-256-GCM) para criar e confirmar o PaymentIntent sem jamais expor chaves secretas.",
    payload: `{
  "provider": "stripe",
  "mode": "live",
  "paymentMethod": "mb_way",
  "currency": "EUR",
  "providerStatus": "succeeded"
}`,
  },
  {
    step: "04",
    id: "webhook",
    title: "HMAC Webhook",
    subtitle: "Signed Event Delivery",
    badge: "HMAC-SHA256",
    icon: Webhook,
    description:
      "Confirmação criptograficamente assinada entregue ao endpoint da sua loja com rastreamento de tentativas e verificação de assinatura.",
    payload: `{
  "event": "payment.succeeded",
  "signature": "t=1765084200,v1=8c4f9b...",
  "transactionId": "tx_01J9X7K2M4",
  "amount": 49.90,
  "currency": "EUR"
}`,
  },
  {
    step: "05",
    id: "ledger",
    title: "Multi-Currency Ledger",
    subtitle: "Wallet & Settlement Entry",
    badge: "Immutable",
    icon: Database,
    description:
      "Lançamento atômico na wallet da moeda correspondente com separação clara entre saldo disponível, pendente e reserva.",
    payload: `{
  "walletCurrency": "EUR",
  "entryType": "CREDIT",
  "grossAmount": 49.90,
  "status": "settled",
  "reconciled": true
}`,
  },
] as const;

const PAYMENT_RAILS = [
  {
    name: "Cartões (Visa, Mastercard, Amex)",
    region: "Global",
    currencies: "EUR · USD · GBP · BRL",
    status: "active" as const,
    logo: "/payment-logos/visa.svg",
    secondaryLogo: "/payment-logos/mastercard.svg",
  },
  {
    name: "MB WAY",
    region: "Portugal",
    currencies: "EUR",
    status: "active" as const,
    logo: "/brands/mbway.svg",
    darkLogo: "/brands/mbway-dark.svg",
  },
  {
    name: "Multibanco",
    region: "Portugal",
    currencies: "EUR",
    status: "active" as const,
    logo: "/payment-logos/multibanco.svg",
  },
  {
    name: "Bizum",
    region: "Espanha",
    currencies: "EUR",
    status: "active" as const,
    logo: "/brands/bizum.svg",
  },
  {
    name: "Apple Pay & Google Pay",
    region: "Global",
    currencies: "EUR · USD · GBP",
    status: "active" as const,
    logo: "/payment-logos/apple-pay.svg",
    secondaryLogo: "/payment-logos/google-pay.svg",
  },
  {
    name: "PIX",
    region: "Brasil",
    currencies: "BRL",
    status: "active" as const,
    logo: "/payment-logos/pix.svg",
  },
  {
    name: "SEPA Direct Debit",
    region: "Zona Euro",
    currencies: "EUR",
    status: "upcoming" as const,
    logo: "/payment-logos/sepa.svg",
  },
];

const SECURITY_CONTROLS = [
  {
    code: "SEC-01",
    title: "Cofre Criptografado AES-256-GCM",
    detail:
      "Chaves de provedores (Stripe e integrações de loja) são armazenadas criptografadas em repouso e jamais retornadas em texto plano pela API.",
  },
  {
    code: "SEC-02",
    title: "Isolamento Multi-Tenant por Merchant & Store",
    detail:
      "Cada loja opera com escopo isolado de transações, wallets, webhooks e regras de roteamento. Contas merchant recebem HTTP 403 em rotas administrativas.",
  },
  {
    code: "SEC-03",
    title: "Assinatura Criptográfica HMAC-SHA256",
    detail:
      "Webhooks de entrada e saída validam assinaturas criptográficas com comparação em tempo constante para prevenir spoofing e replay.",
  },
  {
    code: "SEC-04",
    title: "Controle de Acesso, Rate Limiting & Rotação",
    detail:
      "Autenticação JWT com perfis ADMIN/MERCHANT, proteção contra força bruta (HTTP 429) e troca obrigatória de senha no primeiro acesso.",
  },
] as const;

const CODE_LANGS: { id: keyof typeof sdkSnippets; label: string }[] = [
  { id: "curl", label: "cURL" },
  { id: "node", label: "Node.js" },
  { id: "python", label: "Python" },
  { id: "php", label: "PHP" },
  { id: "go", label: "Go" },
];

export default function LandingPage() {
  const setAppView = useUi((s) => s.setAppView);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeStageIdx, setActiveStageIdx] = React.useState(0);
  const [activeLang, setActiveLang] = React.useState<keyof typeof sdkSnippets>("curl");
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  const activeStage = ORCHESTRATION_STAGES[activeStageIdx];
  const currentSnippet = sdkSnippets[activeLang] || sdkSnippets.curl;

  const handleCopySnippet = () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    navigator.clipboard.writeText(currentSnippet).then(
      () => {
        setCopied(true);
        toast.success("Código copiado");
        window.setTimeout(() => setCopied(false), 1800);
      },
      () => toast.error("Não foi possível copiar")
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-emerald-500/20">
      {/* Top Architectural Navigation */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md">
            <XPayLogo variant="full" size="sm" />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <LanguageSwitcher />
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Alternar tema"
                className="h-9 w-9"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={() => setAppView("login")}>
              Entrar
            </Button>
            <Button size="sm" onClick={() => setAppView("login")} className="gap-1.5">
              Acessar Console
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            {mounted && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Alternar tema"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: EASE_ARCH }}
              className="overflow-hidden border-t border-border bg-card lg:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-4">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setAppView("login");
                    }}
                  >
                    Entrar
                  </Button>
                  <Button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setAppView("login");
                    }}
                  >
                    Acessar Console
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top">
        {/* Editorial Hero Section */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_ARCH }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 rounded-md border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-foreground">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                XPAY — Modern Financial Infrastructure
              </div>

              <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                Infraestrutura de pagamentos desenhada para precisão operacional.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Orquestração de pagamentos, checkout hospedado, ledger multi-moeda e webhooks assinados sob uma única API REST em{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
                  api.xpay.expert
                </code>
                .
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button size="lg" onClick={() => setAppView("login")} className="gap-2">
                  Acessar Painel Merchant
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" asChild className="gap-2">
                  <a href="/doc">
                    Documentação API
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Architectural Spec Strip (Factual, zero invented metrics) */}
            <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
              {[
                { label: "API Core", value: "REST v1", sub: "api.xpay.expert" },
                { label: "Checkout Hospedado", value: "Hosted & Embed", sub: "checkout.xpay.expert" },
                { label: "Cofre de Provedores", value: "AES-256-GCM", sub: "Chaves isoladas" },
                { label: "Webhooks", value: "HMAC-SHA256", sub: "Entrega assinada" },
              ].map((spec) => (
                <div key={spec.label} className="bg-card px-4 py-4 sm:px-5">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    {spec.label}
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-foreground sm:text-base">
                    {spec.value}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{spec.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Payment Orchestration Lifecycle */}
        <section id="architecture" className="border-b border-border bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                01 / Arquitetura de Orquestração
              </p>
              <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Ciclo completo do pagamento, do checkout ao ledger.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Selecione cada etapa abaixo para inspecionar o fluxo real executado pela infraestrutura XPAY.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Stage Selector List */}
              <div className="flex flex-col gap-2 lg:col-span-5" role="tablist" aria-label="Etapas de orquestração">
                {ORCHESTRATION_STAGES.map((stage, idx) => {
                  const isActive = idx === activeStageIdx;
                  const Icon = stage.icon;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStageIdx(idx)}
                      className={cn(
                        "group relative flex items-start gap-3.5 rounded-lg border px-4 py-3.5 text-left transition-colors",
                        isActive
                          ? "border-emerald-600/50 bg-card shadow-xs dark:border-emerald-500/50"
                          : "border-border bg-card/50 hover:bg-card"
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-semibold",
                          isActive
                            ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                            : "border-border bg-muted text-muted-foreground"
                        )}
                      >
                        {stage.step}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-foreground">
                            {stage.title}
                          </span>
                          <Icon
                            className={cn(
                              "h-4 w-4 shrink-0",
                              isActive ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"
                            )}
                          />
                        </div>
                        <p className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground">
                          {stage.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Technical Inspector Panel */}
              <div className="lg:col-span-7">
                <div className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-xs">
                  <div className="flex items-center justify-between border-b border-border bg-muted/40 px-5 py-3">
                    <div className="flex items-center gap-2 font-mono text-xs text-foreground">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span>{activeStage.subtitle}</span>
                    </div>
                    <span className="rounded border border-emerald-600/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                      {activeStage.badge}
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStage.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: EASE_ARCH }}
                      className="flex flex-1 flex-col justify-between p-5 sm:p-6"
                    >
                      <div>
                        <h3 className="text-base font-semibold text-foreground">
                          {activeStage.step}. {activeStage.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {activeStage.description}
                        </p>
                      </div>

                      <div className="mt-6 overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-4">
                        <pre className="font-mono text-xs leading-relaxed text-slate-200">
                          <code>{activeStage.payload}</code>
                        </pre>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Honest Payment Methods Matrix */}
        <section id="methods" className="border-b border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  02 / Rotas de Pagamento
                </p>
                <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Cobertura global e local com transparência real.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Métodos habilitados por loja de acordo com a configuração do provedor e a moeda da sessão.
                </p>
              </div>
            </div>

            <div className="mt-10 overflow-hidden rounded-lg border border-border">
              <div className="hidden grid-cols-12 border-b border-border bg-muted/50 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground sm:grid">
                <div className="col-span-5">Método</div>
                <div className="col-span-3">Região</div>
                <div className="col-span-2">Moedas</div>
                <div className="col-span-2 text-right">Disponibilidade</div>
              </div>

              <div className="divide-y divide-border bg-card">
                {PAYMENT_RAILS.map((rail) => (
                  <div
                    key={rail.name}
                    className="grid grid-cols-1 items-center gap-3 px-5 py-4 sm:grid-cols-12"
                  >
                    <div className="flex items-center gap-3 sm:col-span-5">
                      <div className="flex h-9 min-w-[68px] items-center justify-center gap-1.5 rounded-md border border-border bg-white px-2.5 dark:bg-slate-900">
                        <img
                          src={rail.logo}
                          alt={rail.name}
                          className={cn(
                            "h-4 w-auto max-w-[54px] object-contain",
                            rail.darkLogo && "dark:hidden"
                          )}
                          draggable={false}
                        />
                        {rail.darkLogo && (
                          <img
                            src={rail.darkLogo}
                            alt={rail.name}
                            className="hidden h-4 w-auto max-w-[54px] object-contain dark:block"
                            draggable={false}
                          />
                        )}
                        {rail.secondaryLogo && (
                          <img
                            src={rail.secondaryLogo}
                            alt=""
                            aria-hidden
                            className="h-4 w-auto max-w-[34px] object-contain"
                            draggable={false}
                          />
                        )}
                      </div>
                      <span className="text-sm font-medium text-foreground">{rail.name}</span>
                    </div>

                    <div className="text-xs text-muted-foreground sm:col-span-3 sm:text-sm">
                      {rail.region}
                    </div>

                    <div className="font-mono text-xs text-muted-foreground sm:col-span-2">
                      {rail.currencies}
                    </div>

                    <div className="flex sm:col-span-2 sm:justify-end">
                      {rail.status === "active" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-600/25 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Ativo
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                          <Clock className="h-3.5 w-3.5" />
                          Em breve
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Developer Experience */}
        <section id="developers" className="border-b border-border bg-background py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  03 / Developer Experience
                </p>
                <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Uma API limpa, previsível e pronta para produção.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Integre checkout hospedado, checkout embarcado ou cobrança direta com respostas padronizadas, chaves por loja e documentação completa.
                </p>

                <div className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Base URL</span>
                    <code className="font-mono text-xs text-foreground">
                      https://api.xpay.expert/api/v1
                    </code>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Checkout URL</span>
                    <code className="font-mono text-xs text-foreground">
                      https://checkout.xpay.expert
                    </code>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Formato</span>
                    <code className="font-mono text-xs text-foreground">JSON · UTF-8</code>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild variant="outline" className="gap-1.5">
                    <a href="/doc">
                      Explorar Documentação
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button asChild variant="ghost" className="gap-1.5">
                    <a href="/doc/checkout">Guia de Checkout</a>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-lg border border-slate-800 bg-slate-950 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-4 py-2.5">
                    <div className="flex items-center gap-1">
                      {CODE_LANGS.map((lang) => (
                        <button
                          key={lang.id}
                          type="button"
                          onClick={() => setActiveLang(lang.id)}
                          className={cn(
                            "rounded-md px-2.5 py-1 font-mono text-xs transition-colors",
                            activeLang === lang.id
                              ? "bg-emerald-500/15 text-emerald-400"
                              : "text-slate-400 hover:text-slate-200"
                          )}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={handleCopySnippet}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition hover:border-slate-500 hover:text-white"
                    >
                      {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? "Copiado" : "Copiar"}
                    </button>
                  </div>
                  <div className="overflow-x-auto p-5">
                    <pre className="font-mono text-xs leading-relaxed text-slate-200">
                      <code>{currentSnippet}</code>
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Security & Institutional Trust */}
        <section id="security" className="border-b border-border bg-card py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                04 / Segurança &amp; Isolamento
              </p>
              <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Controles de engenharia aplicados em cada camada.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
              {SECURITY_CONTROLS.map((ctrl) => (
                <div key={ctrl.code} className="bg-card p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {ctrl.code}
                    </span>
                    <Lock className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-foreground">{ctrl.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {ctrl.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Direct Operational CTA */}
        <section className="bg-background py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-border bg-card p-8 sm:flex-row sm:items-center sm:p-10">
              <div className="max-w-xl">
                <h2 className="text-balance text-2xl font-semibold tracking-tight text-foreground">
                  Pronto para operar na infraestrutura XPAY?
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Acesse o console merchant para gerenciar lojas, chaves de API, webhooks e liquidações, ou fale com nossa equipe técnica.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="lg" onClick={() => setAppView("login")} className="gap-2">
                  Entrar no Console
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="/support">Falar com Suporte</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Architectural Footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2">
            <XPayLogo variant="full" size="sm" />
            <p className="text-xs text-muted-foreground">
              © 2026 XPay Expert · Modern Financial Infrastructure
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-muted-foreground">
            <a href="/doc" className="hover:text-foreground">
              Documentação
            </a>
            <a href="/support" className="hover:text-foreground">
              Suporte
            </a>
            <a href="/admin" className="hover:text-foreground">
              Admin
            </a>
            <a href={CONTACTS.email.url} className="hover:text-foreground">
              {CONTACTS.email.address}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
