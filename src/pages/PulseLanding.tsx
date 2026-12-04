import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  GitPullRequest,
  Layers,
  Mail,
  MessageSquare,
  Send,
  Sparkles,
  Zap,
} from "lucide-react";
import { submitLead } from "@/lib/leadCapture";

type ViewMode = "executive" | "raw";
type ProjectKey = "fintech" | "logistics";

const PROJECTS: Record<
  ProjectKey,
  {
    client: string;
    sprint: string;
    health: string;
    progress: number;
    rawItems: { source: string; ref: string; text: string }[];
    outcomes: { title: string; impact: string }[];
    risks: string;
    nextWeek: string[];
  }
> = {
  fintech: {
    client: "PayBridge EU — Mobile Checkout",
    sprint: "Sprint 14 · Week of Nov 30",
    health: "On Track",
    progress: 86,
    rawItems: [
      { source: "GitHub", ref: "PR #418", text: "feat(payments): add SEPA Instant webhook idempotency + retry queue" },
      { source: "GitHub", ref: "PR #421", text: "fix(ios): resolve 3DS2 modal freeze on Safari 18 WebView" },
      { source: "Jira", ref: "PAY-294", text: "Done · Migrate KYC document upload to signed S3 URLs" },
      { source: "Slack", ref: "#eng-paybridge", text: "Waiting on client bank sandbox cert renewal (expires Dec 12)" },
    ],
    outcomes: [
      {
        title: "SEPA Instant Checkout Ready for Staging",
        impact: "Eliminates duplicate charge edge cases and cuts settlement latency from 24h to <10s.",
      },
      {
        title: "iOS 3DS Checkout Drop-off Fixed",
        impact: "Resolved the Safari modal freeze affecting ~11% of mobile card confirmations.",
      },
      {
        title: "Faster KYC Verification Flow",
        impact: "Direct encrypted document uploads cut onboarding wait time by 60%.",
      },
    ],
    risks: "Need updated bank sandbox certificate from your ops team by Dec 10 to keep production launch on schedule.",
    nextWeek: [
      "End-to-end UAT walkthrough with PayBridge product team (Wednesday)",
      "Production rollout of SEPA Instant for 10% pilot cohort",
    ],
  },
  logistics: {
    client: "IberCargo — Fleet & Customs Portal",
    sprint: "Sprint 8 · Week of Nov 30",
    health: "Needs Input",
    progress: 72,
    rawItems: [
      { source: "GitLab", ref: "MR !192", text: "refactor(customs): parser for AT XML v2.4 manifest schema" },
      { source: "Linear", ref: "IBC-118", text: "Completed · Live GPS geofence alerts for Lisbon/Madrid hubs" },
      { source: "Linear", ref: "IBC-124", text: "Blocked · Carrier API credentials for MRW Spain still pending" },
      { source: "Slack", ref: "#ibercargo-dev", text: "Demo video uploaded to Loom, staging DB seeded with 15k routes" },
    ],
    outcomes: [
      {
        title: "Automated Customs Manifest Compliance",
        impact: "Portal now generates valid v2.4 XML customs declarations with zero manual re-keying.",
      },
      {
        title: "Live Arrival Alerts for Lisbon & Madrid Hubs",
        impact: "Dispatchers receive automatic alerts 30 minutes before truck arrival.",
      },
    ],
    risks: "MRW Spain production API credentials are blocking automated label generation for Spanish routes.",
    nextWeek: [
      "Complete MRW carrier integration once credentials arrive",
      "Train warehouse supervisors on new live hub dashboard",
    ],
  },
};

