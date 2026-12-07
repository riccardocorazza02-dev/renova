# Contenuti del sito renova — brief editabile

> **Come usare questo file.**
> Qui sotto c'è *tutto il testo* del sito pubblico di renova, versione
> **verticale sul calcio dilettantistico** (dicembre 2026). Serve a due cose:
> 1. modificare i testi senza toccare il codice (si cambia qui, poi si riporta
>    sul sito);
> 2. fare da **brief** per chi riscriverà il sito: struttura, messaggi, fonti e
>    vincoli sono tutti qui, indipendenti dal codice attuale.
>
> Regole per non rompere nulla:
> - Cambia solo il testo, **non** le etichette tipo `[H1]`, `[BOTTONE]`, `### …`.
> - I valori tra `« »` sono dati/contatti: cambiali pure.
> - Ogni numero ha la sua fonte nella stessa pagina: se cambi un numero, cambia
>   anche la fonte.
>
> **Struttura del sito.** La home (`/`) ospita **solo l'hero** e i numeri del
> calcio dilettantistico. Il racconto sta su **quattro pagine** (menu e
> ragnatela della home) più una pagina **Contatti** che chiude il percorso:
>
> | Voce di menu | Indirizzo | Pubblico | Sezione di questo file |
> |---|---|---|---|
> | Il progetto | `/progetto` | dirigenti, istituzioni | §3 |
> | Per le società | `/societa` | dirigenti e segreterie | §4 |
> | Per le famiglie | `/famiglie` | genitori e tesserati | §4b |
> | Impatto | `/come-misuriamo` | chi verifica il metodo | §5 |
> | Contatti (bottone in alto) | `/contatti` | società interessate | §6 |
>
> Le vecchie rotte `/come-funziona` e `/collabora` reindirizzano a `/societa`
> e `/contatti`.
>
> **Vincoli aperti (dicembre 2026)** — da sciogliere con verifiche, non con i testi:
> - nome e logo LND/FIGC: **non usati** finché non c'è un'autorizzazione scritta;
> - titolare del trattamento dei dati: da definire → privacy policy NON
>   pubblicabile (segnaposti `[DA COMPLETARE]`);
> - contatti (email, telefono personale): da decidere chi risponde;
> - perimetro territoriale delle prime società: da decidere.

---

