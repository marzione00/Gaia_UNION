# Architettura

Questa pagina è la mappa del codice: che cosa fa ogni cartella, come le parti si parlano, dove mettere le mani. Le regole di scrittura e le istruzioni per aggiungere qualcosa sono in [CONTRIBUIRE.md](CONTRIBUIRE.md).

## L'idea in poche righe

GAIA è un sito statico: pagine, moduli JavaScript e contenuti, senza server e senza librerie. L'interfaccia e la scena si disegnano con WebGL 2 in un solo canvas; i testi lunghi (capitoli, moduli, lezioni, ricerca) sono pagine HTML sopra la scena. Lo stesso contenuto si legge anche dalla versione leggera, in HTML puro, per chi manca di WebGL o usa un lettore di schermo.

I sorgenti sono in italiano. `npm run build` ne ricava due edizioni, italiana e inglese, e unisce centinaia di piccoli moduli in pochi file. In questo modo i sorgenti si possono dividere e commentare quanto serve senza rallentare il sito.

## Le cartelle

| Cartella | Contenuto |
|---|---|
| `src/` | Il codice del sito |
| `content/` | Ciò che si studia: catalogo delle unità, percorsi, capitoli, moduli, quiz, lezioni della frontiera |
| `lingue/` | Le traduzioni in inglese ([LEGGIMI](../lingue/LEGGIMI.md)) |
| `assets/`, `materials/`, `vendor/` | Immagini, geometrie e pagine già disegnate; le dispense in PDF; MathJax |
| `scripts/` | Costruzione, controlli, generatori degli indici, traduzioni: servono solo Node e, per la costruzione, esbuild ([LEGGIMI](../scripts/LEGGIMI.md)) |
| `tools/` | Strumenti che chiedono Python o un browser: collaudi, confronto fra versioni, figure, lezioni ([LEGGIMI](../tools/LEGGIMI.md)) |
| `tests/` | I test, divisi per argomento ([LEGGIMI](../tests/LEGGIMI.md)) |
| `docs/` | Questa documentazione ([indice](README.md)) |
| `sources/`, `models/` | Materiali di partenza: mappe della NASA, contenuti storici, sorgenti bilingui delle lezioni, scene di Blender |

## Dentro `src/`

Quattro file sono gli ingressi del sito; tutto il resto si raggiunge da loro.

| Ingresso | Che cosa apre |
|---|---|
| `src/avvio.js` | L'animazione che accompagna il caricamento |
| `src/app.js` | Il sito 3D, cioè `src/app/` |
| `src/leggera.js` | La versione leggera, cioè `src/leggera/` |
| `src/licenza.js` | Autore e licenza, letti anche dalle pagine |

A questi si aggiungono tre lavori in sottofondo, che calcolano fuori dal filo principale: `src/scene/star-worker.js` per le stelle, `src/craft/craft-worker.js` per stazioni e navi, `src/worlds/zone-worker.js` per le superfici.

Le altre cartelle:

| Cartella | Compito |
|---|---|
| `src/models/` | Le leggi scientifiche: funzioni pure, provate in Node |
| `src/worlds/` | I pianeti: carta d'identità, fisica, terreno, specie, colonie, siti, volo |
| `src/craft/` | Stazioni e navi, l'economia dei sistemi, gli esercizi che ne nascono |
| `src/scene/` | Il mondo 3D: camera, sistemi, superfici, ciò che si tocca |
| `src/renderer/` | La scheda grafica: programmi, maglie, passaggi, testo |
| `src/ui/` | Colori, pulsanti, fogli HTML, marcatura |
| `src/book/`, `src/moduli/` | Capitoli e moduli: lettura del Markdown, figure, pagine |
| `src/education/` | I percorsi guidati, i laboratori delle unità, le attività |
| `src/quiz/` | Modelli dei quesiti, prove, console, risultati |
| `src/frontiera/` | Le galassie universitarie: lezioni, laboratori, mappe |
| `src/artes.js` | I rimandi alle altre opere dell'autore, nelle lezioni, nei capitoli e nelle stazioni |
| `src/navigation/` | La mappa della galassia, la ricerca, il taccuino, le visite |
| `src/app/` | L'applicazione, che tiene insieme tutto il resto |

