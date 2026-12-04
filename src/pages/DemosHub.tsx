import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Activity, ArrowUpRight, Compass, Radar, ShieldCheck } from "lucide-react";

const PRODUCTS = [
  {
    slug: "/radar",
    name: "Caravela Radar",
    tag: "Portugal & EU · Concursos Públicos",
    price: "Desde €79/mês",
    headline: "Triagem automática do Portal BASE & TED Europa em 30 segundos.",
    description:
      "Monitorização diária de concursos públicos, leitura de Cadernos de Encargos com veredito GO/NO-GO, requisitos eliminatórios e alertas via Email/WhatsApp.",
    cta: "Abrir /radar",
    icon: Radar,
    cardClass: "bg-[#FAF8F4] text-[#0B1F3A] border-[#D8CFBE] hover:border-[#C86D2D]",
    badgeClass: "bg-[#F3EFE6] text-[#8C4A1C] border-[#D8CFBE]",
    iconBoxClass: "bg-[#0B1F3A] text-[#E89B5B]",
    ctaClass: "bg-[#C86D2D] text-white group-hover:bg-[#B25E23]",
    headingFont: "'Instrument Serif', Georgia, serif",
    headingSize: "text-3xl",
  },
  {
    slug: "/trust",
    name: "Caravela Trust",
    tag: "Europe · EU AI Act & Security",
    price: "From €99/mo",
    headline: "EU AI Act & Security Trust Center live in 15 minutes.",
    description:
      "Publish a sovereign trust.company.eu portal, classify production AI models, and auto-answer 150-row enterprise security questionnaires — 100% EU-hosted.",
    cta: "Open /trust",
    icon: ShieldCheck,
    cardClass: "bg-[#060A12] text-white border-emerald-500/30 hover:border-emerald-400",
    badgeClass: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
    iconBoxClass: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
    ctaClass: "bg-emerald-500 text-[#04100B] group-hover:bg-emerald-400",
    headingFont: "'Space Grotesk', system-ui, sans-serif",
    headingSize: "text-2xl font-bold",
  },
  {
    slug: "/pulse",
    name: "Caravela Pulse",
    tag: "Global · Software Agencies",
    price: "From €69/mo flat",
    headline: "Automated Friday executive client reports from GitHub & Jira.",
    description:
      "Turn raw pull requests, Jira/Linear boards, and Slack threads into white-label weekly digests your retainer clients actually read and forward.",
    cta: "Open /pulse",
    icon: Activity,
    cardClass:
      "bg-gradient-to-br from-indigo-50 via-white to-orange-50 text-zinc-950 border-indigo-200 hover:border-indigo-500",
    badgeClass: "bg-indigo-100 text-indigo-700 border-indigo-200",
    iconBoxClass: "bg-gradient-to-br from-indigo-600 to-orange-500 text-white",
    ctaClass: "bg-zinc-950 text-white group-hover:bg-indigo-600",
    headingFont: "'Outfit', system-ui, sans-serif",
    headingSize: "text-2xl font-extrabold",
  },
];

export default function DemosHub() {
  useEffect(() => {
    document.title = "Caravela Demos — Private Product Showcase";
  }, []);

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] text-slate-900"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0A2342] text-[#34D1B6]">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-base font-bold tracking-tight text-[#0A2342]">
                caravela<span className="text-[#2CA58D]">.io</span> / demos
              </span>
              <span className="block font-mono-code text-[10px] uppercase tracking-widest text-slate-400">
                Private Validation Hub · MCR Consulting
              </span>
            </div>
          </div>

          <Link
            to="/"
            className="text-xs font-semibold text-slate-500 transition hover:text-[#0A2342]"
          >
            ← caravela.io
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 font-mono-code text-xs text-slate-600 shadow-sm">
            3 SaaS Concepts · Distinct Themes &amp; Positioning
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#0A2342] sm:text-5xl">
            Caravela SaaS Demos
          </h1>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Select any landing page below to test its interactive widget, pricing tiers, and lead
            capture flow.
          </p>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Link
              key={p.slug}
              to={p.slug}
              className={`group flex flex-col justify-between rounded-2xl border p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${p.cardClass}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${p.iconBoxClass}`}>
                    <p.icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono-code text-[11px] font-semibold ${p.badgeClass}`}
                  >
                    {p.price}
                  </span>
                </div>

                <div className="mt-5 font-mono-code text-[11px] uppercase tracking-wider opacity-70">
                  {p.tag}
                </div>
                <div className="mt-1 text-sm font-bold opacity-90">{p.name}</div>

                <h2
                  className={`mt-3 leading-tight ${p.headingSize}`}
                  style={{ fontFamily: p.headingFont }}
                >
                  {p.headline}
                </h2>

                <p className="mt-3 text-sm leading-relaxed opacity-75">{p.description}</p>
              </div>

              <div
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition ${p.ctaClass}`}
              >
                {p.cta}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </main>

      <footer className="border-t border-slate-200 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Caravela · Built in Porto, Portugal by MCR Consulting, Lda.
      </footer>
    </div>
  );
}
