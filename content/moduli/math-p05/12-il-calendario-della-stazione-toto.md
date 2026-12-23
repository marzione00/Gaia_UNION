---
id: m12
titolo: Il calendario della stazione Toto
sottotitolo: Dati di otto anni di misure della durata dell'anno in giorni locali, raccolti dalla stazione meteorologica; la media e la sua incertezza, la frazione continua della parte frazionaria ottenuta con l'algoritmo di Euclide, i convergenti come regole per gli anni corti e la scelta della regola che i dati sostengono davvero
tipo: dati
livello: applica
minuti: 45
luogo: sito:stazione
concetti: frazioni continue e convergenti; divisione euclidea e algoritmo di Euclide
fonti: Matematica di base, dispensa del corso, argomento avanzato P05 «Radici, campi e nuovi sistemi numerici», paragrafo «Una frazione che contiene la propria coda»; le misure della stazione sono di fantasia, coerenti con la durata dell'anno e del giorno del pianeta
---
## Quanti giorni in un anno {#anno}

La stazione meteorologica Toto è automatica, e i tecnici della colonia {{colonia}} la visitano una volta al mese. Oltre alla temperatura media al suolo, 7 gradi, e alla pressione, 0,71 bar, registra ogni giorno l'altezza della stella a mezzogiorno. Vittorino Sgarbossa, che cura la stazione, usa quei dati per un problema che la colonia rimanda da anni: un calendario locale. Le serre seguono le stagioni del pianeta, e i coltivatori vorrebbero sapere, con anni di anticipo, in quale giorno del calendario cadrà ogni equinozio.

Il giorno del pianeta dura circa 21,5 ore e l'anno circa 423 giorni terrestri, quindi un anno contiene poco meno di 472 giorni locali. Il calendario deve avere un numero intero di giorni in ogni anno, e come sulla Terra serve una regola che alterni anni di lunghezza diversa. Per sceglierla bisogna conoscere la parte frazionaria della durata dell'anno, e sapere con quale precisione la si conosce.

## Le misure {#misure}

Dalla curva annuale dell'altezza della stella a mezzogiorno Vittorino ricava, per ciascuno degli ultimi otto anni, l'istante dell'equinozio di primavera, con un'incertezza di qualche decina di minuti. La differenza fra due equinozi successivi è la durata dell'anno. Ecco le durate misurate, in giorni locali.

| anno | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| durata (giorni locali) | 471,906 | 471,884 | 471,899 | 471,891 | 471,902 | 471,887 | 471,896 | 471,895 |

I valori oscillano di circa un centesimo di giorno, cioè di un quarto d'ora, attorno a un valore centrale. La classe di Ermelinda Saporiti, invitata alla stazione, controlla prima di tutto che le durate siano coerenti con i dati del pianeta: 471,9 giorni di 21,51 ore fanno circa 422,9 giorni terrestri, in accordo con la durata nota dell'anno.

## La media e la sua incertezza {#incertezza}

La media delle otto durate è 471,895 giorni. Gli scarti dalla media vanno da $-0{,}011$ a $+0{,}011$, e la deviazione standard, calcolata con il divisore 7, è circa 0,0074 giorni. Per la media l'incertezza è più piccola, perché gli errori delle singole misure si compensano in parte: l'errore standard della media è la deviazione standard divisa per la radice del numero di misure, $0{,}0074/\sqrt8\approx0{,}0026$ giorni. Con un margine di due errori standard, la durata vera dell'anno sta con buona probabilità fra 471,890 e 471,900 giorni.

Kesiro osserva che la media ha tre cifre decimali, ma che soltanto le prime due sono sicure. Vittorino conferma: la terza cifra è indicativa, e qualunque regola di calendario che dipenda dalla quarta cifra si appoggerebbe sul rumore delle misure.

## Una frazione continua dai dati {#frazione}

La parte frazionaria della media è $0{,}895=179/200$. Per trovare le frazioni semplici che la approssimano, Ermelinda applica l'algoritmo di Euclide al numeratore e al denominatore:
$$200=1\cdot179+21,\quad 179=8\cdot21+11,\quad 21=1\cdot11+10,\quad 11=1\cdot10+1,\quad 10=10\cdot1.$$
I quozienti successivi, 1, 8, 1, 1 e 10, sono i termini della frazione continua
$$0{,}895=\cfrac{1}{1+\cfrac{1}{8+\cfrac{1}{1+\cfrac{1}{1+\cfrac{1}{10}}}}}.$$
Ogni divisione dell'algoritmo di Euclide stacca un termine: il quoziente è la parte intera, e il resto diventa il denominatore del passo successivo. Fermandosi a livelli sempre più profondi si ottengono i convergenti
$$\frac11,\qquad \frac89\approx0{,}889,\qquad \frac9{10}=0{,}900,\qquad \frac{17}{19}\approx0{,}8947,\qquad \frac{179}{200}=0{,}895.$$
Come per la radice di due, i convergenti si alternano sopra e sotto il valore, e si avvicinano sempre di più.

## Quali regole i dati sostengono {#regole}