<!-- ══════════════════════════════════════════════════════════════════════════
     ISTRUZIONI PER CLAUDE — NON CANCELLARE QUESTO BLOCCO
     ══════════════════════════════════════════════════════════════════════════

 Quando l'utente ti rimanda questo file chiedendo di "aggiornare / cambiare il
 sito", il flusso da seguire è SEMPRE questo:

 1. FONTE DI VERITÀ = questo file (CONTENUTI-SITO.md). Il sito va allineato al
    file, non viceversa. Il sito pubblico vive in cinque file di pagina più un
    guscio comune:
      • src/components/sito.tsx   → header, footer, «Continua», costanti
      • src/pages/Landing.tsx     → home (hero + numeri del calcio)
      • src/pages/Progetto.tsx    → /progetto
      • src/pages/Societa.tsx     → /societa (ex /come-funziona, che reindirizza)
      • src/pages/Famiglie.tsx    → /famiglie
      • src/pages/ComeMisuriamo.tsx → /come-misuriamo (voce di menu «Impatto»)
      • src/pages/Contatti.tsx    → /contatti (ex /collabora, che reindirizza)
      • src/components/RagnatelaSito.tsx → la scena animata in fondo alla home
      • src/components/ragnatela.ts → impianto della scena (misure, bracci,
        anello): è geometria, NON contiene testo
    La pagina /metodologia (documento metodologico integrale) NON è governata
    da questo file: vive in src/pages/Metodologia.tsx e va aggiornata insieme
    al PDF in public/metodologia-renova.pdf. Stesso discorso per le due
    informative legali, linkate dal footer ma governate dal loro testo
    giuridico: src/pages/CookiePolicy.tsx (/cookie-policy) e
    src/pages/PrivacyPolicy.tsx (/privacy-policy).

 2. CONFRONTA sezione per sezione il testo di questo .md con le stringhe nei
    file e applica SOLO le differenze. Non riscrivere ciò che già coincide.
    Mappa sezione .md → codice:
      • §1 HEADER            → `SitoHeader` in components/sito.tsx (voci nav, bottone, «Accedi»)
      • §2 HOME · Hero       → `Hero()` in pages/Landing.tsx
      • §2 HOME · Striscia   → array `NUMERI_CALCIO` + fonte, in pages/Landing.tsx
      • §2 HOME · Ragnatela  → `RagnatelaSito()` in components/RagnatelaSito.tsx
                               (testi del centro e delle bolle); i nomi delle
                               sezioni vengono da `PAGINE_SITO` in sito.tsx
                               (⚠️ gli stessi testi compaiono anche nel blocco
                               «Continua» in fondo a ogni pagina e nel footer;
                               i `sommario` non sono più a video sulla home:
                               restano nell'aria-label delle bolle e nel
                               blocco «Continua»)
      • §3 IL PROGETTO       → pages/Progetto.tsx: `CosaE()` (+ array `NUMERI_SISTEMA`),
                               `MissionVision()`, `Agenda2030()` (+ array `SDG`)
      • §4 PER LE SOCIETÀ    → pages/Societa.tsx: `Societa()`, `StepRow`/`Step2`,
                               `ValorePerLaSocieta()` (+ array `NON_DEVE`)
      • §4b PER LE FAMIGLIE  → pages/Famiglie.tsx: array `PASSI`, `SICUREZZA`, `FAQ`
      • §5 IMPATTO           → pages/ComeMisuriamo.tsx: array `METODO`,
                               `Equivalenze()`, `LeggiMetodologia()`
      • §6 CONTATTI          → pages/Contatti.tsx: `Contatti()`, `FormClub()`,
                               `ContattiDiretti()
      • §7 FOOTER            → `SitoFooter` in components/sito.tsx (i link alle
                               due informative usano le costanti
                               `PRIVACY_POLICY` e `COOKIE_POLICY`)
      • §8 CONTINUA          → `ProssimaPagina` in components/sito.tsx

 3. DATI GLOBALI (§"Dati globali", valori tra « »): sono le costanti in cima a
    src/components/sito.tsx → `EMAIL`, `EMAIL_PRIVACY`, `SITO`, `TELEFONO`,
    `PDF_METODOLOGIA`, `CONTATTI`. Se cambiano nel .md, aggiorna quelle
    costanti (compaiono in più punti: footer, contatti, mailto dei form).
    ⚠️ `EMAIL_PRIVACY` non compare sul sito pubblico: è la casella per
    l'esercizio dei diritti GDPR, usata dalle due informative.

 4. TITOLI DELLA SCHEDA (SEO): il titolo della home sta in DUE posti che devono
    restare identici — `TITOLO_LANDING` in src/App.tsx e il <title> di
    index.html (i motori di ricerca leggono quello statico). I titoli delle
    altre pagine stanno nel campo `titolo` di `PAGINE_SITO` (sito.tsx).

 5. ATTENZIONE alle entità: nel .md compaiono apostrofi curvi (’) e accenti;
    in JSX usa la stessa forma già presente nei dintorni. Rispetta i caratteri
    speciali già usati (CO₂, H₂O, €, ≥, ·). Non toccare className, JSX, icone,
    struttura: SOLO il testo visibile.

 6. NUMERI E FONTI (regola anti-greenwashing, non negoziabile): ogni dato
    mostrato sul sito ha la sua fonte dichiarata in pagina. Se l'utente cambia
    un numero senza cambiare la fonte, segnalaglielo invece di pubblicare in
    silenzio. Non inventare dati, non gonfiare la traction: il progetto non ha
    ancora utenti reali: il sito non dichiara società aderenti, partner o
    affiliazioni che non esistono.
    ⚠️ MARCHI: il sito NON nomina né usa il logo di LND/FIGC (o di altre
    federazioni/leghe) come affiliazione finché non c'è un'autorizzazione
    scritta. Citare un loro report come FONTE di un dato è ammesso.

 7. MOCKUP: nell'hero della home il telefonino è DISEGNATO in codice
    (`FeedMock`, `FEED_ITEMS`, `PhoneHeader`, `BottomNav` in Landing.tsx) ed è
    stato rifinito a mano; nella pagina «Come funziona» i telefonini sono
    IMMAGINI (src/assets/mockups/*.webp) e il loro contenuto non si cambia da
    qui. Tocca i mockup SOLO se l'utente lo chiede esplicitamente; in quel caso
    segnala che stai modificando testo decorativo.

 8. IMMAGINI: il sito non usa foto. Le grafiche (numeri di sistema, equivalenze,
    ragnatele) sono costruite in codice/SVG nello stile del brand. Le uniche
    immagini bitmap sono i mockup di «Come funziona»
    (src/assets/mockups/*.webp) e gli asset UFFICIALI ONU degli SDG in
    public/sdg/ (logo + le 5 icone), che vanno usati integri, senza ritagli né
    ricolorazioni. Regola ferrea per il futuro: niente stock corporate (strette
    di mano, mondo tra le mani, foglioline verdi). Se arriveranno foto, saranno
    scatti reali di contesto sportivo.

 9. DOPO le modifiche: esegui `npm run build` (deve passare, type-check incluso)
    e, se possibile, avvia l'anteprima per verificare che le stringhe cambiate
    compaiano davvero. Poi riepiloga all'utente COSA è cambiato (elenco puntato
    vecchio→nuovo).

 10. SINCRONIZZAZIONE GITHUB (standing rule, richiesta dell'utente): ogni volta
    che aggiorni i contenuti del sito partendo da questo file, DOPO che il build
    passa devi anche PUBBLICARE le modifiche su GitHub, così il sito online resta
    sempre allineato al codice locale. In pratica:
      • commit dei soli file toccati dall'update (le pagine del sito e, se
        cambiato, `CONTENUTI-SITO.md`) — NON fare `git add -A`: non tirare
        dentro le altre modifiche non collegate presenti nel working tree;
      • messaggio di commit chiaro in italiano (es. "Sito: aggiorna copy da
        CONTENUTI-SITO.md");
      • push su un BRANCH dedicato e Pull Request verso `main` (il deploy del
        sito online parte da `main`: il merge lo decide l'utente). Regola
        aggiornata a dicembre 2026, da quando renova si sviluppa dentro un
        contesto istituzionale: niente push diretti su `main`.
    Se il working tree è in uno stato ambiguo o ci sono conflitti, fermati e
    chiedi conferma all'utente prima di pushare.

 ═══════════════════════════════════════════════════════════════════════════ -->

---

## Dati globali (compaiono in più punti)

- **Email:** «info@renovasport.it»
- **Email privacy** *(non compare sul sito: la usano solo le due informative)*: «privacy@renovasport.it»
- **Telefono:** «+39 370 3238359» *(numero personale: da decidere se resta)*
- **Sito:** «renovasport.it»
- **Documento metodologico (PDF):** «/metodologia-renova.pdf»

### Titolo che appare su Google (home)

[TITOLO SCHEDA] renova — Il materiale del calcio dilettantistico torna in campo
[DESCRIZIONE] renova è la piattaforma con cui i tesserati delle società di calcio dilettantistico si scambiano gratuitamente scarpe, divise e attrezzatura ancora in buone condizioni, con una stima prudenziale della CO2 e dell'acqua risparmiate.

---

## 1 · HEADER (barra in alto, uguale su tutte le pagine)

- [VOCE MENU] Il progetto
- [VOCE MENU] Per le società
- [VOCE MENU] Per le famiglie
- [VOCE MENU] Impatto
- [BOTTONE] Contatti
- [LINK] Accedi

---

## 2 · HOME (`/`) — la schermata che si raggiunge da Google

### Hero

[OCCHIELLO] Calcio dilettantistico · Riuso del materiale

[H1] Il materiale del calcio dilettantistico torna in campo.

[PARAGRAFO]
renova è la piattaforma con cui i tesserati delle società dilettantistiche si scambiano gratuitamente scarpe, divise e attrezzatura ancora in buone condizioni. Le famiglie spendono meno e ogni scambio riporta una stima prudenziale della CO₂ e dell'acqua risparmiate rispetto a un acquisto nuovo.

[BOTTONE PRINCIPALE] Per le società → porta a «Per le società»
[BOTTONE SECONDARIO] Per le famiglie → porta a «Per le famiglie»

[BADGE DECORATIVO sul mockup]
- Risparmio stimato
- CO₂ · Acqua · €

### Striscia dati

[OCCHIELLO] Il calcio dilettantistico in numeri

- [DATO 1] **10.998** — società di calcio dilettantistico, con 64.437 squadre
- [DATO 2] **752.447** — giovani calciatori tesserati per l'attività di settore giovanile e scolastico
- [DATO 3] **232,80 €** — all'anno per il corredo di un ragazzo che gioca a calcio: circa un quarto della spesa

[NOTA FONTE] Fonti: FIGC, *Report Calcio 2025*, per società, squadre e giovani tesserati; elaborazione su Federconsumatori (2023) per il corredo: 232,80 € su una spesa annua di 910,80 € per un ragazzo fino ai 14 anni, con frequenza bisettimanale.

> ⚠️ I dati FIGC sono ripresi dal CSR Report LND 2024/25, che li cita dal
> *Report Calcio 2025*. Prima della pubblicazione definitiva verificarli
> sulla fonte primaria (figc.it) e controllare che 10.998 sia il numero delle
> società dilettantistiche e non del totale.
>
> Tolto rispetto alla versione precedente: il riquadro «Compila il sondaggio
> per le famiglie» e la striscia «Cosa ci hanno detto le famiglie» (indagine
> su due società di basket bolognesi: non rappresentativa del calcio).

### Ragnatela delle pagine (scena animata in fondo alla home)

[TITOLO NASCOSTO] renova, per intero: le quattro sezioni del sito

**Al centro**
- [MARCHIO] renova
- [BOTTONE] Scopri di più → porta a «Il progetto»
- [RIGA SOTTO IL BOTTONE] Quattro sezioni, un solo filo

**Le quattro bolle** *(i sommari compaiono anche nel blocco «Continua»)*

**01 — Il progetto**
Perché il corredo è la voce di spesa che nessuno copre, cosa fa renova e quali obiettivi dell'Agenda 2030 presidia.

**02 — Per le società**
Alla società si chiede una cosa sola: distribuire un codice. Cosa non deve fare e cosa riceve in cambio.

**03 — Per le famiglie**
Come si pubblica, si cerca e si scambia il materiale, gratis e di persona. E come farlo in sicurezza.

**04 — Impatto**
Come stimiamo il beneficio ambientale di ogni scambio, perché lo sottostimiamo apposta e dove dichiariamo i limiti.

> ⚠️ Le bolle sono QUATTRO per costruzione: una quinta pagina di racconto
> richiede di ridisegnare la scena. Contatti sta fuori dalla ragnatela.

---

## 3 · IL PROGETTO (`/progetto`)

### 3a · Il problema e la soluzione

[OCCHIELLO] Il progetto

[H1] Il corredo è la voce che nessuno copre.

[PARAGRAFO 1]
Il calcio dilettantistico è la base della piramide del calcio italiano: 10.998 società, 64.437 squadre, più di un milione di atleti, di cui oltre 750.000 giovani. Per una famiglia, il corredo di un ragazzo che gioca a calcio vale in media 232,80 € l'anno su 910,80 € di spesa complessiva: circa un quarto, la quota più alta tra i tre principali sport di squadra. Ed è l'unica voce priva di sostegno pubblico: i voucher coprono l'iscrizione, non il materiale.

[PARAGRAFO 2]
Scarpe che dopo una stagione non calzano più, divise superate dalla crescita, parastinchi e borse rimasti in un armadio: ogni capo porta con sé un impatto ambientale, CO₂ e acqua, già prodotto quando è stato fabbricato. Il materiale passa già da una famiglia all'altra, ma solo tra chi si conosce e senza lasciare traccia. renova trasforma questi passaggi in un sistema, dentro la società e tra le società vicine, e ne misura l'effetto.

[GRAFICA NUMERI DI SISTEMA]
- **10.998** — *società* — di calcio dilettantistico, con 64.437 squadre e 1.117.179 atleti.
- **752.447** — *giovani calciatori* — tesserati per l'attività di settore giovanile e scolastico: il pubblico che cresce e cambia taglia ogni stagione.
- **~25%** — *della spesa annua* — è il corredo nel calcio (232,80 € su 910,80 €): la quota più alta tra i tre principali sport di squadra, e l'unica senza sostegno pubblico.

[NOTA FONTE] Fonti: FIGC, *Report Calcio 2025*, per società, squadre, atleti e giovani tesserati; elaborazione su Federconsumatori (2023) per il costo annuo di corso e corredo di un ragazzo fino ai 14 anni, con frequenza bisettimanale.

[H2] renova rimette in circolo quel materiale.

[PARAGRAFO]
I tesserati pubblicano ciò che non usano più, chi cerca un articolo lo trova nel catalogo, si accordano tramite la chat interna e se lo scambiano di persona, gratuitamente. La piattaforma non ospita denaro, non movimenta merce e non chiede alla società alcuna attività di gestione.

**Bacino 1**
- [TITOLO] Materiale col logo della società
- [TESTO] Divise, tute e abbigliamento con il marchio della società restano visibili ai soli tesserati di quella società: un capo che porta i colori di un club non ha mercato fuori da lì.

**Bacino 2**
- [TITOLO] Materiale neutro
- [TESTO] Scarpe, parastinchi, abbigliamento tecnico senza marchio e borse circolano fra i calciatori delle società della stessa area. È ciò che rende il servizio utile anche alla società piccola.

### 3b · Missione e direzione

[OCCHIELLO] Missione e direzione

**Blocco missione**
- [TITOLO] La nostra missione
- [TESTO] Ridurre l'impatto ambientale del calcio dilettantistico attraverso il riuso e, nello stesso gesto, alleggerire il costo di chi lo pratica — intervenendo proprio dove nessun sostegno pubblico arriva: la spesa per il materiale. Ogni capo che torna in campo invece di restare in un armadio è una risorsa non sprecata e una barriera in meno all'accesso allo sport. Facciamo funzionare come sistema ciò che oggi accade solo per prossimità, nel raggio delle conoscenze di ciascuno.

**Blocco direzione** *(banda scura)*
- [ETICHETTA] Dove porta
- [TITOLO] Dati che il movimento può usare
- [TESTO 1] Ogni scambio concluso lascia un dato: un capo rimesso in circolo, un risparmio per una famiglia, una stima di CO₂ e acqua evitate. Sommati, scambio per scambio e con un metodo pubblico, diventano indicatori che una società può usare nella propria comunicazione e che il movimento può riportare nei propri report di sostenibilità.
- [TESTO 2] Dopo una stagione di dati, la società sa anche quanto materiale torna in circolo e può tenerne conto quando pianifica gli acquisti della stagione successiva.

> Tolto rispetto alla versione precedente: la «visione» con sconti dei
> partner, borse, sponsor e aziende. Resta nei documenti interni; torna sul
> sito solo se e quando viene fatta propria dall'organizzazione che sviluppa
> il progetto.

### 3c · renova e l'Agenda 2030

[OCCHIELLO] renova e l'Agenda 2030

[H2] Ogni funzione, un obiettivo di sviluppo sostenibile.

[PARAGRAFO intro] L'Agenda 2030 è il programma d'azione sottoscritto nel 2015 da tutti i 193 Paesi membri delle Nazioni Unite. Fissa 17 Obiettivi di Sviluppo Sostenibile (Sustainable Development Goals, SDGs) e 169 traguardi da raggiungere entro il 2030: un linguaggio comune e riconosciuto a livello internazionale per orientare e misurare il progresso verso uno sviluppo che tenga insieme ambiente, economia e società.

[PARAGRAFO] renova non rincorre ogni SDG possibile per riempire una vetrina. Ne presidia cinque, in modo diretto e difendibile — la stessa disciplina che applichiamo alla misura dell'impatto.

[IMMAGINE — logo ufficiale SDG, accanto al blocco di testo] Asset ONU in `public/sdg/sdg-logo.png`, versione senza emblema, riprodotto senza modifiche. *(Già caricato: non è più un placeholder.)*
[TESTO ALTERNATIVO] Sustainable Development Goals — Obiettivi di Sviluppo Sostenibile delle Nazioni Unite

> ⚠️ Sono volutamente **cinque** obiettivi, presentati in ordine numerico (3, 10, 12, 13, 17).
> L'SDG 6 (Acqua pulita) NON compare come voce autonoma: la metodologia dichiara lacune sui
> consumi idrici di alcune fibre sintetiche, e rivendicarlo contraddirebbe la
> linea anti-greenwashing. Non aggiungerlo.
>
> ⚠️ LOGO/ICONE SDG — VINCOLI D'USO (renova è un soggetto NON-ONU):
> - usare la versione del logo SENZA emblema ONU (Versione 2);
> - le icone non vanno mai da sole: sempre affiancate al logo renova, che deve avere preminenza;
> - ogni icona va usata intera (numero + titolo + grafica);
> - uso solo illustrativo/informativo, non a scopo di auto-promozione o di guadagno commerciale;
> - requisito ONU: quando logo/icone sono online, le guidelines devono essere pubblicate sulla stessa pagina.
> Asset ufficiali + guidelines: https://www.un.org/sustainabledevelopment/news/communications-material/
> PDF guidelines: https://www.un.org/sustainabledevelopment/wp-content/uploads/2019/01/SDG_Guidelines_AUG_2019_Final.pdf

**SDG 3 · Salute e benessere**
Abbassare il costo del corredo abbassa una delle barriere che tengono i ragazzi lontani dallo sport. Più materiale accessibile significa più possibilità di praticare.
→ *Funzione: scambio gratuito che riduce la spesa delle famiglie.*

**SDG 10 · Ridurre le disuguaglianze**
Il beneficio economico va dove serve di più: alle famiglie con meno risorse. Il feed pubblico territoriale allarga le occasioni di scambio anche alle società più piccole.
→ *Funzione: gratuità + circolazione territoriale del materiale neutro.*

**SDG 12 · Consumo e produzione responsabili**
Il cuore di renova. Prolungare la vita utile del materiale è riuso puro (target 12.5): ogni scambio è un capo che non diventa rifiuto e un acquisto nuovo che non serve più.
→ *Funzione: marketplace di scambio gratuito.*

**SDG 13 · Lotta al cambiamento climatico**
Ogni scambio evita la CO₂ legata alla produzione di un capo nuovo. Non lo diciamo e basta: lo misuriamo, capo per capo, con metodo tracciabile.
→ *Funzione: stima d'impatto per articolo + dashboard.*

**SDG 17 · Partnership per gli obiettivi**
Nessun impatto di scala si costruisce da soli. renova è pensata per funzionare dentro le strutture che il calcio dilettantistico ha già: le società e la rete territoriale che le organizza.
→ *Funzione: attivazione tramite le società, con un codice di accesso.*

> Ogni scheda mostra l'**icona ufficiale ONU** dell'obiettivo, presa da
> `public/sdg/sdg-03.png` … `sdg-17.png` e usata intera.

[NOTA FONTE] Il logo degli Obiettivi di Sviluppo Sostenibile e le icone dei singoli obiettivi sono proprietà delle Nazioni Unite e sono riprodotti qui, senza modifiche, a scopo informativo: il loro utilizzo non costituisce alcuna forma di approvazione, sponsorizzazione o affiliazione di renova da parte dell'ONU. Le regole complete sono nelle *Guidelines for the Use of the SDG Logo and the Colour Wheel* (Nazioni Unite, agosto 2019) — link al PDF ufficiale.

---

## 4 · PER LE SOCIETÀ (`/societa`)

[OCCHIELLO] Per le società

[H1] Alla società si chiede una cosa sola.

[PARAGRAFO] Distribuire un codice di accesso ai propri tesserati. Pubblicare, accordarsi e scambiare lo fanno le famiglie in autonomia; alla società arriva il riepilogo dell'impatto. Ecco il percorso in quattro passaggi.

**Step 1**
- [TITOLO] La società attiva renova
- [TESTO] La società aderisce e riceve un codice di accesso da distribuire ai propri tesserati, per esempio con il materiale d'inizio stagione o nel gruppo delle famiglie. Da qui in poi il suo lavoro organizzativo è finito.

**Step 2**
- [TITOLO] I tesserati entrano nel marketplace
- [TESTO] Con il codice, le famiglie accedono al marketplace e pubblicano in pochi tap il materiale che non usano più. Lo stesso feed si divide automaticamente in due viste, in base alla presenza o meno del logo della società.
- [DIDASCALIA mockup centrale] **Marketplace** — Un solo posto dove pubblicare e cercare.
- [DIDASCALIA feed societario] **Feed societario** — Articoli col logo societario, visibili solo ai tesserati della società.
- [DIDASCALIA feed pubblico] **Feed pubblico** — Articoli senza logo, aperti ai calciatori delle società della stessa area.

**Step 3**
- [TITOLO] Si accordano e scambiano, gratis
- [TESTO] Tramite la chat integrata i tesserati si organizzano in autonomia e si scambiano il materiale di persona, gratuitamente. La valutazione delle condizioni e l'accordo finale restano in capo a chi scambia, che si incontra di persona e verifica l'oggetto prima di prenderlo: la società non si fa garante dei singoli scambi.

**Step 4**
- [TITOLO] La società vede l'impatto
- [TESTO] Nell'app, la sezione Impatto mostra il totale degli scambi conclusi nella società: capi rimessi in circolo, risparmio per le famiglie, CO₂ e acqua evitate. È un dato aggregato e anonimo, che cresce a ogni scambio.

### Il valore per la società

[OCCHIELLO] Il valore per la società

[H2] Nessun carico in più, un servizio in più.

[RIQUADRO] La società non deve:
- raccogliere o custodire il materiale
- fare da intermediaria tra le famiglie
- gestire pagamenti: nell'app non passa denaro
- garantire i singoli scambi, che restano tra chi li fa

**Leva 1**
- [TITOLO] Un servizio concreto alle famiglie
- [TESTO] Il costo del materiale è una delle domande che le famiglie fanno a ogni stagione. Con renova la società ha una risposta pratica, che non pesa sulla segreteria.

**Leva 2**
- [TITOLO] Relazioni dentro la società
- [TESTO] Gli scambi avvengono di persona, spesso al campo. Ogni passaggio di materiale è un'occasione di contatto tra famiglie di squadre e annate diverse.

**Leva 3**
- [TITOLO] Dati d'impatto propri
- [TESTO] Capi rimessi in circolo, risparmio delle famiglie, CO₂ e acqua stimate con metodo pubblico: numeri che la società può usare nella propria comunicazione. Dopo una stagione, anche per pianificare gli acquisti.

[CHIUSURA] La tua società è interessata? Lasciaci un contatto: ti scriviamo quando sarà possibile attivare renova nella tua zona.
[BOTTONE] Lascia un contatto → porta a «Contatti»

---

## 4b · PER LE FAMIGLIE (`/famiglie`)

[OCCHIELLO] Per famiglie e tesserati

[H1] Quello che non serve più a te, serve a qualcuno in squadra.

[PARAGRAFO] Scarpe diventate piccole, una tuta di due stagioni fa, i parastinchi dell'anno scorso. Con renova li passi a un'altra famiglia della tua società o della tua zona, e trovi quello che ti serve senza comprarlo nuovo. Gratis, di persona.

**Passo 1 — Entra con il codice della tua società**
Il codice te lo dà la società. Ti registri con la tua email, confermi l'indirizzo e sei dentro: vedi il materiale della tua società e quello delle società vicine.

**Passo 2 — Pubblica quello che non usi più**
Una foto, la categoria, la taglia e le condizioni. Se fotografi l'etichetta, l'app legge di cosa è fatto il capo e calcola la stima dell'impatto evitato. La foto dell'etichetta resta sul tuo telefono.

**Passo 3 — Cerca e chiedi**
Sfoglia il catalogo e scrivi a chi ha pubblicato con la chat dell'app. Il materiale con il logo della società lo vedono solo i tesserati della tua società; quello senza logo circola anche tra le società della zona.

**Passo 4 — Incontratevi e scambiate**
Lo scambio avviene di persona ed è gratuito. Chi ha pubblicato lo segna come concluso: da quel momento il risparmio e l'impatto evitato entrano nel conto tuo e della tua società.

### Scambiare in sicurezza

[OCCHIELLO] Scambiare in sicurezza
[H2] Quattro regole semplici.
- Incontratevi in un luogo frequentato, meglio se al campo, prima o dopo l'allenamento.
- Guarda il materiale prima di prenderlo: l'accordo finale è tra voi due, la società non garantisce i singoli scambi.
- Se il tesserato è minorenne, la registrazione e gli scambi li fa un genitore.
- Non condividere in chat dati che non servono allo scambio (indirizzi, documenti, dati dei figli).

> ⚠️ La regola sui minori è un'indicazione d'uso: oggi l'app NON verifica
> l'età né collega l'account del minore a un genitore (la privacy policy in
> bozza lo prevede). Da allineare prima di attivare società reali.

### Domande frequenti

**È davvero gratis?**
Sì. renova non chiede nulla né a chi pubblica né a chi riceve, e nell'app non passa denaro. Il valore in euro che vedi su ogni articolo è il risparmio stimato rispetto a un acquisto nuovo, non un prezzo.

**La mia società non ha renova. Posso usarlo lo stesso?**
Per entrare serve il codice di una società aderente. Se vuoi che la tua società lo attivi, puoi segnalarcelo dalla pagina Contatti.

**Cosa vuol dire «CO₂ ≥ 9 kg»?**
È la stima, prudenziale, della CO₂ legata alla produzione delle fibre di quel capo: quella che si evita se il capo riusato sostituisce un acquisto nuovo. Il segno «≥» indica che il valore reale è con ogni probabilità più alto. Il metodo è spiegato nella pagina Impatto.

**Chi vede quello che pubblico?**
Il materiale con il logo della società solo i tesserati della tua società; quello senza logo anche i tesserati delle altre società della zona. Il tuo nome utente lo scegli tu e puoi cambiarlo dalle impostazioni.

[NOTA FONTE] Le stime d'impatto seguono il documento metodologico pubblico di renova, consultabile dalla pagina Impatto.

---

## 5 · IMPATTO — come lo misuriamo (`/come-misuriamo`)

[OCCHIELLO] Impatto

[H1] Misuriamo il beneficio. E lo sottostimiamo apposta.

[PARAGRAFO]
Dire «riusare fa bene all'ambiente» è facile. Metterci un numero onesto è un'altra cosa. renova stima l'impatto evitato da ogni scambio con un criterio dichiaratamente prudenziale: quando c'è un dubbio, scegliamo sempre l'ipotesi che *abbassa* il beneficio dichiarato. È il contrario del greenwashing.

**Punto 01**
- [TITOLO] Confine di sistema: cradle-to-gate a livello di fibra
- [TESTO] Contiamo l'impatto dalla materia prima alla produzione della fibra, escludendo filatura, tessitura, tintura e confezione. Significa che i nostri valori sono, per costruzione, una sottostima dell'impatto reale del capo finito.

**Punto 02**
- [TITOLO] Stima a livelli di confidenza crescente
- [TESTO] Tutti e tre i livelli sono attivi: Livello 0 (profilo prudenziale di categoria), Livello 1 (blend selezionato dall'utente) e Livello 2 (composizione letta dalla foto dell'etichetta, direttamente sul dispositivo dell'utente, e da lui confermata). In mancanza di prova, assumiamo sempre la fibra a impatto più basso.

**Punto 03**
- [TITOLO] Lacune dichiarate, non colmate con numeri inventati
- [TESTO] Dove la letteratura affidabile non fornisce il consumo idrico di una fibra, lo poniamo pari a zero anziché stimarlo. Il limite resta scritto nel documento metodologico, non nascosto.

**Punto 04**
- [TITOLO] Assunzione di sostituzione, comunicata come stima
- [TESTO] L'impatto «evitato» presuppone che il capo riusato sostituisca un acquisto nuovo. È una stima documentata, non un dato certificato — e la presentiamo come tale.

### Equivalenze

[OCCHIELLO] Equivalenze

[H2] Un numero che nessuno sa leggere non serve a niente.

[PARAGRAFO] Le stime si traducono in equivalenze concrete: la CO₂ risparmiata come chilometri in auto evitati, l'acqua come numero di docce. Sono equivalenze indicative, e la fonte di ciascun fattore di conversione è sempre dichiarata nell'app.

[ETICHETTA ESEMPIO] Esempio · un paio di scarpe sportive rimesso in circolo

- **13,6 kg CO₂e** — *Carbon footprint di produzione* — **≈ 109 km in auto** — con un fattore prudenziale di ~125 g CO₂/km sul parco circolante
- **≥ 1.500 L** — *Water footprint di produzione* — **≈ 19 docce** — una doccia di circa 8 minuti a ~10 L/min

[NOTA FONTE] Impatto del paio di scarpe: analisi del ciclo di vita di una calzatura sportiva sintetica condotta dal Massachusetts Institute of Technology (Cheah et al., 2013), adottata come valore fisso di categoria nel documento metodologico. Fattore auto: le auto nuove immatricolate nell'UE emettono in media 106,4 g CO₂/km (2023, EEA); usiamo ~125 g/km, più prudente, per rappresentare il parco circolante. Le stime restano una sottostima: coprono la fibra, non il capo finito.

### Rimando al documento metodologico (banda scura)

[OCCHIELLO] Documento pubblico

[H2] Fattori d'impatto, fonti e formule: è tutto scritto.

[PARAGRAFO] Il metodo completo — impatto per fibra con la fonte di ogni valore, blend rappresentativi, pesi di categoria e formule di calcolo — è raccolto in un documento metodologico pubblico, liberamente consultabile e scaricabile. Chi vuole verificarne i fondamenti può farlo.

[BOTTONE 1] Leggi la metodologia → pagina `/metodologia`
[BOTTONE 2] Scarica il PDF

---

## 6 · CONTATTI (`/contatti`)

[OCCHIELLO] Contatti

[H1] Portare renova nella propria società.

[PARAGRAFO] Se la tua società è interessata a renova, lasciaci un contatto: ti scriviamo quando sarà possibile attivarlo nella tua zona. Per domande o segnalazioni puoi usare lo stesso modulo.

**Modulo (uno solo)**
- [OCCHIELLO] Per le società
- [TITOLO] La tua società è interessata
- [CAMPI] Nome* · Società* · Comune della società* · Ruolo in società · Email* · Telefono · Messaggio (opzionale, placeholder "Domande, dubbi, curiosità…")
- [BOTTONE INVIO] Invia
- [NOTA] Inviando il modulo aprirai la tua email con i dati già compilati.

### Contatti diretti

[OCCHIELLO] Contatti
[H2] Contatti diretti.
[PARAGRAFO] Per domande sul servizio, sul metodo di misura dell'impatto o per segnalare un problema nell'app.
- Email: «info@renovasport.it»
- Telefono: «+39 370 3238359»
- Sito: «renovasport.it»

> Tolto rispetto alla versione precedente (`/collabora`): l'invito a
> federazioni, amministrazioni, imprese ed enti del terzo settore, la
> ragnatela degli «attori della rete» e il secondo modulo «Proponici una
> collaborazione». Le collaborazioni istituzionali non passano da un form
> pubblico.

---

## 7 · FOOTER (piè di pagina, uguale su tutte le pagine)

[MAPPA DEL SITO] Il progetto · Per le società · Per le famiglie · Impatto · Metodologia d'impatto · Contatti

[RECAPITI] «info@renovasport.it» · «+39 370 3238359» · «renovasport.it»

[INFORMATIVE, ultima riga] Privacy policy · Cookie policy

> Le due informative devono restare raggiungibili con un clic da qualsiasi
> pagina: non toglierle dal footer. Il loro TESTO non si governa da questo
> file — vedi `src/pages/PrivacyPolicy.tsx` e `src/pages/CookiePolicy.tsx`.

[COPYRIGHT] © 2026 renova · Riuso del materiale nel calcio dilettantistico · renovasport.it

---

## 8 · «CONTINUA» (in fondo a ogni pagina del racconto)

[ETICHETTA] Continua
[TITOLO] *(nome della pagina successiva)*
[TESTO] *(sommario della pagina successiva — vedi §2, bolle)*
[BOTTONE] Vai

L'ordine di lettura è lineare: Il progetto → Per le società → Per le famiglie → Impatto → Contatti. In fondo a «Impatto» il blocco porta a Contatti, con il testo: «La tua società è interessata a renova? Lasciaci un contatto.» Su Contatti il blocco non compare.

---

## MOCKUP (testo d'esempio dentro il telefonino disegnato nell'hero)

> Questo è testo finto illustrativo mostrato nello "screenshot" dell'app
> disegnato nella home. Modificabile, ma è testo decorativo.
>
> ⚠️ Nella pagina «Come funziona» i telefonini NON sono disegnati: sono
> immagini (`src/assets/mockups/*.webp`) e il testo al loro interno non si
> cambia da questo file — vanno rigenerate le immagini.

### Mockup feed (home, colonna destra dell'hero)

- Intestazione: marchio «renova» · pill società «renova FC»
- Barra ricerca: "Cerca prodotti…" · "Filtri +"
- Tab: Tutti · Disponibili · Prenotati · Scambiati
- Articolo 1: **Zaino sportivo** — Zaino · Unica · Buono — CO₂ ≥ 9 KG — H₂O ≥ 300 L — stato "Disponibile"
- Articolo 2: **Scarpe da calcio** — Scarpe · 41 · Ottimo — CO₂ ≥ 14 KG — H₂O ≥ 1,5K L — stato "Scambiato"
- Articolo 3: **Giacca sportiva** — Giacca · M · Ottimo — CO₂ ≥ 1 KG — H₂O ≥ 19 L — stato "Disponibile"
- Articolo 4: **Maglia allenamento** — Maglia · S · Perfetto — CO₂ ≥ 4 KG — H₂O ≥ 600 L — stato "Prenotato"
- Barra inferiore: Market · Impatto · (+) · Chat · Profilo
