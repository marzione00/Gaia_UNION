# tools

Strumenti che chiedono Python 3 o un browser. Il sito funziona e si costruisce senza di loro.

| Cartella | Contenuto |
|---|---|
| `artes/` | I rimandi alle altre opere dell'autore: indice delle loro pagine, registro, controllo degli indirizzi ([guida](artes/LEGGIMI.md)) |
| `collaudo/` | Le prove nel browser. `tutto.mjs` le lancia (`npm run collaudo`), `comune.py` contiene ciò che condividono, `frontiera_parti/` le parti della più lunga |
| `confronto/` | Il confronto fra due versioni del sito (`npm run confronta`) |
| `lezioni/` | Scrivere, controllare e fotografare le lezioni della frontiera ([guida](lezioni/LEGGIMI.md)) |
| `neurali/` | Addestrare le reti piccole dei laboratori sulle reti neurali: `addestra.py` ne scrive i pesi, `tensori.py` tiene le derivate, `testo.py` prepara il testo su cui si contano le parole |
| `quiz/` | Le banche dei quesiti: `banche/` una per unità, `aggiunte/` i modelli arrivati dopo, in un formato breve; `banca.py` e `aggiunte.py` scrivono `content/quiz-modelli/` |
| `figure/` | Le figure dei moduli e le larghezze dei caratteri del PDF |
| `mondi/` | Le carte d'identità dei pianeti |
| `risorse/` | Atlante dei glifi, pagine disegnate, mappe della NASA, superfici di Blender |
| `libro/` | La conversione della dispensa di fisica in capitoli |
| `aiuti/` | La pagina finta su cui l'applicazione gira in Node |

Ogni programma dice in testa come si usa. Il formato di Python lo tengono `ruff format tools` e `ruff check tools` (`pyproject.toml`).

Le cartelle `qa-*/` che questi strumenti creano nel progetto sono risultati provvisori: git le ignora.
