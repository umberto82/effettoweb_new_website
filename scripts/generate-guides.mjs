import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const outputDir = path.resolve("public/guides");
const assetsDir = path.resolve("scripts/guide-assets");

const asset = (name) => pathToFileURL(path.join(assetsDir, name)).href;

const icons = {
  speed:
    '<circle cx="12" cy="12" r="9"/><path d="M12 12l4.5-4.5"/><path d="M7.5 16.5a6 6 0 0 1 9 0"/>',
  mobile:
    '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  contact:
    '<path d="M21 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 4.2 2 2 0 0 1 3.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/>',
  shield:
    '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
  target:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  trust:
    '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.5 9.4l6.6-.9z"/>',
  chart:
    '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
};

const checks = [
  {
    n: "01",
    icon: "speed",
    title: "Velocità",
    question: "Quanto ci mette il sito ad aprirsi su un telefono?",
    why: "Ogni secondo in più è un cliente che se ne va. Chi cerca un professionista ha un problema concreto e non aspetta: se il sito è lento, torna su Google e clicca il collega che risponde prima. Anche Google premia i siti veloci e penalizza quelli lenti.",
    how: [
      "Apri pagespeed.web.dev e inserisci l'indirizzo del tuo studio.",
      "Guarda il punteggio Mobile e la voce LCP (Largest Contentful Paint).",
      "Riprova da telefono in 4G, non dal wifi dello studio.",
    ],
    fix: [
      "Comprimi le immagini e convertile in WebP.",
      "Elimina plugin, slider e script che non usi.",
      "Attiva cache e CDN; se l'hosting è lento, cambialo.",
    ],
    threshold:
      "Buono se l'LCP è sotto 2,5 secondi e il punteggio mobile è almeno 70.",
    scores: ["Oltre 5 secondi", "Tra 3 e 5 secondi", "Sotto 3 secondi"],
  },
  {
    n: "02",
    icon: "mobile",
    title: "Mobile",
    question: "Si legge e si usa comodamente con una mano?",
    why: "La maggior parte delle ricerche parte da smartphone, spesso fuori casa. Se il sito è pensato solo per il desktop, il cliente non riesce a leggere, navigare o scriverti. E se deve zoomare per capire chi sei, ha già smesso di provarci.",
    how: [
      "Apri il sito dal tuo telefono e fai ciò che farebbe un cliente.",
      "Controlla menu, testi, pulsanti, modulo e numero di telefono.",
      "Verifica che non ci sia da zoomare o scorrere in orizzontale.",
    ],
    fix: [
      "Testi almeno 16px e pulsanti grandi.",
      "Menu semplice e modulo breve.",
      "Numero di telefono cliccabile (click-to-call).",
    ],
    threshold:
      "Buono se il sito si usa senza zoom e il modulo si compila in meno di un minuto.",
    scores: ["Illeggibile o rotto", "Si usa ma con fatica", "Perfetto da telefono"],
  },
  {
    n: "03",
    icon: "contact",
    title: "Contatti",
    question: "In un clic il cliente trova telefono, email e studio?",
    why: "Chi ha un problema vuole parlare con qualcuno adesso. Se deve cercare il contatto o compilare un modulo complicato, si arrende e chiama un altro studio. Ogni passaggio in più è un cliente in meno.",
    how: [
      "Fai finta di essere un cliente: da ogni pagina, quanti clic servono per contattarti?",
      "Prova il modulo dal telefono e controlla dove arriva l'email.",
      "Verifica orari, indirizzo e tempi di risposta.",
    ],
    fix: [
      "Telefono e WhatsApp in alto e in fondo a ogni pagina.",
      "Modulo breve (nome, email, messaggio) e conferma immediata.",
      "Indirizzo, mappa e orari chiari; risposta entro 24 ore.",
    ],
    threshold:
      "Buono se il contatto è raggiungibile in massimo 2 clic da qualsiasi pagina.",
    scores: ["Nascosto o assente", "Presente ma scomodo", "Immediato"],
  },
  {
    n: "04",
    icon: "shield",
    title: "Privacy e cookie",
    question: "Informativa e gestione dei cookie sono aggiornate?",
    why: "Non è solo burocrazia: un sito non conforme espone lo studio a rischi e un banner fatto male dà l'idea di un sito trascurato. Il cliente si fida di uno studio che cura i dettagli, anche quelli noiosi.",
    how: [
      "Cerca il link alla privacy policy: è raggiungibile da ogni pagina?",
      "Apri il sito come nuovo visitatore: compare un banner cookie chiaro?",
      "Controlla che i moduli abbiano informativa e consenso dove serve.",
    ],
    fix: [
      "Informativa chiara, aggiornata e linkata nel footer.",
      "Banner non invasivo, con opzioni reali.",
      "Raccogli solo i dati che ti servono davvero.",
    ],
    threshold:
      "Buono se l'informativa è a un clic e il consenso è raccolto in modo chiaro.",
    scores: ["Assente o datata", "Presente ma incompleta", "Aggiornata e conforme"],
    note: "Questo controllo non sostituisce una consulenza legale.",
  },
  {
    n: "05",
    icon: "target",
    title: "Offerta chiara",
    question: "In cinque secondi si capisce di cosa ti occupi e per chi?",
    why: "Il visitatore non legge: scansiona. Se in cima alla home non capisce subito se sei lo studio giusto per il suo problema, esce. Scrivi per il cliente, non per i colleghi: niente gergo, solo problemi e soluzioni.",
    how: [
      "Apri la home, guardala cinque secondi, chiudi e racconta a voce cosa fa lo studio.",
      "Chiedi a qualcuno che non conosce il tuo lavoro di fare lo stesso.",
      "Controlla che i servizi usino le parole del cliente, non il gergo tecnico.",
    ],
    fix: [
      "Titolo concreto: chi aiuti e con quale problema.",
      "Servizi divisi per area, con esempi.",
      "Una chiamata all'azione chiara: prenota un primo colloquio.",
    ],
    threshold: "Buono se un estraneo capisce in cinque secondi di cosa ti occupi.",
    scores: ["Non si capisce", "Si capisce a metà", "Chiarissimo"],
  },
  {
    n: "06",
    icon: "trust",
    title: "Prova di fiducia",
    question: "Ci sono prove reali che dimostrano competenza?",
    why: "La fiducia è la vera valuta di uno studio. Un sito senza prove è un volantino: chiunque può dire di essere bravo. Recensioni, casi e contenuti reali fanno la differenza tra un sito che rassicura e uno che sembra vuoto.",
    how: [
      "Cerca recensioni Google e verificane quantità e qualità.",
      "Controlla se ci sono casi seguiti, articoli, nomi e volti dello studio.",
      "Guarda se i contenuti rispondono a domande vere dei clienti.",
    ],
    fix: [
      "Recensioni vere e casi raccontati bene, anche in forma anonima.",
      "Schede dei professionisti con foto e competenze.",
      "Articoli utili sui problemi più frequenti.",
    ],
    threshold: "Buono se ci sono almeno tre elementi di prova visibili in home.",
    scores: ["Nessuna prova", "Qualcosa, ma poco", "Prove solide e credibili"],
  },
  {
    n: "07",
    icon: "chart",
    title: "Misurazione",
    question: "Sai quante richieste arrivano dal sito ogni mese?",
    why: "Se non misuri, non sai cosa funziona. Puoi avere il sito più bello del mondo ma non sapere se porta clienti. Senza dati, ogni decisione è un'ipotesi e ogni euro speso è al buio.",
    how: [
      "Controlla se hai Google Analytics o uno strumento simile installato.",
      "Verifica se i moduli e le telefonate sono tracciati.",
      "Guarda Search Console: per quali ricerche ti trovano?",
    ],
    fix: [
      "Installa un analytics semplice e imposta gli obiettivi.",
      "Traccia invii del modulo e clic sul telefono.",
      "Leggi i dati una volta al mese e decidi un'azione.",
    ],
    threshold: "Buono se sai il numero di contatti al mese e da dove arrivano.",
    scores: ["Nessun dato", "Dati parziali", "Misuri e decidi"],
  },
];

