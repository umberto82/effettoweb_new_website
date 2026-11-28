import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const outputDir = path.resolve("public/guides");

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

const guides = [
  {
    file: "guida-studi-legali.pdf",
    audience: "studi legali",
    intro:
      "Il sito di uno studio legale deve trasmettere competenza e rendere facile chiedere un primo consulto. Questa guida ti aiuta a capire, in pochi minuti, se il tuo sito sta lavorando per te o ti sta solo facendo bella figura.",
  },
  {
    file: "guida-studi-medici.pdf",
    audience: "studi medici",
    intro:
      "Il sito di uno studio medico deve rassicurare il paziente e rendere semplici le informazioni, gli orari e la richiesta di un appuntamento. Questa guida ti aiuta a capire se il tuo sito lo sta facendo davvero.",
  },
  {
    file: "guida-commercialisti.pdf",
    audience: "commercialisti",
    intro:
      "Il sito di uno studio di commercialisti deve spiegare i servizi con chiarezza e facilitare il primo contatto. Questa guida ti aiuta a capire se il tuo sito sta lavorando per te o ti sta solo facendo bella figura.",
  },
  {
    file: "guida-professionisti.pdf",
    audience: "professionisti",
    intro:
      "Il sito di uno studio professionale deve trasmettere competenza, rassicurare e rendere facile chiedere un primo contatto. Questa guida ti aiuta a capire, in pochi minuti, se il tuo sito sta lavorando per te.",
  },
];

function renderGuide({ audience, intro }) {
  const cards = checks
    .map(
      (check) => `
        <article class="card">
          <div class="num">${check.n}</div>
          <div>
            <h3>${check.title}</h3>
            <p class="question">${check.question}</p>
            <p class="advice">${check.advice}</p>
          </div>
        </article>`
    )
    .join("");

  return `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<title>7 controlli per il sito del tuo studio</title>
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    color: #0f0f1a;
    font-family: -apple-system, "Helvetica Neue", Arial, sans-serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .cover {
    min-height: 297mm;
    padding: 26mm 22mm 22mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    page-break-after: always;
    background:
      radial-gradient(ellipse 80% 45% at 50% 0%, rgba(99,102,241,0.12), transparent 70%),
      #ffffff;
  }
  .brand {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #6366f1;
  }
  .bar {
    width: 64px;
    height: 6px;
    border-radius: 3px;
    background: linear-gradient(135deg, #a78bfa, #6366f1);
    margin: 28px 0;
  }
  .eyebrow {
    font-size: 12px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #888;
    margin: 0 0 14px;
  }
  h1 {
    font-family: Georgia, "Times New Roman", serif;
    font-weight: 400;
    font-size: 44px;
    line-height: 1.08;
    letter-spacing: -0.02em;
    margin: 0 0 24px;
  }
  .intro {
    font-size: 15px;
    line-height: 1.7;
    color: #555;
    max-width: 420px;
    margin: 0;
  }
  .meta {
    font-size: 12px;
    color: #999;
    margin: 0;
  }
  .content {
    padding: 20mm 20mm 16mm;
  }
  h2 {
    font-family: Georgia, "Times New Roman", serif;
    font-weight: 400;
    font-size: 28px;
    margin: 0 0 10px;
  }
  .lead {
    font-size: 14px;
    line-height: 1.7;
    color: #777;
    margin: 0 0 22px;
  }
  .card {
    display: flex;
    gap: 14px;
    padding: 14px 16px;
    border: 1px solid rgba(0,0,0,0.08);
    border-radius: 14px;
    margin-bottom: 10px;
    break-inside: avoid;
  }
  .num {
    flex: 0 0 34px;
    width: 34px;
    height: 34px;
    border-radius: 17px;
    background: rgba(99,102,241,0.1);
    color: #6366f1;
    font-size: 12px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  h3 {
    font-size: 15px;
    margin: 2px 0 4px;
  }
  .question {
    font-size: 13px;
    font-weight: 600;
    color: #333;
    margin: 0 0 4px;
  }
  .advice {
    font-size: 12.5px;
    line-height: 1.6;
    color: #666;
    margin: 0;
  }
  .final {
    padding: 24mm 20mm;
    page-break-before: always;
    background:
      radial-gradient(ellipse 70% 40% at 50% 100%, rgba(99,102,241,0.1), transparent 70%),
      #ffffff;
  }
  .final p {
    font-size: 14px;
    line-height: 1.7;
    color: #666;
    max-width: 420px;
  }
  .contacts {
    margin-top: 22px;
    padding: 18px 20px;
    border: 1px solid rgba(99,102,241,0.25);
    border-radius: 14px;
    font-size: 13px;
    line-height: 1.8;
    color: #333;
  }
  .contacts strong { color: #6366f1; }
</style>
</head>
<body>
  <section class="cover">
    <div>
      <div class="brand">EffettoWeb</div>
      <div class="bar"></div>
      <p class="eyebrow">Guida gratuita per ${audience}</p>
      <h1>Il sito del tuo studio:<br>7 controlli per farlo<br>lavorare per te</h1>
      <p class="intro">${intro}</p>
    </div>
    <p class="meta">EffettoWeb · www.effettoweb.com · P.IVA 05687390285</p>
  </section>

  <section class="content">
    <h2>Come usare questa guida</h2>
    <p class="lead">
      Fai i controlli con il sito aperto davanti, meglio se da telefono.
      Per ogni punto trovi una domanda e un consiglio concreto: se la risposta
      ti lascia dubbi, quello è il punto da sistemare per primo.
    </p>
    ${cards}
  </section>

  <section class="final">
    <div class="brand">EffettoWeb</div>
    <div class="bar"></div>
    <h2>Vuoi che li controlliamo noi?</h2>
    <p>
      La guida è gratuita e resta tua. Se preferisci delegare, possiamo
      analizzare il sito del tuo studio e dirti con precisione cosa sistemare,
      in che ordine e con quali risultati aspettarti.
    </p>
    <p>
      Scrivici senza impegno: ti rispondiamo con una prima valutazione.
    </p>
    <div class="contacts">
      <strong>EffettoWeb</strong><br>
      Email: umberto@effettoweb.com<br>
      Sito: www.effettoweb.com<br>
      P.IVA 05687390285
    </div>
  </section>
</body>
</html>`;
}

mkdirSync(outputDir, { recursive: true });
const tempDir = mkdtempSync(path.join(tmpdir(), "ew-guides-"));

for (const guide of guides) {
  const htmlPath = path.join(tempDir, `${guide.file}.html`);
  const pdfPath = path.join(outputDir, guide.file);
  writeFileSync(htmlPath, renderGuide(guide), "utf8");

  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=1500",
      `--print-to-pdf=${pdfPath}`,
      `file://${htmlPath}`,
    ],
    { stdio: "pipe" }
  );

  const { size } = statSync(pdfPath);
  console.log(`${guide.file}: ${Math.round(size / 1024)} KB`);
}

rmSync(tempDir, { recursive: true, force: true });
