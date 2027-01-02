---
unit: combinatoria-1
titolo: Principi del conteggio
sottotitolo: Quante targhe, quanti percorsi, quante strette di mano: arrivare al numero senza scrivere l'elenco
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Numero di targhe disponibili
Una targa italiana ha due lettere, tre cifre e altre due lettere. Le lettere permesse sono $22$, perché I, O, Q, U sono escluse. In Italia circolano circa $40$ milioni di automobili. Quante targhe si possono fare?
:::

Scriverle tutte è fuori discussione. Si ragiona su **come se ne costruisce una**: quattro volte si sceglie una lettera fra $22$, tre volte una cifra fra $10$. Il totale è $22^4\cdot10^3=234\,256\,000$, circa sei volte le auto in circolazione. Lo stesso modo di pensare serve a sapere quanto resiste una password, quante prove richiede un esperimento, quanto è probabile una mano di carte. Contare bene è il primo passo della probabilità e dell'analisi di ogni algoritmo.

## L'idea in parole {#idea}

::: idea Costruire un oggetto alla volta
Per contare gli oggetti di un certo tipo si descrive un modo per costruirne uno, a scelte successive. Se il numero di possibilità di ogni scelta è sempre lo stesso, qualunque cosa si sia scelto prima, i numeri si **moltiplicano**. Se ci sono strade alternative che portano a oggetti diversi, si **sommano**. Se ogni oggetto viene costruito più volte, si **divide**.
:::

È come seguire i rami di un albero. Dalla radice partono tanti rami quante sono le prime scelte, da ciascuno tanti quante le seconde, e gli oggetti sono le foglie. Nessuno conta le foglie a una a una, se ogni ramo si divide allo stesso modo.

L'analogia ha due limiti.

- Su un albero vero due foglie sono sempre diverse. Qui due foglie possono rappresentare lo stesso oggetto: scegliere Ada e poi Bo, oppure Bo e poi Ada, dà la stessa coppia.
- Un albero irregolare va contato ramo per ramo. La moltiplicazione vale quando il numero di scelte resta costante a ogni livello.

## L'esperimento guidato {#esperimento}

::: previsione Coppie non ordinate
Dieci persone si salutano, e ognuna stringe la mano a tutte le altre. Quante strette di mano in tutto?
( ) $90$
(x) $45$
( ) $100$
( ) $20$
>>> esito
Ognuno stringe nove mani: $10\cdot9=90$. Ogni stretta però è stata contata due volte, una per ciascuno dei due. Si divide: $45$. Contare troppo, in modo controllato, e poi correggere è spesso la via più breve.
:::

::: laboratorio contare
{"vista":"tartaglia","n":6,"k":2,"scelte":[{"nome":"sei passi","n":6,"k":2},{"nome":"pochi passi","n":3,"k":1},{"nome":"in fondo","n":9,"k":4}]}
---
Si parte dalla cima e a ogni passo si scende in una delle due caselle sotto. Ogni numero dice in quanti modi si arriva lì. Tocca una casella e guarda le due caselle sopra. Perché il numero è la loro somma? Quanti percorsi arrivano, in tutto, alla riga $6$?
:::

In una casella si entra soltanto dalle due che la sovrastano, e i percorsi dei due tipi sono diversi: si sommano. Alla riga $6$ arrivano $64$ percorsi, $2^6$, perché ogni passo ha due possibilità. I due conti, quello per somma e quello per prodotto, si controllano a vicenda: $1+6+15+20+15+6+1=64$.

## Il formalismo {#formalismo}

::: legge Regole fondamentali del conteggio
- **Prodotto.** Se una costruzione ha $k$ scelte successive, con $n_1,n_2,\dots,n_k$ possibilità, gli esiti sono $n_1n_2\cdots n_k$.
- **Somma.** Se gli oggetti si dividono in gruppi disgiunti, si sommano i gruppi.
- **Complementare.** Gli oggetti con una proprietà sono tutti meno quelli che ne sono privi.
- **Quoziente.** Se ogni oggetto è stato costruito esattamente $d$ volte, si divide per $d$.
:::

