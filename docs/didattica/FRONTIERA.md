# La frontiera

Dalla 3.2.0 il sito passa da una galassia a molte. La prima resta quella del catalogo (`content/catalogue.json`), con i suoi 125 pianeti. Le altre cinque formano la frontiera: Numerantia (matematica universitaria), Logimachina (informatica), Cogitastra (dati e IA), Quantumbra (quantum), Vallarcana (cybersecurity). I nomi sono parole latine inventate, uguali nelle due lingue; il registro ne scrive l'origine. Hanno stazioni al posto dei pianeti, quattro lezioni per stazione e nessuna prova con voto: la spiegazione viene prima.

## Il registro

`content/frontiera/index.json` elenca galassie, settori e 128 stazioni. Una stazione ha `id`, `titolo` e `lezioni`; finché l'elenco delle lezioni è vuoto la stazione resta fuori dalle pagine. Una lezione ha `id` (`<stazione>-<passo>`), `passo` da 1 a 4 (intuizione, formalismo, metodo, applicazioni), `titolo` e `file`. `src/frontiera/ammasso.js` legge il registro e risponde alle domande del sito: quale galassia ospita un'unità, quali stazioni sono pronte, quale indirizzo ha una lezione. I nomi inglesi stanno in `lingue/en/contenuti/frontiera/frontiera.json`.

Indirizzi, uguali nel sito 3D e nella versione leggera: `#/frontiera` (l'ammasso; nella versione leggera l'elenco), `#/frontiera?vista=elenco`, `#/frontiera?galassia=quantum&stazione=qubit`, `#/frontiera?lab=circuiti`, `#/frontiera?lezione=autovalori-1&s=esercizi`. `luogo()` in `ammasso.js` dice quale voce vince quando ce n'è più d'una.

## L'ammasso e le mappe

Il sito 3D mostra sei galassie insieme, la prima e le cinque della frontiera, e una mappa per ciascuna delle cinque. Un solo codice le genera: `src/frontiera/forme.js` ha una funzione per forma (`stelle`), una per i posti delle stazioni (`posti`), una per la disposizione delle galassie sullo schermo (`griglia`) e una per la mappa piana (`mappa`). Una galassia nuova chiede una voce in ciascuna delle prime due. La forma di una stazione dice il suo stato: un anello acceso con quattro bracci, uno per lezione, che si riempiono con la lettura; un cerchio spento finché la stazione è in allestimento, cioè finché nel registro il suo elenco `lezioni` è vuoto.

`src/frontiera/scena.js` disegna le stelle e i segni sul canvas, muove la camera e dice che cosa c'è sotto il puntatore; si carica alla prima visita. Le stelle nascono un tratto di 40.000 per quadro e solo la galassia aperta ne tiene più di uno, fino a sei secondo la qualità grafica. `src/frontiera/pagina.js` mette la barra e il pannello ai lati della scena, con l'elenco delle stazioni per chi usa la tastiera o un lettore di schermo; nella versione leggera la stessa pagina mostra la mappa disegnata in SVG.

I livelli sono stazione, galassia, ammasso, sito: Esc, il pulsante ◂ e la rotella oltre il limite risalgono di uno. La prima galassia, allontanandosi oltre la distanza massima, lascia il posto all'ammasso. La frontiera riapre l'ultima galassia visitata (`preferences.galassia` nel diario), e dall'ingresso a qualunque lezione bastano tre tocchi: Frontiera, Elenco, lezione. `tests/frontiera/ammasso.test.mjs` prova forme, posti, disposizione e camera su undici schermi.

## Come si scrive una lezione

Un file in `content/frontiera/lezioni/` e la sua versione inglese nella stessa posizione di `lingue/en/contenuti/frontiera/lezioni/`. Il testo usa il dialetto del libro (`docs/didattica/LIBRO.md`) con questi blocchi in più, definiti in `src/frontiera/lezione.js`.

| Blocco | Contenuto |
|---|---|
| `::: problema Titolo` | la domanda che apre la lezione |
| `::: idea Titolo` | l'idea in lingua ordinaria |
| `::: laboratorio nome` | una riga JSON di configurazione, `---`, la guida per lo studente |
| `::: lettura Titolo` | una figura JSON facoltativa, `---`, una formula, poi righe `[chiave] $simbolo$ : significato` |
| `::: previsione Titolo` | domanda, alternative, `>>> esito` con la spiegazione |
| `::: domanda Titolo` | tre alternative `( ) testo \| perché`, con una sola `(x)` |

