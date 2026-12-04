export type CaravelaProduct = "caravela-radar" | "caravela-trust" | "caravela-pulse";

export interface LeadPayload {
  email: string;
  company?: string;
  product: CaravelaProduct;
  plan?: string;
  notes?: string;
}

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xblywvwl";

export async function submitLead(payload: LeadPayload): Promise<{ ok: boolean; error?: string }> {
  const trimmedEmail = payload.email.trim();
  if (!trimmedEmail || !trimmedEmail.includes("@") || !trimmedEmail.includes(".")) {
    return { ok: false, error: "invalid_email" };
  }

  try {
    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        ...payload,
        email: trimmedEmail,
        sourcePath: typeof window !== "undefined" ? window.location.pathname : "",
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!res.ok) {
      return { ok: false, error: "server_error" };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "network_error" };
  }
}
