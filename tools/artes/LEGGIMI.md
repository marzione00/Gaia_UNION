# Le Artes

Le stazioni della frontiera e molti capitoli rimandano alle altre opere di Marzio De Corato, dalla pagina in cui il loro argomento continua: Ars Programmandi, Ars Computandi Quantica con le sue Lectiones, Ars Cyberspatii Custodiendi, Ars Inferendi, Ars Cybernetica, Ars Modellandi Mathematica, Ars Fabulandi et Philosophandi, SistemiLab, GeoStat Lab.

| File | Contenuto | Chi lo scrive |
|---|---|---|
| `sources/artes/rimandi.txt` | Da ogni luogo di GAIA alle pagine delle opere, una riga per luogo, al massimo quattro pagine | a mano |
| `sources/artes/opere.json` | Le opere: nome, lingua, galassia a cui appartengono, descrizione nelle due lingue | a mano |
| `sources/artes/indice.json` | Tutte le pagine delle opere, con titoli e indirizzi in italiano e in inglese | `indice.mjs` |
| `content/artes/registro.json`, `lingue/en/contenuti/artes/registro.json` | Ciò che il sito legge, e il suo dizionario inglese | `rimandi.mjs` |

`src/artes.js` disegna i riquadri: alla fine di una lezione e di un capitolo, nel pannello di una stazione, in quello di una galassia, in fondo all'elenco della frontiera.

## Quando un'opera cambia

1. Scaricare i repository in una cartella, ciascuno con il suo nome.
2. `node tools/artes/indice.mjs <cartella>` rilegge le pagine. Un capitolo tolto o rinominato si vede subito nelle differenze di `sources/artes/indice.json`.
3. Aggiornare `sources/artes/rimandi.txt`, poi `node tools/artes/rimandi.mjs`: un rimando a una pagina scomparsa ferma il comando.
4. `npm run build`, poi `python3 tools/artes/apri.py <cartella dei siti>` apre ogni indirizzo in un browser e cerca nella pagina il titolo annunciato. I siti vanno montati come li pubblica GitHub Pages: la cartella `site` di quattro repository, il risultato della costruzione degli altri.

Un'opera nuova chiede una voce in `opere.json` e una funzione in `indice.mjs` che ne elenchi le pagine.
