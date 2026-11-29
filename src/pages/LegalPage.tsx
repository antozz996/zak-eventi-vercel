import { Link } from "../lib/router";
import { Seo } from "../components/Seo";
import { siteConfig } from "../data/siteConfig";

const LAST_UPDATE = "29 novembre 2026";

type CookieRow = { name: string; provider: string; purpose: string; duration: string; category: "Tecnico" | "Statistiche" | "Marketing"; storage: string };

/** Rilevati su www.zakeventi.com il 29/11/2026 dopo "Accetta tutto". Le durate sono quelle impostate dai fornitori. */
const cookieRows: CookieRow[] = [
  { name: "zak-analytics-consent, zak-marketing-consent, zak-consent-date", provider: "ZAK Eventi", purpose: "Ricordano le tue scelte sui cookie e la data in cui le hai fatte", duration: "6 mesi, poi la scelta viene richiesta", category: "Tecnico", storage: "localStorage" },
  { name: "zak-campaign-source", provider: "ZAK Eventi", purpose: "Ricorda la provenienza della visita (parametri utm) per indicarla nel messaggio WhatsApp che scegli di inviare", duration: "Fino alla chiusura della scheda", category: "Tecnico", storage: "sessionStorage" },
  { name: "_ga", provider: "Google (Google Analytics 4)", purpose: "Distingue i visitatori in forma statistica", duration: "400 giorni", category: "Statistiche", storage: "cookie" },
  { name: "_ga_X2Q3CL2BZM", provider: "Google (Google Analytics 4)", purpose: "Mantiene lo stato della sessione di misurazione", duration: "400 giorni", category: "Statistiche", storage: "cookie" },
  { name: "_clck", provider: "Microsoft (Clarity)", purpose: "Identificativo del visitatore e preferenze di Clarity", duration: "1 anno", category: "Statistiche", storage: "cookie" },
  { name: "_clsk", provider: "Microsoft (Clarity)", purpose: "Collega le pagine viste in una stessa sessione", duration: "1 giorno", category: "Statistiche", storage: "cookie" },
  { name: "_cltk", provider: "Microsoft (Clarity)", purpose: "Gestione tecnica della sessione di registrazione", duration: "Fino alla chiusura della scheda", category: "Statistiche", storage: "sessionStorage" },
  { name: "_fbp", provider: "Meta (Meta Pixel)", purpose: "Identifica il browser per misurare l'efficacia degli annunci", duration: "90 giorni", category: "Marketing", storage: "cookie" },
  { name: "fr", provider: "Meta (dominio facebook.com)", purpose: "Pubblicità e misurazione delle campagne", duration: "90 giorni", category: "Marketing", storage: "cookie di terza parte" },
  { name: "lastExternalReferrer, lastExternalReferrerTime", provider: "Meta (Meta Pixel)", purpose: "Ricordano da quale sito esterno sei arrivato", duration: "Finché non cancelli i dati del sito", category: "Marketing", storage: "localStorage" },
];

