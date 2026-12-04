import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Cpu,
  FileCheck2,
  Globe,
  Lock,
  Server,
  Shield,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { submitLead } from "@/lib/leadCapture";

type TrustTab = "inventory" | "ai-act" | "questionnaire";

export default function TrustLanding() {
  const [activeTab, setActiveTab] = useState<TrustTab>("ai-act");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("Growth (€229/mo)");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    document.title = "Caravela Trust — EU AI Act & Security Trust Center in 15 Minutes";
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);
    const res = await submitLead({
      email,
      company,
      product: "caravela-trust",
      plan: selectedPlan,
    });
    setSubmitting(false);
    if (res.ok) {
      setSubmitted(true);
      setEmail("");
      setCompany("");
    } else {
      setErrorMsg(
        res.error === "invalid_email"
          ? "Please enter a valid work email."
          : "Submission failed. Please try again."
      );
    }
  };

  return (
    <div
      className="min-h-screen bg-[#060A12] text-[#E2E8F0] selection:bg-emerald-500/30"
      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
    >
      {/* Subtle blueprint grid background */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(52, 211, 153, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(52, 211, 153, 0.14) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Sovereign Status Header */}
      <div className="relative z-10 border-b border-white/10 bg-[#0A101D]/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2.5 font-mono-code text-[11px] text-slate-400">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              EU-CENTRAL-1 (FRANKFURT)
            </span>
            <span className="hidden sm:inline">ZERO US CLOUD ACT EXPOSURE</span>
            <span className="hidden md:inline">EU AI ACT · GDPR · NIS2 READY</span>
          </div>
          <Link to="/" className="text-slate-400 transition hover:text-emerald-400">
            ← Caravela Suite
          </Link>
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060A12]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/10">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <span className="block text-base font-bold tracking-tight text-white">
                Caravela <span className="text-emerald-400">Trust</span>
              </span>
              <span className="block font-mono-code text-[10px] uppercase tracking-widest text-slate-400">
                EU AI Act &amp; Security Portal
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
            <a href="#preview" className="transition hover:text-white">
              Live Preview
            </a>
            <a href="#compare" className="transition hover:text-white">
              vs. Vanta / Drata
            </a>
            <a href="#pricing" className="transition hover:text-white">
              Pricing
            </a>
            <a
              href="#waitlist"
              className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-semibold text-[#04100B] transition hover:bg-emerald-400"
            >
              Launch My Trust Center
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 border-b border-white/10 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 font-mono-code text-xs text-emerald-300">
              <Lock className="h-3.5 w-3.5" />
              Built for European Seed &amp; Series A B2B Startups
            </div>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Pass enterprise security &amp;{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-400 bg-clip-text text-transparent">
                EU AI Act reviews
              </span>{" "}
              in 15 minutes.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Stop stalling €50k B2B deals waiting on compliance paperwork — and stop paying{" "}
              <span className="text-slate-200 line-through decoration-rose-500/70">€18,000/yr</span>{" "}
              for bloated US GRC tools. Publish a sovereign{" "}
              <span className="font-mono-code text-emerald-300">trust.yourcompany.eu</span> portal,
              classify your AI models, and auto-answer 150-row security spreadsheets in one click.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#waitlist"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-500 px-7 py-3.5 text-sm font-bold text-[#04100B] shadow-[0_0_30px_-5px_rgba(16,185,129,0.5)] transition hover:bg-emerald-400 sm:w-auto"
              >
                Claim Founding Startup Access
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#preview"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
              >
                Inspect Interactive Trust Portal
              </a>
            </div>
          </div>

          {/* Interactive Sovereign Trust Center Mockup */}
          <div id="preview" className="mx-auto mt-16 max-w-5xl">
            <div className="overflow-hidden rounded-xl border border-white/15 bg-[#0B1120]/95 shadow-[0_24px_80px_-20px_rgba(16,185,129,0.22)]">
              {/* Browser chrome */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#080D19] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  <div className="ml-3 flex items-center gap-2 rounded-md border border-white/10 bg-[#0F172A] px-3 py-1 font-mono-code text-xs text-slate-300">
                    <Lock className="h-3 w-3 text-emerald-400" />
                    https://trust.nordicflow.eu
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono-code text-[11px] text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  VERIFIED · LAST SYNC 4M AGO
                </div>
              </div>

              {/* Interactive tabs */}
              <div className="flex flex-wrap border-b border-white/10 bg-[#0D1426] px-4 pt-3">
                {[
                  { id: "ai-act" as TrustTab, label: "EU AI Act Registry", icon: Cpu },
                  { id: "questionnaire" as TrustTab, label: "Questionnaire Auto-Fill", icon: Sparkles },
                  { id: "inventory" as TrustTab, label: "Subprocessors & GDPR", icon: Server },
                ].map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`mr-2 flex items-center gap-2 rounded-t-md border-x border-t px-4 py-2.5 font-mono-code text-xs transition ${
                        active
                          ? "border-white/15 bg-[#0B1120] text-emerald-300"
                          : "border-transparent text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <tab.icon className="h-3.5 w-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {activeTab === "ai-act" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-mono-code text-xs text-emerald-400">
                          REGULATION (EU) 2024/1689 · AUTOMATED RISK CLASSIFICATION
                        </div>
                        <h3 className="mt-1 text-lg font-bold text-white">
                          Registered Production AI Systems (3)
                        </h3>
                      </div>
                      <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono-code text-xs text-emerald-300">
                        Export Annex IV PDF ↓
                      </span>
                    </div>

                    <div className="grid gap-3 md:grid-cols-3">
                      {[
                        {
                          name: "Invoice Extraction API",
                          model: "Gemini 2.5 Flash (EU Vertex)",
                          risk: "Minimal Risk",
                          article: "Art. 4 · Literacy Logged",
                          badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
                        },
                        {
                          name: "Customer Support Copilot",
                          model: "Claude 3.7 Sonnet (EU Bedrock)",
                          risk: "Limited Risk",
                          article: "Art. 50 · Disclosure Active",
                          badge: "bg-blue-500/15 text-blue-300 border-blue-500/30",
                        },
                        {
                          name: "Candidate CV Screening",
                          model: "Disabled / Human-in-Loop",
                          risk: "Annex III Flagged",
                          article: "Guardrail Enforced",
                          badge: "bg-amber-500/15 text-amber-300 border-amber-500/30",
                        },
                      ].map((sys) => (
                        <div
                          key={sys.name}
                          className="rounded-lg border border-white/10 bg-[#080D19] p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-white">{sys.name}</span>
                          </div>
                          <div className="mt-1 font-mono-code text-[11px] text-slate-400">
                            {sys.model}
                          </div>
                          <div className="mt-4 flex items-center justify-between">
                            <span className={`rounded border px-2 py-0.5 font-mono-code text-[10px] ${sys.badge}`}>
                              {sys.risk}
                            </span>
                            <span className="font-mono-code text-[10px] text-slate-400">
                              {sys.article}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "questionnaire" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-mono-code text-xs text-blue-400">
                          ENTERPRISE_VENDOR_ASSESSMENT_2026.XLSX · 142 QUESTIONS
                        </div>
                        <h3 className="mt-1 text-lg font-bold text-white">
                          Auto-answered 138/142 rows with cited Trust Center evidence
                        </h3>
                      </div>
                      <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono-code text-xs text-emerald-300">
                        97% CONFIDENCE · 18 SECONDS
                      </span>
                    </div>

                    <div className="space-y-2.5 font-mono-code text-xs">
                      {[
                        {
                          q: "Q41: Do you train foundation models on customer production data?",
                          a: "No. Zero-data-retention API agreements are enforced across AWS Bedrock EU (Frankfurt) and GCP Vertex EU (Belgium). Ref: AI-Policy §3.2.",
                        },
                        {
                          q: "Q78: How do you satisfy EU AI Act Article 50 transparency obligations?",
                          a: "All user-facing AI interactions display explicit disclosure banners and maintain immutable audit logs exported quarterly. Ref: Trust-Portal/AI-Act.",
                        },
                      ].map((row) => (
                        <div
                          key={row.q}
                          className="rounded-lg border border-white/10 bg-[#080D19] p-4"
                        >
                          <div className="text-slate-400">{row.q}</div>
                          <div className="mt-2 flex items-start gap-2 text-emerald-300">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            <span>{row.a}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "inventory" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-mono-code text-xs text-emerald-400">
                          LIVE GDPR ART. 28 SUBPROCESSOR REGISTER
                        </div>
                        <h3 className="mt-1 text-lg font-bold text-white">
                          Auto-monitored infrastructure &amp; signed DPAs
                        </h3>
                      </div>
                      <span className="rounded border border-white/15 bg-white/5 px-3 py-1 font-mono-code text-xs text-slate-300">
                        Subscribe to changes (RSS / Email)
                      </span>
                    </div>

                    <div className="overflow-x-auto rounded-lg border border-white/10 bg-[#080D19]">
                      <table className="w-full text-left font-mono-code text-xs">
                        <thead className="border-b border-white/10 text-slate-400">
                          <tr>
                            <th className="px-4 py-3">Subprocessor</th>
                            <th className="px-4 py-3">Region</th>
                            <th className="px-4 py-3">Purpose</th>
                            <th className="px-4 py-3">DPA Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-slate-200">
                          <tr>
                            <td className="px-4 py-3 font-semibold text-white">Hetzner Cloud GmbH</td>
                            <td className="px-4 py-3">Falkenstein, DE (EU)</td>
                            <td className="px-4 py-3">Primary compute &amp; DB</td>
                            <td className="px-4 py-3 text-emerald-400">✓ Signed · SCC N/A</td>
                          </tr>
                          <tr>
                            <td className="px-4 py-3 font-semibold text-white">AWS EMEA SARL</td>
                            <td className="px-4 py-3">eu-central-1 (Frankfurt)</td>
                            <td className="px-4 py-3">LLM inference (Bedrock)</td>
                            <td className="px-4 py-3 text-emerald-400">✓ Signed · ZDR Active</td>
                          </tr>
                          <tr>
                            <td className="px-4 py-3 font-semibold text-white">Stripe Payments Europe</td>
                            <td className="px-4 py-3">Dublin, IE (EU)</td>
                            <td className="px-4 py-3">Billing &amp; VAT invoicing</td>
                            <td className="px-4 py-3 text-emerald-400">✓ Signed · PCI-DSS L1</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Strip */}
      <section id="compare" className="relative z-10 border-b border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-12 max-w-2xl">
            <span className="font-mono-code text-xs uppercase tracking-widest text-emerald-400">
              Why European founders switch
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Enterprise buyer confidence without the €15k US GRC tax.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Globe,
                title: "Public Trust Center in 15 min",
                desc: "Custom domain (trust.yourdomain.com), NDA-gated document vault for pentests & DPAs, and live status badges enterprise CISOs expect.",
              },
              {
                icon: Shield,
                title: "EU AI Act Built-In (Not an Add-On)",
                desc: "Automatic risk tiering (Prohibited / High / Limited / Minimal), Article 50 disclosures, and audit-ready model cards for every LLM endpoint.",
              },
              {
                icon: FileCheck2,
                title: "1-Click Security Questionnaires",
                desc: "Drop any buyer's Excel, CSV, or PDF SIG-Lite questionnaire. Caravela fills answers strictly grounded in your verified Trust Center docs.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 bg-[#0B1120]/80 p-7 transition hover:border-emerald-500/40"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative z-10 border-b border-white/10 bg-[#080D19]/80 py-20">
        <div className="mx-auto max-w-5xl px-5">
          <div className="mb-12 text-center">
            <span className="font-mono-code text-xs uppercase tracking-widest text-emerald-400">
              Transparent SaaS pricing · Cancel anytime
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              10x faster and 10x cheaper than Vanta or Drata.
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-[#0B1120] p-8">
              <div>
                <div className="font-mono-code text-xs uppercase tracking-widest text-slate-400">
                  Starter · Seed Startups
                </div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-mono-code text-4xl font-bold text-white">€99</span>
                  <span className="text-sm text-slate-400">/month</span>
                </div>
                <p className="mt-3 text-sm text-slate-400">
                  Everything needed to look enterprise-ready on your first B2B security review.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-slate-300">
                  {[
                    "Custom-domain Trust Center (trust.company.com)",
                    "EU AI Act Risk Classifier & Model Registry (up to 10 AI systems)",
                    "GDPR Subprocessor page & NDA-gated document vault",
                    "5 Security Questionnaires auto-filled / month",
                    "100% EU hosting (Frankfurt)",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedPlan("Starter (€99/mo)");
                  document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-8 w-full rounded-md border border-white/20 py-3 text-sm font-semibold text-white transition hover:border-emerald-400 hover:text-emerald-300"
              >
                Lock Founding Rate (€49/mo)
              </button>
            </div>

            <div className="relative flex flex-col justify-between rounded-xl border border-emerald-500/50 bg-gradient-to-b from-[#0E1B26] to-[#0B1120] p-8 shadow-[0_0_50px_-20px_rgba(16,185,129,0.4)]">
              <span className="absolute -top-3 right-6 rounded-full bg-emerald-500 px-3 py-1 font-mono-code text-[11px] font-bold uppercase text-[#04100B]">
                Most Popular
              </span>
              <div>
                <div className="font-mono-code text-xs uppercase tracking-widest text-emerald-400">
                  Growth · Series A &amp; AI-Native Teams
                </div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-mono-code text-4xl font-bold text-white">€229</span>
                  <span className="text-sm text-slate-400">/month</span>
                </div>
                <p className="mt-3 text-sm text-slate-300">
                  Continuous compliance evidence + unlimited questionnaire automation for sales teams.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  {[
                    "Unlimited AI systems + Annex IV technical documentation exports",
                    "Unlimited Security Questionnaire Excel/PDF auto-fill",
                    "Automated cloud checks (AWS, GCP, GitHub, Cloudflare)",
                    "ISO 27001 / NIS2 / GDPR policy generator & version history",
                    "Priority onboarding call with an EU Cloud Architect",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedPlan("Growth (€229/mo)");
                  document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-8 w-full rounded-md bg-emerald-500 py-3 text-sm font-bold text-[#04100B] transition hover:bg-emerald-400"
              >
                Lock Founding Rate (€114/mo)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist / Early Access */}
      <section id="waitlist" className="relative z-10 py-20">
        <div className="mx-auto max-w-3xl px-5">
          <div className="rounded-xl border border-white/15 bg-[#0B1120] p-8 sm:p-12">
            <div className="mb-4 flex items-center gap-2 font-mono-code text-xs text-emerald-400">
              <Terminal className="h-4 w-4" />
              FOUNDING COHORT · 50% LIFETIME DISCOUNT FOR FIRST 15 STARTUPS
            </div>
            <h2 className="text-3xl font-bold text-white">
              Get your EU Trust Center live before your next enterprise call.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Drop your work email and website. We&apos;ll pre-generate a draft EU AI Act readiness
              snapshot &amp; Trust Center preview for your domain within 24 hours.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-6 text-emerald-200">
                <div className="flex items-center gap-2 font-bold text-emerald-300">
                  <CheckCircle2 className="h-5 w-5" />
                  You&apos;re in the Founding Cohort queue!
                </div>
                <p className="mt-1 text-sm text-slate-300">
                  We&apos;ll reach out within 24 hours with a personalized Trust Center draft for your
                  startup.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-mono-code text-xs uppercase text-slate-400">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="founder@startup.eu"
                      className="w-full rounded-md border border-white/15 bg-[#060A12] px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono-code text-xs uppercase text-slate-400">
                      Company / Website
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="acme-ai.eu"
                      className="w-full rounded-md border border-white/15 bg-[#060A12] px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <span className="font-mono-code text-xs text-slate-400">
                    Selected tier: <strong className="text-emerald-300">{selectedPlan}</strong>
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-500 px-6 py-3.5 text-sm font-bold text-[#04100B] transition hover:bg-emerald-400 disabled:opacity-60 sm:w-auto"
                  >
                    {submitting ? "Submitting..." : "Request Free Trust Preview"}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 py-8 font-mono-code text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
          <div>
            © {new Date().getFullYear()} Caravela Trust · Built in Europe by MCR Consulting, Lda.
          </div>
          <div className="flex items-center gap-5">
            <Link to="/radar" className="hover:text-emerald-400">
              Caravela Radar
            </Link>
            <Link to="/pulse" className="hover:text-emerald-400">
              Caravela Pulse
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
