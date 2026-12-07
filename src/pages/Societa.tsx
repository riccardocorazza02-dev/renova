import { Link } from 'react-router-dom'
import { CONTATTI, SitoLayout, TestataPagina } from '../components/sito'
import mockCodice from '../assets/mockups/06-codice.webp'
import mockMarketplace from '../assets/mockups/01-marketplace.webp'
import mockSocietario from '../assets/mockups/02-societario.webp'
import mockPubblico from '../assets/mockups/03-pubblico.webp'
import mockChat from '../assets/mockups/04-chat.webp'
import mockImpatto from '../assets/mockups/05-impatto.webp'

/* ──────────────────────────────────────────────────────────────────────────
   /societa — i quattro passaggi del servizio visti dalla società, dal
   codice di attivazione al riepilogo d'impatto. Poi: cosa la società NON
   deve fare, cosa riceve, e l'invito a lasciare un contatto.
   (Ex /come-funziona: la vecchia rotta reindirizza qui, vedi App.tsx.)
   ────────────────────────────────────────────────────────────────────────── */

export function Societa() {
  return (
    <SitoLayout>
      <section className="border-b-[1.5px] border-ink">
        <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-20">
          <TestataPagina
            occhiello="Per le società"
            titolo={<>Alla società si chiede una cosa sola.</>}
          >
            <p>
              Distribuire un codice di accesso ai propri tesserati. Pubblicare, accordarsi e
              scambiare lo fanno le famiglie in autonomia; alla società arriva il riepilogo
              dell’impatto. Ecco il percorso in quattro passaggi.
            </p>
          </TestataPagina>

          <div className="mt-12 flex flex-col gap-16 lg:gap-24">
            {/* Step 1 */}
            <StepRow
              n="1"
              title="La società attiva renova"
              body="La società aderisce e riceve un codice di accesso da distribuire ai propri tesserati, per esempio con il materiale d’inizio stagione o nel gruppo delle famiglie. Da qui in poi il suo lavoro organizzativo è finito."
              mock={
                <MockupPhone
                  src={mockCodice}
                  alt="Schermata dell'app renova con il codice di attivazione della società"
                  className="max-w-[230px]"
                />
              }
            />

            {/* Step 2 — speciale: il feed che si sdoppia nei due feed */}
            <Step2 />

            {/* Step 3 */}
            <StepRow
              n="3"
              reverse
              title="Si accordano e scambiano, gratis"
              body="Tramite la chat integrata i tesserati si organizzano in autonomia e si scambiano il materiale di persona, gratuitamente. La valutazione delle condizioni e l’accordo finale restano in capo a chi scambia, che si incontra di persona e verifica l’oggetto prima di prenderlo: la società non si fa garante dei singoli scambi."
              mock={
                <MockupPhone
                  src={mockChat}
                  alt="Schermata della chat integrata dell'app renova"
                  className="max-w-[230px]"
                />
              }
            />

            {/* Step 4 */}
            <StepRow
              n="4"
              title="La società vede l’impatto"
              body="Nell’app, la sezione Impatto mostra il totale degli scambi conclusi nella società: capi rimessi in circolo, risparmio per le famiglie, CO₂ e acqua evitate. È un dato aggregato e anonimo, che cresce a ogni scambio."
              mock={
                <MockupPhone
                  src={mockImpatto}
                  alt="Dashboard d'impatto dell'app renova con metriche ambientali ed economiche"
                  className="max-w-[230px]"
                />
              }
            />
          </div>
        </div>
      </section>

      <ValorePerLaSocieta />
    </SitoLayout>
  )
}

/* ════════════════════════════════════════════════════════════════════════
   Step
   ════════════════════════════════════════════════════════════════════════ */

/** Mockup fotografico dell'app dentro un iPhone Air (render pre-composto, con
 *  cornice e ombra già incluse nell'immagine su sfondo avorio). */
function MockupPhone({
  src,
  alt,
  className = '',
}: {
  src: string
  alt: string
  className?: string
}) {
  return (
    <img src={src} alt={alt} loading="lazy" className={`mx-auto h-auto w-full select-none ${className}`} />
  )
}

