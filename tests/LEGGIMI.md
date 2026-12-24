# tests

`npm test` li esegue tutti, con il solo Node. Uno per volta: `node --test tests/quiz/terminale.test.mjs`; per nome: `node --test --test-name-pattern="mappa" "tests/**/*.test.mjs"`.

| Cartella | Argomento |
|---|---|
| `app/` | Avvio, comandi, disposizione delle viste, diario, lingua, versione leggera, qualità del codice |
| `navigazione/` | Mappa della galassia, ricerca, ingresso, taccuino, visite |
| `didattica/` | Percorsi guidati, capitoli, moduli, missioni, attività |
| `quiz/` | Banche, modelli, console, risultati |
| `frontiera/` | Lezioni, motori dei laboratori, programmi eseguiti, mappe |
| `mondi/` | Pianeti: terreno, specie, colonie, siti, volo, meteo |
| `spazio/` | Sistemi, stazioni e navi, economia, incrociatore |
| `aiuti/` | Ciò che i test hanno in comune |

## Aiuti

- `aiuti/sorgenti.mjs` legge il codice per controllare come le parti sono collegate. `sorgente('src/quiz/terminale.js')` comprende la cartella con lo stesso nome; `.includes('…')` cerca un frammento senza badare a spazi e a capo; `.funzione('nome')` isola una funzione; `.frasi()` dà i testi per chi legge.
- `aiuti/atlas-fixture.mjs` e `aiuti/course-fixture.mjs` preparano la mappa e la schermata di un'unità con un renderer finto.
