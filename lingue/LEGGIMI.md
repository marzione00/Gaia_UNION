# Le lingue di GAIA

I sorgenti del sito sono in italiano. L'edizione inglese nasce durante `npm run build`, che la scrive in `dist/en`.

| Cartella | Contenuto |
|---|---|
| `en/codice/` | Un dizionario per ogni file di `src/`: italiano → inglese. `{0}`, `{1}` sono i valori inseriti; `null` lascia il testo com'è; una chiave che comincia con `!` traduce quella parola in tutto il file |
| `en/parole.json` | Le parole che il programma usa anche come nomi interni, mostrate da `parola()` in `src/lingua.js` |
| `en/pagine.json` | I testi di `index.html` e `leggera.html` |
| `en/contenuti/comune.json` | Titoli, nomi, descrizioni e ambiti, che valgono dovunque compaiano |
| `en/contenuti/<cartella>/*.json` | I dizionari dei contenuti di quella cartella |
| `en/formule.json` | Le parole scritte dentro le formule dei capitoli, come `costante` o `aria` |
| `en/contenuti/libro/*.md`, `en/contenuti/moduli/<unità>/*.md` | Il testo inglese intero di un capitolo o di un modulo, con le stesse ancore dell'originale |

Dopo un ritocco a un testo italiano la costruzione indica che cosa manca. Questi comandi aiutano:

- `node scripts/lingua/estrai.mjs` elenca i testi dell'interfaccia senza traduzione;
- `node scripts/lingua/stato.mjs` conta le parole tradotte e quelle da tradurre, gruppo per gruppo;
- `node --test tests/app/lingua.test.mjs` controlla segnaposto, tag, numeri, glifi, struttura e codici;
- `node scripts/lingua/capitoli.mjs elenca|unisci|controlla` prepara la traduzione di un capitolo o di un modulo, la
  rimette insieme con formule, ancore e figure dell'originale e confronta le due versioni.

Le lezioni narrative e i quesiti di Funzioni compaiono nel sito 3D come pagine disegnate. Dopo un ritocco ai loro testi
si ridisegnano con `npm run build && GAIA_READER_LANG=en python3 tools/risorse/render_reader.py`, che scrive in
`assets/reader/en`.

Un testo dei contenuti senza traduzione entra in italiano con il segno `italiano`, e chi lo mostra aggiunge l'avviso.

## Convenzioni dell'inglese

Grafia britannica, con le forme della IUPAC per la chimica (*sulfur*). Punto decimale, virgolette “ ”, nessuna lineetta
lunga. Unità è *unit*, modulo *module*, tappa *stage*, percorso *path*, dispensa *course book*, diario *journal*,
verifica *quiz*, simulazione *test* o *practice test*, quesito *question*, laboratorio *lab*. I valori senza parole, come «0,5 m», prendono la scrittura inglese da soli. Le dispense in PDF restano in italiano. I nomi latini delle navi e
dei luoghi restano gli stessi.