`npm run lint` fa rispettare due confini: `src/models/` non dipende da nessun'altra cartella, e soltanto `src/app.js` usa `src/app/`. Le cartelle del mondo (`worlds`, `craft`, `scene`) si usano a vicenda; fra i singoli moduli i giri di importazioni sono vietati.

Un modulo grande ha accanto una cartella con il suo nome: `src/quiz/terminale.js` è la porta, `src/quiz/terminale/` contiene le parti. Chi sta fuori importa dalla porta.

### Dentro `src/app/`

| Cartella | Contenuto |
|---|---|
| `src/app/core/` | Lo stato della pagina, il diario, i riferimenti condivisi, piccole funzioni di testo e numeri |
| `src/app/start/` | L'avvio, un passo per file: contenuti, lettori, scena, interfaccia, oggetto pubblico |
| `src/app/input/` | Puntatore, tastiera, campi di testo |
| `src/app/navigation/` | Il passaggio da una vista all'altra: indirizzi, ritorno, riprendi, transizioni |
| `src/app/frame/` | Ciò che ogni vista ha in comune: barre, titolo, messaggi, errori |
| `src/app/screens/` | Le viste, una per file o per cartella |
| `src/app/exploration/`, `src/app/flight/`, `src/app/lander/`, `src/app/cruise/` | L'esploratore a piedi, la nave sul pianeta, l'atterraggio, l'incrociatore nel sistema |
| `src/app/sound/` | Suoni e voce di bordo |

## Dentro `content/`

| Voce | Contenuto | Chi la scrive |
|---|---|---|
| `content/catalogue.json` | Le 125 unità: nome, area, pianeta, pagine della dispensa. Da qui il sito parte | a mano |
| `content/curriculum/` | I percorsi guidati, un file per unità | a mano in `authored.json`, `prototypes.json` e `levels.json`; il resto con `npm run indici` |
| `content/libro/`, `content/moduli/` | Capitoli e moduli in Markdown | a mano; `index.json` e `ricerca.json` con `npm run indici` |
| `content/quiz-modelli/`, `content/quizzes/` | I modelli dei quesiti e la verifica di Funzioni | `tools/quiz/`; gli indici con `npm run indici` |
| `content/frontiera/` | Il registro delle galassie, le lezioni e il testo su cui il laboratorio «Attenzione e transformer» conta le parole | `tools/lezioni/`; il testo resta fermo |
| `content/artes/` | I rimandi alle altre opere dell'autore, con titolo e indirizzo | `tools/artes/` ([guida](../tools/artes/LEGGIMI.md)) |
| `content/worlds/` | Fenomeni, carte d'identità e modelli dei pianeti | il primo a mano, gli altri dal codice |
| `content/atlas/`, `content/ricerca/` | Passaggi, strumenti, spedizioni, indice della ricerca | `npm run indici` |
| `content/lessons/`, `content/missions/`, `content/gaia.json` | Le quattro lezioni narrative di matematica, la missione, il Nucleo di Gaia | a mano |

I corrispondenti inglesi stanno in `lingue/en/contenuti/`, nella stessa posizione.

## Come si disegna un quadro

`src/app/loop.js` ripete lo stesso giro a ogni quadro:

1. aggiorna chi si muove da solo: camera, voce, suoni, volo;
2. disegna la scena con `world.draw()` (`src/scene/world.js`);
3. disegna l'interfaccia comune e poi quella della vista, scelta nella tabella `SCREENS`;
4. riporta pulsanti e testo in elementi HTML nascosti, per la tastiera e per i lettori di schermo (`src/app/semantic.js`).

