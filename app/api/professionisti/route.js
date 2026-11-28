const PROFESSIONI = ["Avvocato", "Studio medico", "Commercialista", "Altro"];

const CONSENSO_TESTO =
  "Ho letto l'informativa privacy e acconsento a ricevere comunicazioni commerciali da EffettoWeb.";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

const rateLimitStore =
  globalThis.__ewProfessionistiRateLimit ||
  (globalThis.__ewProfessionistiRateLimit = new Map());

function getIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  const hits = (rateLimitStore.get(ip) || []).filter(
    (timestamp) => now - timestamp < WINDOW_MS
  );
  hits.push(now);
  rateLimitStore.set(ip, hits);
  if (rateLimitStore.size > 5000) rateLimitStore.clear();
  return hits.length > MAX_REQUESTS;
}

function clean(value, maxLength) {
  return String(value ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, maxLength);
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Richiesta non valida." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return Response.json({ error: "Richiesta non valida." }, { status: 400 });
  }

  const ip = getIp(request);
  if (isRateLimited(ip)) {
    return Response.json(
      { error: "Troppi invii. Riprova tra qualche minuto." },
      { status: 429 }
    );
  }

  if (clean(body.website, 200)) {
    return Response.json({ ok: true });
  }

  const nome = clean(body.nome, 80);
  const cognome = clean(body.cognome, 80);
  const email = clean(body.email, 160).toLowerCase();
  const studio = clean(body.studio, 120);
  const professione = clean(body.professione, 40);
  const consenso = body.consenso === true;
  const elapsed = Number(body.elapsed);

  const invalidFields = [];
  if (!nome) invalidFields.push("nome");
  if (!cognome) invalidFields.push("cognome");
  if (!isEmail(email)) invalidFields.push("email");
  if (!PROFESSIONI.includes(professione)) invalidFields.push("professione");
  if (!consenso) invalidFields.push("consenso");
  if (!Number.isFinite(elapsed) || elapsed < 1500) invalidFields.push("elapsed");

  if (invalidFields.length > 0) {
    return Response.json(
      { error: "Controlla i campi e riprova.", fields: invalidFields },
      { status: 400 }
    );
  }

  const utm = body.utm && typeof body.utm === "object" ? body.utm : {};
  const fonte =
    [
      clean(utm.source, 60),
      clean(utm.medium, 60),
      clean(utm.campaign, 80),
    ]
      .filter(Boolean)
      .join(" / ") || "diretto";

  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);
  const templateId = Number(process.env.BREVO_DOI_TEMPLATE_ID);
  const siteUrl = (
    process.env.SITE_URL || "https://www.effettoweb.com"
  ).replace(/\/$/, "");

  if (!apiKey || !listId || !templateId) {
    console.error(
      "Configurazione Brevo mancante: BREVO_API_KEY, BREVO_LIST_ID, BREVO_DOI_TEMPLATE_ID"
    );
    return Response.json(
      { error: "Servizio temporaneamente non disponibile." },
      { status: 503 }
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  let brevoResponse;
  try {
    brevoResponse = await fetch(
      "https://api.brevo.com/v3/contacts/doubleOptinConfirmation",
      {
        method: "POST",
        headers: {
          accept: "application/json",
          "content-type": "application/json",
          "api-key": apiKey,
        },
        body: JSON.stringify({
          email,
          attributes: {
            FIRSTNAME: nome,
            LASTNAME: cognome,
            STUDIO: studio,
            PROFESSIONE: professione,
            FONTE: fonte,
            CONSENSO_TESTO,
            CONSENSO_DATA: new Date().toISOString().slice(0, 10),
          },
          includeListIds: [listId],
          templateId,
          redirectionUrl: `${siteUrl}/professionisti/grazie?prof=${encodeURIComponent(
            professione
          )}`,
        }),
        signal: controller.signal,
      }
    );
  } catch (error) {
    console.error("Errore di rete verso Brevo", error);
    return Response.json(
      { error: "Servizio temporaneamente non disponibile." },
      { status: 502 }
    );
  } finally {
    clearTimeout(timeout);
  }

  if (!brevoResponse.ok) {
    const detail = await brevoResponse.json().catch(() => ({}));
    const message = String(detail?.message || detail?.code || "");

    if (brevoResponse.status === 400 && /exist|duplicate/i.test(message)) {
      return Response.json({ ok: true });
    }

    console.error("Errore Brevo", brevoResponse.status, detail);
    return Response.json(
      { error: "Servizio temporaneamente non disponibile." },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