Fra tre apici inversi, con `python`, `cpp`, `asm` oppure `sql` e un titolo sulla stessa riga, si scrive un programma; dopo `>>> uscita` va ciò che stampa. `tests/frontiera/codice.test.mjs` lo esegue davvero nelle due lingue e confronta l'uscita, quindi un programma si cambia insieme al suo risultato. I programmi italiani e inglesi hanno la stessa struttura e nomi tradotti. In `asm` si scrive assembly x86-64 in sintassi Intel: la prima riga può dare i valori di partenza, `# rdi = 5, rsi = 7`, e l'uscita finisce con il valore di `rax`; il test lo esegue sia con il motore del laboratorio sia sul processore vero. In `sql` i blocchi di una stessa lezione lavorano sulla stessa base di dati, nell'ordine in cui compaiono.

I rimandi `[testo](unit:autovalori-3)` portano a un'altra lezione, `[testo](unit:physics-28)` a un'unità della prima galassia; il collaudo rifiuta quelli che non esistono.

Nella lettura la chiave lega tre cose: la riga dell'elenco, `\parte{chiave}{…}` nella formula e gli elementi della figura che hanno `"parte":"chiave"`. Toccandone una si accendono tutte. Una forma con del testo dentro porta `"vuoto":true`, così resta un contorno colorato e la scritta si legge.

In un esercizio, dentro `>>> soluzione`, le righe `---` dividono lo svolgimento in passi che si scoprono uno alla volta.

In testa al file, `applica` e `approfondisci` elencano le sezioni dei due livelli di lettura più alti; le altre appartengono al livello Base.

Le sezioni hanno sempre gli stessi nomi interni, in quest'ordine: `problema`, `idea`, `esperimento`, `formalismo`, `esempi`, `errori`, `esercizi`, `domande`, `sintesi`; `dimostrazione` è facoltativa. Una lezione ha cinque esercizi e tre domande, almeno 1.450 parole di testo in ogni lingua e almeno 1.800 contando anche le formule dentro le righe. `tests/frontiera/lezioni.test.mjs` controlla tutto questo nelle due lingue, comprese formule, figure e risposte giuste uguali. `tests/frontiera/conti.test.mjs` e i sei file `conti-analisi`, `conti-discreta`, `conti-sistemi`, `conti-algoritmi`, `conti-teorica` e `conti-software` nella stessa cartella rifanno con i motori i numeri che le lezioni affermano e aprono ogni configurazione dei laboratori.

I termini hanno un solo corrispondente inglese, elencato in `docs/didattica/GLOSSARIO_FRONTIERA.md`.

In fondo a ogni lezione compaiono la precedente e la seguente della stessa stazione; la pagina della frontiera raccoglie le lezioni per stazione e segna quelle lette.

## I motori e i laboratori

I conti stanno in moduli puri, provati da `tests/frontiera/motori.test.mjs`:

