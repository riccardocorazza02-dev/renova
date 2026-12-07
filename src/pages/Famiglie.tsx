import { Fonte, SitoLayout, TestataPagina } from '../components/sito'

/* ──────────────────────────────────────────────────────────────────────────
   /famiglie — la pagina per chi usa davvero l'app: genitori e tesserati.
   Quattro passi d'uso, le regole per scambiare in sicurezza e le domande
   frequenti. Registro semplice e diretto, seconda persona.

   ⚠️ Ogni frase descrive come l'app funziona OGGI: se cambia il flusso
   (registrazione, pubblicazione, conferma dello scambio) va aggiornata anche
   questa pagina. Le regole sui minori sono indicazioni d'uso: l'app non
   verifica ancora l'età di chi si registra.
   ────────────────────────────────────────────────────────────────────────── */

const PASSI: Array<{ titolo: string; testo: string }> = [
  {
    titolo: 'Entra con il codice della tua società',
    testo:
      'Il codice te lo dà la società. Ti registri con la tua email, confermi l’indirizzo e sei dentro: vedi il materiale della tua società e quello delle società vicine.',
  },
  {
    titolo: 'Pubblica quello che non usi più',
    testo:
      'Una foto, la categoria, la taglia e le condizioni. Se fotografi l’etichetta, l’app legge di cosa è fatto il capo e calcola la stima dell’impatto evitato. La foto dell’etichetta resta sul tuo telefono.',
  },
  {
    titolo: 'Cerca e chiedi',
    testo:
      'Sfoglia il catalogo e scrivi a chi ha pubblicato con la chat dell’app. Il materiale con il logo della società lo vedono solo i tesserati della tua società; quello senza logo circola anche tra le società della zona.',
  },
  {
    titolo: 'Incontratevi e scambiate',
    testo:
      'Lo scambio avviene di persona ed è gratuito. Chi ha pubblicato lo segna come concluso: da quel momento il risparmio e l’impatto evitato entrano nel conto tuo e della tua società.',
  },
]

const SICUREZZA: string[] = [
  'Incontratevi in un luogo frequentato, meglio se al campo, prima o dopo l’allenamento.',
  'Guarda il materiale prima di prenderlo: l’accordo finale è tra voi due, la società non garantisce i singoli scambi.',
  'Se il tesserato è minorenne, la registrazione e gli scambi li fa un genitore.',
  'Non condividere in chat dati che non servono allo scambio (indirizzi, documenti, dati dei figli).',
]

const FAQ: Array<{ d: string; r: string }> = [
  {
    d: 'È davvero gratis?',
    r: 'Sì. renova non chiede nulla né a chi pubblica né a chi riceve, e nell’app non passa denaro. Il valore in euro che vedi su ogni articolo è il risparmio stimato rispetto a un acquisto nuovo, non un prezzo.',
  },
  {
    d: 'La mia società non ha renova. Posso usarlo lo stesso?',
    r: 'Per entrare serve il codice di una società aderente. Se vuoi che la tua società lo attivi, puoi segnalarcelo dalla pagina Contatti.',
  },
  {
    d: 'Cosa vuol dire «CO₂ ≥ 9 kg»?',
    r: 'È la stima, prudenziale, della CO₂ legata alla produzione delle fibre di quel capo: quella che si evita se il capo riusato sostituisce un acquisto nuovo. Il segno «≥» indica che il valore reale è con ogni probabilità più alto. Il metodo è spiegato nella pagina Impatto.',
  },
  {
    d: 'Chi vede quello che pubblico?',
    r: 'Il materiale con il logo della società solo i tesserati della tua società; quello senza logo anche i tesserati delle altre società della zona. Il tuo nome utente lo scegli tu e puoi cambiarlo dalle impostazioni.',
  },
]

export function Famiglie() {
  return (
    <SitoLayout>
      <section className="border-b-[1.5px] border-ink">
        <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-20">
          <TestataPagina
            occhiello="Per famiglie e tesserati"
            titolo={<>Quello che non serve più a te, serve a qualcuno in squadra.</>}
          >
            <p>
              Scarpe diventate piccole, una tuta di due stagioni fa, i parastinchi dell’anno
              scorso. Con renova li passi a un’altra famiglia della tua società o della tua zona,
              e trovi quello che ti serve senza comprarlo nuovo. Gratis, di persona.
            </p>
          </TestataPagina>

          <ol className="mt-12 grid gap-4 sm:grid-cols-2">
            {PASSI.map((p, i) => (
              <li key={p.titolo} className="rounded-2xl border border-edge bg-paper p-5 lg:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-eco text-[16px] lg:text-[18px] font-extrabold text-white">
                    {i + 1}
                  </span>
                  <h2 className="text-[18px] leading-snug sm:text-[20px] lg:text-[22px]">{p.titolo}</h2>
                </div>
                <p className="mt-3 text-[14px] lg:text-[16px] leading-relaxed text-ink-soft">{p.testo}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b-[1.5px] border-ink bg-eco-50/40">
        <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-16">
          <span className="eyebrow">Scambiare in sicurezza</span>
          <h2 className="mt-2 text-[28px] leading-tight sm:text-[34px]">Quattro regole semplici.</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {SICUREZZA.map((t) => (
              <li
                key={t}
                className="flex gap-3 rounded-2xl border border-edge bg-paper p-5 text-[14px] lg:text-[16px] leading-relaxed text-ink-soft"
              >
                <span aria-hidden="true" className="font-bold text-eco">—</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b-[1.5px] border-ink">
        <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-16">
          <span className="eyebrow">Domande frequenti</span>
          <div className="mt-6 divide-y divide-line border-y border-line">
            {FAQ.map((f) => (
              <details key={f.d} className="group py-4">
                <summary className="cursor-pointer list-none text-[16px] font-bold text-ink lg:text-[18px]">
                  <span className="mr-2 text-eco group-open:hidden">+</span>
                  <span className="mr-2 hidden text-eco group-open:inline">−</span>
                  {f.d}
                </summary>
                <p className="mt-2 max-w-3xl text-[14px] lg:text-[16px] leading-relaxed text-ink-soft">{f.r}</p>
              </details>
            ))}
          </div>
          <Fonte>
            Le stime d’impatto seguono il documento metodologico pubblico di renova, consultabile
            dalla pagina Impatto.
          </Fonte>
        </div>
      </section>
    </SitoLayout>
  )
}
