import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Lock } from "lucide-react";

const EXPECTED_SHA256 = "4996d9d55dbc8feab09020309537638fff4e2478477cd2c893d767ed3cc87045";
const STORAGE_KEY = "caravela_preview_unlocked_v1";

type GateVariant = "demos" | "radar" | "trust" | "pulse";

const VARIANT_STYLES: Record<
  GateVariant,
  {
    pageBg: string;
    card: string;
    badge: string;
    title: string;
    input: string;
    button: string;
    label: string;
    subtitle: string;
  }
> = {
  demos: {
    pageBg: "bg-[#F8FAFC] text-[#0A2342]",
    card: "border-slate-200 bg-white shadow-lg",
    badge: "bg-slate-100 text-[#0A2342]",
    title: "Caravela Demos",
    input: "border-slate-300 bg-white text-[#0A2342] focus:border-[#2CA58D]",
    button: "bg-[#0A2342] text-white hover:bg-[#1D3557]",
    label: "Private Hub",
    subtitle: "Enter the preview password to access Radar, Trust, and Pulse demos.",
  },
  radar: {
    pageBg: "bg-[#FAF8F4] text-[#0B1F3A]",
    card: "border-[#D4CBB8] bg-white shadow-sm",
    badge: "bg-[#F3EFE6] text-[#C86D2D]",
    title: "Caravela Radar",
    input: "border-[#D4CBB8] bg-[#FAF8F4] text-[#0B1F3A] focus:border-[#0B1F3A]",
    button: "bg-[#0B1F3A] text-[#FAF8F4] hover:bg-[#16345C]",
    label: "Acesso Reservado",
    subtitle: "Introduza a password de preview para aceder ao Caravela Radar.",
  },
  trust: {
    pageBg: "bg-[#060A12] text-white",
    card: "border-white/15 bg-[#0B1120] shadow-2xl",
    badge: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30",
    title: "Caravela Trust",
    input: "border-white/15 bg-[#060A12] text-white focus:border-emerald-400",
    button: "bg-emerald-500 text-[#04100B] hover:bg-emerald-400 font-bold",
    label: "Restricted Preview",
    subtitle: "Enter the preview password to unlock Caravela Trust.",
  },
  pulse: {
    pageBg: "bg-zinc-50 text-zinc-950",
    card: "border-zinc-200 bg-white shadow-lg",
    badge: "bg-indigo-50 text-indigo-600",
    title: "Caravela Pulse",
    input: "border-zinc-300 bg-white text-zinc-950 focus:border-indigo-600",
    button: "bg-indigo-600 text-white hover:bg-indigo-700",
    label: "Private Preview",
    subtitle: "Enter the preview password to unlock Caravela Pulse.",
  },
};

async function sha256Hex(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export default function PasswordGate({
  variant,
  children,
}: {
  variant: GateVariant;
  children: ReactNode;
}) {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);

  if (unlocked) {
    return <>{children}</>;
  }

  const style = VARIANT_STYLES[variant];

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setChecking(true);
    try {
      const hash = await sha256Hex(password);
      if (hash === EXPECTED_SHA256) {
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          // ignore storage restrictions
        }
        setUnlocked(true);
      } else {
        setError(variant === "radar" ? "Password incorreta." : "Incorrect password.");
      }
    } catch {
      setError(variant === "radar" ? "Erro ao validar password." : "Unable to verify password.");
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className={`flex min-h-screen items-center justify-center px-4 ${style.pageBg}`}>
      <div className={`w-full max-w-md rounded-2xl border p-8 ${style.card}`}>
        <div className="mb-6 flex items-center justify-between">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-code text-xs font-semibold ${style.badge}`}
          >
            <Lock className="h-3.5 w-3.5" />
            {style.label}
          </span>
          <Link to="/" className="text-xs opacity-60 transition hover:opacity-100">
            ← caravela.io
          </Link>
        </div>

        <h1 className="text-2xl font-bold tracking-tight">{style.title}</h1>
        <p className="mt-2 text-sm opacity-75">{style.subtitle}</p>

        <form onSubmit={handleUnlock} className="mt-6 space-y-4">
          <input
            type="password"
            autoFocus
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className={`w-full rounded-lg border px-4 py-3 text-sm outline-none transition ${style.input}`}
          />

          {error && <p className="text-xs font-semibold text-rose-500">{error}</p>}

          <button
            type="submit"
            disabled={checking}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition disabled:opacity-60 ${style.button}`}
          >
            {checking ? "..." : variant === "radar" ? "Desbloquear" : "Unlock Preview"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
