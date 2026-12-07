# Renova — istruzioni di progetto

Renova (ex «Loop») è un **marketplace B2B2C** per società sportive: gli atleti
rimettono in circolo materiale tecnico di seconda mano e ogni articolo mostra
il risparmio ambientale (metriche ESG: CO₂ e acqua). Sito: renovasport.it.

**Due feed** (lo sport dell'utente è fissato dal codice di accesso):
- **Feed pubblico** — articoli SENZA logo (scarpe, protezioni, accessori…)
  dello stesso sport, visibili a tutti i praticanti (per ora area di Bologna;
  in futuro regionalizzazione per provincia).
- **Feed societario** — articoli CON logo della società, visibili solo ai
  membri della stessa società e stesso sport.

La radice `/` è "2 in 1": landing pubblica per gli anonimi, redirect al feed
per gli autenticati (vedi `App.tsx`). **La landing ospita solo l'HERO** — è la
schermata che si raggiunge dai motori di ricerca — mentre il racconto vive su
una pagina per voce di menu: `/progetto` · `/societa` · `/famiglie` ·
`/come-misuriamo`, più `/contatti` come uscita (⚠️ l'«Impatto» del menu sta
su `/come-misuriamo` perché `/impatto` è già la dashboard dell'app; le
vecchie `/come-funziona` e `/collabora` reindirizzano). Header, footer,
indice e navigazione «pagina seguente» stanno in `src/components/sito.tsx`,
insieme alle costanti di contatto.

**Sito verticale sul calcio dilettantistico** (dic. 2026): renova si
sviluppa durante un tirocinio nell'area CSR della LND. Il sito NON nomina né
usa il logo di LND/FIGC come affiliazione finché non c'è un'autorizzazione
scritta (citarli come fonte di un dato è ammesso). Niente inviti pubblici a
partner esterni, niente visione B2B sul sito. Testi e vincoli in
`CONTENUTISITO.md`, che fa anche da brief per un'eventuale riscrittura.

**Due domini** (stesso bundle, `src/lib/app-url.ts`): la landing sta su
renovasport.it, l'app su un dominio suo indicato da **`VITE_APP_URL`** (es.
`https://app.renovasport.it`). Se la variabile è valorizzata, «Accedi» sulla
landing apre l'app in una nuova scheda e sul dominio dell'app la radice porta
al login invece che alla landing; se è vuota (locale) vale il "2 in 1" di
sopra. ⚠️ GitHub Pages serve un solo dominio custom per repo, quindi l'app sta
su un **secondo repo** (`renova-app`) con lo STESSO codice e lo stesso
workflow: cambiano solo le variabili di repo `PAGES_DOMAIN` (dominio scritto in
`dist/CNAME` a ogni deploy) e `VITE_APP_URL`. Un solo `git push` aggiorna
entrambi (remote `origin` con due push URL). Procedura e DNS Aruba nel README;
`public/_redirects` serve solo se un giorno si passa a Cloudflare/Netlify.

Stile UI: **"Sport-Tech"** — mobile-first, sfondi bianchi/grigio chiaro,
accento **Verde Eco fluorescente** (`--color-eco`, `#10e87f`); azzurro
(`--color-water`) per il badge acqua. Il sito pubblico (landing, le 4 pagine
e `/metodologia`) è l'unica parte responsive anche desktop.

⚠️ **Tipografia del sito da desktop**: le misure base (`text-[Npx]`) sono
pensate per il telefono e da PC risultano minute. Ogni corpo testo del sito
porta perciò una variante **`lg:`** di un gradino più grande (13→15, 14→16,
15→17, 16→18/19, e così via); quando c'è già una `sm:` la `lg:` deve restare
maggiore, non minore. L'occhiello `.eyebrow` è una classe CSS condivisa con
l'app: il suo aumento sta in `index.css` dentro `@media (min-width:1024px)`
ed è confinato a **`.sito`**, la classe che `SitoLayout` e le tre pagine
documento mettono sul proprio guscio. Chi aggiunge testo al sito aggiunge
anche la `lg:`.

## Stack

- **Vite + React 19 + TypeScript** (SPA), **Tailwind CSS v4** (config in
  `src/index.css` via `@theme`, plugin `@tailwindcss/vite` — niente
  `tailwind.config.js`).
