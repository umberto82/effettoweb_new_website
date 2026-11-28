import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProfessionistiForm from "../../components/ProfessionistiForm";

const problems = [
  {
    title: "È lento",
    text: "Immagini pesanti e codice vecchio: il visitatore aspetta e se ne va prima di leggere chi sei.",
  },
  {
    title: "Non è fatto per il telefono",
    text: "Testi che si sovrappongono, menu che non si aprono, moduli impossibili da compilare con il pollice.",
  },
  {
    title: "Privacy e cookie non a norma",
    text: "Informativa assente o datata e nessuna gestione del consenso: è un rischio, non un dettaglio.",
  },
  {
    title: "Contatti poco chiari",
    text: "Nessun numero in evidenza, nessun modulo visibile. Chi vuole chiamarti deve cercare.",
  },
  {
    title: "Aspetto datato",
    text: "Un sito fermo al 2012 dice al cliente che lo studio è fermo al 2012, anche se non è vero.",
  },
];

const checks = [
  {
    n: "01",
    title: "Velocità",
    question: "Quanto ci mette il sito ad aprirsi su un telefono?",
    advice:
      "Se supera i 3 secondi, una parte dei visitatori se ne va prima di leggere chi sei. Comprimi le immagini, togli gli script inutili e misura con PageSpeed Insights.",
  },
  {
    n: "02",
    title: "Mobile",
    question: "Si legge e si usa comodamente con una mano?",
    advice:
      "Oltre metà delle visite arriva da smartphone. Testi piccoli, menu nascosti e moduli scomodi fanno perdere contatti ogni giorno.",
  },
  {
    n: "03",
    title: "Contatti",
    question: "In un clic il cliente trova telefono, email e indirizzo?",
    advice:
      "Metti i contatti in alto e in fondo a ogni pagina, con un modulo breve. Non far cercare il modo di scriverti.",
  },
  {
    n: "04",
    title: "Privacy e cookie",
    question: "Informativa e gestione del consenso sono aggiornate?",
    advice:
      "Servono informativa chiara, base giuridica e consenso dove richiesto. Un sito non conforme espone lo studio a rischi inutili.",
  },
  {
    n: "05",
    title: "Offerta chiara",
    question: "In cinque secondi si capisce di cosa ti occupi e per chi?",
    advice:
      "Titolo concreto, non slogan. Dì chi aiuti, con quale problema e con quale risultato. Il resto viene dopo.",
  },
  {
    n: "06",
    title: "Prova di fiducia",
    question: "Ci sono contenuti reali che dimostrano competenza?",
    advice:
      "Casi seguiti, articoli, schede dei professionisti, recensioni vere. La fiducia si costruisce con prove, non con aggettivi.",
  },
  {
    n: "07",
    title: "Misurazione",
    question: "Sai quante richieste arrivano dal sito ogni mese?",
    advice:
      "Senza misurazione navighi a vista. Collega un analytics semplice e tieni traccia di moduli, telefonate e appuntamenti.",
  },
];

const services = [
  {
    title: "Restyling",
    text: "Un sito attuale, veloce e coerente con il livello del tuo studio.",
  },
  {
    title: "Manutenzione",
    text: "Aggiornamenti, backup e sicurezza gestiti da noi, senza pensieri.",
  },
  {
    title: "SEO locale",
    text: "Più visibilità per chi cerca un professionista nella tua zona.",
  },
  {
    title: "Moduli che convertono",
    text: "Richieste di contatto semplici da compilare e facili da gestire.",
  },
];