Ogni convergente è una regola di calendario. La frazione $p/q$ significa: in un ciclo di $q$ anni, $p$ anni hanno 472 giorni e gli altri $q-p$ ne hanno 471, con una durata media di $471+p/q$ giorni. La classe esamina le regole una per una.

Con $1/1$ tutti gli anni hanno 472 giorni, e il calendario resta indietro rispetto alle stagioni di circa un decimo di giorno all'anno: dopo dieci anni l'equinozio cade un giorno prima del previsto. Con $8/9$ la media è 471,889, sotto l'intervallo plausibile. Con $9/10$, un anno corto ogni dieci, la media è 471,900, proprio sul bordo superiore dell'intervallo. Con $17/19$, due anni corti ogni diciannove, la media è 471,8947, al centro dell'intervallo, a meno di tre decimillesimi di giorno dalla media misurata. Con $179/200$ la regola riproduce esattamente la media, e richiede un ciclo di duecento anni con ventuno anni corti.

Vittorino fa notare che l'ultima regola è un'illusione di precisione. La sua differenza da $17/19$ è di circa tre decimillesimi di giorno all'anno, dieci volte meno dell'errore standard della media. Le misure non sanno distinguere fra le due regole, e la più semplice è preferibile. Fra le frazioni con denominatore piccolo, $17/19$ è la prima che cade dentro l'intervallo plausibile, ed è anche un convergente: i convergenti sono, ciascuno, la frazione più vicina al valore fra tutte quelle con denominatore non più grande.

Kesiro chiede quanto rapidamente la regola di diciannove anni si allontanerà dalle stagioni vere. Se la durata vera fosse esattamente la media misurata, lo scarto di circa 0,00026 giorni all'anno accumulerebbe un giorno in poco meno di quattromila anni. Se la durata vera fosse al bordo dell'intervallo, lo scarto sarebbe di circa 0,005 giorni all'anno, e un giorno si accumulerebbe in circa duecento anni. Vittorino conclude che la regola si potrà correggere fra qualche generazione, quando altri anni di misure avranno ristretto l'intervallo.

## Un confronto con la Terra {#terra}

Ermelinda ricorda la storia del calendario terrestre. L'anno delle stagioni dura circa 365,2422 giorni. Il calendario giuliano usava un anno bisestile ogni quattro, con una media di 365,25 giorni, che accumula un giorno di ritardo in circa 128 anni. Il calendario gregoriano toglie tre anni bisestili ogni quattrocento anni, con una media di $365+97/400=365{,}2425$ giorni, e accumula un giorno in circa tremila anni. Entrambe le regole sono frazioni semplici vicine alla parte frazionaria della durata dell'anno, scelte anche per essere facili da ricordare: quattrocento anni sono un multiplo comodo nel calendario dei secoli. La colonia ha un vantaggio sulla Terra di allora: può scegliere la regola guardando i convergenti, e sapendo con quale incertezza misura l'anno.

## Che cosa resta {#bilancio}

L'algoritmo di Euclide, applicato alla parte frazionaria di una misura, produce la sua frazione continua, e i convergenti diventano regole di calendario sempre più accurate. L'incertezza della misura decide fino a quale convergente ha senso spingersi: le regole che distinguono valori più vicini dell'errore standard seguono il rumore. Per l'anno del pianeta i dati sostengono la regola di due anni corti ogni diciannove.

## Domande di controllo {#controllo}

::: esercizio La media e l'errore standard [base]
Con le otto durate della tabella, verifica che la somma degli scarti dalla media è zero e calcola l'errore standard partendo da una deviazione standard di 0,0074 giorni.
>>> soluzione
Gli scarti sono $0{,}011$; $-0{,}011$; $0{,}004$; $-0{,}004$; $0{,}007$; $-0{,}008$; $0{,}001$; $0$, con somma zero. L'errore standard è $0{,}0074/\sqrt8\approx0{,}0026$ giorni.
:::

::: esercizio Una frazione continua con Euclide [medio]
Calcola con l'algoritmo di Euclide la frazione continua di $0{,}2422=1211/5000$ e i suoi primi convergenti. Quali corrispondono ai calendari giuliano e gregoriano?
>>> soluzione
$5000=4\cdot1211+156$, $1211=7\cdot156+119$, $156=1\cdot119+37$, $119=3\cdot37+8$, e così via: i termini cominciano con 4, 7, 1, 3. I convergenti sono $1/4$, $7/29$, $8/33$, $31/128$. Il primo è la regola giuliana; la regola gregoriana $97/400$ è una frazione vicina, scelta per la sua comodità, che non compare fra i convergenti.
:::

::: esercizio Una regola con nove anni [medio]
Con la regola $8/9$, quanto vale la durata media dell'anno? Di quanto si sposterebbe l'equinozio in un secolo locale, se la durata vera fosse 471,895 giorni?
>>> soluzione
La media è $471+8/9\approx471{,}8889$. Lo scarto è circa $0{,}0061$ giorni all'anno, e in cento anni l'equinozio si sposta di circa 0,6 giorni.
:::