- `calcolo.js`: frazioni e radici esatte, numeri complessi, matrici, autovalori 2×2, eliminazione di Gauss, scrittura in LaTeX;
- `automi.js`: automi finiti anche con ε, trasformazione in deterministico, automa minimo, macchine di Turing;
- `circuiti.js`: circuiti fino a otto qubit, ampiezze, sfera di Bloch, misure con seme, codice Qiskit. Il primo qubit è quello a sinistra nel ket, come in Nielsen-Chuang; Qiskit usa l'ordine opposto e il codice generato lo dice;
- `bloch.js`: la sfera di Bloch, con le porte come rotazioni, le probabilità lungo un asse e la proiezione sullo schermo;
- `tracce.js`: sette funzioni ricorsive eseguite una mossa alla volta;
- `probabilita.js`: teorema di Bayes, sei leggi con densità e ripartizione, estrazioni ripetibili con un seme, tabelle congiunte, entropia, divergenza e codice di Huffman;
- `analisi.js`: espressioni scritte a mano (`x^2*sin(1/x)`) che si calcolano, si derivano e si compongono in LaTeX; serie di Taylor, limiti, aree, armoniche, equazioni differenziali, curve di livello, integrali doppi, curve e campi. Le parti stanno in `analisi/`, le prove in `tests/frontiera/analisi.test.mjs`;
- `discreta.js`: formule logiche con le loro righe e un risolutore di clausole, relazioni con proprietà e classi, ricorrenze lineari, coefficienti binomiali e insiemi sovrapposti, aritmetica modulare, gruppi e campi finiti, grafi con visite, cammini, alberi e colorazioni. Le parti stanno in `discreta/`, le prove in `tests/frontiera/discreta.test.mjs`;
- `sistemi.js`: interi e numeri in virgola mobile bit per bit, UTF-8, reti di porte anche con memoria, un processore x86-64 con registri, segnalatori, pila e chiamate di sistema, cache a insiemi, turni e pagine di un sistema operativo, buste, instradamento e finestre di una rete, un piccolo SQL, dipendenze fra colonne, alberi B+ e transazioni. Le parti stanno in `sistemi/`, le prove in `tests/frontiera/sistemi.test.mjs`;
- `algoritmi.js`: un piccolo Python eseguito una riga alla volta, tabelle hash, alberi bilanciati, mucchi e gruppi che si uniscono, sei ordinamenti e l'albero dei loro confronti, crescite e ricorrenze, scelte golose, tabelle di sottoproblemi, cammini con pesi negativi, flussi e giri fra le città. Le parti stanno in `algoritmi/`, le prove in `tests/frontiera/algoritmi.test.mjs`, che confronta il piccolo Python con quello vero;
- `teorica.js`: grammatiche con tutti gli alberi di una parola, tabella e pila di un analizzatore, triangolo di Cocke, Younger e Kasami; tessere di Post, partenze di Collatz, automi cellulari; somme, insiemi di nodi, clausole e la loro soglia; giochi con quantificatori, testimoni di Miller e Rabin, cammini di una moneta e di un qubit; lambda calcolo con tre strategie, deduzione dei tipi, condizioni più deboli e obblighi di un ciclo. Le parti stanno in `teorica/`, le prove in `tests/frontiera/teorica.test.mjs`;
- `software.js`: stati raggiunti da un oggetto con una promessa, chi risponde a una chiamata, catene pigre, file che si riaprono; fili con tutte le loro alternanze, mappa delle attese, code, piani di lavoro; albero, tre indirizzi, codice per una macchina a pila, passate, nomi vivi e registri; copertura, mutanti, casi a sorte ridotti; antenati comuni, unione a tre, cicli e piani di dipendenze. Le parti stanno in `software/`, le prove in `tests/frontiera/software.test.mjs`.

I laboratori in `src/frontiera/laboratori/` li disegnano in HTML e SVG. Ognuno esporta `crea(contenitore, configurazione)` e restituisce `{ chiudi }`; `indice.js` li elenca e li carica quando servono. Un laboratorio dentro una lezione si apre con una riga JSON. Oltre agli esempi già pronti:

