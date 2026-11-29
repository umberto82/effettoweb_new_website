import Link from "next/link";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";

export const metadata = {
  title: "Grazie! La tua guida è pronta",
  description:
    "Iscrizione confermata. Scarica la guida con i 7 controlli per il sito del tuo studio.",
  robots: {
    index: false,
    follow: false,
  },
};

const GUIDES = {
  Avvocato: {
    href: "/guides/guida-studi-legali.pdf?v=2",
    label: "studi legali",
  },
  "Studio medico": {
    href: "/guides/guida-studi-medici.pdf?v=2",
    label: "studi medici",
  },
  Commercialista: {
    href: "/guides/guida-commercialisti.pdf?v=2",
    label: "commercialisti",
  },
  Altro: {
    href: "/guides/guida-professionisti.pdf?v=2",
    label: "attività e studi",
  },
};

export default async function GraziePage({ searchParams }) {
  const params = await searchParams;
  const rawProf = Array.isArray(params.prof) ? params.prof[0] : params.prof;
  const prof = rawProf && GUIDES[rawProf] ? rawProf : "Altro";
  const guide = GUIDES[prof];

  return (
    <>
      <Header />
      <main className="prof-hero">
        <div style={{ maxWidth: 620, margin: "0 auto", textAlign: "center" }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              background: "rgba(99, 102, 241, 0.1)",
              color: "#6366f1",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
            }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 13l4 4L19 7"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h1
            style={{
              fontFamily: "var(--font-instrument-serif), serif",
              fontSize: "clamp(30px, 4.5vw, 46px)",
              fontWeight: 400,
              lineHeight: 1.15,
              color: "#0f0f1a",
              marginBottom: 16,
            }}
          >
            Grazie, l&apos;iscrizione è confermata
          </h1>

          <p
            style={{
              fontFamily: "var(--font-instrument-sans), sans-serif",
              fontSize: 17,
              lineHeight: 1.6,
              color: "#777",
              marginBottom: 32,
            }}
          >
            La guida per {guide.label} è pronta. Scaricala qui sotto: sono i 7
            controlli da fare sul sito del tuo studio.
          </p>

          <a
            href={guide.href}
            download
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "15px 36px",
              borderRadius: 32,
              background: "var(--btn-gradient)",
              color: "#fff",
              fontFamily: "var(--font-instrument-sans), sans-serif",
              fontSize: 15,
              fontWeight: 600,
              border: "1px solid #6366f1",
              boxShadow:
                "0 12px 40px rgba(0, 0, 0, 0.25), 0 4px 12px rgba(0, 0, 0, 0.12), 0 1px 3px rgba(0, 0, 0, 0.1)",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Scarica la guida (PDF)
          </a>

          <p
            style={{
              fontFamily: "var(--font-instrument-sans), sans-serif",
              fontSize: 14,
              lineHeight: 1.6,
              color: "#999",
              marginTop: 32,
            }}
          >
            Vuoi parlare del sito del tuo studio?{" "}
            <Link
              href="/contatti"
              style={{ color: "#6366f1", textDecoration: "underline" }}
            >
              Scrivici
            </Link>
            . Se il download non parte, hai bisogno di una mano? Scrivi a{" "}
            <a
              href="mailto:umberto@effettoweb.com"
              style={{ color: "#6366f1", textDecoration: "underline" }}
            >
              umberto@effettoweb.com
            </a>
            .
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