const extra = {
  "01": {
    signals: ["Immagini troppo pesanti", "Script e plugin inutili", "Hosting lento o senza cache"],
    takeaway:
      "Se il sito è lento, il cliente sceglie chi risponde prima. Non è una questione di estetica: è di soldi.",
  },
  "02": {
    signals: ["Testi da zoomare", "Menu che non si apre", "Modulo impossibile da completare"],
    takeaway:
      "Il cliente ti cerca dal telefono, spesso fuori casa. Se il sito non funziona lì, non esisti.",
  },
  "03": {
    signals: ["Numero solo nel footer", "Modulo lungo e pieno di campi", "Nessuna conferma dopo l'invio"],
    takeaway:
      "Ogni passaggio in più per contattarti è un cliente che chiama un altro studio.",
  },
  "04": {
    signals: ["Informativa solo in home", "Banner che blocca la lettura", "Nessun consenso nei moduli"],
    takeaway:
      "La conformità non è burocrazia: è la prova che lo studio è ordinato e affidabile.",
  },
  "05": {
    signals: ["Titolo generico: studio legale", "Servizi elencati senza spiegazioni", "Nessuna chiamata all'azione"],
    takeaway:
      "Se in cinque secondi non si capisce di cosa ti occupi, il cliente non resta a scoprirlo.",
  },
  "06": {
    signals: ["Nessuna recensione", "Nessun caso o articolo", "Nessun volto dietro lo studio"],
    takeaway:
      "La fiducia non si dichiara: si dimostra. Le prove valgono più di qualsiasi aggettivo.",
  },
  "07": {
    signals: ["Nessun analytics installato", "Non sai quante richieste arrivano", "Nessun obiettivo impostato"],
    takeaway:
      "Senza numeri, ogni decisione sul sito è un'ipotesi. E le ipotesi non pagano i conti.",
  },
};