- `autovettori`: `{"matrice":[[2,1],[1,2]],"angolo":15,"direzioni":true}`;
- `ricorsione`: `{"algoritmo":"potenza","valori":{"b":2,"e":13},"scelte":["potenza"]}`;
- `automi`: `{"esempio":"tornello","parola":"1100"}` oppure un automa scritto lì, `{"automa":{"alfabeto":"01","finali":["q1"],"delta":{"q0":{"0":"q0","1":["q0","q1"]},"q1":{}}},"parola":"01"}`, che parte dal primo stato dell'elenco;
- `circuiti`: `{"qubit":1,"porte":"H 0; P(pi/3) 0; H 0","strumenti":["ampiezze","misure"]}`;
- `bloch`: `{"theta":60,"phi":0}`, in gradi;
- `gauss`: `{"matrice":[[2,1,5],[1,-1,1]]}`, con i termini noti nell'ultima colonna; `"termini":false` per una matrice senza termini noti, per esempio per leggere rango e basi o per calcolare un'inversa. Con due incognite compaiono anche le rette;
- `trasformazioni`: `{"matrice":[[1,1],[0,1]]}` mostra la griglia e l'area; con `"vista"` si sceglie `composizione` (vuole anche `seconda`), `base` (vuole `vettore`), `assi` (`angolo` in gradi, per i valori singolari) oppure `forma` (matrice simmetrica, per le forme quadratiche). I numeri stanno fra −5 e 5;
- `minimi`: `{"punti":[[1,1],[2,3],[3,2],[4,5]],"retta":[2,0]}`, con intercetta e pendenza di partenza, oppure `{"vista":"proiezione","a":[3,1],"b":[1,3],"t":0}`;
- `bayes`: `{"storia":"esame","prima":1,"vero":90,"falso":5}`, in percentuale; le storie sono `esame`, `posta` e `allarme`, e senza `storia` compare un elenco;
- `leggi`: `{"legge":"binomiale","n":10,"p":0.3,"intervallo":[3,3]}`. Le leggi sono `binomiale` (`n`, `p`), `geometrica` (`p`), `poisson` (`m`), `uniforme` (`a`, `b`), `esponenziale` (`m`, la media) e `normale` (`m`, `s`); `"cumulata":true` mostra la ripartizione, `"scelte"` elenca le leggi fra cui passare;
- `congiunte`: `{"righe":[0,1],"colonne":[0,10,20],"pesi":[[50,15,5],[5,10,15]]}`, con pesi da 0 a 99, oppure `{"vista":"nuvola","rho":0.5,"taglio":2}`;
- `campioni`: `{"vista":"corse","sorgente":"dado","n":100}` per cinque medie progressive (`n` fra 10, 30, 100, 300, 1000, 3000, 10000), `{"vista":"forma","sorgente":"raro","n":100}` per l'istogramma di quattromila medie (`n` fra 1, 2, 3, 5, 10, 20, 30, 50, 100, 200). Le sorgenti sono `moneta`, `dado`, `attesa`, `raro` e `pesante`;
- `entropia`: `{"p":[4,2,1,1]}`, con al più otto pesi, mostra il codice di Huffman; aggiungendo `"q":[1,1,1,1]` confronta la legge vera con una previsione.

I laboratori di analisi hanno più strumenti: `vista` sceglie quale. Le funzioni si scrivono come testo, nella variabile dello strumento, e i valori mancanti si riempiono con quelli in testa al modulo.

- `successioni`: `{"termine":"n/(n+1)","limite":1,"eps":0.1,"quanti":40}`; con `"vista":"somme"` si sommano i termini, con `"limite":null` il limite resta da scoprire;
- `funzioni`: `{"vista":"limite","f":"x^2","x":[0,4],"y":[0,9],"c":2,"L":4,"eps":1}`; gli altri strumenti sono `tangente` (`c`, `h`), `studio` (`c`), `taylor` (`c`, `grado`, `punto`), `area` (`n`, `regola` fra `sinistra`, `destra`, `centro` e `trapezi`) e `improprio` (`a`, `b`, `fino`, `limite`);
- `fourier`: `{"onda":"quadra","n":9}`, con le onde `quadra`, `dente`, `triangolo` e `impulso`; `"singole":true` disegna le armoniche una per una;
- `pendenze`: `{"vista":"campo","f":"x-y","x":[0,5],"y":[-2,4],"x0":0,"y0":1,"h":1,"eulero":true}` oppure `{"vista":"oscillatore","omega":1,"gamma":0.1,"forza":1,"frequenza":0.5,"t":80}`;
- `livelli`: `{"vista":"gradiente","f":"x^2/2+y^2","x":[-3,3],"x0":1.5,"y0":1}`, `{"vista":"discesa","f":"x^2+4*y^2","x0":-2.5,"y0":1.5,"eta":0.1,"passi":20}` oppure `{"vista":"vincolo","f":"x+y","g":"x^2+y^2-1","curva":["cos(t)","sin(t)"],"t":[0,6.283185307]}`, dove la curva percorre il vincolo;
- `doppi`: `{"vista":"colonne","f":"4-x^2-y^2","x":[0,1],"y":[0,1],"n":4}`, `fette` con la regione descritta due volte (`sotto` e `sopra` in funzione di x, `altra` in funzione di y), `cambio` con `{"mappa":["u*cos(v)","u*sin(v)"],"u":[0,2],"v":[0,6.283185307],"tex":"..."}`;
- `campi`: `curva` (`{"curva":["t","t^2"],"t":[-1.6,1.6]}`), `lavoro` (con `"campo":["-y","x"]`), `vortici` (`x0`, `y0`, `r`) e `superficie` (`mappa` in u e v, `scatola`, `maglie`, `cella`).