Ognuna traduce un fatto sugli insiemi. Il prodotto è $|A\times B|=|A|\cdot|B|$, la somma è $|A\cup B|=|A|+|B|$ per insiemi disgiunti, il quoziente conta le classi di un'equivalenza che hanno tutte $d$ elementi.

::: lettura Da sei file a un gruppo
{"w":420,"h":224,"items":[{"t":"poly","pts":[[20,22],[100,22],[100,62],[20,62]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[60,49],"s":"A B C","c":"force","size":19,"parte":"f"},{"t":"poly","pts":[[112,22],[192,22],[192,62],[112,62]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[152,49],"s":"A C B","c":"force","size":19,"parte":"f"},{"t":"poly","pts":[[20,78],[100,78],[100,118],[20,118]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[60,105],"s":"B A C","c":"force","size":19,"parte":"f"},{"t":"poly","pts":[[112,78],[192,78],[192,118],[112,118]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[152,105],"s":"B C A","c":"force","size":19,"parte":"f"},{"t":"poly","pts":[[20,134],[100,134],[100,174],[20,174]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[60,161],"s":"C A B","c":"force","size":19,"parte":"f"},{"t":"poly","pts":[[112,134],[192,134],[192,174],[112,174]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[152,161],"s":"C B A","c":"force","size":19,"parte":"f"},{"t":"arrow","p":[204,98,276,98],"c":"force3","w":3,"parte":"d"},{"t":"text","p":[240,82],"s":": 6","c":"force3","size":19,"parte":"d"},{"t":"poly","pts":[[390.0,98.0],[389.8,93.5],[389.2,89.0],[388.2,84.5],[386.9,80.2],[385.1,76.0],[383.0,72.0],[380.6,68.2],[377.8,64.6],[374.8,61.2],[371.4,58.2],[367.8,55.4],[364.0,53.0],[360.0,50.9],[355.8,49.1],[351.5,47.8],[347.0,46.8],[342.5,46.2],[338.0,46.0],[333.5,46.2],[329.0,46.8],[324.5,47.8],[320.2,49.1],[316.0,50.9],[312.0,53.0],[308.2,55.4],[304.6,58.2],[301.2,61.2],[298.2,64.6],[295.4,68.2],[293.0,72.0],[290.9,76.0],[289.1,80.2],[287.8,84.5],[286.8,89.0],[286.2,93.5],[286.0,98.0],[286.2,102.5],[286.8,107.0],[287.8,111.5],[289.1,115.8],[290.9,120.0],[293.0,124.0],[295.4,127.8],[298.2,131.4],[301.2,134.8],[304.6,137.8],[308.2,140.6],[312.0,143.0],[316.0,145.1],[320.2,146.9],[324.5,148.2],[329.0,149.2],[333.5,149.8],[338.0,150.0],[342.5,149.8],[347.0,149.2],[351.5,148.2],[355.8,146.9],[360.0,145.1],[364.0,143.0],[367.8,140.6],[371.4,137.8],[374.8,134.8],[377.8,131.4],[380.6,127.8],[383.0,124.0],[385.1,120.0],[386.9,115.8],[388.2,111.5],[389.2,107.0],[389.8,102.5],[390.0,98.0]],"close":true,"c":"force2","w":3,"parte":"g"},{"t":"text","p":[338,80],"s":"A","c":"force2","size":19,"parte":"g"},{"t":"text","p":[316,118],"s":"B","c":"force2","size":19,"parte":"g"},{"t":"text","p":[360,118],"s":"C","c":"force2","size":19,"parte":"g"},{"t":"text","p":[106,212],"s":"sei file","c":"force","size":15,"parte":"f"},{"t":"text","p":[338,212],"s":"un gruppo solo","c":"force2","size":15,"parte":"g"}]}
---
$$\parte{g}{\text{gruppi}}=\frac{\parte{f}{5\cdot4\cdot3}}{\parte{d}{3\cdot2\cdot1}}=\frac{60}6=10$$

[f] $5\cdot4\cdot3$ : le file di tre persone scelte fra cinque, con un primo, un secondo e un terzo
[d] $3\cdot2\cdot1$ : in quanti modi si possono riordinare le stesse tre persone
[g] $10$ : i gruppi, dove l'ordine è indifferente
:::

La domanda decisiva è sempre la stessa: **due costruzioni diverse danno oggetti diversi?** Se sì, il prodotto basta. Se no, bisogna sapere quante costruzioni portano allo stesso oggetto, e se quel numero è uguale per tutti.

| Che cosa si conta | Come si costruisce | Quanti |
|---|---|---|
| PIN di $5$ cifre | cinque scelte libere | $10^5$ |
| PIN di $5$ cifre tutte diverse | ogni cifra toglie una possibilità alla seguente | $10\cdot9\cdot8\cdot7\cdot6=30\,240$ |
| PIN di $5$ cifre con almeno una ripetizione | tutti meno i precedenti | $69\,760$ |
| partite di un girone fra $8$ squadre | $8\cdot7$ coppie ordinate, ogni partita due volte | $28$ |
| diagonali di un poligono di $n$ lati | $n(n-3)$ estremi ordinati, ognuna due volte | $\tfrac{n(n-3)}2$ |

La terza riga mostra il valore del complementare. «Almeno una» costringerebbe a distinguere una ripetizione, due, tre, e i casi si intrecciano. Il contrario, «nessuna», è un caso solo.

::: approfondimento Meccanica statistica di Boltzmann
Nella seconda metà dell'Ottocento Ludwig Boltzmann ebbe un'idea audace: l'entropia di un gas è, a meno di una costante, il logaritmo del numero di disposizioni microscopiche compatibili con ciò che si osserva. Mettiamo $100$ molecole in una scatola divisa a metà. Le disposizioni sono $2^{100}$, una scelta fra destra e sinistra per ciascuna. Quella con tutte a sinistra è una sola; quelle con $50$ da ogni parte sono circa $10^{29}$. Il gas si distribuisce in modo uniforme senza che alcuna forza lo spinga: le disposizioni equilibrate sono immensamente più numerose. Con un numero di molecole realistico, un $1$ seguito da ventitré zeri, la differenza diventa certezza. Il secondo principio della termodinamica, visto così, è un teorema sul contare.
:::

## Le dimostrazioni {#dimostrazione}

**La regola del prodotto.** Per induzione sul numero $k$ di scelte. Con $k=1$ è ovvia. Supponiamo che le prime $k$ scelte diano $N=n_1\cdots n_k$ esiti. Gli esiti con $k+1$ scelte si dividono secondo ciò che è accaduto prima: $N$ gruppi disgiunti, ciascuno con $n_{k+1}$ elementi. Per la regola della somma sono $N\cdot n_{k+1}$. $\square$

**La regola del quoziente.** Le costruzioni si dividono in classi, una per oggetto, e ogni classe ne ha $d$. Se gli oggetti sono $m$, le costruzioni sono $m\cdot d$. Quindi $m$ è il numero delle costruzioni diviso $d$. $\square$

Dalla dimostrazione si vede dove sta l'ipotesi: ogni classe deve avere **la stessa** grandezza. Se alcune ne hanno meno, dividere dà un numero sbagliato, a volte perfino con la virgola, che è un utile campanello d'allarme.

## Esempi svolti {#esempi}

::: esempio Percorsi su un reticolo
Per andare a scuola si percorrono $4$ isolati verso est e $3$ verso nord, senza mai tornare indietro. Quanti percorsi?

**La costruzione.** Un percorso è una parola di $7$ lettere con quattro E e tre N. Basta dire in quali posti stanno le N.

**Scegliere i posti.** Tre posti in fila su sette: $7\cdot6\cdot5=210$. L'ordine in cui li si sceglie è indifferente, e ogni scelta esce $3\cdot2\cdot1=6$ volte.

**Il risultato.** $210:6=35$, la casella $k=3$ della riga $7$ del triangolo.
:::

::: esempio Anagrammi con lettere ripetute
Quante parole, anche senza senso, si ottengono riordinando le lettere di MATEMATICA?

**Come se fossero diverse.** Dieci lettere: $10\cdot9\cdots1=3\,628\,800$ file.

**Le ripetizioni.** Scambiare fra loro le due M, le tre A o le due T lascia la parola com'è: ogni parola esce $2\cdot6\cdot2=24$ volte.

**Il risultato.** $3\,628\,800:24=151\,200$.
:::

::: esempio Collane e lemma di Burnside
Si infilano $3$ perle, ciascuna bianca o nera, in un anello che può ruotare. Quante collane diverse?

**Il conto affrettato.** Le file sono $2^3=8$, le rotazioni $3$: $\tfrac83$ è impossibile.

**Che cosa non torna.** La collana tutta bianca nasce da una fila sola. Le classi hanno grandezze diverse.

**Il conto giusto.** Per casi: nessuna nera, una, due, tre. Quattro collane. Tolte le due di un colore solo restano $6$ file, e $6:3=2$ conferma le altre.
:::

Il programma elenca tutto, quando si può, e confronta con le regole.

```python Elencare per controllare
from itertools import permutations, product

strette = {frozenset(c) for c in product(range(10), repeat=2) if c[0] != c[1]}
print("strette di mano:", len(strette), 10 * 9 // 2)

pin = list(product("0123456789", repeat=4))
ripetono = [p for p in pin if len(set(p)) < 4]
print("PIN:", len(pin), "con ripetizioni:", len(ripetono), 10**4 - 10 * 9 * 8 * 7)

percorsi = {"".join(p) for p in permutations("EEEENNN")}
print("percorsi:", len(percorsi), 7 * 6 * 5 // (3 * 2 * 1))

collane = {min(p[i:] + p[:i] for i in range(3)) for p in product("BN", repeat=3)}
print("collane:", len(collane))
>>> uscita
strette di mano: 45 45
PIN: 10000 con ripetizioni: 4960 4960
percorsi: 35 35
collane: 4
```

Per le collane il programma sceglie un rappresentante per ogni classe, la rotazione che viene prima in ordine alfabetico. È il modo più sicuro di contare oggetti «a meno di» qualcosa, finché l'elenco è corto.

## Gli errori tipici {#errori}

::: errore Prodotto di scelte dipendenti
«Un numero pari di tre cifre diverse: $5$ scelte per l'ultima, $9$ per la prima, $8$ per la seconda.» Se l'ultima è $0$ la prima ha $9$ scelte, altrimenti ne ha $8$. Si separano i due casi: $1\cdot9\cdot8+4\cdot8\cdot8=328$.
:::

::: errore Conteggio di «almeno uno» con un elemento fissato
Parole di $3$ lettere, da un alfabeto di $26$, con almeno una A: scegliere il posto della A e riempire gli altri dà $3\cdot26^2=2028$, e conta AAB due volte. Il complementare dà $26^3-25^3=1951$.
:::

::: errore Quoziente con classi di dimensione diversa
La regola del quoziente chiede classi tutte uguali. Quando qualche oggetto ha una simmetria, come la collana di un colore solo, i casi speciali si contano a parte.
:::

## Esercizi {#esercizi}

::: esercizio Regola del prodotto e regola della somma [base]
Un menu ha $4$ primi, $5$ secondi e $3$ dolci. Quanti pasti completi? Quanti pasti con un piatto solo? Quanti con primo e secondo, e il dolce facoltativo?
>>> soluzione
**Completi.** $4\cdot5\cdot3=60$.
---
**Un piatto solo.** $4+5+3=12$.
---
**Dolce facoltativo.** «Niente dolce» è una quarta possibilità: $4\cdot5\cdot4=80$.
:::

::: esercizio Numero di password brevi [base]
Quante password di $4$ caratteri si formano con le $26$ lettere minuscole e le $10$ cifre? E quante contengono almeno una cifra?
>>> soluzione
**Tutte.** $36^4=1\,679\,616$.
---
**Senza cifre.** $26^4=456\,976$.
---
**Almeno una.** La differenza, $1\,222\,640$.
:::

::: esercizio Rettangoli in una scacchiera [medio]
Quanti rettangoli, quadrati compresi, si vedono in una scacchiera $8\times8$?
>>> soluzione
**La costruzione.** Un rettangolo è dato da due righe orizzontali e due verticali della griglia, scelte fra $9$ e $9$.
---
**Le coppie.** $\tfrac{9\cdot8}2=36$ per ciascun verso.
---
**Il prodotto.** $36^2=1296$. I quadrati sono molti meno: $1+4+9+\dots+64=204$.
:::

::: esercizio Disposizioni attorno a un tavolo [medio]
In quanti modi $6$ persone si siedono a un tavolo rotondo, se contano soltanto i vicini di destra e di sinistra? E se anche la destra e la sinistra si possono scambiare?
>>> soluzione
**In fila.** $6!=720$.
---
**Le rotazioni.** Ogni disposizione al tavolo esce $6$ volte, e le persone sono tutte diverse, quindi le classi sono uguali: $120$.
---
**Anche lo specchio.** Si divide ancora per $2$: $60$. È il conto giusto anche per i braccialetti di sei perle diverse.
:::

::: esercizio Intersezioni delle diagonali di un poligono [avanzato]
In un poligono convesso con $n$ vertici, dove tre diagonali non passano mai per lo stesso punto interno, quanti sono i punti d'incontro fra diagonali? E quanti triangoli hanno i vertici fra quelli del poligono e **nessun** lato in comune con esso?
>>> soluzione
**Gli incontri.** Quattro vertici danno un quadrilatero, e le sue due diagonali un punto. Viceversa ogni punto d'incontro ha quattro estremi. I punti sono quanti i gruppi di $4$ vertici: $\tfrac{n(n-1)(n-2)(n-3)}{24}$.
---
**Tutti i triangoli.** $\tfrac{n(n-1)(n-2)}6$.
---
**Con lati in comune.** Due lati: $n$ triangoli, uno per vertice. Un lato solo: $n(n-4)$, un lato e un terzo vertice che eviti i suoi quattro vicini, estremi compresi.
---
**La differenza.** $\tfrac{n(n-1)(n-2)}6-n-n(n-4)=\tfrac{n(n-4)(n-5)}6$. Con $n=6$ fa $2$: i due triangoli equilateri dell'esagono.
:::

## Hai capito? {#domande}

::: domanda Scelta fra somma e prodotto
Da Roma a Milano ci sono $3$ treni e $5$ voli che vanno bene. Per l'andata e il ritorno, con mezzi scelti liberamente, le possibilità sono:
( ) $16$ | È la somma di due andate: le scelte successive si moltiplicano.
( ) $15$ | È treno per volo: obbliga a usare un mezzo per verso.
(x) $64$ | $(3+5)$ per l'andata, altrettante per il ritorno.
:::

::: domanda Condizione per la regola del quoziente
Tre medaglie uguali si assegnano a tre persone diverse scelte fra $10$. Si calcola $10\cdot9\cdot8$ e poi:
( ) Si lascia così. | Andrebbe bene con oro, argento e bronzo.
( ) Si divide per $3$. | I riordini di tre persone sono sei.
(x) Si divide per $6$. | Ogni terzetto è uscito $3\cdot2\cdot1$ volte: $120$.
:::

::: domanda Risultato non intero di un conteggio
Un conto per quoziente dà $\tfrac{25}2$. Che cosa significa?
( ) Che si arrotonda a $12$. | Un conteggio sbagliato resta sbagliato anche arrotondato.
(x) Che alcuni oggetti sono stati costruiti un numero diverso di volte. | Vanno separati i casi speciali.
( ) Che gli oggetti sono infiniti. | Il numero di costruzioni è finito.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Si descrive come costruire un oggetto: scelte successive si moltiplicano, casi disgiunti si sommano.
- «Almeno uno» si conta per differenza.
- Se ogni oggetto esce $d$ volte si divide per $d$, dopo aver controllato che sia così per tutti.
- Su casi piccoli si elenca, e il confronto scopre gli errori.
:::

**Prima di questa lezione**: [Insiemi e operazioni](unit:insiemi-e-relazioni-1).

**Dopo questa lezione**: [Disposizioni, combinazioni, coefficienti](unit:combinatoria-2).

**Per approfondire**: R. Graham, D. Knuth e O. Patashnik, *Matematica discreta*; M. Bóna, *A Walk Through Combinatorics*.
