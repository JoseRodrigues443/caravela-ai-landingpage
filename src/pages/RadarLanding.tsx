import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  FileSearch,
  Landmark,
  Mail,
  MessageSquare,
  Radar,
  Scale,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { submitLead } from "@/lib/leadCapture";

interface TenderSample {
  id: string;
  code: string;
  entity: string;
  title: string;
  cpv: string;
  baseValue: string;
  deadline: string;
  source: string;
  fitScore: number;
  verdict: "GO" | "REVER";
  summary: string;
  eliminatory: string[];
  checklist: string[];
}

const TENDERS: TenderSample[] = [
  {
    id: "porto",
    code: "BASE #2026-11482",
    entity: "Município do Porto",
    title: "Desenvolvimento e Manutenção de Plataforma Digital de Licenciamento",
    cpv: "72212000-4 · Software Aplicacional",
    baseValue: "€185.000",
    deadline: "14 dias restantes",
    source: "Portal BASE + DR II Série",
    fitScore: 94,
    verdict: "GO",
    summary:
      "Concurso público sem prévia qualificação para modernização de portal municipal com APIs REST, autenticação Chave Móvel Digital e SLA de 24 meses.",
    eliminatory: [
      "Mínimo 2 projetos anteriores similares > €60k nos últimos 3 anos",
      "Equipa técnica com 1 arquiteto sénior certificado (Cloud/Segurança)",
    ],
    checklist: [
      "DEPS (Documento Europeu Único de Contratação Pública)",
      "Declaração Anexo I do CCP + Certidões Finanças & Segurança Social",
      "Memória descritiva técnica (máx. 25 páginas) + plano de SLA",
    ],
  },
  {
    id: "spms",
    code: "TED EU #2026/S 231",
    entity: "SPMS — Serviços Partilhados do Ministério da Saúde",
    title: "Serviços Especializados de Cloud, Observabilidade e Cibersegurança",
    cpv: "72514000-1 · Gestão de Sistemas",
    baseValue: "€420.000",
    deadline: "21 dias restantes",
    source: "TED Europa + Vortal",
    fitScore: 89,
    verdict: "GO",
    summary:
      "Aquisição de serviços de engenharia de infraestrutura, monitorização 24/7 e conformidade NIS2 para sistemas críticos do SNS.",
    eliminatory: [
      "Certificação ISO 27001 ativa ou consórcio com parceiro certificado",
      "Residência de dados estritamente na União Europeia",
    ],
    checklist: [
      "Comprovativo ISO 27001 / declaração de subcontratação",
      "Proposta de preço unitário por perfil (tabela Anexo III)",
      "Plano de continuidade de negócio e resposta a incidentes",
    ],
  },
  {
    id: "ip",
    code: "BASE #2026-11609",
    entity: "Infraestruturas de Portugal, S.A.",
    title: "Auditoria Técnica e Modernização de Sistemas de Telemetria",
    cpv: "71356000-8 · Serviços Técnicos",
    baseValue: "€92.000",
    deadline: "6 dias restantes",
    source: "Portal BASE + anoGov",
    fitScore: 76,
    verdict: "REVER",
    summary:
      "Concurso com prazo apertado focado em sensores IoT ferroviários e reporting em tempo real. Exige visita técnica presencial obrigatória.",
    eliminatory: [
      "Visita técnica presencial obrigatória até 48h antes do fecho",
      "Caução provisória de 2% exigida na adjudicação",
    ],
    checklist: [
      "Agendar visita técnica via plataforma anoGov",
      "Comprovativo de habilitação técnica em telemetria industrial",
      "Mapa de quantidades preenchido sem alterações de fórmula",
    ],
  },
];