Anche i laboratori di matematica discreta hanno più strumenti, e aprono pure formule e tabelle scritte dallo studente.

- `verita`: `{"vista":"tavola","formule":["(p -> q) & p"]}`, `confronto` con due formule, `segue` con le premesse e in fondo la conclusione. Si scrive `!` per non, `&`, `|`, `->`, `<->`, con al più quattro lettere;
- `relazioni`: `{"vista":"proprieta","righe":["1100","0110"],"nomi":["a","b"]}`, una riga per elemento; `quantificatori` e `funzione` vogliono `x` e `y` al posto di `nomi`;
- `ricorrenze`: `{"vista":"figure","figura":"dispari","n":5}`, oppure `triangolari`; `{"vista":"lineare","p":1,"q":1,"inizio":[0,1],"quanti":12}` per $a_n=p\,a_{n-1}+q\,a_{n-2}$;
- `contare`: `{"vista":"tartaglia","n":6,"k":2}`, con `"modulo":2` per colorare i resti; `{"vista":"insiemi","n":100,"divisori":[2,3,5]}` oppure `"quanti"` con sette numeri (A, B, C, AB, AC, BC, ABC) e tre `nomi`;
- `orologio`: `{"vista":"giri","n":12,"a":5,"operazione":"piu"}`, oppure `per`; `{"vista":"euclide","a":30,"b":21}`; `{"vista":"potenze","a":3,"n":7}`;
- `gruppi`: `{"vista":"simmetrie","lati":4,"mosse":["r","s"]}`; `{"vista":"tabella","struttura":"Z6+","scelto":2,"classi":true}`. Le strutture sono `Z6+` e `Z6.` (resti con somma o prodotto), `Z7*` (invertibili), `D4` (simmetrie), `F8+`, `F8.` e `F8*` (campo finito), con al più sedici elementi;
- `grafi`: `{"vista":"cammino","nodi":{"A":[0,50],"B":[100,50]},"archi":[["A","B",7]],"da":"A","a":"B"}`, con i posti fra 0 e 100. Gli altri strumenti sono `visita` (`modo`: `ampiezza` o `profondita`), `albero`, `colori` (`ordine`: `nome` o `grado`) e `tratto`. Ogni scelta con archi propri li elenca tutti.

I laboratori sui sistemi di calcolo seguono le stazioni di Logimachina, dal bit alla base di dati.

