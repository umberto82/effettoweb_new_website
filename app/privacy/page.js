import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Privacy Policy | EffettoWeb",
  description:
    "Informativa sulla privacy e trattamento dei dati personali secondo il GDPR. Come raccogliamo e proteggiamo i tuoi dati.",
};

export default function Privacy() {
  return (
    <>
      <Header />
      <section
        style={{
          width: 860,
          maxWidth: "100%",
          margin: "130px auto 0",
          padding: "24px 24px 80px",
          boxSizing: "border-box",
        }}
      >
        <h1
          style={{
            fontFamily: "var(--font-instrument-serif), serif",
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 400,
            color: "#0f0f1a",
            marginBottom: 8,
            textAlign: "center",
          }}
        >
          Privacy Policy
        </h1>
        <p
          style={{
            color: "#888888",
            fontFamily: "var(--font-instrument-sans), sans-serif",
            fontSize: 14,
            textAlign: "center",
            marginBottom: 48,
          }}
        >
          Ultimo aggiornamento: 28 Novembre 2026
        </p>

        <div
          style={{
            fontFamily: "var(--font-instrument-sans), sans-serif",
            fontSize: 15,
            lineHeight: 1.8,
            color: "#444",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-instrument-serif), serif",
              fontSize: 22,
              fontWeight: 400,
              color: "#0f0f1a",
              marginTop: 32,
              marginBottom: 12,
            }}
          >
            1. Titolare del Trattamento
          </h2>
          <p>
            EffettoWeb di Umberto Furlan
            <br />
            Email: umberto@effettoweb.com
            <br />
            Sito web: www.effettoweb.com
          </p>

          <h2
            style={{
              fontFamily: "var(--font-instrument-serif), serif",
              fontSize: 22,
              fontWeight: 400,
              color: "#0f0f1a",
              marginTop: 32,
              marginBottom: 12,
            }}
          >
            2. Dati Raccolti
          </h2>
          <p>
            Attraverso il form di contatto raccogliamo nome, indirizzo email e
            il contenuto del messaggio che ci invii volontariamente. Attraverso
            il modulo per la guida gratuita raccogliamo nome, cognome,
            indirizzo email, nome dello studio (facoltativo), professione e i
            parametri di provenienza della visita (UTM). Non raccogliamo dati
            sensibili.
          </p>

          <h2
            style={{
              fontFamily: "var(--font-instrument-serif), serif",
              fontSize: 22,
              fontWeight: 400,
              color: "#0f0f1a",
              marginTop: 32,
              marginBottom: 12,
            }}
          >
            3. Finalità del Trattamento
          </h2>
          <p>
            I dati raccolti vengono utilizzati esclusivamente per rispondere
            alla tua richiesta di contatto e per fornirti un preventivo. Se
            presti il consenso, utilizziamo i dati anche per inviarti la guida
            richiesta e comunicazioni commerciali sui nostri servizi. Non
            utilizziamo i tuoi dati per finalità di marketing senza il tuo
            consenso esplicito.
          </p>

          <h2
            style={{
              fontFamily: "var(--font-instrument-serif), serif",
              fontSize: 22,
              fontWeight: 400,
              color: "#0f0f1a",
              marginTop: 32,
              marginBottom: 12,
            }}
          >
            4. Conservazione dei Dati
          </h2>
          <p>
            I dati vengono conservati per il tempo necessario a rispondere alla
            richiesta e per eventuali comunicazioni successive legate al
            servizio richiesto, e comunque non oltre 24 mesi dall&apos;ultimo
            contatto.
          </p>

          <h2
            style={{
              fontFamily: "var(--font-instrument-serif), serif",
              fontSize: 22,
              fontWeight: 400,
              color: "#0f0f1a",
              marginTop: 32,
              marginBottom: 12,
            }}
          >
            5. Guida gratuita, newsletter e comunicazioni commerciali
          </h2>
          <p>
            Se richiedi la nostra guida gratuita, trattiamo nome, cognome,
            email, nome dello studio e professione per inviarti la guida e,
            previo tuo consenso, comunicazioni commerciali sui nostri servizi.
            La base giuridica è il consenso (art. 6, par. 1, lett. a, GDPR),
            raccolto con una casella non preselezionata. L&apos;iscrizione è
            confermata con il meccanismo del double opt-in: ricevi un&apos;email
            e l&apos;iscrizione diventa attiva solo dopo il tuo clic.
          </p>
          <p>
            Per l&apos;invio ci avvaliamo di Brevo (Sendinblue SAS, Francia),
            che tratta i dati come responsabile del trattamento per nostro
            conto. Ogni email contiene un link per annullare l&apos;iscrizione e
            puoi revocare il consenso in qualsiasi momento scrivendo a
            umberto@effettoweb.com. Conserviamo i dati fino alla revoca del
            consenso e comunque non oltre 24 mesi dall&apos;ultima interazione.
          </p>

          <h2
            style={{
              fontFamily: "var(--font-instrument-serif), serif",
              fontSize: 22,
              fontWeight: 400,
              color: "#0f0f1a",
              marginTop: 32,
              marginBottom: 12,
            }}
          >
            6. Cookie
          </h2>
          <p>
            Questo sito utilizza esclusivamente cookie tecnici necessari al
            funzionamento. Non utilizziamo cookie di profilazione, analytics
            o tracciamento pubblicitario.
          </p>

          <h2
            style={{
              fontFamily: "var(--font-instrument-serif), serif",
              fontSize: 22,
              fontWeight: 400,
              color: "#0f0f1a",
              marginTop: 32,
              marginBottom: 12,
            }}
          >
            7. I Tuoi Diritti
          </h2>
          <p>
            In qualsiasi momento puoi richiedere l&apos;accesso, la modifica o
            la cancellazione dei tuoi dati personali scrivendo a
            umberto@effettoweb.com. Hai diritto di proporre reclamo al Garante
            per la Protezione dei Dati Personali.
          </p>

          <h2
            style={{
              fontFamily: "var(--font-instrument-serif), serif",
              fontSize: 22,
              fontWeight: 400,
              color: "#0f0f1a",
              marginTop: 32,
              marginBottom: 12,
            }}
          >
            8. Modifiche
          </h2>
          <p>
            Questa informativa può essere aggiornata nel tempo. Ti invitiamo a
            consultarla periodicamente. La data dell&apos;ultimo aggiornamento è
            indicata in alto.
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