const steps = [
  {
    n: "1",
    title: "Compili il modulo",
    text: "Nome, email e professione. Bastano pochi secondi.",
  },
  {
    n: "2",
    title: "Confermi l'email",
    text: "Ti inviamo un messaggio con un link: clicchi e l'iscrizione è attiva.",
  },
  {
    n: "3",
    title: "Scarichi la guida",
    text: "Si apre la pagina con il PDF dei 7 controlli, pronta da leggere.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Il sito del tuo studio: 7 controlli per farlo lavorare per te",
  description:
    "Guida gratuita per capire se il sito del tuo studio è veloce, a norma e fatto per portare nuovi clienti.",
  url: "https://www.effettoweb.com/professionisti",
  inLanguage: "it-IT",
  isPartOf: {
    "@type": "WebSite",
    name: "EffettoWeb",
    url: "https://www.effettoweb.com",
  },
};

export default function ProfessionistiPage() {
  return (
    <>
      <Header />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <div className="prof-hero">
          <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center" }}>
            <p
              style={{
                fontFamily: "var(--font-instrument-sans), sans-serif",
                fontSize: 14,
                fontWeight: 500,
                color: "#888888",
                marginBottom: 16,
              }}
            >
              Guida gratuita per studi professionali
            </p>
            <h1
              style={{
                fontFamily: "var(--font-instrument-serif), serif",
                fontSize: "clamp(32px, 5vw, 56px)",
                fontWeight: 400,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "#0f0f1a",
                marginBottom: 20,
              }}
            >
              Il sito del tuo studio: 7 controlli per farlo lavorare per te
            </h1>
            <p
              style={{
                fontFamily: "var(--font-instrument-sans), sans-serif",
                fontSize: 18,
                lineHeight: 1.6,
                color: "#888888",
                maxWidth: 620,
                margin: "0 auto 32px",
              }}
            >
              La guida gratuita per capire se il sito del tuo studio è veloce,
              a norma e fatto per portare nuovi clienti.
            </p>
            <a
              href="#modulo"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "14px 32px",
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
              Scarica la guida gratuita
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <p
              style={{
                fontFamily: "var(--font-instrument-sans), sans-serif",
                fontSize: 13,
                color: "#aaa",
                marginTop: 12,
              }}
            >
              Nessuno spam: confermi tu l&apos;iscrizione via email.
            </p>
          </div>
        </div>

        <section style={{ padding: "80px 24px" }}>
          <div style={{ maxWidth: 880, margin: "0 auto" }}>
            <h2
              style={{
                fontFamily: "var(--font-instrument-serif), serif",
                fontSize: "clamp(26px, 3.4vw, 38px)",
                fontWeight: 400,
                color: "#0f0f1a",
                marginBottom: 12,
                textAlign: "center",
              }}
            >
              Il problema non è il sito. È quello che il sito non fa.
            </h2>
            <p
              style={{
                fontFamily: "var(--font-instrument-sans), sans-serif",
                fontSize: 16,
                lineHeight: 1.6,
                color: "#888888",
                marginBottom: 32,
                maxWidth: 620,
                marginLeft: "auto",
                marginRight: "auto",
                textAlign: "center",
              }}
            >
              Se il sito del tuo studio non porta richieste, quasi sempre
              dipende da una di queste cinque cose.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: 16,
              }}
            >
              {problems.map((problem) => (
                <div
                  key={problem.title}
                  style={{
                    background: "#f7f7fb",
                    border: "1px solid rgba(0, 0, 0, 0.06)",
                    borderRadius: 20,
                    padding: 24,
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "var(--font-instrument-sans), sans-serif",
                      fontSize: 16,
                      fontWeight: 600,
                      color: "#0f0f1a",
                      marginBottom: 8,
                    }}
                  >
                    {problem.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-instrument-sans), sans-serif",
                      fontSize: 14,
                      lineHeight: 1.6,
                      color: "#666",
                    }}
                  >
                    {problem.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: "80px 24px", background: "#fff" }}>
          <div style={{ maxWidth: 880, margin: "0 auto" }}>
            <h2
              style={{
                fontFamily: "var(--font-instrument-serif), serif",
                fontSize: "clamp(26px, 3.4vw, 38px)",
                fontWeight: 400,
                color: "#0f0f1a",
                marginBottom: 12,
                textAlign: "center",
              }}
            >
              Cosa trovi nella guida
            </h2>
            <p
              style={{
                fontFamily: "var(--font-instrument-sans), sans-serif",
                fontSize: 16,
                lineHeight: 1.6,
                color: "#888888",
                marginBottom: 32,
                maxWidth: 620,
                marginLeft: "auto",
                marginRight: "auto",
                textAlign: "center",
              }}
            >
              Sette controlli pratici. Per ognuno una domanda da farti e un
              consiglio concreto da applicare subito.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 16,
              }}
            >
              {checks.map((check) => (
                <div
                  key={check.n}
                  style={{
                    border: "1px solid rgba(0, 0, 0, 0.06)",
                    borderRadius: 20,
                    padding: 24,
                  }}
                >
                  <span
                    style={{
                      display: "inline-block",
                      fontFamily: "var(--font-instrument-sans), sans-serif",
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#6366f1",
                      background: "rgba(99, 102, 241, 0.08)",
                      borderRadius: 20,
                      padding: "4px 10px",
                      marginBottom: 12,
                    }}
                  >
                    {check.n}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-instrument-sans), sans-serif",
                      fontSize: 17,
                      fontWeight: 600,
                      color: "#0f0f1a",
                      marginBottom: 6,
                    }}
                  >
                    {check.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-instrument-sans), sans-serif",
                      fontSize: 14,
                      fontWeight: 500,
                      color: "#444",
                      marginBottom: 8,
                    }}
                  >
                    {check.question}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-instrument-sans), sans-serif",
                      fontSize: 14,
                      lineHeight: 1.6,
                      color: "#777",
                    }}
                  >
                    {check.advice}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: "80px 24px" }}>
          <div style={{ maxWidth: 880, margin: "0 auto" }}>
            <h2
              style={{
                fontFamily: "var(--font-instrument-serif), serif",
                fontSize: "clamp(26px, 3.4vw, 38px)",
                fontWeight: 400,
                color: "#0f0f1a",
                marginBottom: 32,
                textAlign: "center",
              }}
            >
              Come ricevi la guida
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 16,
              }}
            >
              {steps.map((step) => (
                <div
                  key={step.n}
                  style={{
                    background: "#fff",
                    border: "1px solid rgba(0, 0, 0, 0.06)",
                    borderRadius: 20,
                    padding: 24,
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 18,
                      background: "var(--btn-gradient)",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-instrument-sans), sans-serif",
                      fontSize: 15,
                      fontWeight: 600,
                      marginBottom: 14,
                    }}
                  >
                    {step.n}
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-instrument-sans), sans-serif",
                      fontSize: 16,
                      fontWeight: 600,
                      color: "#0f0f1a",
                      marginBottom: 6,
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-instrument-sans), sans-serif",
                      fontSize: 14,
                      lineHeight: 1.6,
                      color: "#666",
                    }}
                  >
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: "80px 24px", background: "#fff" }}>
          <div style={{ maxWidth: 880, margin: "0 auto" }}>
            <h2
              style={{
                fontFamily: "var(--font-instrument-serif), serif",
                fontSize: "clamp(26px, 3.4vw, 38px)",
                fontWeight: 400,
                color: "#0f0f1a",
                marginBottom: 12,
                textAlign: "center",
              }}
            >
              Se poi vuoi che li sistemiamo noi
            </h2>
            <p
              style={{
                fontFamily: "var(--font-instrument-sans), sans-serif",
                fontSize: 16,
                lineHeight: 1.6,
                color: "#888888",
                marginBottom: 32,
                maxWidth: 620,
                marginLeft: "auto",
                marginRight: "auto",
                textAlign: "center",
              }}
            >
              La guida è gratuita e resta tua. Se preferisci delegare, ci
              occupiamo noi del sito del tuo studio.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: 16,
              }}
            >
              {services.map((service) => (
                <div
                  key={service.title}
                  style={{
                    background: "#f7f7fb",
                    border: "1px solid rgba(0, 0, 0, 0.06)",
                    borderRadius: 20,
                    padding: 24,
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "var(--font-instrument-sans), sans-serif",
                      fontSize: 16,
                      fontWeight: 600,
                      color: "#0f0f1a",
                      marginBottom: 8,
                    }}
                  >
                    {service.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-instrument-sans), sans-serif",
                      fontSize: 14,
                      lineHeight: 1.6,
                      color: "#666",
                    }}
                  >
                    {service.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="modulo"
          style={{ padding: "80px 24px", scrollMarginTop: 100 }}
        >
          <div style={{ maxWidth: 640, margin: "0 auto" }}>
            <h2
              style={{
                fontFamily: "var(--font-instrument-serif), serif",
                fontSize: "clamp(26px, 3.4vw, 38px)",
                fontWeight: 400,
                color: "#0f0f1a",
                marginBottom: 12,
                textAlign: "center",
              }}
            >
              Scarica la guida gratuita
            </h2>
            <p
              style={{
                fontFamily: "var(--font-instrument-sans), sans-serif",
                fontSize: 15,
                lineHeight: 1.6,
                color: "#888888",
                marginBottom: 28,
                textAlign: "center",
              }}
            >
              Compila il modulo: ti inviamo un&apos;email per confermare
              l&apos;iscrizione. Dopo la conferma scarichi il PDF.
            </p>
            <ProfessionistiForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
