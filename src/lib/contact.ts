export interface ContactPayload {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export interface ContactResult {
  ok: boolean;
  message: string;
}

/**
 * ─── Integration point ────────────────────────────────────────────────────
 * This function currently simulates a successful submission so the form is
 * fully functional on its own. To wire up a real backend, replace the body
 * with one of:
 *
 *   1. Next.js API route + Resend:
 *        await fetch("/api/contact", { method: "POST", body: JSON.stringify(payload) })
 *
 *   2. Formspree:
 *        await fetch("https://formspree.io/f/YOUR_FORM_ID", { method: "POST", ... })
 *
 *   3. EmailJS:
 *        await emailjs.send(SERVICE_ID, TEMPLATE_ID, payload, { publicKey: KEY })
 *
 * The form component only consumes `{ ok, message }`, so the swap is local.
 * ───────────────────────────────────────────────────────────────────────────
 */
export async function sendContactMessage(payload: ContactPayload): Promise<ContactResult> {
  // Simulated network latency for a realistic loading state.
  await new Promise((resolve) => setTimeout(resolve, 900));

  if (!payload.email.includes("@")) {
    return { ok: false, message: "That email address doesn't look right." };
  }

  // In the live implementation this is where the request would resolve.
  return {
    ok: true,
    message: `Thanks, ${payload.name.split(" ")[0] || "there"} — your message about “${payload.projectType}” is in. Expect a reply ${"within 48 hours"}.`,
  };
}
