---
unit: strutture-dati-1
titolo: Array, liste, pile e code
sottotitolo: Lo stesso contenuto, disposto in modi diversi, rende un'operazione istantanea e un'altra lentissima
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
---
## Il problema {#problema}

::: problema Inserimento in un testo lungo
Apri un romanzo di un milione di caratteri in un programma di scrittura e aggiungi una virgola a pagina uno. Se il testo è una fila di caselle, tutti i caratteri seguenti devono spostarsi di un posto: un milione di copie, a ogni tasto. Eppure la virgola compare subito. Dove tiene il testo quel programma?
:::

Un programma è fatto di operazioni e di dati, e il modo di disporre i dati decide quali operazioni saranno facili. Scegliere una **struttura dati** significa scegliere che cosa si vuole fare spesso.

## L'idea in parole {#idea}

::: idea Lo scaffale e la caccia al tesoro
Su uno scaffale numerato il libro $37$ si prende subito. Infilarne uno nuovo in terza posizione costringe a spingere avanti tutti gli altri. In una caccia al tesoro ogni biglietto dice dove si trova il prossimo: inserire una tappa vuol dire riscrivere un solo biglietto, e per arrivare alla tappa $37$ bisogna passare dalle prime trentasei.
:::

Lo scaffale è l'**array**, la caccia al tesoro è la **lista concatenata**. Nessuna delle due è migliore: danno prezzi diversi a operazioni diverse.

L'analogia ha due limiti.

- Sullo scaffale basta uno sguardo per trovare un titolo. Un programma apre una casella alla volta: conoscere il **posto** e conoscere il **contenuto** sono cose diverse.
- I biglietti di una caccia al tesoro si leggono tutti con la stessa fatica. Nella memoria vera i dati vicini arrivano insieme, e la lista paga anche questo.

## L'esperimento guidato {#esperimento}

::: previsione Ordine di uscita di pila e coda
In un contenitore entrano nell'ordine $A$, $B$, $C$. Una **pila** fa uscire sempre l'ultimo arrivato, una **coda** il primo. Se dopo un'uscita entra $D$ e poi si svuota tutto, in che ordine si esce dalla pila?
( ) $A,B,C,D$
(x) $C,D,B,A$
( ) $C,B,A,D$
( ) $D,C,B,A$
>>> esito
Esce $C$, l'ultimo. Entra $D$, che ora è l'ultimo ed esce subito dopo. Restano $B$ e $A$. Dalla coda si uscirebbe nell'ordine $A,B,C,D$, comunque si alternino entrate e uscite: la coda conserva l'ordine di arrivo.
:::

::: laboratorio programma
{"scelte":[{"nome":"le parentesi e la pila","codice":["testo = \"[a(b)c]\"","chiude = {\")\": \"(\", \"]\": \"[\"}","pila = []","for c in testo:","    if c in \"([\":","        pila.append(c)","    elif c in chiude:","        print(c, pila.pop() == chiude[c])","print(pila == [])"]},{"nome":"una coda che gira","codice":["posti = [\"\", \"\", \"\", \"\"]","testa = 0","quanti = 0","for x in [\"A\", \"B\", \"C\", \"-\", \"-\", \"D\", \"E\"]:","    if x == \"-\":","        testa = (testa + 1) % 4","        quanti = quanti - 1","    else:","        posti[(testa + quanti) % 4] = x","        quanti = quanti + 1","print(posti[testa], quanti)"]},{"nome":"una lista di biglietti","codice":["valore = [\"A\", \"B\", \"C\", \"D\"]","dopo = [1, 2, -1, -1]","dopo[3] = dopo[0]","dopo[0] = 3","k = 0","while k >= 0:","    print(valore[k])","    k = dopo[k]"]}]}
---
Nel secondo esempio dove finisce $E$? Quale casella contiene una lettera già uscita, e perché non dà fastidio? Nel terzo quante frecce sono cambiate per infilare $D$ dopo $A$?
:::

$E$ torna all'inizio della fila: la casella $0$ era libera, perché $A$ era uscita. La testa avanza e il resto della divisione la riporta indietro, così nessuno si sposta mai. Nella lista bastano due frecce, qualunque sia la lunghezza.