L'interfaccia rinasce a ogni quadro. Una vista richiama `ui.button(id, testo, x, y, larghezza, altezza, azione)` e l'elenco che ne risulta serve al puntatore, alla tastiera e ai test. Un pulsante che non viene ridisegnato non c'è più.

Quando una pagina HTML copre la scena, lo sfondo si ridisegna un quadro su dodici.

## Stato, diario, riferimenti

Tre oggetti tengono la memoria del sito. Sapere quale usare evita quasi ogni confusione.

- **`state`** (`src/app/core/state.js`) descrive ciò che la pagina mostra adesso e sparisce alla chiusura. I campi si leggono per gruppo: `scene`, `selected`, `system` dicono dove si è; `yaw`, `pitch`, `distance` la camera; quelli che cominciano con `explore` l'esplorazione, con `term` la console, con `lab` i laboratori, con `quiz` la verifica. Un campo nuovo si dichiara qui, con il valore di partenza.
- **`store`** (`src/store.js`) è il diario: letture, prove, appunti, preferenze. Si salva nel browser, si esporta e si importa; ogni importazione è controllata campo per campo.
- **`src/app/core/context.js`** contiene i riferimenti creati una volta sola all'avvio (renderer, mondo, catalogo, lettori). Si importano per nome e li assegna soltanto `connect()`.

Le viste si cambiano sempre con `route(scena, campi)` di `src/app/navigation/routes.js`: chiude la vista che si lascia, apre quella nuova e scrive l'indirizzo. Il percorso inverso, dall'indirizzo alla vista, è in `src/routing.js`.

## Classi divise in parti

Le classi più grandi (`GPU`, `World`, `Economy`, `CourseUI`, `AtlasUI`, `ActivityUI`) sono scritte in più file, uno per argomento. Ogni file esporta un oggetto di metodi e `compose()` (`src/compose.js`) li riunisce, rifiutando due metodi con lo stesso nome. Nel file della classe restano il costruttore e l'elenco delle parti.

## La marcatura

Le pagine HTML si scrivono con il tag `html` di `src/ui/html.js`: la marcatura va a capo come serve a chi legge, e gli a capo non lasciano traccia nella pagina. I testi che vengono da fuori passano per `escapeHtml()`.

## Dai sorgenti al sito

`npm run build` (`scripts/build.mjs`) scrive `dist/`:

1. copia pagine, contenuti, immagini, dispense e licenze;
2. traduce il codice e i contenuti in `dist/en`, con i dizionari di `lingue/en`;
3. unisce i moduli di ciascuna edizione con esbuild e annuncia nelle pagine i file da caricare subito;
4. scrive in ogni pagina la politica di sicurezza (`scripts/pubblica/politica.mjs`).

| All'apertura del sito 3D | Richieste per il codice | Peso compresso |
|---|---|---|
| Un file per modulo, fino alla 3.6.0 | 159 | 958 kB |
| Moduli uniti, dalla 3.6.1 | 20 | 637 kB |

Laboratori, banche dei quesiti, frontiera e console arrivano quando si aprono. I file pubblicati portano la mappa verso i sorgenti, quindi gli strumenti del browser mostrano il codice com'è scritto qui.

La politica di sicurezza dice al browser che cosa una pagina può caricare ed eseguire: soltanto file del sito, più gli script scritti nella pagina, riconosciuti uno per uno dalla loro impronta. Il codice dentro il testo, `eval`, le richieste e le cornici verso altri siti sono rifiutati. Le impronte si calcolano a ogni costruzione, quindi uno script della pagina si modifica senza altri passaggi. Gli stili scritti nel testo restano ammessi, perché MathJax e le viste li usano. I sorgenti serviti da `npm start` sono privi della politica: una risorsa nuova si prova sul sito costruito.

`npm start` serve invece i sorgenti così come sono, senza costruire niente: si modifica un file e si ricarica la pagina.