for (const check of checks) {
  Object.assign(check, extra[check.n]);
}

const guides = [
  {
    file: "guida-studi-legali.pdf",
    kicker: "Guida gratuita per studi legali",
    h1: "Il sito del tuo studio: 7 controlli per farlo lavorare per te",
    sub: "Come capire, in dieci minuti, se il sito del tuo studio legale porta nuovi clienti o è solo una brochure online.",
    coverImage: "phone-cover.png",
    example: true,
    exampleTitle: "Un esempio concreto",
    exampleLead:
      "Un sito per uno studio legale che mette al centro chiarezza, contatti e fiducia. Guarda come sono organizzate le informazioni, non solo la grafica.",
    exampleBullets: [
      "La home dice subito di cosa si occupa lo studio e per chi.",
      "Le aree di competenza sono chiare e i contatti sempre a portata di clic.",
      "La versione mobile è curata: si legge, si naviga e si contatta lo studio senza fatica.",
    ],
  },
  {
    file: "guida-studi-medici.pdf",
    kicker: "Guida gratuita per studi medici",
    h1: "Il sito del tuo studio: 7 controlli per farlo lavorare per te",
    sub: "Come capire, in dieci minuti, se il sito del tuo studio medico porta nuovi pazienti o è solo una brochure online.",
    coverImage: "cover-dentista.png",
    coverRaw: true,
    example: true,
    exampleImage: "mockup-dentista.png",
    exampleTitle: "Un esempio concreto",
    exampleLead:
      "Un sito per uno studio dentistico che mette al centro fiducia, prenotazioni e chiarezza. Guarda come sono organizzate le informazioni.",
    exampleBullets: [
      "La home dice subito di cosa si occupa lo studio e a chi si rivolge.",
      "La prenotazione è visibile e a portata di clic, anche da telefono.",
      "La versione mobile è curata: si legge e si prenota senza fatica.",
    ],
  },
  {
    file: "guida-commercialisti.pdf",
    kicker: "Guida gratuita per commercialisti",
    h1: "Il sito del tuo studio: 7 controlli per farlo lavorare per te",
    sub: "Come capire, in dieci minuti, se il sito del tuo studio di commercialista porta nuovi clienti o è solo una brochure online.",
    coverImage: "cover-commercialisti.png",
    coverRaw: true,
    example: true,
    exampleImage: "mockup-commercialisti.png",
    exampleTitle: "Un esempio concreto",
    exampleLead:
      "Un sito per uno studio di commercialisti che spiega i servizi e rende semplice il primo contatto. Guarda come sono organizzate le informazioni.",
    exampleBullets: [
      "La home dice subito di cosa si occupa lo studio e per chi.",
      "I servizi sono chiari e il primo contatto è a portata di clic.",
      "La versione mobile è curata: si legge e si contatta lo studio senza fatica.",
    ],
  },
  {
    file: "guida-professionisti.pdf",
    kicker: "Guida gratuita per attività e studi",
    h1: "Il sito del tuo studio: 7 controlli per farlo lavorare per te",
    sub: "Come capire, in dieci minuti, se il sito della tua attività porta nuovi clienti o è solo una brochure online.",
    coverImage: "cover-generico.png",
    coverRaw: true,
    example: true,
    exampleImage: "mockup-generico.png",
    exampleTitle: "Un esempio concreto",
    exampleLead:
      "Un sito per un'attività di servizi che deve spiegare cosa fa, dove opera e rendere semplice chiedere un preventivo.",
    exampleBullets: [
      "La home dice subito di cosa si occupa l'attività e a chi si rivolge.",
      "Servizi e zona sono chiari, con un contatto a portata di clic.",
      "La versione mobile è curata: si legge e si contatta l'attività senza fatica.",
    ],
  },
];

