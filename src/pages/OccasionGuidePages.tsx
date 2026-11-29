import { Link } from "../lib/router";
import { EventPhoto } from "../components/EventPhoto";
import { FinalCTA } from "../components/FinalCTA";
import { Seo } from "../components/Seo";
import { pageMeta } from "../data/siteConfig";

const PUBLISHED = "Pubblicata il 29 novembre 2026 · A cura di ZAK Eventi";

function GuideCTA({ eventHref, eventLabel }: { eventHref: string; eventLabel: string }) {
  return (
    <div className="button-group">
      <Link className="button button--dark" to={eventHref}>{eventLabel}</Link>
      <Link className="button button--outline-dark" to="/contatti">Chiedi disponibilità</Link>
    </div>
  );
}

function GuideHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
    </section>
  );
}

export function Festa50GuidePage() {
  return (
    <>
      <Seo {...pageMeta.guideFesta50} path="/guide/festa-50-anni-napoli" />
      <GuideHero
        eyebrow="Guida · Compleanni"
        title="Come organizzare una festa per i 50 anni a Napoli, senza perdere il gusto della serata."
        intro="Cinquant'anni si festeggiano con persone di età diverse: amici di sempre, famiglia, colleghi. La formula giusta tiene insieme tutti, senza trasformare la festa in una cena qualunque."
      />
      <section className="section section--ivory">
        <div className="container legal-page__content">
          <p className="eyebrow">{PUBLISHED}</p>

          <p><strong>In breve:</strong> decidi prima il tono della serata (cena o party), poi gli invitati e solo dopo la sala. Chiedi sempre che cosa è compreso nel preventivo, come vengono gestiti musica, torta e brindisi, e visita la location prima di confermare.</p>

          <h2>Cena, party o tutte e due?</h2>
          <p>
            Una cena seduta valorizza la parte conviviale e mette a proprio agio gli ospiti più grandi. Un party con buffet
            lascia più spazio alla musica e al ballo. Molte feste funzionano con una formula mista: cena più breve, poi
            torta, brindisi e pista. A ZAK si possono organizzare sia cene sia formule più orientate al party, anche senza
            cena completa.
          </p>

          <h2>Chi invitare e quanti saranno davvero</h2>
          <p>
            Per un compleanno da adulti la lista cresce in fretta. Parti dai gruppi (famiglia, amici storici, lavoro), poi
            stima chi verrà davvero: la guida su <Link to="/guide/quanti-invitati-festa-sala">come fare i conti degli invitati</Link> ti
            aiuta a non sbagliare spazio e budget.
          </p>

          <EventPhoto src="/images/events/xtgb9908.webp" alt="Brindisi di gruppo durante una festa reale a ZAK Eventi" aspect="landscape" />

          <h2>Musica e momenti da non improvvisare</h2>
          <ul>
            <li>una playlist che attraversi i decenni: gli ospiti hanno età diverse;</li>
            <li>il momento della torta e del brindisi, con un orario indicativo;</li>
            <li>eventuali sorprese (video, discorsi, foto di gruppo) da segnalare in anticipo a chi gestisce la serata;</li>
            <li>cocktail o bartender, se li vuoi: a ZAK sono un extra da inserire nel preventivo.</li>
          </ul>

          <aside className="confirmation-note">
            <strong>Le domande da fare alla sala</strong>
            <p>La sala è riservata solo alla mia festa?</p>
            <p>Che cosa è compreso nel preventivo e che cosa è extra?</p>
            <p>Come si gestiscono musica, torta e brindisi?</p>
            <p>C'è parcheggio per gli ospiti?</p>
            <p>Posso vedere la sala prima di confermare?</p>
          </aside>

          <h2>Quando muoversi</h2>
          <p>
            Per un sabato sera conviene iniziare a sentire le sale qualche mese prima, soprattutto in primavera e nel
            periodo delle feste. Prima di bloccare la data chiedi un sopralluogo: a ZAK è gratuito.
          </p>

          <GuideCTA eventHref="/compleanni" eventLabel="Vedi i compleanni a ZAK" />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}

export function BattesimoGuidePage() {
  return (
    <>
      <Seo {...pageMeta.guideBattesimo} path="/guide/come-organizzare-battesimo-napoli" />
      <GuideHero
        eyebrow="Guida · Battesimi"
        title="Come organizzare il ricevimento per un battesimo a Napoli."
        intro="Dopo la cerimonia in chiesa arriva il momento di stare insieme. Ecco come scegliere orario, formula e sala pensando a famiglie con bambini piccoli e invitati di tutte le età."
      />
      <section className="section section--ivory">
        <div className="container legal-page__content">
          <p className="eyebrow">{PUBLISHED}</p>

          <p><strong>In breve:</strong> fissa prima l'orario della cerimonia, poi scegli tra pranzo e cena, prevedi un menu per i bambini e una sala vicina e comoda da raggiungere. Chiedi che cosa è compreso e visita la sala prima di confermare.</p>

          <h2>Pranzo o cena?</h2>
          <p>
            Con un neonato e tanti bambini il pranzo è spesso la scelta più comoda: i tempi sono più rilassati e i più
            piccoli arrivano meno stanchi. La cena funziona se la cerimonia è nel pomeriggio e la famiglia vuole una
            festa più lunga. A ZAK la formula e l'orario si valutano insieme durante l'appuntamento, secondo la
            disponibilità della data.
          </p>

          <h2>Bambini al centro</h2>
          <ul>
            <li>un menu dedicato ai bambini, con porzioni e piatti pensati per loro: a ZAK è personalizzabile;</li>
            <li>un'animazione o uno spazio per farli giocare, se gli invitati piccoli sono molti;</li>
            <li>un angolo tranquillo per il neonato e per chi deve allattare o cambiarlo.</li>
          </ul>

          <EventPhoto src="/images/events/xtgb6517.webp" alt="Sala ZAK Eventi apparecchiata e pronta ad accogliere gli ospiti" aspect="landscape" />

          <h2>La sequenza della giornata</h2>
          <p>
            Arrivo degli ospiti, aperitivo o antipasti, pranzo, torta e confetti, foto di famiglia. Condividi questa
            sequenza con la sala in anticipo: aiuta a non far aspettare gli invitati tra la chiesa e il ricevimento.
          </p>

          <aside className="confirmation-note">
            <strong>Le domande da fare alla sala</strong>
            <p>È possibile organizzare a pranzo o a cena nella data che mi serve?</p>
            <p>C'è un menu per i bambini?</p>
            <p>La sala è riservata solo al nostro ricevimento?</p>
            <p>Che cosa è compreso e che cosa è extra?</p>
            <p>Come sono parcheggio e accessi per passeggini e persone anziane?</p>
          </aside>

          <GuideCTA eventHref="/battesimi" eventLabel="Vedi i battesimi a ZAK" />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}

export function LaureaGuidePage() {
  return (
    <>
      <Seo {...pageMeta.guideLaurea} path="/guide/festa-di-laurea-napoli" />
      <GuideHero
        eyebrow="Guida · Lauree"
        title="Festa di laurea a Napoli: come organizzarla tra famiglia e amici."
        intro="La laurea mette insieme due mondi: i parenti che vogliono festeggiare il traguardo e gli amici che vogliono fare festa. Una buona organizzazione li fa stare bene entrambi."
      />
      <section className="section section--ivory">
        <div className="container legal-page__content">
          <p className="eyebrow">{PUBLISHED}</p>

          <p><strong>In breve:</strong> blocca la data appena conosci il giorno della discussione, scegli se fare una cena con la famiglia, una festa con gli amici o entrambe nella stessa serata, e confronta i preventivi su che cosa includono davvero.</p>

          <h2>Quando organizzarla</h2>
          <p>
            La data della seduta di laurea si conosce spesso con poco anticipo: appena è certa, senti subito le sale per
            il giorno stesso o per il fine settimana successivo. Se la festa è il giorno della discussione, prevedi
            margini sugli orari.
          </p>

          <h2>Cena, festa o tutte e due</h2>
          <p>
            Una formula molto usata è la cena con la famiglia seguita da una parte più festosa con gli amici, nella stessa
            sala. Così nessuno deve spostarsi e la serata ha un ritmo naturale. A ZAK la formula si definisce
            all'appuntamento in base a invitati e tipo di serata; le recensioni pubbliche raccontano già feste di laurea
            organizzate qui.
          </p>

          <EventPhoto src="/images/events/xtgb2618.webp" alt="Ospiti in festa nella sala ZAK Eventi illuminata di rosso" aspect="landscape" />

          <h2>I momenti che contano</h2>
          <ul>
            <li>il brindisi e la proclamazione "di casa", magari con un breve discorso;</li>
            <li>la torta, con un orario indicativo per non spezzare la festa;</li>
            <li>foto di gruppo con famiglia e amici prima che la serata entri nel vivo;</li>
            <li>la musica: chi la gestisce e da che ora si balla.</li>
          </ul>

          <aside className="confirmation-note">
            <strong>Le domande da fare alla sala</strong>
            <p>Avete disponibilità nella data della discussione o nel weekend dopo?</p>
            <p>Si può fare cena e festa nella stessa serata?</p>
            <p>La sala è riservata solo alla nostra festa?</p>
            <p>Che cosa è compreso nel preventivo e che cosa è extra?</p>
          </aside>

          <GuideCTA eventHref="/lauree" eventLabel="Vedi le feste di laurea a ZAK" />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}

export function InvitatiGuidePage() {
  return (
    <>
      <Seo {...pageMeta.guideInvitati} path="/guide/quanti-invitati-festa-sala" />
      <GuideHero
        eyebrow="Guida · Organizzazione"
        title="Quanti invitati per la tua festa? Come fare i conti prima di scegliere la sala."
        intro="Il numero di invitati decide quasi tutto: la sala, la formula, il budget. Ecco un metodo semplice per stimarlo bene, senza ritrovarsi stretti o con mezza sala vuota."
      />
      <section className="section section--ivory">
        <div className="container legal-page__content">
          <p className="eyebrow">{PUBLISHED}</p>

          <p><strong>In breve:</strong> fai la lista per gruppi, stima chi verrà davvero, conta a parte i bambini e scegli la formula (buffet o cena servita) prima di confrontare le sale. Chiedi sempre alla sala la capienza per la formula che hai in mente, non solo il numero massimo.</p>

          <h2>1. La lista per gruppi</h2>
          <p>
            Dividi gli invitati in gruppi: famiglia stretta, parenti, amici, colleghi, compagni di scuola. Ti aiuta a
            capire dove tagliare se il numero sale troppo e a disporre i tavoli in modo sensato.
          </p>

          <h2>2. Chi verrà davvero</h2>
          <p>
            Non tutti gli invitati confermano. La percentuale cambia molto con l'occasione e con la distanza: per
            questo conviene chiedere conferme entro una data precisa e tenere aggiornato il numero con la sala fino a
            pochi giorni prima.
          </p>

          <h2>3. I bambini</h2>
          <p>
            Contali a parte: occupano posto, ma spesso hanno un menu dedicato e, se sono tanti, ha senso pensare a
            un'animazione. A ZAK i menu bambini sono personalizzabili e l'animazione si può aggiungere.
          </p>

          <EventPhoto src="/images/events/xtgb2648.webp" alt="Ospiti in cerchio durante una festa privata nella sala ZAK Eventi" aspect="landscape" />

          <h2>4. Buffet o cena servita cambiano lo spazio</h2>
          <p>
            Con la cena servita servono un posto a sedere e un tavolo per ogni ospite; con un buffet o un party gli
            invitati si muovono di più e lo spazio si usa diversamente. Per questo, a parità di persone, la stessa sala
            può essere perfetta o stretta. Approfondisci nella guida <Link to="/guide/buffet-o-cena-servita-diciottesimo">buffet o cena servita</Link>.
          </p>

          <h2>5. Chiedi la capienza giusta</h2>
          <p>
            Il numero massimo di una sala dice poco se non sai per quale formula vale. La sala di ZAK accoglie fino a 150
            ospiti, con sala interna e terrazza: numero e disposizione si concordano in base al tipo di festa, durante il
            sopralluogo gratuito.
          </p>

          <aside className="confirmation-note">
            <strong>Le domande da fare alla sala</strong>
            <p>Qual è la capienza per la formula che ho in mente?</p>
            <p>Fino a quando posso aggiornare il numero degli invitati?</p>
            <p>Come vengono disposti i tavoli con il mio numero di ospiti?</p>
            <p>Ci sono spazi esterni da usare?</p>
          </aside>

          <GuideCTA eventHref="/location" eventLabel="Scopri la sala di ZAK" />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