/** Riga step generica: testo + mockup, alternati su desktop. */
function StepRow({
  n,
  title,
  body,
  mock,
  reverse = false,
}: {
  n: string
  title: string
  body: string
  mock: React.ReactNode
  reverse?: boolean
}) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <div className={reverse ? 'lg:order-2' : ''}>
        <div className="flex items-center gap-4">
          <StepNumber n={n} />
          <h2 className="text-[22px] leading-tight sm:text-[26px] lg:text-[30px]">{title}</h2>
        </div>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-soft lg:text-[18px]">
          {body}
        </p>
      </div>
      <div className={`flex justify-center ${reverse ? 'lg:order-1' : ''}`}>{mock}</div>
    </div>
  )
}

/** Step 2: il feed del marketplace si sdoppia in feed societario + pubblico. */
function Step2() {
  return (
    <div>
      <div className="lg:grid lg:grid-cols-2 lg:gap-14">
        <div>
          <div className="flex items-center gap-4">
            <StepNumber n="2" />
            <h2 className="text-[22px] leading-tight sm:text-[26px] lg:text-[30px]">
              I tesserati entrano nel marketplace
            </h2>
          </div>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-soft lg:text-[18px]">
            Con il codice, le famiglie accedono al marketplace e pubblicano in pochi tap il
            materiale che non usano più. Lo stesso feed si divide automaticamente in due viste, in
            base alla presenza o meno del logo della società.
          </p>
        </div>
      </div>

      {/* Diagramma: feed centrale → due frecce → articolo societario / pubblico */}
      <div className="mt-10 flex flex-col items-center gap-8 lg:mt-12 lg:flex-row lg:items-center lg:justify-center lg:gap-4">
        {/* Feed sorgente */}
        <figure className="flex max-w-[240px] flex-col items-center text-center">
          <MockupPhone
            src={mockMarketplace}
            alt="Feed del marketplace nell'app renova"
            className="max-w-[230px]"
          />
          <figcaption className="mt-3 text-[13px] lg:text-[15px] leading-snug text-ink-soft">
            <span className="font-bold text-ink">Marketplace</span>
            <br />
            Un solo posto dove pubblicare e cercare.
          </figcaption>
        </figure>

        {/* Connettore: orizzontale su desktop, verticale su mobile */}
        <SplitConnector />

        {/* I due feed risultanti: affiancati sotto la Y su mobile, in colonna su desktop */}
        <div className="flex w-full flex-row justify-center gap-3 sm:gap-8 lg:w-auto lg:flex-col">
          <figure className="flex min-w-0 max-w-[240px] flex-1 flex-col items-center text-center">
            <MockupPhone
              src={mockSocietario}
              alt="Articolo nel feed societario dell'app renova"
              className="max-w-[230px]"
            />
            <figcaption className="mt-3 text-[13px] lg:text-[15px] leading-snug text-ink-soft">
              <span className="font-bold text-eco-700">Feed societario</span>
              <br />
              Articoli col logo societario, visibili solo ai tesserati della società.
            </figcaption>
          </figure>

          <figure className="flex min-w-0 max-w-[240px] flex-1 flex-col items-center text-center">
            <MockupPhone
              src={mockPubblico}
              alt="Articolo nel feed pubblico dell'app renova"
              className="max-w-[230px]"
            />
            <figcaption className="mt-3 text-[13px] lg:text-[15px] leading-snug text-ink-soft">
              <span className="font-bold text-ink">Feed pubblico</span>
              <br />
              Articoli senza logo, aperti ai calciatori delle società della stessa area.
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  )
}