export default function PulseLanding() {
  const [viewMode, setViewMode] = useState<ViewMode>("executive");
  const [projectKey, setProjectKey] = useState<ProjectKey>("fintech");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("Agency (€169/mo)");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const activeProject = PROJECTS[projectKey];

  useEffect(() => {
    document.title = "Caravela Pulse — Automated Weekly Client Reports for Software Agencies";
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);
    const res = await submitLead({
      email,
      company,
      product: "caravela-pulse",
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
          ? "Please enter a valid agency email address."
          : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <div
      className="min-h-screen bg-white text-zinc-950 selection:bg-indigo-500/20"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      {/* Top strip */}
      <div className="border-b border-zinc-200 bg-zinc-50 text-xs text-zinc-600">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2.5">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-flex h-2 w-2 rounded-full bg-orange-500" />
            Built for Software Houses, Dev Shops &amp; Fractional CTOs
          </div>
          <Link to="/demos" className="font-medium text-zinc-500 transition hover:text-indigo-600">
            ← All Demos
          </Link>
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-orange-500 text-white shadow-sm">
              <Activity className="h-5 w-5" />
            </div>
            <span
              className="text-lg font-extrabold tracking-tight text-zinc-950"
              style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}
            >
              Caravela <span className="text-indigo-600">Pulse</span>
            </span>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-zinc-600 md:flex">
            <a href="#transformer" className="transition hover:text-zinc-950">
              See the Magic
            </a>
            <a href="#workflow" className="transition hover:text-zinc-950">
              Workflow
            </a>
            <a href="#pricing" className="transition hover:text-zinc-950">
              Flat Pricing
            </a>
            <a
              href="#early-access"
              className="rounded-full bg-zinc-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600"
            >
              Try With 1 Client Free
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-indigo-50/50 via-white to-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-semibold text-indigo-700">
              <Zap className="h-3.5 w-3.5 text-orange-500" />
              Zero Friday afternoon status-report writing. Ever again.
            </div>

            <h1
              className="text-4xl font-extrabold leading-[1.06] tracking-tight text-zinc-950 sm:text-5xl lg:text-[60px]"
              style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}
            >
              Turn raw GitHub &amp; Jira activity into{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-orange-500 bg-clip-text text-transparent">
                executive client updates
              </span>{" "}
              every Friday at 4pm.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              Your engineers shouldn&apos;t spend 2 hours writing client emails — and your clients
              shouldn&apos;t have to decode PR titles. <strong>Caravela Pulse</strong> connects to
              GitHub, GitLab, Jira, Linear &amp; Slack and drafts white-label weekly briefs your
              clients love forwarding to their board.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#early-access"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 sm:w-auto"
              >
                Get Founding Agency Access
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#transformer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white px-7 py-3.5 text-sm font-semibold text-zinc-900 transition hover:border-zinc-950 sm:w-auto"
              >
                Compare Raw vs. Client View
              </a>
            </div>
          </div>

          {/* Interactive Transformer Bento Card */}
          <div id="transformer" className="mx-auto mt-14 max-w-5xl">
            <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 p-3 shadow-[0_24px_70px_-24px_rgba(79,70,229,0.22)] sm:p-5">
              {/* Controls bar */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {(["fintech", "logistics"] as ProjectKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setProjectKey(key)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        projectKey === key
                          ? "bg-zinc-950 text-white"
                          : "bg-white text-zinc-600 ring-1 ring-zinc-200 hover:text-zinc-950"
                      }`}
                    >
                      {key === "fintech" ? "Client: PayBridge EU" : "Client: IberCargo"}
                    </button>
                  ))}
                </div>

                {/* Raw vs Executive toggle */}
                <div className="inline-flex rounded-full bg-zinc-200/80 p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode("raw")}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      viewMode === "raw"
                        ? "bg-white text-zinc-950 shadow-sm"
                        : "text-zinc-600 hover:text-zinc-950"
                    }`}
                  >
                    Raw Dev Activity
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("executive")}
                    className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      viewMode === "executive"
                        ? "bg-indigo-600 text-white shadow-sm"
                        : "text-zinc-600 hover:text-zinc-950"
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Friday Client Brief
                  </button>
                </div>
              </div>

              {/* Card Body */}
              {viewMode === "raw" ? (
                <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-zinc-200">
                  <div className="mb-4 flex items-center justify-between font-mono-code text-xs text-zinc-400">
                    <span>INGESTED SIGNALS · GITHUB + JIRA + SLACK</span>
                    <span className="text-orange-400">UNREADABLE FOR CLIENTS</span>
                  </div>
                  <div className="space-y-3 font-mono-code text-xs sm:text-sm">
                    {activeProject.rawItems.map((item) => (
                      <div
                        key={item.ref}
                        className="flex flex-col gap-1 rounded-xl border border-zinc-800 bg-zinc-900/90 p-3.5 sm:flex-row sm:items-center sm:gap-3"
                      >
                        <span className="w-fit rounded bg-indigo-500/20 px-2 py-0.5 text-[11px] font-semibold text-indigo-300">
                          {item.source} · {item.ref}
                        </span>
                        <span className="text-zinc-300">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-100 pb-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600">
                        <Send className="h-3.5 w-3.5" />
                        White-Label Client Digest · Sent Fridays 16:00
                      </div>
                      <h3
                        className="mt-1 text-xl font-bold text-zinc-950 sm:text-2xl"
                        style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}
                      >
                        {activeProject.client}
                      </h3>
                      <div className="mt-0.5 text-xs text-zinc-500">{activeProject.sprint}</div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-[11px] font-medium text-zinc-500">Sprint Progress</div>
                        <div className="font-mono-code text-lg font-bold text-zinc-950">
                          {activeProject.progress}%
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          activeProject.health === "On Track"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-orange-100 text-orange-800"
                        }`}
                      >
                        {activeProject.health}
                      </span>
                    </div>
                  </div>

                  {/* Shipped Business Value */}
                  <div className="mt-6 grid gap-6 lg:grid-cols-12">
                    <div className="space-y-3 lg:col-span-7">
                      <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                        Business Outcomes Shipped This Week
                      </div>
                      {activeProject.outcomes.map((o) => (
                        <div
                          key={o.title}
                          className="rounded-xl border border-zinc-100 bg-zinc-50/80 p-4"
                        >
                          <div className="flex items-center gap-2 font-semibold text-zinc-950">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600" />
                            {o.title}
                          </div>
                          <p className="mt-1 pl-6 text-xs leading-relaxed text-zinc-600">
                            {o.impact}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-4 lg:col-span-5">
                      <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-4">
                        <div className="text-xs font-bold uppercase tracking-wider text-orange-700">
                          Decision / Input Needed
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-800">
                          {activeProject.risks}
                        </p>
                      </div>

                      <div className="rounded-xl border border-zinc-200 bg-white p-4">
                        <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                          Planned For Next Week
                        </div>
                        <ul className="mt-2 space-y-2 text-xs text-zinc-700">
                          {activeProject.nextWeek.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bento Workflow Section */}
      <section id="workflow" className="border-b border-zinc-200 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-12 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Built for Agency Retention
            </span>
            <h2
              className="mt-2 text-3xl font-extrabold text-zinc-950 sm:text-4xl"
              style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}
            >
              Clients don&apos;t churn because of bad code. They churn because of silence.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: GitPullRequest,
                accent: "bg-indigo-50 text-indigo-600",
                title: "Connect Repos & Boards in 2 Min",
                body: "Read-only sync with GitHub, GitLab, Jira, Linear, and Slack. Map repositories and boards to each client workspace cleanly.",
              },
              {
                icon: Clock,
                accent: "bg-orange-50 text-orange-600",
                title: "Human-in-the-Loop Approval",
                body: "Every Friday at 14:00, your Tech Lead or PM gets a ready draft in Slack. Tweak 1 line if needed, hit Approve, and it ships at 16:00.",
              },
              {
                icon: Layers,
                accent: "bg-emerald-50 text-emerald-700",
                title: "100% Your Agency Brand",
                body: "Sent from updates@youragency.com with your logo and live client portal link — zero 'powered by' clutter on Agency plans.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-zinc-200 bg-zinc-50/50 p-7 transition hover:bg-white hover:shadow-md"
              >
                <div className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl ${card.accent}`}>
                  <card.icon className="h-5 w-5" />
                </div>
                <h3
                  className="mb-2 text-lg font-bold text-zinc-950"
                  style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}
                >
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flat Pricing */}
      <section id="pricing" className="border-b border-zinc-200 bg-zinc-50 py-20">
        <div className="mx-auto max-w-5xl px-5">
          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
              No per-developer seat tax
            </span>
            <h2
              className="mt-2 text-3xl font-extrabold text-zinc-950 sm:text-4xl"
              style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}
            >
              Flat agency pricing. Unlimited engineers.
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-8">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Boutique · Small Studios &amp; Fractional CTOs
                </div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span
                    className="text-4xl font-extrabold text-zinc-950"
                    style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}
                  >
                    €69
                  </span>
                  <span className="text-sm text-zinc-500">/month flat</span>
                </div>
                <p className="mt-3 text-sm text-zinc-600">
                  Keep up to 5 retainer clients delighted without touching spreadsheets.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-zinc-700">
                  {[
                    "Up to 5 active client workspaces",
                    "Unlimited developers, repos & Jira/Linear boards",
                    "Automated weekly email + Slack approval workflow",
                    "Business-language narrative translation",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedPlan("Boutique (€69/mo)");
                  document.getElementById("early-access")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-8 w-full rounded-full border border-zinc-950 py-3 text-sm font-bold text-zinc-950 transition hover:bg-zinc-950 hover:text-white"
              >
                Reserve Boutique (€34/mo Founding)
              </button>
            </div>

            <div className="relative flex flex-col justify-between rounded-3xl bg-zinc-950 p-8 text-white shadow-xl">
              <span className="absolute -top-3 right-6 rounded-full bg-gradient-to-r from-indigo-500 to-orange-500 px-3.5 py-1 text-[11px] font-bold uppercase text-white">
                Best for Dev Shops
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                  Agency · Scaling Software Houses
                </div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span
                    className="text-4xl font-extrabold text-white"
                    style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}
                  >
                    €169
                  </span>
                  <span className="text-sm text-zinc-400">/month flat</span>
                </div>
                <p className="mt-3 text-sm text-zinc-300">
                  Full white-label client portal &amp; custom domain across your entire client portfolio.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-zinc-200">
                  {[
                    "Unlimited client workspaces & engineering teams",
                    "100% white-label custom domain (updates.agency.com)",
                    "GitHub, GitLab, Jira, Linear, Slack & Notion connectors",
                    "Multi-language reports (EN, PT, ES, DE, FR)",
                    "Executive risk alerts when sprint velocity slips",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedPlan("Agency (€169/mo)");
                  document.getElementById("early-access")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-8 w-full rounded-full bg-indigo-600 py-3 text-sm font-bold text-white transition hover:bg-indigo-500"
              >
                Reserve Agency (€84/mo Founding)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Form */}
      <section id="early-access" className="py-20">
        <div className="mx-auto max-w-3xl px-5">
          <div className="rounded-3xl border border-zinc-200 bg-gradient-to-br from-indigo-50/70 via-white to-orange-50/50 p-8 sm:p-12">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold text-indigo-600 ring-1 ring-indigo-200">
              <MessageSquare className="h-3.5 w-3.5" />
              Founding Agency Pilot · 50% Lifetime Discount
            </div>
            <h2
              className="text-3xl font-extrabold text-zinc-950"
              style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}
            >
              Let us generate your next Friday client report — free.
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Enter your agency email and we&apos;ll set up a 15-minute live onboarding for one
              client project with zero commitment.
            </p>

            {submitted ? (
              <div className="mt-7 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  You&apos;re on the Founding Agency list!
                </div>
                <p className="mt-1 text-sm text-emerald-800">
                  We&apos;ll reach out within 24 hours to schedule your pilot walkthrough.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-500">
                      Agency Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="cto@youragency.com"
                      className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-950 outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-500">
                      Agency Name &amp; Stack
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. PixelCraft · GitHub + Jira"
                      className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-950 outline-none focus:border-indigo-600"
                    />
                  </div>
                </div>

                {errorMsg && <p className="text-xs font-semibold text-red-600">{errorMsg}</p>}

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <span className="text-xs text-zinc-500">
                    Selected plan: <strong className="text-zinc-950">{selectedPlan}</strong>
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-600 disabled:opacity-60 sm:w-auto"
                  >
                    <Mail className="h-4 w-4" />
                    {submitting ? "Sending..." : "Request Free Pilot"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-200 bg-zinc-50 py-8 text-xs text-zinc-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
          <div>
            © {new Date().getFullYear()} Caravela Pulse · Crafted by MCR Consulting, Lda.
          </div>
          <div className="flex items-center gap-5">
            <Link to="/radar" className="hover:text-zinc-950">
              Caravela Radar
            </Link>
            <Link to="/trust" className="hover:text-zinc-950">
              Caravela Trust
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