- **Supabase** (Auth + Postgres + Storage), client in `src/lib/supabase.ts`.
- Routing: `react-router-dom` v7.
- ⚠️ TypeScript installato è **5.7** → NON usare `erasableSyntaxOnly` nei
  tsconfig (richiede 5.8+).

## Comandi

| Comando           | Cosa fa                          |
| ----------------- | -------------------------------- |
| `npm run dev`     | Dev server (http://localhost:5173) |
| `npm run build`   | Type-check + build di produzione |
| `npm run lint`    | Solo type-check (`tsc -b`)       |
| `npm run prova:interprete` | Test dell'interprete etichette (1 s, vedi `strumenti/prova-etichette/`) |

Verifica sempre con `npm run build` prima di considerare un lavoro finito.
`predev`/`prebuild` lanciano `scripts/copia-tesseract.mjs`, che copia in
`public/tesseract/` (non versionata) i file dell'OCR — vedi «Lettura
dell'etichetta» nelle convenzioni.

## Struttura

```
src/
├─ lib/          supabase.ts, database.types.ts (tipi manuali), format.ts,
│                taglie.ts (set taglie per tipo categoria), etichetta.ts
│                (Livello 2: OCR in locale + parser sinonimi → codici fibre)
├─ contexts/     AuthContext.tsx — sessione + profilo (utente+società) +
│                reset/aggiornamento password
├─ components/   sito.tsx (guscio del SITO pubblico: header/footer/nav +
│                EMAIL/TELEFONO/CONTATTI), Layout (bottom-nav + badge chat non lette), ArticleCard,
│                EsgBadge, MaterialeBlend (box materiale: etichetta L2 →
│                manuale → tap L1), StatoBadge, GestioneStato (stato + conferma
│                scambio), RecensioneScambio, Stelle, StoricoScambi,
│                MetodologiaFAQ, Logo, ui.tsx (TextField/SelectField/
│                PrimaryButton/banner), ...
├─ pages/        Landing (home pubblica: solo hero + indice), Progetto,
│                Societa, Famiglie, ComeMisuriamo, Contatti (le pagine del sito
│                pubblico), Metodologia (documento metodologico
│                integrale, pubblica su /metodologia; PDF scaricabile da
│                public/metodologia-renova.pdf — aggiornare pagina e PDF
│                insieme), CookiePolicy (informativa cookie su
│                /cookie-policy — vedi convenzioni), PrivacyPolicy
│                (informativa privacy su /privacy-policy — vedi
│                convenzioni), Login, Register,
│                RecuperaPassword,
│                AggiornaPassword, Feed, ArticleDetail, Upload,
│                ModificaArticolo, Chat, Conversation, MieiArticoli,
│                MieiScambi, Impatto (con MetodologiaFAQ in fondo), Profile,
│                Impostazioni (menu su /impostazioni) + sottosezioni
│                ImpostazioniProfilo (foto/nome utente/bio/città),
│                ImpostazioniAccount (email/telefono/anagrafiche/password/
│                eliminazione), ImpostazioniSicurezza (verifica email; 2FA e
│                attività login «in arrivo»), ImpostazioniLingua e
│                ImpostazioniTema (predisposte, una sola scelta attiva)
└─ App.tsx       routing (PublicOnly / ProtectedRoute / Home "2 in 1")
supabase/migrations/  0001_init · 0002_rls · 0003_seed (storico) →
                      0004_sport_feed · 0005_rls_feed · 0006_seed_categorie ·
                      0007_harden_functions · 0008–0010 (categorie/foto) ·
                      0011_storage · 0012/0013 (chat) · 0014_scambi_recensioni ·
                      0015_impatto_fibre · 0016_categorie_macro ·
                      0017_chat_no_pulizia_scambio ·
                      0018_semplificazione_categorie (2 macro + 14 item) ·
                      0019_rinomina_loop_renova · 0020_blend_osservati_L1 ·
                      0021_tap_scostamento_10pct ·
                      0022_rimozione_colonne_superflue ·
                      0023_eliminazione_account ·
                      0024_chat_dal_primo_messaggio ·
                      0025_registro_scambi_due_livelli ·
                      0026_impostazioni_profilo ·
                      0027_validazione_composizione ·
                      0028_registra_scambio_fix (modello ATTUALE).
supabase/setup_all.sql = tutte le migrazioni concatenate (setup da zero);
                      rigenerarlo quando si aggiunge una migrazione.
```

⚠️ La cronologia migrazioni del progetto REMOTO contiene alcune voci storiche
con nomi diversi dai file del repo (es. `0012_chat_revoke_anon`,
`0013_chat_pulizia_cron`, `0017_dashboard_societa` + rollback,
`rinomina_loop_renova` = 0019 del repo): lo SCHEMA risultante è allineato ai
file 0001→0028, ma non confrontare le cronologie per nome.

## Modello dati (attuale, da 0004 in poi)

- **Enum** `sport` = `'Calcio' | 'Pallavolo' | 'Basket'`. Enum `stato_articolo`
  = `'Disponibile' | 'Prenotato' | 'Scambiato'`.
- `societa` ← `codici_accesso` (`codice` → `id_societa` + `sport`: il codice
  determina società E sport; match case-insensitive).
- `categorie_item` — catalogo di riferimento **globale**: 14 voci per sport in
  2 macro-categorie (`Abbigliamento` | `Accessori`), una riga per
  `(sport, nome)`, con `tipo` (`individuale`/`accessorio`), `default_ha_logo`,
  `richiede_prezzo`, `tipo_taglia` (`calzatura`/`abbigliamento`/`unica`),
  `valore` (€, NULL se a prezzo manuale), baseline `co2_tipico`/`acqua_tipico`,
  `fonte`, e i campi del modello a fibre: `peso_kg`, `profilo_default`
  (blend L0 prudenziale) e `materiali` (opzioni del tap L0+1).
- `utenti` (1:1 con `auth.users`) → `id_societa` + `sport` (impostati dal
  trigger `handle_new_user` dal codice di accesso). Da `0026`:
  **`nome_utente`** = identità PUBBLICA modificabile (unica case-insensitive,
  3–30 char; default dal local-part dell'email, con suffisso anti-conflitto)
  — è ciò che finisce negli snapshot nome di chat e scambi;
  **`nome_completo`** = anagrafica PRIVATA (con `sesso`, `data_nascita`,
  `telefono` non verificato). Più `bio`, `foto_profilo_url` e
  `citta`/`provincia`/`regione` (dal picker comuni ISTAT in
  `src/lib/comuni.ts` + `src/data/comuni.json`, caricato lazy). Il trigger
  `trg_utenti_campi_immutabili` blocca la modifica di società/sport dal
  client. La foto profilo vive nel bucket `articoli` sotto
  `<uid>/profilo/`. Ogni nuovo dato è dichiarato nella privacy policy §2.
- `articoli` → `categorie_item` (`id_categoria`) e → `utenti`; campi
  `prezzo` (lo fissa il venditore), `ha_logo_societa` (decide il feed),
  `id_societa` + `sport` **denormalizzati e impostati dal trigger**
  `set_articolo_context`; `co2`/`acqua`/`fonte_impatto` impostati dal trigger
  `set_articolo_impatto` (il client NON li invia → non falsificabili);
  `composizione` (blend scelto dall'utente, NULL = stima L0),
  `foto_etichetta_url` (storica: dal L2 attivo resta NULL, la foto non si
  carica più), `scambiato_at`.
- **Chat** (`0012`/`0013`): `conversazioni` (una per coppia articolo+interessato)
  + `messaggi`, con RPC `inizia_conversazione`/`segna_letto` e realtime.
  `primo_messaggio_at` (`0024`) segna il primo messaggio: finché è NULL la
  conversazione non è visibile a nessuno dei due (vedi convenzioni).
- **Scambi e recensioni** (`0014`): `scambi` (registrati via `registra_scambio`,
  entrano nello storico/impatto di entrambi) + `recensioni` (via
  `lascia_recensione`, media mostrata nel profilo).
- **Registro scambi a DUE LIVELLI** (`0025`, vedi convenzioni): `scambi` è il
  livello **individuale** (dato personale, retention 12 mesi);
  `impatto_aggregato` è il livello **anonimo permanente** — contatori
  `n_scambi`/`co2`/`acqua`/`valore` per `(mese, id_societa, id_categoria)`,
  senza FK verso utenti/articoli/scambi. `registra_scambio` scrive entrambi
  nella stessa transazione; `impatto_societa()` legge SOLO l'aggregato.
- **Fibre** (`0015`): tabella `fibre` con impatto per tipo di fibra; base del
  calcolo ESG.

L'impatto di un articolo si calcola **dalle fibre del capo** (impatto di ogni
fibra × % di composizione × peso), stima **cradle-to-gate** deterministica e
tracciabile (funzione SQL `renova_impatto_blend`, richiamata dal trigger; vedi
documento metodologico). Tre livelli di affidabilità: L2 etichetta, L1
materiale indicato (tap con opzioni dai blend osservati, criterio scostamento
>10% — cfr. 0020/0021), L0 valore prudenziale («almeno»). `Upload.tsx` replica
il calcolo lato client solo per l'anteprima (`impattoBlend`). Tutti e tre i
livelli sono ATTIVI; il L2 è `fonte_impatto = 'etichetta'` (e solo quello: la
scheda articolo mostra «Verificata da etichetta»).

## Regole / convenzioni (IMPORTANTE)

- **Regola di business centrale (due feed)**: applicata via **RLS** in
  `0005_rls_feed.sql` (policy `articoli: feed pubblico e societario`), NON solo
  lato client. Un utente legge: (a) articoli del proprio `sport` con
  `ha_logo_societa = false` (feed pubblico, ogni società); (b) articoli del
  proprio sport e della propria società con `ha_logo_societa = true` (feed
  societario). Il client si limita a separare i due insiemi.
- La RLS è la fonte di verità per la sicurezza: il client si limita a leggere.
  Helper SQL `current_user_societa()` e `current_user_sport()`. ⚠️ Nel feed NON
  fare join su `utenti` (la sua RLS nasconde i membri di altre società e
  taglierebbe il feed pubblico): usa `societa` (lettura pubblica).
- **Registrazione**: richiede un `codice` di `codici_accesso`; il trigger
  `handle_new_user` (in `0004_sport_feed.sql`) crea la riga `utenti` con
  società + sport. Validare il codice lato client prima del signup.
- **La chat nasce col primo messaggio** (`0024`): aprire «Chiedi informazioni»
  NON crea nulla — il client va su `/chat/nuova/:idArticolo` (bozza locale) e
  chiama `inizia_conversazione` solo al primo invio, così il proprietario non
  riceve chat vuote né badge di non letti per una semplice occhiata. Lato DB la
  RLS di `conversazioni` nasconde a entrambi le conversazioni con
  `primo_messaggio_at is null` (il trigger `bump_conversazione` lo valorizza).
- **Scambio definitivo**: lo stato `Scambiato` NON si scrive direttamente
  (trigger `set_scambiato_at` lo blocca): passa solo dalla RPC
  `registra_scambio`, che registra anche l'acquirente.
  ⚠️ La guardia è la variabile di sessione **`renova.scambio_ok`**: chi
  ricrea `registra_scambio` deve usare quel nome (0025/0026 avevano
  reintrodotto `loop.scambio_ok` → ogni conferma falliva; corretto in
  `0028`). Lo snapshot co2/acqua dello scambio viene dall'ARTICOLO (blend
  L1/L2 × peso), non da `co2_tipico` della categoria.
- **Due livelli del registro scambi** (`0025`, GDPR): la privacy policy §6
  dichiara che gli scambi sono tenuti su due livelli, e il codice DEVE
  rispecchiarlo. (a) `scambi` = livello individuale, cancellato dopo 12 mesi
  dal job notturno `anonimizza-scambi` → `anonimizza_scambi()`; «reso anonimo»
  significa che la riga individuale sparisce e sopravvive solo il contributo
  statistico. (b) `impatto_aggregato` = livello anonimo, permanente, scritto
  in `registra_scambio` e MAI ricalcolato dagli scambi (ricalcolarlo dopo la
  retention perderebbe lo storico; risommarlo lo raddoppierebbe). RLS attiva
  senza policy: nessun accesso diretto dal client, si passa da
  `impatto_societa()`. ⚠️ Conseguenza in UI: l'impatto della SOCIETÀ è a vita,
  quello PERSONALE copre gli ultimi 12 mesi (detto in `Impatto.tsx` e
  `MieiScambi.tsx`). La retention delle chat (`pulisci_conversazioni`) è
  allineata a 12 mesi per lo stesso motivo. Se cambi una di queste finestre,
  aggiorna il §6 di `PrivacyPolicy.tsx`.
- **Eliminazione account** (`0023`, GDPR): RPC `elimina_account` — elimina
  articoli e chat, ANONIMIZZA lo storico scambi/recensioni («Utente
  eliminato», FK a NULL) e cancella l'utente da `auth.users`. Le foto le
  rimuove il CLIENT via Storage API prima della RPC (il DELETE SQL su
  storage.objects è vietato da Supabase). UI nel Profilo, logica in
  `AuthContext.deleteAccount`.
- **Conferma email**: attiva sul progetto remoto (signup → email di
  conferma; `emailRedirectTo` impostato nel signUp). `Register.tsx` avvisa
  prima del signup e poi mostra la schermata «Attiva il tuo account» con
  reinvio (`AuthContext.reinviaConferma`); il login intercetta
  `EmailNonConfermataError` e offre lo stesso reinvio. ⚠️ Il servizio email
  integrato di Supabase ha un limite di poche email/ora: per l'uso reale va
  configurato un SMTP personalizzato (dashboard → Auth → SMTP; passi nel
  `README.md`).
- ⚠️ **Email già registrata**: Supabase risponde `200` con un utente
  "offuscato" (`identities: []`) e **non invia nulla** (anti-enumerazione).
  `signUp` rileva il caso e lo dichiara all'utente, altrimenti sembra che «non
  arrivi la mail di conferma». Attenzione quando si ripuliscono gli account di
  prova: svuotare le tabelle `public.*` NON cancella `auth.users`.
- **Cookie policy** (`/cookie-policy`): renova usa SOLO strumenti tecnici (il
  token di sessione Supabase in `localStorage`) → niente banner di consenso,
  che sarebbe dovuto solo con profilazione/tracciamento. Se un domani si
  aggiunge analytics, un pixel, un font o un embed di terze parti, servono
  banner + consenso preventivo e va aggiornata la tabella al §3 della pagina.
  Il link sta nel footer del sito (`sito.tsx`, costante `COOKIE_POLICY`), sotto
  il box di accesso (`AuthShell`) e nell'Account: la policy deve restare
  raggiungibile anche dal dominio dell'app, che è quello che scrive davvero in
  `localStorage`. ⚠️ Un punto aperto: il §2 (titolare) va completato con
  denominazione, sede e P.IVA/C.F. quando renova sarà costituita.
- **Privacy policy** (`/privacy-policy`, costante `PRIVACY_POLICY`): informativa
  artt. 13-14 GDPR, stessa impaginazione della cookie policy e stessi tre punti
  d'accesso (footer del sito, box di accesso, Account). Le due informative si
  rimandano a vicenda (§2 della privacy → cookie policy, §7 della cookie policy
  → privacy). ⚠️ **NON pubblicabile finché restano i due segnaposti
  `[DA COMPLETARE]`**: identità del titolare (§1 — un marchio non può essere
  titolare del trattamento: serve una persona fisica o l'entità costituita) e
  data di ultimo aggiornamento. Adempimenti collegati fuori dal codice: casella
  `privacy@renovasport.it` attiva, DPA di Supabase accettato, DPIA predisposta
  (si trattano dati di minori). ⚠️ Il §6 dichiara il registro degli scambi su
  **due livelli** (individuale con retention ~12 mesi + aggregato anonimo
  permanente): se cambia lo schema di `scambi`/impatto, la pagina va tenuta
  allineata, altrimenti l'informativa diventa falsa.
- **Lingua**: tutta la UI e i messaggi all'utente sono in **italiano**.
- **Denominazione**: il progetto si chiama **Renova** (ex Loop). Ogni nuovo
  identificatore (funzioni SQL, classi CSS, config) usa `renova`; i riferimenti
  a «Loop» sopravvivono SOLO nei commenti delle migrazioni storiche.
- **Lettura dell'etichetta (Livello 2)** — `src/lib/etichetta.ts`: tutto nel
  BROWSER, nessun servizio esterno (zero costi, nessun nuovo trattamento di
  dati). tesseract.js (ita+eng) è importato dinamicamente solo quando l'utente
  aggiunge la foto; worker, core WASM (varianti LSTM) e lingue arrivano da
  `public/tesseract/` del NOSTRO dominio (mai CDN: `workerPath`/`corePath`/
  `langPath` sono espliciti). Pipeline tarata su ~30 foto REALI (ott 2026,
  banco di prova in `strumenti/prova-etichette/`: 20/29 corrette, ZERO
  composizioni sbagliate — misurare SEMPRE prima e dopo una modifica):
  (1) «lettere» = piccole macchie d'inchiostro su carta chiara e POCO
  COLORATA (miniatura mai ingrandita, riduzione `imageSmoothingQuality=
  'high'`); (2) ritaglio = regione con più lettere (vista «chiara», più una
  vista «scura» a luminanza invertita per le etichette nere); (3) angolo
  delle righe dai VICINI PIÙ PROSSIMI tra lettere (non dalle proiezioni:
  le righe brevi allineate a sinistra formano colonne); (4) passate OCR,
  ci si ferma appena la composizione è completa: dritta PSM 3 → raddrizzata
  nei due versi PSM 3 (vince il verso con più parole a fiducia ≥70) → quel
  verso in PSM 4 (colonna singola) e con soglia di Bradley → vista scura
  → foto intera PSM 11; timeout 120 s. (5) Dal TSV di Tesseract restano
  solo le parole con fiducia ≥45 (il testo capovolto è spazzatura che
  inventerebbe percentuali); ogni passata è interpretata per conto suo
  (`SEPARATORE_PASSATE`) e poi si vota. Parser: nomi fibre in ~30 lingue
  con tolleranza OCR (Levenshtein ≤1–2), SIGLE solo esatte e attaccate
  alla percentuale; «109%» → 10%; `rPET` solo se dichiarato riciclato
  (anche genbrugs/gerecycleerde/kierrätetty/resirkulert); VOTO tra le
  ripetizioni multilingua; una sola fibra senza percentuale letta almeno
  DUE volte → 100% «dedotto» (con nota). `npm run prova:interprete` testa
  l'interprete in 1 s.
  Fibre fuori tabella o illeggibili, e «Altra fibra» nelle righe manuali,
  si contano come la fibra a MINOR impatto (`fibraMinimoImpatto`: CO₂ +
  acqua normalizzate, escluse le fibre senza dato idrico → oggi `rPET`),
  con nota visibile (anti-greenwashing). Le righe manuali partono da UNA
  riga: «100% cotone» deve bastare. UI nel
  componente `MaterialeBlend.tsx` (box «Di cosa è fatto?», NON più
  «facoltativo»): all'inizio mostra SOLO il tasto «Fotografa l'etichetta»
  (+ link discreto «L'etichetta non c'è o è illeggibile?»). Letta bene → il
  blend in grande (percentuale + fibra + barra) con «È corretto?» Sì /
  Correggi; lettura fallita/parziale/fibre fuori tabella → PRIMA
  l'inserimento manuale delle percentuali (resta L2, `fonte = 'etichetta'`),
  in alternativa «Scegli il materiale più simile» (tap L1). Finché il blend
  è in lettura o da verificare, «Pubblica» è disattivato (`pronto: false`). La foto NON si carica nello storage. La composizione è validata
  anche nel DB (`0027`): trigger `trg_articoli_composizione_valida` (BEFORE
  INSERT/UPDATE OF composizione, nome scelto per scattare PRIMA del calcolo
  d'impatto) → `renova_composizione_errore(jsonb)`: oggetto non vuoto, codici
  solo da `fibre`, valori numerici in (0,100], somma 100 ±0,01; altrimenti
  errore `23514` col motivo in italiano. NULL resta ammesso (stima L0). Se si
  aggiunge una fibra alla tabella, aggiungerne i sinonimi in `FIBRE_NOTE`.
- **Storage foto**: bucket pubblico `articoli`; se non configurato, l'upload
  degrada a un placeholder senza bloccare la creazione dell'articolo (vedi
  `Upload.tsx`).
- Se aggiorni lo schema, mantieni allineati `src/lib/database.types.ts`, le
  migrazioni in `supabase/` e rigenera `supabase/setup_all.sql`.

## Setup ambiente

Variabili in `.env` (vedi `.env.example`): `VITE_SUPABASE_URL`,
`VITE_SUPABASE_ANON_KEY`, `VITE_SUPABASE_STORAGE_BUCKET`. Le istruzioni
complete di configurazione Supabase sono nel `README.md`.
Codici di accesso: il seed `0006` crea quelli dell'area Bologna (`BFC-CAL`,
`FORT-BSK`, `BVOL-VOL`), ma il progetto REMOTO è stato ripulito a mano e oggi
contiene **solo `DEMO-UNIBO`** (Alma Mater · Calcio): verifica sempre con
`select codice from codici_accesso` prima di dare per buoni i codici del seed.