export default function RadarLanding() {
  const [selectedTenderId, setSelectedTenderId] = useState<string>(TENDERS[0].id);
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("Pro (€179/mês)");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const activeTender = TENDERS.find((t) => t.id === selectedTenderId) ?? TENDERS[0];

  useEffect(() => {
    document.title = "Caravela Radar — Inteligência de Concursos Públicos (Portal BASE & TED EU)";
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);
    const res = await submitLead({
      email,
      company,
      product: "caravela-radar",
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
          ? "Por favor introduza um email profissional válido."
          : "Ocorreu um erro ao enviar. Tente novamente."
      );
    }
  };

  return (
    <div
      className="min-h-screen bg-[#FAF8F4] text-[#0B1F3A] selection:bg-[#C86D2D]/20"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      {/* Top institutional bar */}
      <div className="border-b border-[#E4DFD3] bg-[#F3EFE6]/90 text-xs text-[#4A5568]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2.5">
          <div className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-wider text-[#0B1F3A]/80">
            <span className="inline-block h-2 w-2 rounded-full bg-[#C86D2D]" />
            Portal BASE · Diário da República · TED Europa · PT2030
          </div>
          <Link
            to="/demos"
            className="font-medium text-[#0B1F3A]/70 transition hover:text-[#C86D2D]"
          >
            ← Todos os Demos
          </Link>
        </div>
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#E4DFD3] bg-[#FAF8F4]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-[#0B1F3A] text-[#FAF8F4]">
              <Radar className="h-5 w-5 text-[#E89B5B]" />
            </div>
            <div>
              <span className="block text-base font-bold tracking-tight text-[#0B1F3A]">
                Caravela <span className="text-[#C86D2D]">Radar</span>
              </span>
              <span className="block font-mono-code text-[10px] uppercase tracking-widest text-[#6B7280]">
                Contratação Pública PT &amp; EU
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#334155] md:flex">
            <a href="#simulador" className="transition hover:text-[#0B1F3A]">
              Como funciona
            </a>
            <a href="#diferenca" className="transition hover:text-[#0B1F3A]">
              Porquê Radar
            </a>
            <a href="#precos" className="transition hover:text-[#0B1F3A]">
              Preços
            </a>
            <a
              href="#acesso"
              className="rounded-sm bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-[#FAF8F4] transition hover:bg-[#16345C]"
            >
              Pedir 1 concurso analisado grátis
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative border-b border-[#E4DFD3]">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-12 lg:py-24">
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="mb-6 inline-flex w-fit items-center gap-2 border border-[#D8CFBE] bg-[#F3EFE6] px-3 py-1 font-mono-code text-xs uppercase tracking-wider text-[#8C4A1C]">
              <Landmark className="h-3.5 w-3.5" />
              Feito para PMEs e Fornecedores em Portugal
            </div>

            <h1
              className="mb-6 text-4xl leading-[1.06] tracking-tight text-[#0B1F3A] sm:text-5xl lg:text-[58px]"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              Não perca contratos públicos por não ter tempo para ler{" "}
              <span className="italic text-[#C86D2D]">120 páginas</span> de Cadernos de Encargos.
            </h1>

            <p className="mb-8 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              O <strong>Caravela Radar</strong> monitoriza o Portal BASE, Diário da República e TED
              Europa todos os dias, filtra o ruído e entrega no seu email ou WhatsApp o resumo em{" "}
              <strong>30 segundos</strong>: valor base, requisitos eliminatórios e veredito{" "}
              <span className="font-mono-code text-sm font-semibold text-[#0B1F3A]">GO / NO-GO</span>.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#acesso"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C86D2D] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#B25E23]"
              >
                Receber 3 concursos reais do meu setor
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#simulador"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#0B1F3A]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1F3A] transition hover:border-[#0B1F3A]"
              >
                Ver análise de exemplo
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E4DFD3] pt-6">
              <div>
                <div className="font-mono-code text-2xl font-bold text-[#0B1F3A]">30s</div>
                <div className="text-xs text-[#64748B]">Triagem de PDFs técnicos</div>
              </div>
              <div>
                <div className="font-mono-code text-2xl font-bold text-[#0B1F3A]">BASE + TED</div>
                <div className="text-xs text-[#64748B]">Portugal &amp; União Europeia</div>
              </div>
              <div>
                <div className="font-mono-code text-2xl font-bold text-[#C86D2D]">1 contrato</div>
                <div className="text-xs text-[#64748B]">Paga anos de subscrição</div>
              </div>
            </div>
          </div>

          {/* Interactive Portal BASE Analyzer Card */}
          <div id="simulador" className="lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[#D4CBB8] bg-white shadow-[0_20px_50px_-24px_rgba(11,31,58,0.2)]">
              <div className="flex items-center justify-between border-b border-[#E4DFD3] bg-[#0B1F3A] px-5 py-3.5 text-[#FAF8F4]">
                <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider">
                  <FileSearch className="h-4 w-4 text-[#E89B5B]" />
                  Triagem Automática · Exemplo Real
                </div>
                <span className="rounded-sm bg-[#C86D2D]/20 px-2 py-0.5 font-mono-code text-[11px] text-[#F5B982]">
                  CLIQUE PARA EXPLORAR
                </span>
              </div>

              {/* Tender selector tabs */}
              <div className="grid grid-cols-3 border-b border-[#E4DFD3] bg-[#F7F4EE]">
                {TENDERS.map((tender) => {
                  const isActive = tender.id === activeTender.id;
                  return (
                    <button
                      key={tender.id}
                      type="button"
                      onClick={() => setSelectedTenderId(tender.id)}
                      className={`border-r border-[#E4DFD3] px-3 py-3 text-left transition last:border-r-0 ${
                        isActive
                          ? "bg-white font-semibold text-[#0B1F3A] shadow-[inset_0_-2px_0_#C86D2D]"
                          : "text-[#64748B] hover:bg-white/60"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono-code text-[10px] uppercase">{tender.baseValue}</span>
                        <span
                          className={`font-mono-code text-[10px] font-bold ${
                            tender.fitScore >= 85 ? "text-emerald-700" : "text-amber-700"
                          }`}
                        >
                          {tender.fitScore}%
                        </span>
                      </div>
                      <div className="mt-1 truncate text-xs">{tender.entity}</div>
                    </button>
                  );
                })}
              </div>

              {/* Active tender breakdown */}
              <div className="space-y-5 p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="font-mono-code text-[11px] uppercase tracking-wider text-[#64748B]">
                      {activeTender.code} · {activeTender.source}
                    </div>
                    <h3 className="mt-1 text-lg font-bold leading-snug text-[#0B1F3A]">
                      {activeTender.title}
                    </h3>
                    <div className="mt-1 font-mono-code text-xs text-[#475569]">
                      {activeTender.cpv}
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span
                      className={`rounded-sm px-2.5 py-1 font-mono-code text-xs font-bold tracking-wider ${
                        activeTender.verdict === "GO"
                          ? "bg-emerald-100 text-emerald-900"
                          : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      VEREDITO: {activeTender.verdict} ({activeTender.fitScore}%)
                    </span>
                    <span className="mt-1.5 flex items-center gap-1 font-mono-code text-xs text-[#C86D2D]">
                      <Clock className="h-3.5 w-3.5" />
                      {activeTender.deadline}
                    </span>
                  </div>
                </div>

                <p className="border-l-2 border-[#C86D2D] bg-[#FAF8F4] px-4 py-3 text-sm leading-relaxed text-[#334155]">
                  {activeTender.summary}
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-sm border border-amber-200 bg-amber-50/60 p-3.5">
                    <div className="mb-2 flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-amber-900">
                      <ShieldAlert className="h-3.5 w-3.5 text-[#C86D2D]" />
                      Requisitos Eliminatórios
                    </div>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-[#334155]">
                      {activeTender.eliminatory.map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C86D2D]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-sm border border-[#E4DFD3] bg-[#FAF8F4] p-3.5">
                    <div className="mb-2 flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[#0B1F3A]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                      Checklist de Submissão
                    </div>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-[#334155]">
                      {activeTender.checklist.map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Radar vs Traditional Alerts */}
      <section id="diferenca" className="border-b border-[#E4DFD3] py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-12 max-w-2xl">
            <span className="font-mono-code text-xs uppercase tracking-widest text-[#C86D2D]">
              O fim dos alertas de CPV com 90% de ruído
            </span>
            <h2
              className="mt-2 text-3xl text-[#0B1F3A] sm:text-4xl"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              Construído entre os alertas básicos das plataformas e os softwares enterprise de €1.500/mês.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Sparkles,
                title: "Leitura real do Caderno de Encargos",
                body: "Não fazemos apenas match por código CPV. Lemos o PDF completo e destacamos critérios de adjudicação, cauções, habilitações e prazos críticos.",
              },
              {
                icon: MessageSquare,
                title: "Alerta onde a equipa trabalha",
                body: "Receba apenas concursos com score acima do seu limite por Email, WhatsApp ou Slack — todas as manhãs às 08:30.",
              },
              {
                icon: Scale,
                title: "Histórico do Portal BASE incluído",
                body: "Veja quem ganhou concursos semelhantes na mesma entidade adjudicante e qual foi o desconto médio face ao preço base.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-sm border border-[#E4DFD3] bg-white p-7 transition hover:border-[#0B1F3A]/40"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#F3EFE6] text-[#C86D2D]">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-[#0B1F3A]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#475569]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="precos" className="border-b border-[#E4DFD3] bg-[#F3EFE6]/60 py-20">
        <div className="mx-auto max-w-5xl px-5">
          <div className="mb-12 text-center">
            <span className="font-mono-code text-xs uppercase tracking-widest text-[#C86D2D]">
              Preços transparentes · Sem fidelização anual obrigatória
            </span>
            <h2
              className="mt-2 text-3xl text-[#0B1F3A] sm:text-4xl"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              Planos pensados para PMEs que concorrem a sério.
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Starter */}
            <div className="flex flex-col justify-between rounded-sm border border-[#D8CFBE] bg-white p-8">
              <div>
                <div className="font-mono-code text-xs uppercase tracking-widest text-[#64748B]">
                  Starter · Portugal
                </div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-mono-code text-4xl font-bold text-[#0B1F3A]">€79</span>
                  <span className="text-sm text-[#64748B]">/mês</span>
                </div>
                <p className="mt-3 text-sm text-[#475569]">
                  Ideal para PMEs e consultoras que monitorizam concursos nacionais no Portal BASE e DR.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-[#334155]">
                  {[
                    "Monitorização diária Portal BASE + Diário da República",
                    "Até 25 análises completas de Cadernos de Encargos / mês",
                    "Alertas diários por Email e WhatsApp",
                    "Checklist de documentos obrigatórios (CCP)",
                    "Até 3 utilizadores incluídos",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C86D2D]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedPlan("Starter (€79/mês)");
                  document.getElementById("acesso")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-8 w-full rounded-sm border border-[#0B1F3A] py-3 text-sm font-semibold text-[#0B1F3A] transition hover:bg-[#0B1F3A] hover:text-white"
              >
                Reservar Starter (50% desc. Founding)
              </button>
            </div>

            {/* Pro */}
            <div className="relative flex flex-col justify-between rounded-sm border-2 border-[#0B1F3A] bg-[#0B1F3A] p-8 text-[#FAF8F4]">
              <span className="absolute -top-3 right-6 rounded-sm bg-[#C86D2D] px-3 py-1 font-mono-code text-[11px] font-bold uppercase tracking-wider text-white">
                Mais escolhido
              </span>
              <div>
                <div className="font-mono-code text-xs uppercase tracking-widest text-[#E89B5B]">
                  Pro · Ibéria &amp; Europa
                </div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-mono-code text-4xl font-bold text-white">€179</span>
                  <span className="text-sm text-[#CBD5E1]">/mês</span>
                </div>
                <p className="mt-3 text-sm text-[#CBD5E1]">
                  Para equipas comerciais que concorrem em Portugal, Espanha (PLACE), TED Europa e fundos PT2030.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-[#E2E8F0]">
                  {[
                    "Tudo no Starter + TED Europa + PT2030",
                    "Análises ilimitadas de Cadernos de Encargos & peças",
                    "Inteligência competitiva: histórico de concorrentes e descontos",
                    "Rascunho automático da memória descritiva e matriz de requisitos",
                    "Utilizadores ilimitados + integração Slack/CRM",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E89B5B]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedPlan("Pro (€179/mês)");
                  document.getElementById("acesso")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-8 w-full rounded-sm bg-[#C86D2D] py-3 text-sm font-semibold text-white transition hover:bg-[#D97A36]"
              >
                Reservar Pro (50% desc. Founding)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Capture / Pilot CTA */}
      <section id="acesso" className="py-20">
        <div className="mx-auto max-w-3xl px-5">
          <div className="rounded-sm border border-[#D4CBB8] bg-white p-8 shadow-sm sm:p-12">
            <div className="mb-6 flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[#C86D2D]">
              <TrendingUp className="h-4 w-4" />
              Programa Piloto · Primeiras 15 empresas com 50% de desconto vitalício
            </div>
            <h2
              className="text-3xl text-[#0B1F3A] sm:text-4xl"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              Teste sem compromisso: enviamos-lhe 3 concursos abertos do seu setor já analisados.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              Deixe o seu email profissional e o nome da sua empresa. Em menos de 24h enviamos um
              relatório gratuito com oportunidades reais abertas hoje no Portal BASE.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-sm border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                  Pedido registado com sucesso!
                </div>
                <p className="mt-1 text-sm text-emerald-800">
                  Vamos analisar o perfil da sua empresa no Portal BASE e enviar-lhe 3 concursos
                  relevantes para o seu email dentro de 24 horas.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-mono-code text-xs uppercase tracking-wider text-[#475569]">
                      Email profissional *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nome@empresa.pt"
                      className="w-full rounded-sm border border-[#D4CBB8] bg-[#FAF8F4] px-4 py-3 text-sm text-[#0B1F3A] outline-none focus:border-[#0B1F3A]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono-code text-xs uppercase tracking-wider text-[#475569]">
                      Empresa / Setor ou NIF
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Ex: Consultoria IT / Engenharia"
                      className="w-full rounded-sm border border-[#D4CBB8] bg-[#FAF8F4] px-4 py-3 text-sm text-[#0B1F3A] outline-none focus:border-[#0B1F3A]"
                    />
                  </div>
                </div>

                {errorMsg && <p className="text-xs font-medium text-red-700">{errorMsg}</p>}

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <span className="font-mono-code text-xs text-[#64748B]">
                    Plano de interesse: <strong className="text-[#0B1F3A]">{selectedPlan}</strong>
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0B1F3A] px-6 py-3.5 text-sm font-semibold text-[#FAF8F4] transition hover:bg-[#16345C] disabled:opacity-60 sm:w-auto"
                  >
                    <Mail className="h-4 w-4 text-[#E89B5B]" />
                    {submitting ? "A enviar..." : "Pedir relatório grátis"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E4DFD3] bg-[#F3EFE6]/70 py-8 text-xs text-[#64748B]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
          <div>
            © {new Date().getFullYear()} Caravela Radar · Um produto{" "}
            <a
              href="https://mcrconsulting.eu"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-[#0B1F3A]"
            >
              MCR Consulting, Lda
            </a>{" "}
            (Porto, Portugal).
          </div>
          <div className="flex items-center gap-5">
            <Link to="/trust" className="hover:text-[#0B1F3A]">
              Caravela Trust
            </Link>
            <Link to="/pulse" className="hover:text-[#0B1F3A]">
              Caravela Pulse
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