const css = `
  @import url("https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap");
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    background: #ffffff;
    color: #0f0f1a;
    font-family: "Instrument Sans", "Helvetica Neue", Arial, sans-serif;
    font-size: 9.5pt;
    line-height: 1.5;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page {
    width: 210mm;
    height: 297mm;
    padding: 14mm 16mm 12mm;
    background: #ffffff;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    page-break-after: always;
  }
  .page:last-child { page-break-after: auto; }
  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8mm;
  }
  .logo { height: 7mm; width: auto; display: block; }
  .kicker {
    font-size: 7.5pt;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #999;
  }
  .body { flex: 1; }
  .foot {
    margin-top: auto;
    padding-top: 4mm;
    border-top: 0.3pt solid rgba(0,0,0,0.1);
    display: flex;
    justify-content: space-between;
    font-size: 7.5pt;
    color: #999;
  }
  h1, h2, h3, .serif { font-family: "Instrument Serif", Georgia, serif; font-weight: 400; }
  h1 { margin: 0; }
  h2.page-title {
    font-size: 24pt;
    line-height: 1.1;
    margin: 0 0 4mm;
  }
  .lead {
    font-size: 10.5pt;
    line-height: 1.6;
    color: #555;
    max-width: 150mm;
    margin: 0 0 7mm;
  }
  /* Cover */
  .cover-page { padding: 10mm; }
  .cover-sheet {
    background: #fff;
    border: 0.3pt solid rgba(0,0,0,0.06);
    border-radius: 6mm;
    height: 100%;
    padding: 13mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .cover-top { display: flex; justify-content: space-between; align-items: center; }
  .cover-top .logo { height: 9mm; }
  .badge {
    font-size: 7pt;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #6366f1;
    background: rgba(99,102,241,0.1);
    border-radius: 20mm;
    padding: 2mm 5mm;
  }
  .cover-main { display: flex; gap: 10mm; align-items: center; }
  .cover-text { flex: 1; }
  .cover-kicker {
    font-size: 8pt;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #888;
    margin: 0 0 5mm;
  }
  .cover-text h1 {
    font-size: 27pt;
    line-height: 1.08;
    letter-spacing: -0.01em;
    margin: 0 0 6mm;
  }
  .cover-sub {
    font-size: 11pt;
    line-height: 1.55;
    color: #666;
    margin: 0 0 6mm;
  }
  .cover-note { font-size: 8.5pt; color: #999; margin: 0; }
  .cover-phone { flex: 0 0 62mm; }
  .phone-frame {
    background: #111;
    border-radius: 8mm;
    padding: 2.2mm;
  }
  .phone-frame img { display: block; width: 100%; border-radius: 6mm; }
  .cover-raw { display: block; width: 100%; height: auto; }
  .phone-screen {
    height: 120mm;
    border-radius: 6mm;
    background: linear-gradient(160deg, #a78bfa, #818cf8, #6366f1);
    color: #fff;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 1mm;
  }
  .phone-screen span {
    font-family: "Instrument Serif", Georgia, serif;
    font-size: 54pt;
    line-height: 1;
  }
  .phone-screen b { font-size: 13pt; font-weight: 600; }
  .phone-screen small { font-size: 8.5pt; opacity: 0.85; }
  .cover-foot {
    display: flex;
    justify-content: space-between;
    font-size: 8pt;
    color: #999;
    border-top: 0.3pt solid rgba(0,0,0,0.08);
    padding-top: 4mm;
  }
  /* Intro */
  .score-card {
    background: #fff;
    border: 0.3pt solid rgba(0,0,0,0.08);
    border-radius: 4mm;
    padding: 5mm 6mm;
    margin-bottom: 7mm;
  }
  .score-row {
    display: flex;
    gap: 6mm;
    align-items: baseline;
    padding: 2.4mm 0;
    border-bottom: 0.3pt solid rgba(0,0,0,0.07);
    font-size: 9.5pt;
    color: #555;
  }
  .score-row:last-child { border-bottom: none; }
  .score-range {
    flex: 0 0 22mm;
    font-family: "Instrument Serif", Georgia, serif;
    font-size: 15pt;
    color: #6366f1;
  }
  .score-row b { color: #0f0f1a; }
  .section-label {
    font-size: 14pt;
    margin: 0 0 3mm;
  }
  .index-list {
    margin: 0;
    padding: 0;
    list-style: none;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2mm 8mm;
    font-size: 9.5pt;
    color: #444;
  }
  .index-list li { display: flex; gap: 3mm; align-items: baseline; }
  .index-list span {
    font-family: "Instrument Serif", Georgia, serif;
    color: #6366f1;
    font-size: 12pt;
    width: 8mm;
  }
  /* Check pages */
  .check-head { display: flex; align-items: center; gap: 5mm; margin-bottom: 4mm; }
  .check-num {
    font-family: "Instrument Serif", Georgia, serif;
    font-size: 44pt;
    line-height: 0.9;
    color: #6366f1;
  }
  .check-icon {
    width: 11mm;
    height: 11mm;
    border-radius: 3mm;
    background: rgba(99,102,241,0.1);
    color: #6366f1;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .check-icon svg { width: 6.5mm; height: 6.5mm; }
  .check-title { font-size: 24pt; margin: 0; }
  .question {
    background: #fff;
    border-left: 3mm solid #6366f1;
    border-radius: 2mm;
    padding: 4.5mm 5.5mm;
    font-size: 12.5pt;
    font-weight: 600;
    line-height: 1.35;
    margin: 0 0 5mm;
  }
  .why { font-size: 10pt; line-height: 1.6; color: #444; margin: 0 0 6mm; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; margin-bottom: 5mm; }
  .card {
    background: #fff;
    border: 0.3pt solid rgba(0,0,0,0.08);
    border-radius: 4mm;
    padding: 5mm;
  }
  .card h3 {
    font-family: "Instrument Sans", "Helvetica Neue", Arial, sans-serif;
    font-size: 9.5pt;
    font-weight: 700;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    color: #6366f1;
    margin: 0 0 2.5mm;
  }
  .card ol, .card ul { margin: 0; padding-left: 4.5mm; }
  .card li { font-size: 9pt; line-height: 1.5; color: #444; margin-bottom: 1.5mm; }
  .threshold {
    background: rgba(99,102,241,0.08);
    border: 0.3pt solid rgba(99,102,241,0.28);
    border-radius: 3mm;
    padding: 4mm 5mm;
    font-size: 9.5pt;
    color: #333;
    margin-bottom: 5mm;
  }
  .threshold b { color: #6366f1; }
  .scores { display: flex; gap: 3mm; }
  .score {
    flex: 1;
    background: #fff;
    border: 0.3pt solid rgba(0,0,0,0.1);
    border-radius: 3mm;
    padding: 3mm 4mm;
    font-size: 8.5pt;
    color: #555;
  }
  .score b {
    display: block;
    font-family: "Instrument Serif", Georgia, serif;
    font-size: 16pt;
    color: #6366f1;
    line-height: 1;
    margin-bottom: 1mm;
  }
  .note { font-size: 8pt; color: #999; margin-top: 3mm; }
  .signals { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; margin-bottom: 5mm; }
  .signal {
    background: #fff;
    border: 0.3pt solid rgba(0,0,0,0.08);
    border-radius: 3mm;
    padding: 3mm 4mm;
    font-size: 8.5pt;
    color: #666;
    display: flex;
    gap: 2mm;
    align-items: baseline;
  }
  .signal b { color: #6366f1; font-size: 12pt; line-height: 1; }
  .takeaway {
    margin-top: 5mm;
    font-family: "Instrument Serif", Georgia, serif;
    font-size: 13pt;
    line-height: 1.35;
    color: #0f0f1a;
    border-top: 0.3pt solid rgba(0,0,0,0.1);
    padding-top: 4mm;
  }
  .cover-stats { display: flex; gap: 8mm; margin-top: 5mm; }
  .cover-stats div { display: flex; flex-direction: column; }
  .cover-stats b {
    font-family: "Instrument Serif", Georgia, serif;
    font-size: 19pt;
    color: #6366f1;
    line-height: 1;
  }
  .cover-stats span {
    font-size: 7.5pt;
    color: #999;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }
  .card p { font-size: 9pt; color: #555; margin: 0; }
  /* Checklist */
  .checklist {
    width: 100%;
    border-collapse: collapse;
    background: #fff;
    border-radius: 4mm;
    overflow: hidden;
    margin-bottom: 7mm;
  }
  .checklist th, .checklist td {
    text-align: left;
    padding: 3mm 4mm;
    border-bottom: 0.3pt solid rgba(0,0,0,0.08);
    font-size: 9.5pt;
  }
  .checklist th { font-size: 8pt; text-transform: uppercase; letter-spacing: 0.08em; color: #999; }
  .checklist th:not(:first-child), .checklist td:not(:first-child) { text-align: center; width: 16mm; }
  .circle { display: inline-block; width: 4mm; height: 4mm; border: 0.4pt solid #bbb; border-radius: 50%; }
  .checklist tr.total td { font-weight: 700; border-bottom: none; }
  .priorities {
    background: #fff;
    border: 0.3pt solid rgba(0,0,0,0.08);
    border-radius: 4mm;
    padding: 5mm 6mm;
    margin-bottom: 6mm;
  }
  .priorities h3 { font-family: "Instrument Sans", sans-serif; font-size: 10pt; margin: 0 0 3mm; }
  .priorities ol { margin: 0; padding-left: 5mm; }
  .priorities li { font-size: 9.5pt; color: #555; margin-bottom: 2mm; }
  .callout {
    background: rgba(99,102,241,0.08);
    border-radius: 3mm;
    padding: 4mm 5mm;
    font-size: 9.5pt;
    color: #444;
  }
  /* Example */
  .example-combined {
    background: #fff;
    border: 0.3pt solid rgba(0,0,0,0.08);
    border-radius: 4mm;
    padding: 5mm;
    margin-bottom: 6mm;
  }
  .example-combined img { display: block; width: 100%; border-radius: 2mm; }
  .example-media {
    position: relative;
    height: 120mm;
    margin-bottom: 6mm;
    background: #fff;
    border: 0.3pt solid rgba(0,0,0,0.08);
    border-radius: 4mm;
    padding: 5mm;
  }
  .laptop-shot {
    position: absolute;
    left: 5mm;
    top: 12mm;
    width: 137mm;
  }
  .phone-shot-frame {
    position: absolute;
    right: 5mm;
    top: 5mm;
    width: 46mm;
    background: #111;
    border-radius: 6mm;
    padding: 1.8mm;
  }
  .phone-shot-frame img { display: block; width: 100%; border-radius: 4.5mm; }
  .example-list { margin: 0; padding-left: 5mm; }
  .example-list li { font-size: 9.5pt; color: #444; margin-bottom: 2mm; }
  /* CTA */
  .cta-box {
    background: #fff;
    border: 0.3pt solid rgba(99,102,241,0.25);
    border-radius: 5mm;
    padding: 8mm;
    text-align: center;
    margin-bottom: 7mm;
  }
  .cta-kicker {
    font-size: 8pt;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #6366f1;
    margin: 0 0 3mm;
  }
  .cta-title {
    font-family: "Instrument Serif", Georgia, serif;
    font-size: 20pt;
    margin: 0 0 4mm;
  }
  .cta-url {
    display: inline-block;
    font-size: 12pt;
    font-weight: 600;
    color: #fff;
    background: linear-gradient(135deg, #a78bfa, #818cf8, #6366f1);
    border-radius: 20mm;
    padding: 3mm 7mm;
    margin-bottom: 3mm;
  }
  .cta-mail { font-size: 9.5pt; color: #666; margin: 0; }
  .cta-steps { display: flex; gap: 4mm; }
  .cta-step {
    flex: 1;
    background: #fff;
    border: 0.3pt solid rgba(0,0,0,0.08);
    border-radius: 4mm;
    padding: 4mm;
  }
  .cta-step b { display: block; color: #6366f1; font-size: 12pt; margin-bottom: 1mm; }
  .cta-step span { font-size: 8.5pt; color: #555; }
  /* Offer */
  .offer-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; }
  .offer-card {
    background: #fff;
    border: 0.3pt solid rgba(0,0,0,0.08);
    border-radius: 4mm;
    padding: 5mm;
    display: flex;
    flex-direction: column;
  }
  .offer-name { font-size: 9pt; font-weight: 700; color: #6366f1; margin-bottom: 2mm; }
  .offer-price { font-family: "Instrument Serif", Georgia, serif; font-size: 18pt; margin-bottom: 4mm; }
  .offer-card ul { margin: 0; padding-left: 4mm; flex: 1; }
  .offer-card li { font-size: 8.2pt; line-height: 1.4; color: #555; margin-bottom: 1.6mm; }
  .offer-note { font-size: 7.5pt; color: #999; margin: 3mm 0 0; }
  .fine { font-size: 7.5pt; color: #999; margin-top: 5mm; }
`;