- `bit`: `{"vista":"interi","bit":"10110110","segno":true}`, con 4, 8 o 16 bit; `{"vista":"somma","a":"01100100","b":"00110010"}`; `{"vista":"virgola","formato":"mini","numero":0.1}`, con i formati `mini`, `mezza`, `singola` e `doppia` (oppure `"bit"` al posto di `"numero"`; `"fino"` è l'estremo della riga dei numeri); `{"vista":"testo","testo":"caffè","scelto":4}`;
- `porte`: `{"vista":"rete","rete":"sommatore","valori":[1,0,1],"ritardi":true}`, con le reti `scelta`, `mezzo`, `sommatore`, `decodificatore`, `nand`, `ricorda` e `chiavistello`; `{"vista":"onda","rete":"scorrimento","segnali":{"d":"101100"}}` oppure `contatore`, un carattere per colpo d'orologio;
- `processore`: `{"codice":["mov rax, rdi","add rax, 1"],"registri":{"rdi":4}}`, un'istruzione per voce; `.data` e `.text` dividono i dati dal programma;
- `cache`: `{"vista":"griglia","lato":16,"byte":4,"ordine":"righe","blocco":16,"blocchi":8}`, con gli ordini `righe`, `colonne` e `quadretti` (`quadretto` è il lato); `{"vista":"accessi","indirizzi":[0,4,64],"blocco":16,"insiemi":4,"vie":1,"bit":8}`;
- `sistema`: `{"vista":"turni","processi":[["A",0,8],["B",1,4]],"politica":"giro","quanto":2}`, con nome, arrivo e durata, e le politiche `arrivo`, `breve`, `resto` e `giro`; `{"vista":"traduzione","tabella":[5,2,null,7],"scarto":4,"indirizzo":27,"quadri":8}`; `{"vista":"pagine","richieste":[1,2,3,1],"quadri":3,"regola":"lru"}`, oppure `fifo`, `orologio`, `ottima`;
- `rete`: `{"vista":"buste","byte":5000,"massimo":1500}`; `{"vista":"strada","ip":"10.1.37.5","tabella":[["10.1.0.0/16","laboratori"]]}`; `{"vista":"finestra","pacchetti":8,"finestra":4,"ritardo":3,"perde":[2],"modo":"singolo"}`, oppure `indietro`; `{"vista":"canale","partenze":[2,20],"capienza":30,"giri":60}`;
- `tabelle`: `{"vista":"interroga","base":{"stelle":{"colonne":["id","nome"],"righe":[[1,"Sirio"]]}},"sql":"SELECT nome FROM stelle"}`; `{"vista":"dipendenze","colonne":["A","B"],"dipendenze":["A -> B"],"partenza":["A"]}`, dove una fila di maiuscole vale una colonna per lettera; `{"vista":"albero","chiavi":[3,8,12],"massimo":3,"cerca":8}`; `{"vista":"storia","storia":"r1(x) w2(x)","dati":{"x":100},"quote":{"1":{"x":50},"2":{"x":-30}}}`.

I laboratori sugli algoritmi hanno più strumenti, tranne il primo.

- `programma`: `{"codice":["s = 0","for x in [4, 7]:","    s = s + x"],"visite":true}`, una riga per voce; `"invariante":{"riga":4,"testo":"s == i * (i - 1) // 2"}` controlla una proprietà ogni volta che si arriva a quella riga. Il piccolo Python conosce interi, numeri con la virgola, testi, liste, tuple, dizionari, funzioni, cicli, `assert` e i comandi più comuni; restano fuori classi, eccezioni, `import`, f-string e argomenti con il nome;
- `strutture`: `{"vista":"hash","chiavi":["rosa","mare"],"posti":8,"modo":"liste"}`, oppure `vicini`; `{"vista":"albero","chiavi":[50,30,70],"pari":true,"cerca":70}`; `{"vista":"mucchio","mosse":[9,5,"togli"],"passo":2}`; `{"vista":"gruppi","nomi":"ABCD","legami":["AB","CD"],"basso":true,"accorcia":false}`;
- `ordina`: `{"vista":"passi","algoritmo":"inserimento","dati":[5,2,4,1]}`, con gli algoritmi `selezione`, `inserimento`, `fusione`, `rapido`, `mucchio` e `conteggio` e, per il rapido, `perno` fra `primo`, `mezzo` e `caso`; `{"vista":"gara","quanti":256,"disposizione":"ordinata","perno":"primo"}`, con le disposizioni `caso`, `ordinata`, `quasi`, `rovesciata` e `ripetuta`; `{"vista":"decisioni","valori":[20,10,30]}`;
- `crescita`: `{"vista":"curve","curve":["nlogn","quadrato"],"n":64,"logaritmi":false}`, scegliendo fra `log`, `radice`, `lineare`, `nlogn`, `quadrato`, `cubo` ed `esponenziale`; `{"vista":"livelli","a":2,"b":2,"p":1,"n":64}` per $T(n)=a\,T(n/b)+n^p$; `{"vista":"lista","quanti":65,"crescita":"doppio"}`, oppure quanti posti si aggiungono;
- `progetto`: `{"vista":"intervalli","impegni":[["A",0,9],["B",1,4]],"regola":"fine"}`, oppure `inizio` e `durata`; `{"vista":"tabella","problema":"parole","a":"gatto","b":"gelato"}` e `{"vista":"tabella","problema":"zaino","oggetti":[["tenda",4,10]],"capienza":8}`; `{"vista":"cammini","nodi":{"A":[0,50],"B":[100,50]},"archi":[["A","B",-3]],"da":"A"}`; `flusso` con le capienze al posto dei pesi e `"a"` per l'arrivo; `{"vista":"giro","citta":[[65,75],[40,30],[10,15],[5,80]],"metodo":"vicino"}`, oppure `albero`.

I laboratori di informatica teorica accettano testi scritti a mano: grammatiche, macchine, formule, termini, programmi.

- `turing`: `{"macchina":"incremento","parola":"1011","scelte":["incremento","somma"]}`, con le macchine `incremento`, `palindromi`, `uguali`, `somma`, `castoro2`, `castoro3` e `castoro4`; `"storia":true` disegna il nastro a ogni passo. Una macchina scritta lì: `{"regole":["A _ : 1 > B","B 1 : 1 = fine"],"parola":"1"}`, con `>` a destra, `<` a sinistra, `=` ferma, `_` per la casella vuota; uno stato senza regole la ferma, e se si chiama `no` rifiuta;
- `grammatiche`: `{"vista":"deriva","regole":["S -> ( S ) S | ε"],"meta":"(())()"}`; `{"vista":"alberi","regole":["E -> E + E | 1"],"parola":"1+1+1","valori":true}`; `analizza` vuole una grammatica in cui basta un simbolo in avanti; `triangolo` vuole regole con due variabili o un terminale solo, e parole di al più nove simboli;
- `limiti`: `{"vista":"diagonale","righe":["10","01"],"accesa":"si ferma","spenta":"gira","nome":"P"}`; `{"vista":"tessere","tessere":[["a","ab"],["b","ca"]]}`; `{"vista":"attesa","quante":100,"tempo":20}`; `{"vista":"cellule","regola":110,"partenza":"una"}`, oppure `caso`;
- `certificati`: `{"vista":"somma","numeri":[14,23,31],"totale":54}`; `{"vista":"insiemi","nodi":{"A":[50,6],"B":[90,34]},"archi":["AB"],"domanda":"indipendente"}`, oppure `copertura` e `cricca`; `{"vista":"riduzione","clausole":[["x","y","z"],["!x","!y","z"]]}`; `{"vista":"soglia","variabili":20,"prove":40,"rapporto":4.3}`, con da 8 a 30 variabili;
- `classi`: `{"vista":"gioco","formula":"(x | y) & (!x | z)","ordine":[["E","x"],["A","y"],["E","z"]]}`, dove `E` vuole la formula vera e `A` falsa; `{"vista":"testimoni","n":91}`, dispari fra 9 e 341; `{"vista":"mappa","classe":"NP"}`; `{"vista":"cammini","tipo":"qubit","mosse":["H","Z","H"]}`, oppure `moneta` con `lancia` e `gira`;
- `lambda`: `{"vista":"riduci","termine":"PIU 2 1","strategia":"fuori"}`, oppure `dentro` e `valore`; `{"vista":"tipi","termine":"\\f x. f (f x)"}`; `{"vista":"prove","codice":["x = x + 1"],"fine":"x > 3","inizio":"x > 2","proprieta":null}`, con `proprieta` per ciò che un ciclo conserva.

I laboratori di ingegneria del software eseguono il piccolo Python del laboratorio `programma`, una riga per voce.

- `oggetti`: `{"vista":"promessa","classe":"Conto","campi":{"a":2,"b":5},"promessa":"a <= b","metodi":{"sali":["a = a + 1"]}}`, con due campi e valori fra 0 e 8; `{"vista":"risposta","classi":[{"nome":"Figura","padre":null,"metodi":{"descrivi":["area"],"area":[]}}],"oggetto":"Figura","metodo":"descrivi"}`, dove `super.area` prosegue dalla classe sopra; `{"vista":"catena","valori":[3,8,5],"stadi":[{"fa":"filtra","con":"x > 4"},{"fa":"trasforma","con":"x * x"},{"fa":"prendi","con":1}],"pigra":false}`; `{"vista":"cresce","partenza":[2,3],"stile":"classi"}`, oppure `funzioni`;
- `fili`: `{"vista":"intrecci","comuni":{"x":0},"fili":[["a = x","x = a + 1"],["prendi L","x = 5","lascia L"]],"mai":"x > 5"}`, due o tre fili; `{"vista":"stallo","fili":[["prendi A","lascia A"],["prendi A","lascia A"]]}`, sole serrature; `{"vista":"coda","produce":[1,2,1],"consuma":[2,1,1],"posti":1}`; `{"vista":"lavori","mani":2,"lavori":{"A":{"dura":2,"a":[0,0]},"B":{"dura":1,"dopo":["A"],"a":[1,0]}}}`, dove `a` è il posto nel disegno;
- `compilatore`: `{"vista":"fasi","codice":"y = a * 2 + b","noti":["a","b"]}`; `{"vista":"pila","codice":["y = a + b"],"valori":{"a":1,"b":2}}`; `{"vista":"passate","codice":["y = x * 1"],"valori":{"x":3},"escono":["y"]}` e `{"vista":"registri","codice":["c = a + b"],"escono":["c"],"registri":3}`, sole assegnazioni;
- `cantiere`: `{"vista":"copertura","codice":["def f(a):","    return a"],"prove":["1"],"accese":1}`; `{"vista":"riduci","codice":["def f(v):","    return v"],"proprieta":"esito == sorted(v)","seme":1}`, dove `esito` è ciò che la funzione restituisce; `{"vista":"unione","base":["x"],"a":["y"],"b":["x"]}`; `{"vista":"dipendenze","moduli":{"A":[20,10],"B":[80,90]},"usa":{"A":["B"],"B":[]}}`, con i posti in centesimi del disegno.

In ognuno `"scelte"` elenca più esempi fra cui passare, ciascuno con il suo `nome`: il laboratorio parte dal primo. Un nome diverso nelle due lingue si scrive `"nome":"⟦conca¦bowl⟧"`. Una voce che compare in almeno una scelta vale soltanto lì; le altre valgono per tutte. La pagina di un laboratorio mostra tutti gli strumenti con gli esempi delle lezioni indicate alla voce `banco` di `indice.js`; quando una lezione apre lo stesso laboratorio due volte, la terza parola della voce dice quale strumento prendere. `tests/frontiera/aiuti-analisi.mjs`, `tests/frontiera/aiuti-discreta.mjs`, `tests/frontiera/aiuti-sistemi.mjs`, `tests/frontiera/aiuti-algoritmi.mjs`, `tests/frontiera/aiuti-teorica.mjs` e `tests/frontiera/aiuti-software.mjs` hanno una regola per laboratorio, applicata a ogni configurazione.

Per aggiungerne uno servono il modulo, la voce nell'indice, i testi inglesi e i controlli nel browser, con gli attrezzi di `tools/collaudo/frontiera_parti/banco.py`. Un disegno con cursori, scelte e una frase sotto nasce da `quadro.js`; `piano.js` e `spazio.js` disegnano in due e in tre dimensioni.

## Quantumbra: l'impostazione di Mermin

Le stazioni di Quantumbra seguono il cammino di N. David Mermin, *Quantum Computer Science: An Introduction* (Cambridge University Press, 2007). Il testo è un riferimento da citare: spiegazioni, esempi, figure ed esercizi delle lezioni sono originali.

- **Il cammino.** Si comincia dai bit classici scritti come vettori e dalle operazioni reversibili che li trasformano; il qubit arriva allargando gli stati e le operazioni permesse. La misura è una porta con una regola, quella di Born, e il circuito è il linguaggio comune. Seguono gli algoritmi, dal più semplice: Deutsch, Bernstein-Vazirani, Simon, la ricerca del periodo con RSA, Grover. Poi la correzione degli errori e i protocolli con pochi qubit: distribuzione delle chiavi, codifica densa, teletrasporto, stati GHZ. La fisica dei dispositivi resta in stazioni proprie, dopo il modello.
- **L'ordine dei qubit.** In un ket di $n$ qubit la cifra più a sinistra è la più significativa e sta sul filo in alto. I qubit si numerano da destra, a partire da zero: $|x_{n-1}\dots x_1x_0\rangle$, così $|19\rangle_6=|010011\rangle$ e il qubit $j$ pesa $2^j$. $U_k$ agisce sul qubit $k$ e ha $k$ fattori identità alla sua destra; $C_{ij}$ ha il controllo in $i$ e il bersaglio in $j$. È anche l'ordine delle cifre nei risultati di Qiskit, che disegna però il qubit 0 in alto.
- **Il laboratorio.** Il laboratorio dei circuiti disegna già in alto la cifra più a sinistra, ma numera i fili dall'alto. Numeri dei fili, avvertenza su Qiskit e quattro lezioni di «Qubit e sfera di Bloch» passano insieme alla numerazione da destra all'inizio delle lezioni quantistiche, prima di scriverne altre.
- **Prerequisiti.** Prodotto hermitiano, matrici unitarie e prodotto tensoriale stanno nella stazione «Spazi complessi e prodotto tensoriale» di Numerantia; la sua quarta lezione introduce già i bit come vettori e la numerazione da destra. Le lezioni quantistiche vi rimandano senza ripeterli.
