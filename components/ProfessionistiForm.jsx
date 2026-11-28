"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const PROFESSIONI = ["Avvocato", "Studio medico", "Commercialista", "Altro"];

const inputStyle = {
  fontFamily: "var(--font-instrument-sans), sans-serif",
  fontSize: 15,
  padding: "14px 16px",
  borderRadius: 14,
  border: "1px solid rgba(0, 0, 0, 0.1)",
  background: "#fff",
  color: "#0f0f1a",
  outline: "none",
  width: "100%",
  transition: "border-color 0.2s",
};

const labelStyle = {
  display: "block",
  fontFamily: "var(--font-instrument-sans), sans-serif",
  fontSize: 13,
  fontWeight: 500,
  color: "#666",
  marginBottom: 6,
};

export default function ProfessionistiForm() {
  const [form, setForm] = useState({
    nome: "",
    cognome: "",
    email: "",
    studio: "",
    professione: "",
    consenso: false,
    website: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const mountedAt = useRef(0);

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  const update = (field) => (event) => {
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");

    const params = new URLSearchParams(window.location.search);
    const utm = {
      source: params.get("utm_source") || "",
      medium: params.get("utm_medium") || "",
      campaign: params.get("utm_campaign") || "",
    };

    try {
      const res = await fetch("/api/professionisti", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          utm,
          elapsed: Date.now() - mountedAt.current,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(
          data.error || "Qualcosa non ha funzionato. Riprova tra poco."
        );
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setError("Connessione non riuscita. Controlla la rete e riprova.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        style={{
          background: "#fff",
          border: "1px solid rgba(99, 102, 241, 0.25)",
          borderRadius: 20,
          padding: "32px 28px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-instrument-serif), serif",
            fontSize: 24,
            color: "#0f0f1a",
            marginBottom: 10,
          }}
        >
          Controlla la tua email
        </p>
        <p
          style={{
            fontFamily: "var(--font-instrument-sans), sans-serif",
            fontSize: 15,
            lineHeight: 1.6,
            color: "#666",
          }}
        >
          Ti abbiamo inviato un&apos;email: conferma l&apos;iscrizione per
          ricevere la guida. Se non la vedi, controlla anche la cartella spam.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-busy={status === "sending"}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 16,
        background: "#fff",
        border: "1px solid rgba(0, 0, 0, 0.06)",
        borderRadius: 20,
        padding: 24,
      }}
    >
      <div style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }} aria-hidden="true">
        <label htmlFor="website">Non compilare questo campo</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={update("website")}
        />
      </div>

      <div>
        <label htmlFor="nome" style={labelStyle}>
          Nome
        </label>
        <input
          id="nome"
          name="nome"
          type="text"
          required
          autoComplete="given-name"
          value={form.nome}
          onChange={update("nome")}
          style={inputStyle}
          onFocus={(e) => (e.currentTarget.style.borderColor = "#6366f1")}
          onBlur={(e) =>
            (e.currentTarget.style.borderColor = "rgba(0, 0, 0, 0.1)")
          }
        />
      </div>

      <div>
        <label htmlFor="cognome" style={labelStyle}>
          Cognome
        </label>
        <input
          id="cognome"
          name="cognome"
          type="text"
          required
          autoComplete="family-name"
          value={form.cognome}
          onChange={update("cognome")}
          style={inputStyle}
          onFocus={(e) => (e.currentTarget.style.borderColor = "#6366f1")}
          onBlur={(e) =>
            (e.currentTarget.style.borderColor = "rgba(0, 0, 0, 0.1)")
          }
        />
      </div>

      <div>
        <label htmlFor="email" style={labelStyle}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={form.email}
          onChange={update("email")}
          aria-describedby="email-hint"
          style={inputStyle}
          onFocus={(e) => (e.currentTarget.style.borderColor = "#6366f1")}
          onBlur={(e) =>
            (e.currentTarget.style.borderColor = "rgba(0, 0, 0, 0.1)")
          }
        />
        <span
          id="email-hint"
          style={{
            display: "block",
            fontFamily: "var(--font-instrument-sans), sans-serif",
            fontSize: 12,
            color: "#aaa",
            marginTop: 4,
          }}
        >
          Ti invieremo qui il link di conferma.
        </span>
      </div>

      <div>
        <label htmlFor="studio" style={labelStyle}>
          Nome dello studio (facoltativo)
        </label>
        <input
          id="studio"
          name="studio"
          type="text"
          autoComplete="organization"
          value={form.studio}
          onChange={update("studio")}
          style={inputStyle}
          onFocus={(e) => (e.currentTarget.style.borderColor = "#6366f1")}
          onBlur={(e) =>
            (e.currentTarget.style.borderColor = "rgba(0, 0, 0, 0.1)")
          }
        />
      </div>

      <div style={{ gridColumn: "1 / -1" }}>
        <label htmlFor="professione" style={labelStyle}>
          Professione
        </label>
        <select
          id="professione"
          name="professione"
          required
          value={form.professione}
          onChange={update("professione")}
          style={{ ...inputStyle, appearance: "none" }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "#6366f1")}
          onBlur={(e) =>
            (e.currentTarget.style.borderColor = "rgba(0, 0, 0, 0.1)")
          }
        >
          <option value="" disabled>
            Seleziona la tua professione
          </option>
          {PROFESSIONI.map((professione) => (
            <option key={professione} value={professione}>
              {professione}
            </option>
          ))}
        </select>
      </div>

      <div style={{ gridColumn: "1 / -1", display: "flex", gap: 10 }}>
        <input
          id="consenso"
          name="consenso"
          type="checkbox"
          required
          checked={form.consenso}
          onChange={update("consenso")}
          style={{ marginTop: 3, width: 18, height: 18, flexShrink: 0, accentColor: "#6366f1" }}
        />
        <label
          htmlFor="consenso"
          style={{
            fontFamily: "var(--font-instrument-sans), sans-serif",
            fontSize: 13,
            lineHeight: 1.5,
            color: "#666",
          }}
        >
          Ho letto l&apos;informativa privacy e acconsento a ricevere
          comunicazioni commerciali da EffettoWeb.
        </label>
      </div>

      <div style={{ gridColumn: "1 / -1" }}>
        <button
          type="submit"
          disabled={status === "sending"}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            width: "100%",
            padding: "15px 32px",
            borderRadius: 32,
            background: "var(--btn-gradient)",
            color: "#fff",
            fontFamily: "var(--font-instrument-sans), sans-serif",
            fontSize: 15,
            fontWeight: 600,
            border: "1px solid #6366f1",
            cursor: status === "sending" ? "wait" : "pointer",
            opacity: status === "sending" ? 0.7 : 1,
            boxShadow:
              "0 12px 40px rgba(0, 0, 0, 0.25), 0 4px 12px rgba(0, 0, 0, 0.12), 0 1px 3px rgba(0, 0, 0, 0.1)",
            transition: "filter 0.2s, box-shadow 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.filter = "brightness(0.85)";
            e.currentTarget.style.boxShadow = "none";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.filter = "brightness(1)";
            e.currentTarget.style.boxShadow =
              "0 12px 40px rgba(0, 0, 0, 0.25), 0 4px 12px rgba(0, 0, 0, 0.12), 0 1px 3px rgba(0, 0, 0, 0.1)";
          }}
        >
          {status === "sending" ? "Invio in corso..." : "Scarica la guida gratuita"}
        </button>
        <p
          style={{
            fontFamily: "var(--font-instrument-sans), sans-serif",
            fontSize: 12,
            color: "#aaa",
            textAlign: "center",
            marginTop: 10,
          }}
        >
          Nessuno spam: confermi tu l&apos;iscrizione via email. Puoi
          cancellarti quando vuoi.
        </p>
      </div>

      <div aria-live="polite" style={{ gridColumn: "1 / -1" }}>
        {status === "error" && (
          <p
            role="alert"
            style={{
              fontFamily: "var(--font-instrument-sans), sans-serif",
              fontSize: 13,
              color: "#dc2626",
              textAlign: "center",
            }}
          >
            {error} Se il problema continua, scrivici a{" "}
            <a
              href="mailto:umberto@effettoweb.com"
              style={{ color: "#6366f1", textDecoration: "underline" }}
            >
              umberto@effettoweb.com
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