function wrapPage(content, num, total, kicker) {
  return `
    <section class="page">
      <div class="top">
        <img class="logo" src="${asset("logo.png")}" alt="EffettoWeb">
        <span class="kicker">${kicker}</span>
      </div>
      <div class="body">${content}</div>
      <div class="foot">
        <span>EffettoWeb · effettoweb.com</span>
        <span>Pagina ${num} di ${total}</span>
      </div>
    </section>`;
}

function coverPage(guide, total) {
  return `
    <section class="page cover-page">
      <div class="cover-sheet">
        <div class="cover-top">
          <img class="logo" src="${asset("logo.png")}" alt="EffettoWeb">
          <span class="badge">Guida gratuita</span>
        </div>
        <div class="cover-main">
          <div class="cover-text">
            <p class="cover-kicker">${guide.kicker}</p>
            <h1>${guide.h1}</h1>
            <p class="cover-sub">${guide.sub}</p>
            <div class="cover-stats">
              <div><b>7</b><span>controlli</span></div>
              <div><b>10</b><span>minuti</span></div>
              <div><b>14</b><span>punti</span></div>
            </div>
            <p class="cover-note" style="margin-top: 5mm">A cura di EffettoWeb · effettoweb.com</p>
          </div>
          <div class="cover-phone">
            ${
              guide.coverRaw
                ? `<img class="cover-raw" src="${asset(guide.coverImage)}" alt="Esempio di sito mobile">`
                : guide.coverImage
                  ? `<div class="phone-frame">
                      <img src="${asset(guide.coverImage)}" alt="Esempio di sito per studio professionale">
                    </div>`
                  : `<div class="phone-frame">
                      <div class="phone-screen">
                        <span>7</span>
                        <b>controlli</b>
                        <small>per il sito del tuo studio</small>
                      </div>
                    </div>`
            }
          </div>
        </div>
        <div class="cover-foot">
          <span>info@effettoweb.com</span>
          <span>P.IVA 05687390285</span>
        </div>
      </div>
    </section>`;
}