## Il formalismo {#formalismo}

::: definizione Struttura astratta e realizzazione
Una **struttura astratta** è un elenco di operazioni con il loro significato. Una **pila** ha `metti` e `togli`, e `togli` restituisce l'ultimo elemento messo e ancora presente. Una **coda** restituisce il primo. Una **realizzazione** dice come sono disposti i dati in memoria e quanto costa ogni operazione.
:::

Un array di elementi larghi $w$ byte che comincia all'indirizzo $b$ mette l'elemento $i$ in $b+iw$: una moltiplicazione e una somma, qualunque sia $i$. Una lista concatenata conserva in ogni **nodo** un valore e l'indirizzo del nodo seguente.

::: lettura Inserire: spostare o ricucire
{"w":420,"h":256,"items":[{"t":"text","p":[20,24],"s":"array","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[20,34],[58,34],[58,72],[20,72]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[39.0,58.95],"s":"a","c":"force2","size":17},{"t":"poly","pts":[[58,34],[96,34],[96,72],[58,72]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[77.0,58.95],"s":"b","c":"force2","size":17},{"t":"poly","pts":[[96,34],[134,34],[134,72],[96,72]],"close":true,"c":"force","w":1.8,"parte":"s"},{"t":"text","p":[115.0,58.95],"s":"X","c":"force","size":17,"parte":"s"},{"t":"poly","pts":[[134,34],[172,34],[172,72],[134,72]],"close":true,"c":"force4","w":1.8,"parte":"s"},{"t":"text","p":[153.0,58.95],"s":"c","c":"force4","size":17,"parte":"s"},{"t":"poly","pts":[[172,34],[210,34],[210,72],[172,72]],"close":true,"c":"force4","w":1.8,"parte":"s"},{"t":"text","p":[191.0,58.95],"s":"d","c":"force4","size":17,"parte":"s"},{"t":"poly","pts":[[210,34],[248,34],[248,72],[210,72]],"close":true,"c":"force4","w":1.8,"parte":"s"},{"t":"text","p":[229.0,58.95],"s":"e","c":"force4","size":17,"parte":"s"},{"t":"poly","pts":[[248,34],[286,34],[286,72],[248,72]],"close":true,"c":"force4","w":1.8,"parte":"s"},{"t":"text","p":[267.0,58.95],"s":"f","c":"force4","size":17,"parte":"s"},{"t":"arrow","p":[140,88,280,88],"c":"force4","w":2.2,"parte":"s"},{"t":"text","p":[290,92],"s":"tutti di un posto","c":"force4","size":13,"a":"start","parte":"s"},{"t":"text","p":[20,126],"s":"lista","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[20,136],[58,136],[58,174],[20,174]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[39.0,160.95],"s":"a","c":"force2","size":17},{"t":"arrow","p":[62,155,108,155],"c":"force2","w":2.2},{"t":"poly","pts":[[112,136],[150,136],[150,174],[112,174]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[131.0,160.95],"s":"b","c":"force2","size":17},{"t":"poly","pts":[[204,136],[242,136],[242,174],[204,174]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[223.0,160.95],"s":"c","c":"force2","size":17},{"t":"arrow","p":[246,155,292,155],"c":"force2","w":2.2},{"t":"poly","pts":[[296,136],[334,136],[334,174],[296,174]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[315.0,160.95],"s":"d","c":"force2","size":17},{"t":"poly","pts":[[158,206],[196,206],[196,244],[158,244]],"close":true,"c":"force","w":1.8,"parte":"r"},{"t":"text","p":[177.0,230.95],"s":"X","c":"force","size":17,"parte":"r"},{"t":"arrow","p":[136,178,162,202],"c":"force3","w":2.6,"parte":"r"},{"t":"arrow","p":[194,202,216,178],"c":"force3","w":2.6,"parte":"r"},{"t":"text","p":[222,230],"s":"due frecce","c":"force3","size":14,"a":"start","parte":"r"}]}
---
$$\parte{s}{n-i\ \text{spostamenti}}\qquad\qquad\parte{r}{2\ \text{frecce}}$$

[s] $n-i$ : nell'array, tutti gli elementi dal posto $i$ in poi si spostano di una casella
[r] $2$ : nella lista cambiano la freccia del nodo prima e quella del nodo nuovo
:::

| Operazione | Array | Lista concatenata |
|---|---|---|
| leggere l'elemento $i$ | $1$ | $i$ |
| inserire all'inizio | $n$ | $1$ |
| inserire dopo un nodo già raggiunto | fino a $n$ | $1$ |
| aggiungere in fondo | $1$, quasi sempre | $1$, con un puntatore alla fine |
| cercare un valore | $n$ | $n$ |

**La pila** si fa con un array: si mette e si toglie in fondo. **La coda** con un array fisso di $m$ caselle, usato in tondo: la testa sta in $t$, gli elementi sono $q$, il prossimo posto libero è

$$(t+q)\bmod m,\qquad q<m.$$

::: legge Riconoscimento delle parentesi bilanciate
Un testo ha le parentesi ben annidate se e solo se, leggendolo da sinistra, ogni parentesi aperta si mette in una pila, ogni chiusa trova in cima la sua compagna e la toglie, e alla fine la pila è vuota.
:::

La stessa pila serve a un browser per il tasto «indietro», a un programma di scrittura per «annulla», a un processore per ricordare da dove è stata chiamata una funzione. Una coda sta fra chi produce e chi consuma a ritmi diversi: stampanti, pacchetti di rete, clic del mouse.

::: approfondimento Gap buffer
Un programma di scrittura famoso fra i programmatori tiene il testo in un array con un **buco** nel punto in cui si sta scrivendo. Le lettere nuove riempiono il buco, e nessuno si sposta. Quando il cursore cambia posto, il buco si trasferisce, copiando il tratto di testo che ha scavalcato: chi scrive si muove poco, quindi le copie sono brevi. Altri programmi tengono due magazzini, il testo originale mai modificato e le aggiunte in fondo a un secondo elenco, e una lista di tratti: «da qui a qui dal primo, poi questi dal secondo». Aggiungere una virgola spezza un tratto in tre. Annullare significa rimettere la lista di prima, perché nessun carattere è mai stato cancellato. In tutti e due i casi l'idea è la stessa: osservare **dove** si lavora davvero, e rendere economico quel punto.
:::

## Esempi svolti {#esempi}

::: esempio Calcolatrice in notazione postfissa
Calcola `3 4 + 2 *`, in cui ogni operatore segue i suoi numeri: un numero si mette sulla pila, un operatore toglie due numeri e mette il risultato. Poi scrivi così $(8-3)\cdot(2+5)$.

**La prima.** Pila: $3$; $3,4$; `+` toglie $4$ e $3$, mette $7$; $7,2$; `*` mette $14$.

**La seconda.** `8 3 - 2 5 + *`. Pila: $8,3\to5$; $5,2,5\to5,7$; $\to35$. L'ordine conta: chi esce per primo è il **secondo** operando, e $8-3$ è diverso da $3-8$.

**Il vantaggio.** Le parentesi sono sparite. Molti compilatori traducono le espressioni proprio in questa forma.
:::

::: esempio Coda circolare
Una coda usa un array di $5$ caselle, con testa $t=3$ e $q=4$ elementi. Dove sono gli elementi? Dove entra il prossimo? E dopo un'uscita?

**Occupate.** $3,4,0,1$: la fila continua dall'inizio.

**Il prossimo.** $(3+4)\bmod5=2$. Poi $q=5=m$: la coda è piena.

**Dopo un'uscita.** $t=4$, $q=4$, e il posto libero è $(4+4)\bmod5=3$, quello appena lasciato.
:::

Il programma controlla le parentesi di frammenti di codice, spiegando dove si rompono, e misura quante caselle si spostano scrivendo in mezzo a un testo, con un array semplice e con un array che ha un buco.

```python Parentesi e buchi
def parentesi(testo):
    chiude, pila = {")": "(", "]": "[", "}": "{"}, []
    for k, c in enumerate(testo):
        if c in "([{":
            pila.append((c, k))
        elif c in chiude:
            if not pila or pila.pop()[0] != chiude[c]:
                return f"{c} al posto {k} è di troppo"
    return f"{pila[-1][0]} al posto {pila[-1][1]} resta aperta" if pila else "in ordine"

for t in ("f(a[i], {b: 1})", "(a[i)]", "g((x)"):
    print(t.ljust(16), parentesi(t))

def spostamenti(lungo, colpi):
    """colpi: posti in cui si scrive una lettera, uno dopo l'altro"""
    semplice = buco = 0
    dove = lungo
    for p in colpi:
        semplice += lungo - p
        buco += abs(p - dove)
        lungo, dove = lungo + 1, p + 1
    return semplice, buco

frase = [500 + k for k in range(200)] + [90_000 + k for k in range(200)]
print(spostamenti(1_000_000, frase))
>>> uscita
f(a[i], {b: 1})  in ordine
(a[i)]           ) al posto 4 è di troppo
g((x)            ( al posto 1 resta aperta
(381940000, 1088800)
```

Scrivendo quattrocento lettere in due punti di un romanzo, l'array semplice sposta quasi quattrocento milioni di caratteri, quello con il buco poco più di un milione: tutti per arrivare al primo punto e per cambiare posto, nessuno per scrivere.

## Gli errori tipici {#errori}

::: errore Inserimento in lista senza costo di ricerca
Inserire costa un passo **se si è già lì**. Trovare il posto camminando dalla testa ne costa $i$. Una lista conviene quando chi inserisce è già arrivato, per esempio mentre la percorre.
:::

::: errore Rimozione dalla testa di un array
In Python `v.pop(0)` sposta tutti gli altri elementi. Una coda fatta così, svuotata per intero, costa circa $\tfrac{n^2}2$ spostamenti. Si usa `collections.deque`, che toglie da tutte e due le estremità in un passo.
:::

::: errore Perdita di un riferimento in una lista
Per inserire un nodo si scrive **prima** la freccia del nodo nuovo, poi quella del precedente. Invertendo i due passi l'indirizzo del resto della lista è cancellato, e tutto ciò che seguiva è irraggiungibile.
:::

## Esercizi {#esercizi}

::: esercizio Traccia delle operazioni su una pila [base]
Si esegue: metti $1$, metti $2$, togli, metti $3$, metti $4$, togli, togli. Che cosa esce, nell'ordine, e che cosa resta? E con una coda?
>>> soluzione
**La pila.** Escono $2,4,3$. Resta $1$.
---
**La coda.** Escono $1,2,3$. Resta $4$.
:::

::: esercizio Indirizzo di un elemento di un array [base]
Un array di interi da $4$ byte comincia all'indirizzo $2000$. Dove sta l'elemento $25$? Una tabella di $10$ colonne, scritta riga dopo riga nello stesso modo, dove mette l'elemento della riga $3$ e colonna $7$?
>>> soluzione
**L'array.** $2000+25\cdot4=2100$.
---
**La tabella.** Prima ci sono $3$ righe da $10$ e $7$ elementi: posto $37$, indirizzo $2000+148=2148$. Si conta da zero.
:::

::: esercizio Coda realizzata con due pile [medio]
Hai due pile, `entrata` e `uscita`. Chi arriva si mette in `entrata`. Per far uscire: se `uscita` è vuota vi si rovescia tutta `entrata`, poi si toglie da `uscita`. Perché l'ordine è quello di una coda? Quanti movimenti fa in tutto ogni elemento?
>>> soluzione
**L'ordine.** Rovesciare una pila ne inverte l'ordine: in cima a `uscita` finisce il più vecchio. Finché `uscita` ha elementi, sono tutti arrivati prima di quelli in `entrata`.
---
**I movimenti.** Ognuno entra in `entrata`, ne esce, entra in `uscita`, ne esce: quattro al più.
---
**Il costo.** Una singola uscita può costare molto, se tocca rovesciare. Su $n$ elementi il totale è al più $4n$: in media un numero fisso per operazione.
:::

::: esercizio Inversione di una lista concatenata [medio]
Una lista concatenata $A\to B\to C\to D$ va rovesciata cambiando soltanto le frecce, in una passata. Quali tre nomi servono? Scrivi l'invariante e segui i passi.
>>> soluzione
**I nomi.** `fatto`, la testa della parte già rovesciata; `ora`, il primo nodo ancora da trattare; `poi`, il suo successore, salvato prima di cambiare la freccia.
---
**L'invariante.** Partendo da `fatto` si leggono, al contrario, i nodi già visitati; partendo da `ora` si legge il resto, intatto.
---
**I passi.** `fatto`: vuoto, $A$, $B\to A$, $C\to B\to A$, $D\to C\to B\to A$. `ora` arriva alla fine e `fatto` è la risposta. Quattro giri, memoria fissa.
:::

::: esercizio Permutazioni ottenibili con una pila [avanzato]
I vagoni $1,2,3$ entrano in quest'ordine in un binario morto, e possono uscire in qualunque momento, l'ultimo entrato per primo. Quali ordini d'uscita sono possibili? Dimostra che con $n$ vagoni è impossibile che escano $c$, poi $a$, poi $b$ con $a<b<c$. Quanti ordini restano per $n=4$?
>>> soluzione
**Tre vagoni.** $123$, $132$, $213$, $231$, $321$: cinque su sei. Manca $312$.
---
**L'impossibilità.** Quando esce $c$, sono già entrati $a$ e $b$, che hanno numeri minori, e nessuno dei due è uscito. Nella pila $b$ è entrato dopo $a$, quindi sta sopra: $b$ esce prima di $a$. L'ordine $c,a,b$ è escluso. $\square$
---
**Quanti.** Se il vagone $1$ esce al posto $k$, prima di lui sono usciti $2,\dots,k$ in uno degli ordini di $k-1$ vagoni, dopo gli altri $n-k$: $C_n=\sum_{k=1}^nC_{k-1}C_{n-k}$. Con $C_0=1$: $1,2,5$ e $C_4=5+2+2+5=14$ su $24$. Sono gli stessi numeri che contano le parentesi ben annidate, perché «entra» è una parentesi aperta ed «esce» una chiusa.
:::

## Hai capito? {#domande}

::: domanda Accesso casuale per indice
Un programma legge milioni di volte «l'elemento numero $i$», con $i$ scelto a caso, senza inserire mai nulla. Quale struttura conviene?
( ) La lista concatenata. | Ogni lettura percorrerebbe in media metà della lista.
( ) La pila. | Mostra soltanto l'ultimo elemento.
(x) L'array. | L'indirizzo si calcola con una moltiplicazione e una somma.
:::

::: domanda Struttura per il comando di annullamento
Quale struttura serve al comando «annulla» di un programma di disegno?
( ) Una coda: si annullano le operazioni nell'ordine in cui sono state fatte. | Si annullerebbe per prima la più vecchia.
( ) Un array ordinato per importanza. | L'importanza qui è indifferente: conta il tempo.
(x) Una pila: si annulla prima l'ultima operazione. | L'ultima arrivata è la prima a uscire.
:::

::: domanda Posizione in una coda circolare
Una coda usa $8$ caselle, la testa è in $6$ e gli elementi sono $3$. Dove entra il prossimo?
(x) Nella casella $1$. | $(6+3)\bmod8=1$: le occupate sono $6,7,0$.
( ) Da nessuna parte: la coda è piena. | Ci sono tre elementi su otto posti.
( ) Nella casella $9$. | Le caselle vanno da $0$ a $7$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una struttura dati fissa il prezzo di ogni operazione.
- L'array calcola l'indirizzo e paga gli inserimenti; la lista ricuce due frecce e paga le letture.
- La pila restituisce l'ultimo arrivato, la coda il primo.
- Un array usato in tondo fa una coda senza spostare nessuno.
:::

**Prima di questa lezione**: [Funzioni e scomposizione dei problemi](unit:fondamenti-di-programmazione-3). Il prezzo dei salti in memoria è misurato in [Memoria e limiti di prestazione](unit:memoria-e-cache-4).

**Dopo questa lezione**: [Tabelle hash](unit:strutture-dati-2).

**Per approfondire**: D. E. Knuth, *The Art of Computer Programming*, volume 1, il capitolo sulle strutture di informazione; R. Sedgewick e K. Wayne, *Algorithms*, le sezioni su pile e code.
