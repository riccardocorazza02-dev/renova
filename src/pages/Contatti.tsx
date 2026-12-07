import { useState } from 'react'
import { EMAIL, SITO, TELEFONO, SitoLayout, TestataPagina } from '../components/sito'

/* ──────────────────────────────────────────────────────────────────────────
   /contatti — l'uscita del racconto: UN solo form, per le società
   interessate, e i contatti diretti. (Ex /collabora: la vecchia rotta
   reindirizza qui, vedi App.tsx.)

   La vecchia pagina invitava federazioni, amministrazioni, imprese ed enti a
   «costruire la rete»: tolta di proposito. Le collaborazioni istituzionali
   non passano da un form pubblico del sito.

   Il form non ha backend: apre il client di posta con i dati già compilati
   (mailto), come il resto del sito.
   ────────────────────────────────────────────────────────────────────────── */

export function Contatti() {
  return (
    <SitoLayout>
      <section className="border-b-[1.5px] border-ink">
        <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-20">
          <TestataPagina occhiello="Contatti" titolo={<>Portare renova nella propria società.</>}>
            <p>
              Se la tua società è interessata a renova, lasciaci un contatto: ti scriviamo quando
              sarà possibile attivarlo nella tua zona. Per domande o segnalazioni puoi usare lo
              stesso modulo.
            </p>
          </TestataPagina>

          <div className="mt-10 max-w-2xl">
            <FormClub />
            <p className="mt-4 text-[12px] lg:text-[13px] text-ink-muted">
              Inviando il modulo aprirai la tua email con i dati già compilati.
            </p>
          </div>
        </div>
      </section>
      <ContattiDiretti />
    </SitoLayout>
  )
}

function FormClub() {
  const [form, setForm] = useState({
    nome: '',
    club: '',
    comune: '',
    ruolo: '',
    email: '',
    telefono: '',
    messaggio: '',
  })
  const set =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    apriEmail(`renova nella società · ${form.club || form.nome || 'Società'}`, [
      `Nome: ${form.nome}`,
      `Società: ${form.club}`,
      `Comune: ${form.comune}`,
      `Ruolo: ${form.ruolo}`,
      `Email: ${form.email}`,
      `Telefono: ${form.telefono}`,
      '',
      form.messaggio,
    ])
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col rounded-2xl border-[1.5px] border-ink bg-paper p-6 shadow-sm lg:p-7"
    >
      <span className="eyebrow">Per le società</span>
      <h3 className="mt-1 text-[20px] lg:text-[22px] leading-tight">La tua società è interessata</h3>

      <div className="mt-6 grid flex-1 content-start gap-4 sm:grid-cols-2">
        <Field label="Nome" value={form.nome} onChange={set('nome')} required />
        <Field label="Società" value={form.club} onChange={set('club')} required />
        <Field label="Comune della società" value={form.comune} onChange={set('comune')} required />
        <Field label="Ruolo in società" value={form.ruolo} onChange={set('ruolo')} />
        <Field label="Email" type="email" value={form.email} onChange={set('email')} required />
        <Field label="Telefono" type="tel" value={form.telefono} onChange={set('telefono')} />
        <div className="sm:col-span-2">
          <TextArea
            label="Messaggio"
            opzionale
            value={form.messaggio}
            onChange={set('messaggio')}
            placeholder="Domande, dubbi, curiosità…"
          />
        </div>
      </div>

      <Submit>Invia</Submit>
    </form>
  )
}

/** Apre il client di posta con oggetto e corpo già compilati. */
function apriEmail(oggetto: string, righe: string[]) {
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
    oggetto,
  )}&body=${encodeURIComponent(righe.join('\n'))}`
}

/* ════════════════════════════════════════════════════════════════════════
   3 · CONTATTI
   ════════════════════════════════════════════════════════════════════════ */

function ContattiDiretti() {
  return (
    <section className="border-b-[1.5px] border-ink">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:grid lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-20">
        <div>
          <span className="eyebrow">Contatti</span>
          <h2 className="mt-2 text-[28px] leading-tight sm:text-[36px]">Contatti diretti.</h2>
          <p className="mt-3 max-w-lg text-[16px] lg:text-[18px] leading-relaxed text-ink-soft">
            Per domande sul servizio, sul metodo di misura dell’impatto o per segnalare un
            problema nell’app.
          </p>
        </div>

        <div className="mt-8 space-y-4 lg:mt-0">
          <ContattoDiretto label="Email" valore={EMAIL} href={`mailto:${EMAIL}`} />
          <ContattoDiretto
            label="Telefono"
            valore={TELEFONO}
            href={`tel:${TELEFONO.replace(/\s/g, '')}`}
          />
          <ContattoDiretto label="Sito" valore={SITO} href={`https://${SITO}`} />
        </div>
      </div>
    </section>
  )
}

function ContattoDiretto({ label, valore, href }: { label: string; valore: string; href: string }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="w-20 shrink-0 text-[11px] lg:text-[12px] font-bold uppercase tracking-[0.08em] text-ink-muted">
        {label}
      </span>
      <a href={href} className="text-[16px] lg:text-[18px] font-semibold text-eco-700 underline-offset-4 hover:underline">
        {valore}
      </a>
    </div>
  )
}

/* ──────────────────────────────────────────────────────────────────────── */

function Field({
  label,
  value,
  onChange,
  type = 'text',
  required = false,
}: {
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  type?: string
  required?: boolean
}) {
  return (
    <label className="block">
      <span className="text-[12px] lg:text-[13px] font-bold uppercase tracking-[0.06em] text-ink-soft">
        {label}
        {required && <span className="text-eco"> *</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="mt-1.5 w-full rounded-lg border border-edge bg-paper px-3 py-2.5 text-[15px] lg:text-[17px] text-ink outline-none transition placeholder:text-ink-faint focus:border-eco"
      />
    </label>
  )
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
  opzionale = false,
}: {
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  placeholder?: string
  opzionale?: boolean
}) {
  return (
    <label className="block">
      <span className="text-[12px] lg:text-[13px] font-bold uppercase tracking-[0.06em] text-ink-soft">
        {label} {opzionale && <span className="font-normal text-ink-muted">(opzionale)</span>}
      </span>
      <textarea
        value={value}
        onChange={onChange}
        rows={4}
        placeholder={placeholder}
        className="mt-1.5 w-full resize-y rounded-lg border border-edge bg-paper px-3 py-2.5 text-[15px] lg:text-[17px] text-ink outline-none transition placeholder:text-ink-faint focus:border-eco"
      />
    </label>
  )
}

function Submit({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="submit"
      className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-eco px-6 py-3.5 text-[14px] lg:text-[16px] font-bold uppercase tracking-[0.06em] text-white transition hover:bg-eco-600 active:scale-[.99]"
    >
      {children}
    </button>
  )
}