function introPage() {
  return `
    <h2 class="page-title">Come usare questa guida</h2>
    <p class="lead">Apri il sito del tuo studio, meglio da telefono, e fai i sette controlli con calma. Per ognuno assegna un punteggio: 0 se è un problema, 1 se è a metà, 2 se è a posto. Somma i sette punteggi: il totale va da 0 a 14. Qui sotto trovi come leggere il risultato.</p>
    <div class="grid2" style="margin-bottom: 6mm">
      <div class="card"><h3>Come si assegna</h3><p>0 = problema, 1 = a metà, 2 = a posto.</p></div>
      <div class="card"><h3>Tempo stimato</h3><p>Dieci minuti, con il sito aperto.</p></div>
    </div>
    <h3 class="section-label" style="margin-top: 0">Come leggere il totale</h3>
    <div class="score-card">
      <div class="score-row"><div class="score-range">12–14</div><div><b>Il sito lavora per te.</b> Continua a misurarlo e a migliorarlo.</div></div>
      <div class="score-row"><div class="score-range">8–11</div><div><b>Buona base.</b> Perdi clienti da qualche parte: sistema i controlli con 0 o 1.</div></div>
      <div class="score-row"><div class="score-range">4–7</div><div><b>Il sito ti costa clienti.</b> Serve un intervento serio, non ritocchi.</div></div>
      <div class="score-row"><div class="score-range">0–3</div><div><b>Meglio ripartire.</b> Struttura, velocità e contenuti vanno rifatti da zero.</div></div>
      <div class="score-row" style="border-top: 0.3pt solid rgba(0,0,0,0.12)"><div class="score-range">Esempio</div><div>2+1+1+2+0+1+1 = <b>8</b> → buona base, c'è da lavorare.</div></div>
    </div>
    <h3 class="section-label">I sette controlli</h3>
    <ul class="index-list">
      ${checks
        .map(
          (check) =>
            `<li><span>${check.n}</span><strong>${check.title}</strong></li>`
        )
        .join("")}
    </ul>`;
}