export function LegalPage({ type }: { type: "privacy" | "cookie" }) {
  const isPrivacy = type === "privacy";
  const title = isPrivacy ? "Privacy Policy" : "Cookie Policy";

  return (
    <>
      <Seo
        title={`${title} | ZAK Eventi`}
        description={
          isPrivacy
            ? "Informativa sul trattamento dei dati personali del sito ZAK Eventi."
            : "Informativa sull'uso di cookie e strumenti tecnici sul sito ZAK Eventi."
        }
        path={isPrivacy ? "/privacy-policy" : "/cookie-policy"}
        noIndex
      />
      <section className="legal-page">
        <div className="container legal-page__content">
          <p className="eyebrow">Ultimo aggiornamento: {LAST_UPDATE}</p>
          <h1>{title}</h1>

          {isPrivacy ? (
            <>
              <p>
                Questa informativa descrive il trattamento dei dati personali degli utenti che visitano
                www.zakeventi.com o contattano ZAK Eventi attraverso i canali messi a disposizione.
              </p>

              <h2>Titolare del trattamento</h2>
              <p>
                Il titolare del trattamento è <strong>{siteConfig.legal.companyName}</strong>, con sede in{" "}
                {siteConfig.legal.registeredOffice}, P.IVA {siteConfig.legal.vatNumber}, REA {siteConfig.legal.rea},
                capitale sociale {siteConfig.legal.shareCapital}. Per richieste relative
                alla protezione dei dati è possibile scrivere alla PEC{" "}
                <a href={`mailto:${siteConfig.legal.pec}`}>{siteConfig.legal.pec}</a>.
              </p>

              <h2>Dati trattati</h2>
              <p>
                La navigazione può comportare il trattamento di dati tecnici necessari alla trasmissione,
                sicurezza e corretta erogazione del sito, come indirizzo IP, data e ora della richiesta,
                risorsa richiesta e informazioni tecniche sul browser o dispositivo.
              </p>
              <p>
                Nel modulo contatti l'utente può inserire nome, telefono, email, tipologia e data indicativa
                dell'evento, numero di invitati e un messaggio libero. Il modulo non salva questi dati in un
                database del sito: vengono utilizzati nel browser per preparare un messaggio WhatsApp e sono
                trasmessi soltanto se l'utente prosegue su WhatsApp e conferma l'invio. Se la visita arriva da
                un link con parametri di campagna (utm), la provenienza viene aggiunta in fondo al messaggio
                precompilato, che l'utente vede prima di inviarlo.
              </p>
              <p>
                Con il consenso alle statistiche o al marketing vengono trattati anche dati di navigazione
                (pagine viste, clic, dispositivo, identificativi dei cookie) tramite gli strumenti descritti
                nella <Link to="/cookie-policy">Cookie Policy</Link>.
              </p>

              <h2>Finalità e basi giuridiche</h2>
              <ul>
                <li>erogare, proteggere e mantenere il sito;</li>
                <li>rispondere a richieste di informazioni, disponibilità, appuntamenti e preventivi;</li>
                <li>gestire eventuali rapporti precontrattuali o contrattuali richiesti dall'utente;</li>
                <li>adempiere a obblighi amministrativi, fiscali o di legge quando applicabili;</li>
                <li>misurare in forma statistica l'uso del sito (Google Analytics 4, Microsoft Clarity);</li>
                <li>misurare l'efficacia delle campagne pubblicitarie su Facebook e Instagram (Meta Pixel).</li>
              </ul>
              <p>
                Le basi giuridiche sono, a seconda del trattamento: l'esecuzione di misure precontrattuali
                richieste dall'interessato e di un contratto (art. 6, par. 1, lett. b GDPR); l'adempimento di
                obblighi legali (lett. c); il legittimo interesse alla sicurezza e al corretto funzionamento del
                sito (lett. f). Per statistiche e marketing la base è il <strong>consenso</strong> (art. 6, par. 1,
                lett. a GDPR e art. 122 del Codice privacy), espresso dal banner e revocabile in ogni momento dalla
                voce "Preferenze cookie" in fondo a ogni pagina, senza conseguenze sulla navigazione.
              </p>

              <h2>Conferimento dei dati</h2>
              <p>
                I dati forniti volontariamente per una richiesta di contatto sono utilizzati per gestire la
                richiesta. L'utente può scegliere di non fornire i dati facoltativi; la mancata comunicazione
                dei dati necessari può impedire di rispondere o predisporre correttamente la richiesta.
              </p>

              <h2>Destinatari e servizi esterni</h2>
              <p>I dati possono essere trattati, nei limiti delle rispettive funzioni, da:</p>
              <ul>
                <li>
                  <strong>Google</strong> (Google Analytics 4, ID G-X2Q3CL2BZM), solo con il consenso alle
                  statistiche; Google Maps, solo se l'utente sceglie di mostrare la mappa o di aprire Maps;
                </li>
                <li>
                  <strong>Microsoft</strong> (Clarity, progetto yv0il5c0dn), solo con il consenso alle statistiche:
                  registrazioni di sessione e mappe di calore, con i contenuti sensibili e il modulo di contatto
                  mascherati e il consenso pubblicitario di Clarity sempre negato;
                </li>
                <li>
                  <strong>Meta Platforms</strong> (Meta Pixel, ID 3132799710244140), solo con il consenso marketing:
                  pagine viste, contatti e richieste inviate dal modulo, con identificativi tecnici; i dati
                  raggiungono i server di Meta, compresi quelli che Meta configura per il Pixel;
                </li>
                <li>
                  <strong>Meta Platforms</strong> (WhatsApp), quando l'utente sceglie di scrivere su WhatsApp;
                </li>
                <li>
                  <strong>Vercel</strong>, fornitore di hosting e rete, per i dati tecnici necessari a erogare il sito.
                </li>
              </ul>
              <p>
                Questi soggetti operano come responsabili del trattamento o come titolari autonomi, secondo i
                rispettivi ruoli e le loro informative. Se l'utente apre Instagram, Facebook o altri servizi
                esterni, il trattamento successivo è regolato dalle informative dei rispettivi fornitori.
              </p>

              <h2>Conservazione</h2>
              <p>
                Il sito non conserva in proprio i dati digitati nel modulo prima dell'invio su WhatsApp.
                Le comunicazioni ricevute attraverso i canali esterni vengono conservate per il tempo necessario
                a gestire la richiesta e l'eventuale rapporto che ne deriva, nonché per i periodi ulteriori
                richiesti da obblighi di legge o necessari alla tutela dei diritti del titolare. I dati raccolti
                con cookie e strumenti statistici o di marketing sono conservati per le durate indicate nella
                Cookie Policy e secondo le impostazioni di conservazione dei rispettivi strumenti.
              </p>

              <h2>Trasferimenti internazionali</h2>
              <p>
                Google, Microsoft, Meta e Vercel possono trattare dati anche negli Stati Uniti. In questi casi il
                trasferimento si basa sulla decisione di adeguatezza della Commissione europea relativa al Data
                Privacy Framework UE-USA, per le società che vi aderiscono, oppure sulle clausole contrattuali
                standard approvate dalla Commissione, come indicato nelle informative dei fornitori.
              </p>

              <h2>Diritti dell'interessato</h2>
              <p>
                Nei casi previsti dal Regolamento (UE) 2016/679, l'interessato può chiedere accesso, rettifica,
                cancellazione, limitazione e portabilità dei dati, nonché opporsi al trattamento e revocare in
                qualsiasi momento il consenso dato, senza pregiudicare i trattamenti già svolti. Le richieste
                possono essere inviate alla PEC indicata sopra. Resta il diritto di proporre reclamo al Garante
                per la protezione dei dati personali.
              </p>

              <h2>Aggiornamenti</h2>
              <p>
                L'informativa può essere aggiornata quando cambiano funzionalità, fornitori o trattamenti del
                sito. La data riportata in alto identifica la versione corrente.
              </p>
            </>
          ) : (
            <>
              <p>
                Questa informativa descrive l'uso di cookie e tecnologie analoghe nella configurazione attuale
                di www.zakeventi.com.
              </p>

              <h2>Configurazione attuale</h2>
              <p>
                Google Analytics 4 (Measurement ID G-X2Q3CL2BZM) e Microsoft Clarity (progetto yv0il5c0dn) vengono caricati solo dopo il consenso alle statistiche. GA4 misura visualizzazioni di pagina, scorrimenti e clic di contatto; Clarity analizza le interazioni tramite registrazioni di sessione e mappe di calore, con consenso pubblicitario negato e modulo di contatto mascherato. Il Meta Pixel (ID 3132799710244140) viene caricato solo dopo il consenso marketing per misurare visite, visualizzazioni di pagine evento e clic di contatto. Nessuno strumento di analisi o marketing viene caricato prima della relativa scelta positiva.
              </p>

              <h2>Elenco dei cookie e delle tecnologie usate</h2>
              <p>
                Elenco rilevato sul sito il {LAST_UPDATE}. Gli strumenti tecnici funzionano sempre; quelli di
                statistiche e marketing solo dopo la relativa scelta nel banner. Le durate sono decise dai
                fornitori e possono cambiare.
              </p>
              <div className="legal-table" role="region" aria-label="Elenco dei cookie" tabIndex={0}>
                <table>
                  <thead>
                    <tr><th scope="col">Nome</th><th scope="col">Fornitore</th><th scope="col">A cosa serve</th><th scope="col">Durata</th><th scope="col">Tipo</th></tr>
                  </thead>
                  <tbody>
                    {cookieRows.map((row) => (
                      <tr key={row.name}>
                        <td><code>{row.name}</code><br /><small>{row.storage}</small></td>
                        <td>{row.provider}</td>
                        <td>{row.purpose}</td>
                        <td>{row.duration}</td>
                        <td>{row.category}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                Informative dei fornitori:{" "}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google</a>,{" "}
                <a href="https://privacy.microsoft.com/it-it/privacystatement" target="_blank" rel="noreferrer">Microsoft</a>,{" "}
                <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noreferrer">Meta</a>. Se scegli di
                mostrare la mappa in /contatti, Google può impostare cookie propri secondo la sua informativa.
              </p>

              <h2>Strumenti tecnici</h2>
              <p>
                L'infrastruttura di hosting può usare informazioni tecniche strettamente necessarie alla
                trasmissione delle pagine e alla sicurezza. Questi strumenti non sono utilizzati da ZAK Eventi
                per profilazione o pubblicità comportamentale.
              </p>

              <h2>Banner cookie</h2>
              <p>
                Google Analytics 4 e Microsoft Clarity vengono attivati solo con il consenso alle statistiche; Meta Pixel solo con il consenso marketing. Il banner consente di rifiutare entrambi, accettare solo le statistiche o accettare entrambi, senza conseguenze sulla navigazione; chiudere il banner con la "X" equivale a rifiutare. Puoi modificare o revocare le scelte dalla voce Preferenze cookie in fondo a ogni pagina: la revoca ricarica la pagina e blocca nuove attività. Le preferenze sono conservate nel browser per 6 mesi, poi la scelta ti viene chiesta di nuovo.
              </p>

              <h2>Link a servizi esterni</h2>
              <p>
                I collegamenti verso WhatsApp, Google Maps, Instagram o altri servizi esterni portano l'utente
                fuori da www.zakeventi.com. I rispettivi servizi possono utilizzare cookie o tecnologie proprie
                secondo le loro informative quando vengono aperti.
              </p>

              <h2>Titolare</h2>
              <p>
                <strong>{siteConfig.legal.companyName}</strong>, {siteConfig.legal.registeredOffice}, P.IVA{" "}
                {siteConfig.legal.vatNumber}, REA {siteConfig.legal.rea}, capitale sociale {siteConfig.legal.shareCapital}. PEC:{" "}
                <a href={`mailto:${siteConfig.legal.pec}`}>{siteConfig.legal.pec}</a>.
              </p>

              <h2>Aggiornamenti</h2>
              <p>
                Questa Cookie Policy viene aggiornata quando cambia la configurazione tecnica del sito.
              </p>
            </>
          )}

          <Link className="button button--dark" to="/contatti">Torna ai contatti</Link>
        </div>
      </section>
    </>
  );
}