/** Connettore a "Y": linea che si sdoppia in due frecce. */
function SplitConnector() {
  return (
    <>
      {/* Desktop: orizzontale (sorgente a sinistra → due rami a destra) */}
      <svg
        className="hidden h-44 w-20 shrink-0 text-eco lg:block"
        viewBox="0 0 80 180"
        fill="none"
        aria-hidden="true"
      >
        <path d="M0 90 H30 C45 90 45 45 60 45 H72" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <path d="M0 90 H30 C45 90 45 135 60 135 H72" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <polygon points="80,45 70,40 70,50" fill="currentColor" />
        <polygon points="80,135 70,130 70,140" fill="currentColor" />
      </svg>

      {/* Mobile: verticale (sorgente sopra → due rami sotto, larghi quanto i
          due mockup affiancati così ogni freccia indica il proprio telefono) */}
      <svg
        className="h-16 w-[240px] max-w-full shrink-0 text-eco sm:w-80 lg:hidden"
        viewBox="0 0 240 64"
        fill="none"
        aria-hidden="true"
      >
        <path d="M120 0 V16 C120 32 36 28 36 44 V52" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <path d="M120 0 V16 C120 32 204 28 204 44 V52" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <polygon points="36,64 31,52 41,52" fill="currentColor" />
        <polygon points="204,64 199,52 209,52" fill="currentColor" />
      </svg>
    </>
  )
}

function StepNumber({ n }: { n: string }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-eco text-[16px] lg:text-[18px] font-extrabold text-white">
      {n}
    </span>
  )
}

/* ════════════════════════════════════════════════════════════════════════
   Cosa la società non deve fare · cosa riceve · invito al contatto
   ════════════════════════════════════════════════════════════════════════ */

/** Le attività che renova NON chiede alla società: è l'argomento che toglie
 *  l'obiezione «non abbiamo tempo né persone». */
const NON_DEVE: string[] = [
  'raccogliere o custodire il materiale',
  'fare da intermediaria tra le famiglie',
  'gestire pagamenti: nell’app non passa denaro',
  'garantire i singoli scambi, che restano tra chi li fa',
]

function ValorePerLaSocieta() {
  return (
    <section className="border-b-[1.5px] border-ink bg-eco-50/40">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-16">
        <span className="eyebrow">Il valore per la società</span>
        <h2 className="mt-2 text-[28px] leading-tight sm:text-[34px]">
          Nessun carico in più, un servizio in più.
        </h2>

        <div className="mt-8 rounded-2xl border-[1.5px] border-ink bg-paper p-6 lg:p-7">
          <h3 className="text-[17px] leading-snug lg:text-[20px]">La società non deve:</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {NON_DEVE.map((t) => (
              <li key={t} className="flex gap-2 text-[14px] lg:text-[16px] leading-relaxed text-ink-soft">
                <span aria-hidden="true" className="font-bold text-eco">—</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <Leva
            icon={<BoltIcon />}
            title="Un servizio concreto alle famiglie"
            body="Il costo del materiale è una delle domande che le famiglie fanno a ogni stagione. Con renova la società ha una risposta pratica, che non pesa sulla segreteria."
          />
          <Leva
            icon={<PeopleIcon />}
            title="Relazioni dentro la società"
            body="Gli scambi avvengono di persona, spesso al campo. Ogni passaggio di materiale è un’occasione di contatto tra famiglie di squadre e annate diverse."
          />
          <Leva
            icon={<LeafIcon />}
            title="Dati d’impatto propri"
            body="Capi rimessi in circolo, risparmio delle famiglie, CO₂ e acqua stimate con metodo pubblico: numeri che la società può usare nella propria comunicazione. Dopo una stagione, anche per pianificare gli acquisti."
          />
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[16px] lg:text-[18px] leading-relaxed text-ink-soft">
            La tua società è interessata? Lasciaci un contatto: ti scriviamo quando sarà
            possibile attivare renova nella tua zona.
          </p>
          <Link
            to={CONTATTI}
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-eco px-7 py-4 text-[14px] lg:text-[16px] font-bold uppercase tracking-[0.06em] text-white shadow-sm transition hover:bg-eco-600 active:scale-[.99]"
          >
            Lascia un contatto
          </Link>
        </div>
      </div>
    </section>
  )
}

function Leva({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-edge bg-paper p-5 lg:p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-eco-50 text-eco">
          {icon}
        </span>
        <h3 className="text-[17px] leading-snug lg:text-[20px]">{title}</h3>
      </div>
      <p className="mt-3 text-[14px] lg:text-[16px] leading-relaxed text-ink-soft">{body}</p>
    </div>
  )
}

function BoltIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

function PeopleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M16 11a3 3 0 1 0-1-5.8M21 20c0-2.5-1.5-4.6-3.6-5.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function LeafIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      <path
        d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15Zm0 0 7-7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