function checkPage(check) {
  const note = check.note
    ? `<p class="note">${check.note}</p>`
    : "";
  return `
    <div class="check-head">
      <div class="check-num">${check.n}</div>
      <div class="check-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[check.icon]}</svg>
      </div>
      <h2 class="check-title">${check.title}</h2>
    </div>
    <div class="question">${check.question}</div>
    <p class="why">${check.why}</p>
    <div class="signals">
      ${check.signals
        .map((signal) => `<div class="signal"><b>•</b>${signal}</div>`)
        .join("")}
    </div>
    <div class="grid2">
      <div class="card">
        <h3>Come verificarlo</h3>
        <ol>${check.how.map((item) => `<li>${item}</li>`).join("")}</ol>
      </div>
      <div class="card">
        <h3>Cosa fare</h3>
        <ul>${check.fix.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
    </div>
    <div class="threshold"><b>La soglia.</b> ${check.threshold}</div>
    <div class="scores">
      <div class="score"><b>0</b>${check.scores[0]}</div>
      <div class="score"><b>1</b>${check.scores[1]}</div>
      <div class="score"><b>2</b>${check.scores[2]}</div>
    </div>
    <div class="takeaway">“${check.takeaway}”</div>
    ${note}`;
}

function checklistPage() {
  return `
    <h2 class="page-title">Checklist finale</h2>
    <p class="lead">Riporta qui i punteggi dei sette controlli e somma: il totale va da 0 a 14 e ti dice da dove partire.</p>
    <table class="checklist">
      <thead>
        <tr><th>Controllo</th><th>0</th><th>1</th><th>2</th></tr>
      </thead>
      <tbody>
        ${checks
          .map(
            (check) => `
          <tr>
            <td><strong>${check.n}</strong> · ${check.title}</td>
            <td><span class="circle"></span></td>
            <td><span class="circle"></span></td>
            <td><span class="circle"></span></td>
          </tr>`
          )
          .join("")}
        <tr class="total"><td>Totale</td><td colspan="3">____ / 14</td></tr>
      </tbody>
    </table>
    <div class="priorities">
      <h3>I tre interventi prioritari</h3>
      <ol>
        <li>Il controllo con punteggio 0 che ti fa perdere più clienti.</li>
        <li>Il controllo con punteggio 1 più semplice da sistemare.</li>
        <li>La misurazione: senza dati non sai se gli altri due hanno funzionato.</li>
      </ol>
    </div>
    <div class="callout">Parti dai controlli con 0, poi quelli con 1. Non rifare tutto insieme: un intervento alla volta, misurando il risultato.</div>`;
}

function examplePage(guide) {
  const media = guide.exampleImage
    ? `<div class="example-combined">
         <img src="${asset(guide.exampleImage)}" alt="Esempio di sito professionale, versione desktop e mobile">
       </div>`
    : `<div class="example-media">
         <img class="laptop-shot" src="${asset("macbook-mockup.jpg")}" alt="Esempio di sito per studio legale, versione desktop">
         <div class="phone-shot-frame">
           <img src="${asset("phone-example.png")}" alt="Esempio di sito per studio legale, versione mobile">
         </div>
       </div>`;
  return `
    <h2 class="page-title">${guide.exampleTitle || "Un esempio concreto"}</h2>
    <p class="lead">${guide.exampleLead || ""}</p>
    ${media}
    <ul class="example-list">
      ${(guide.exampleBullets || []).map((item) => `<li>${item}</li>`).join("")}
    </ul>
    <div class="callout" style="margin-top: 6mm">La differenza non è la grafica: è la chiarezza. Un sito bello ma confuso perde clienti come uno brutto.</div>
    <p class="note">Esempio di realizzazione web. I contenuti e le immagini sono a scopo illustrativo.</p>`;
}

function ctaPage() {
  return `
    <h2 class="page-title">Vuoi un controllo gratuito del sito del tuo studio?</h2>
    <p class="lead">Trenta minuti, senza impegno: analizziamo insieme i sette controlli e ti diciamo i tre interventi prioritari. Se poi vuoi delegare, sappiamo da dove partire.</p>
    <div class="cta-box">
      <p class="cta-kicker">Analisi gratuita</p>
      <p class="cta-title">Parliamo del sito del tuo studio</p>
      <p class="cta-url">effettoweb.com/professionisti</p>
      <p class="cta-mail">oppure scrivi a info@effettoweb.com</p>
    </div>
    <div class="cta-steps">
      <div class="cta-step"><b>1</b><span>Ci scrivi o prenoti dal sito.</span></div>
      <div class="cta-step"><b>2</b><span>Analizziamo il sito con i sette controlli.</span></div>
      <div class="cta-step"><b>3</b><span>Ti diamo i tre interventi prioritari.</span></div>
    </div>
    <div class="card" style="margin-top: 6mm">
      <h3>Cosa ricevi</h3>
      <ul>
        <li>Un'analisi dei sette controlli sul sito del tuo studio.</li>
        <li>I tre interventi con il maggiore impatto, in ordine di priorità.</li>
        <li>Un preventivo chiaro, solo se decidi di procedere.</li>
      </ul>
    </div>`;
}

function buildHtml(guide) {
  const inner = [
    introPage,
    ...checks.map((check) => () => checkPage(check)),
    checklistPage,
    ...(guide.example ? [() => examplePage(guide)] : []),
    ctaPage,
  ];
  const total = inner.length + 1;
  let html = coverPage(guide, total);
  inner.forEach((render, index) => {
    html += wrapPage(render(), index + 2, total, guide.kicker);
  });
  return `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<title>${guide.h1}</title>
<style>${css}</style>
</head>
<body>
${html}
</body>
</html>`;
}

mkdirSync(outputDir, { recursive: true });
const tempDir = mkdtempSync(path.join(tmpdir(), "ew-guides-"));

for (const guide of guides) {
  const htmlPath = path.join(tempDir, `${guide.file}.html`);
  const pdfPath = path.join(outputDir, guide.file);
  writeFileSync(htmlPath, buildHtml(guide), "utf8");

  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=5000",
      "--run-all-compositor-stages-before-draw",
      `--print-to-pdf=${pdfPath}`,
      `file://${htmlPath}`,
    ],
    { stdio: "pipe" }
  );

  const { size } = statSync(pdfPath);
  console.log(`${guide.file}: ${Math.round(size / 1024)} KB`);
}

rmSync(tempDir, { recursive: true, force: true });
