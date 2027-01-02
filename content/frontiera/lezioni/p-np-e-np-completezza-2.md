---
unit: p-np-e-np-completezza-2
titolo: Riduzioni polinomiali
sottotitolo: Tre problemi sullo stesso grafo si trasformano l'uno nell'altro, e alcuni portano dentro di sé tutti gli altri
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Tre problemi equivalenti su grafi
Un museo ha sale collegate da corridoi. **Primo**: mettere meno telecamere possibile nelle sale, in modo che ogni corridoio ne abbia una a un capo. **Secondo**: invitare a cena più persone possibile, senza che due di loro siano in lite. **Terzo**: trovare il gruppo più numeroso di amici che si conoscono tutti fra loro. Tre uffici diversi ci lavorano da mesi. Un giorno uno trova un metodo veloce. Gli altri due possono chiudere, oppure festeggiare?
:::

Con le [riduzioni](unit:indecidibilita-e-riduzioni-3) abbiamo trasportato l'impossibilità. Qui trasportiamo la **velocità**, e serve che anche la traduzione sia veloce.

## L'idea in parole {#idea}

::: idea Un adattatore per la presa
Hai un rasoio con una spina e un muro con un'altra presa. Un adattatore da pochi euro risolve: tutto ciò che funziona con quella presa ora funziona con il tuo rasoio. L'adattatore non produce corrente, **trasforma** la forma. Fra problemi succede lo stesso: una traduzione rapida delle domande permette di usare per il primo ogni metodo inventato per il secondo. E se si scopre che tutte le spine del mondo, con un adattatore, entrano in una sola presa, quella presa diventa importantissima.
:::

Quelle prese universali esistono, e si chiamano problemi **NP-completi**.

L'analogia ha due limiti.

- Un adattatore lascia passare la corrente così com'è. Una riduzione può rendere la domanda più **lunga**: va bene, purché la lunghezza cresca come un polinomio.
- L'adattatore vale in un verso, e spesso ne serve un altro per tornare. Anche le riduzioni hanno un verso, e confonderlo è l'errore più comune.

## L'esperimento guidato {#esperimento}

::: previsione Complementare di un insieme indipendente
In un grafo scegli un gruppo di nodi in cui **nessuna** coppia è collegata. Che cosa si può dire dei nodi rimasti fuori?
( ) Sono tutti collegati fra loro.
( ) Anche fra loro mancano gli archi.
(x) Toccano tutti gli archi del grafo.
( ) Niente di preciso.
>>> esito
Ogni arco ha due estremi. Il gruppo scelto ne contiene al più uno, quindi almeno uno è rimasto fuori. Quindi chi è fuori copre ogni arco. Vale anche il contrario. Gli invitati a cena e le sale con la telecamera sono le due metà dello stesso disegno.
:::

::: laboratorio certificati
{"vista":"insiemi","scelte":[{"nome":"sei nodi","nodi":{"A":[50,6],"B":[90,34],"C":[76,84],"D":[24,84],"E":[10,34],"F":[50,46]},"archi":["AB","BC","CD","DE","EA","FA","FC","FD"]},{"nome":"una griglia","nodi":{"A":[10,10],"B":[50,10],"C":[90,10],"D":[10,85],"E":[50,85],"F":[90,85]},"archi":["AB","BC","DE","EF","AD","BE","CF"]},{"nome":"una stella e un triangolo","nodi":{"A":[22,48],"B":[4,8],"C":[4,90],"D":[42,8],"E":[62,48],"F":[94,16],"G":[94,82]},"archi":["AB","AC","AD","AE","EF","FG","GE"]}],"domanda":"indipendente"}
---
Scegli nodi senza archi in comune, più che puoi. Poi cambia domanda: la scelta si trasforma da sola in una risposta alle altre due. Che cosa è successo agli archi quando guardi il gruppo «tutti collegati»?
:::

## Il formalismo {#formalismo}

In un grafo $G$ con $n$ nodi:

- un **insieme indipendente** è un gruppo di nodi senza archi fra loro;
- una **copertura** è un gruppo di nodi che tocca ogni arco;
- una **cricca** è un gruppo di nodi collegati tutti fra loro.

I tre problemi chiedono: ce n'è uno con almeno $k$ nodi (al più $k$, per la copertura)?

::: legge Equivalenza di tre problemi sui grafi
Sono equivalenti, per un gruppo $S$ di nodi: $S$ è indipendente in $G$; i nodi fuori da $S$ sono una copertura di $G$; $S$ è una cricca nel grafo rovesciato $\overline G$, che ha un arco proprio dove $G$ non ne ha.
:::

::: definizione Riduzione polinomiale
$A\le_pB$ se una funzione $f$, calcolabile in tempo **polinomiale**, soddisfa $x\in A\iff f(x)\in B$.
:::

::: definizione NP-completo
$B$ è **NP-arduo** se ogni problema di NP si riduce a $B$ in tempo polinomiale. È **NP-completo** se in più sta in NP.
:::

::: lettura La geografia di NP, se P è diversa
{"w":452,"h":236,"items":[{"t":"poly","pts":[[434.0,118.0],[433.2,127.1],[430.8,136.1],[426.9,144.9],[421.5,153.6],[414.5,162.0],[406.1,170.0],[396.4,177.7],[385.3,184.8],[373.1,191.5],[359.7,197.7],[345.3,203.2],[330.0,208.1],[313.9,212.3],[297.1,215.7],[279.8,218.5],[262.1,220.4],[244.1,221.6],[226.0,222.0],[207.9,221.6],[189.9,220.4],[172.2,218.5],[154.9,215.7],[138.1,212.3],[122.0,208.1],[106.7,203.2],[92.3,197.7],[78.9,191.5],[66.7,184.8],[55.6,177.7],[45.9,170.0],[37.5,162.0],[30.5,153.6],[25.1,144.9],[21.2,136.1],[18.8,127.1],[18.0,118.0],[18.8,108.9],[21.2,99.9],[25.1,91.1],[30.5,82.4],[37.5,74.0],[45.9,66.0],[55.6,58.3],[66.7,51.2],[78.9,44.5],[92.3,38.3],[106.7,32.8],[122.0,27.9],[138.1,23.7],[154.9,20.3],[172.2,17.5],[189.9,15.6],[207.9,14.4],[226.0,14.0],[244.1,14.4],[262.1,15.6],[279.8,17.5],[297.1,20.3],[313.9,23.7],[330.0,27.9],[345.3,32.8],[359.7,38.3],[373.1,44.5],[385.3,51.2],[396.4,58.3],[406.1,66.0],[414.5,74.0],[421.5,82.4],[426.9,91.1],[430.8,99.9],[433.2,108.9]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[226,42],"s":"NP","c":"force2","size":20,"parte":"n"},{"t":"poly","pts":[[182.0,130.0],[181.7,134.5],[180.9,139.0],[179.5,143.5],[177.7,147.8],[175.3,152.0],[172.4,156.0],[169.0,159.8],[165.2,163.4],[160.9,166.8],[156.3,169.8],[151.3,172.6],[146.0,175.0],[140.4,177.1],[134.6,178.9],[128.6,180.2],[122.5,181.2],[116.3,181.8],[110.0,182.0],[103.7,181.8],[97.5,181.2],[91.4,180.2],[85.4,178.9],[79.6,177.1],[74.0,175.0],[68.7,172.6],[63.7,169.8],[59.1,166.8],[54.8,163.4],[51.0,159.8],[47.6,156.0],[44.7,152.0],[42.3,147.8],[40.5,143.5],[39.1,139.0],[38.3,134.5],[38.0,130.0],[38.3,125.5],[39.1,121.0],[40.5,116.5],[42.3,112.2],[44.7,108.0],[47.6,104.0],[51.0,100.2],[54.8,96.6],[59.1,93.2],[63.7,90.2],[68.7,87.4],[74.0,85.0],[79.6,82.9],[85.4,81.1],[91.4,79.8],[97.5,78.8],[103.7,78.2],[110.0,78.0],[116.3,78.2],[122.5,78.8],[128.6,79.8],[134.6,81.1],[140.4,82.9],[146.0,85.0],[151.3,87.4],[156.3,90.2],[160.9,93.2],[165.2,96.6],[169.0,100.2],[172.4,104.0],[175.3,108.0],[177.7,112.2],[179.5,116.5],[180.9,121.0],[181.7,125.5]],"close":true,"c":"force3","w":2.2,"parte":"p"},{"t":"text","p":[110,122],"s":"P","c":"force3","size":20,"parte":"p"},{"t":"text","p":[110,146],"s":"ordinare, cammini","c":"force3","size":12,"parte":"p"},{"t":"poly","pts":[[416.0,130.0],[415.7,134.5],[414.7,139.0],[413.1,143.5],[410.9,147.8],[408.1,152.0],[404.7,156.0],[400.8,159.8],[396.3,163.4],[391.4,166.8],[386.0,169.8],[380.2,172.6],[374.0,175.0],[367.5,177.1],[360.7,178.9],[353.7,180.2],[346.6,181.2],[339.3,181.8],[332.0,182.0],[324.7,181.8],[317.4,181.2],[310.3,180.2],[303.3,178.9],[296.5,177.1],[290.0,175.0],[283.8,172.6],[278.0,169.8],[272.6,166.8],[267.7,163.4],[263.2,159.8],[259.3,156.0],[255.9,152.0],[253.1,147.8],[250.9,143.5],[249.3,139.0],[248.3,134.5],[248.0,130.0],[248.3,125.5],[249.3,121.0],[250.9,116.5],[253.1,112.2],[255.9,108.0],[259.3,104.0],[263.2,100.2],[267.7,96.6],[272.6,93.2],[278.0,90.2],[283.8,87.4],[290.0,85.0],[296.5,82.9],[303.3,81.1],[310.3,79.8],[317.4,78.8],[324.7,78.2],[332.0,78.0],[339.3,78.2],[346.6,78.8],[353.7,79.8],[360.7,81.1],[367.5,82.9],[374.0,85.0],[380.2,87.4],[386.0,90.2],[391.4,93.2],[396.3,96.6],[400.8,100.2],[404.7,104.0],[408.1,108.0],[410.9,112.2],[413.1,116.5],[414.7,121.0],[415.7,125.5]],"close":true,"c":"force4","w":2.2,"parte":"c"},{"t":"text","p":[332,116],"s":"NP-completi","c":"force4","size":16,"parte":"c"},{"t":"text","p":[332,138],"s":"copertura, cricca,","c":"force4","size":12,"parte":"c"},{"t":"text","p":[332,154],"s":"giri, formule","c":"force4","size":12,"parte":"c"},{"t":"text","p":[222,194],"s":"A","c":"ax","size":17},{"t":"circle","p":[222,170,4],"c":"ax"},{"t":"arrow","p":[228,164,256,150],"c":"ax","w":2}]}
---
$$\parte{p}{P}\subseteq\parte{n}{NP},\qquad\parte{c}{\text{NP-completi}}\subseteq\parte{n}{NP},\qquad A\le_p\parte{c}{B}$$

[p] $P$ : si risolvono in fretta
[n] $NP$ : un sì si controlla in fretta
[c] $\text{NP-completi}$ : i più difficili di NP: ogni altro problema $A$ vi si riduce
:::

::: legge Conseguenze della completezza
- Se $A\le_pB$ e $B\in P$, allora $A\in P$.
- Se un problema NP-completo sta in $P$, allora $P=NP$.
- Se $B$ è NP-arduo e $B\le_pC$, anche $C$ è NP-arduo.
:::

La terza riga è la ricetta pratica: per aggiungere un problema alla lista basta **una** riduzione, da un problema che c'è già. Il primo della lista, però, va conquistato senza aiuti, ed è l'argomento della [prossima lezione](unit:p-np-e-np-completezza-3).

::: approfondimento Elenco di Karp e libro di Garey e Johnson
Nel $1972$ Richard Karp prese il risultato di Cook sulle formule e mostrò, con una catena di riduzioni, che ventun problemi famosi, lo zaino, la copertura, i giri, la colorazione, erano tutti NP-completi. Problemi studiati da comunità che non si parlavano si rivelarono lo stesso. Nel $1979$ Michael Garey e David Johnson raccolsero più di trecento casi in un libro che nelle prime pagine ha una vignetta: un impiegato racconta al capo che un algoritmo veloce manca a lui e manca a tutta la fila di celebrità che ha alle spalle. È esattamente il valore pratico di una dimostrazione di NP-completezza: dice dove smettere di cercare. Oggi i problemi noti nella lista sono migliaia.
:::

## Le dimostrazioni {#dimostrazione}

**Equivalenza di tre problemi sui grafi.** $S$ è indipendente quando nessun arco ha entrambi gli estremi in $S$, cioè quando ogni arco ha almeno un estremo fuori da $S$: è la definizione di copertura per i nodi fuori. Inoltre «fra $a$ e $b$ manca un arco in $G$» vuol dire «c'è un arco in $\overline G$»: $S$ è indipendente in $G$ quando ogni sua coppia è collegata in $\overline G$. $\square$

**Uno per tutti, prima riga.** Sia $f$ la riduzione, calcolata in tempo $p(n)$, e $D$ l'algoritmo per $B$, che impiega $q(m)$ passi su ingressi lunghi $m$. Il testo di $f(x)$ è lungo al più $p(n)$, perché in $p(n)$ passi non se ne scrive di più. Il programma «calcola $f(x)$, poi usa $D$» impiega al più $p(n)+q(p(n))$ passi: un polinomio. $\square$

**Seconda riga.** Se $B$ è NP-completo e sta in P, ogni $A\in NP$ ha $A\le_pB$, quindi $A\in P$ per la prima riga. $\square$

**Terza riga.** Per ogni $A\in NP$ si ha $A\le_pB\le_pC$, e componendo le due funzioni il tempo resta polinomiale, come sopra. $\square$

## Esempi svolti {#esempi}

::: esempio Copertura e insieme indipendente
Il museo ha $7$ sale e ci si chiede se bastano $3$ telecamere.

**La traduzione.** Stesso grafo, soglia $7-3=4$: esistono $4$ sale a due a due senza corridoio diretto?

**La doppia freccia.** Una copertura con al più $3$ nodi ne lascia fuori almeno $4$, indipendenti. Quattro indipendenti lasciano fuori $3$ nodi che coprono.

**Il costo.** Si copia il grafo e si fa una sottrazione. I due uffici del museo possono festeggiare insieme.
:::

::: esempio Problema della partizione
**Partizione**: dei numeri si possono dividere in due gruppi con la stessa somma? Si riduce alla [somma fissata](unit:p-np-e-np-completezza-1).

**La traduzione.** Se il totale $s$ è pari, stessi numeri e obiettivo $\tfrac s2$. Se è dispari, si produce una domanda con risposta no, per esempio numeri $\{2\}$ e obiettivo $1$.

**Il controllo.** Un gruppo che fa $\tfrac s2$ lascia nell'altro $s-\tfrac s2=\tfrac s2$.
:::

Il programma ha **un solo** metodo di ricerca, per gli insiemi indipendenti, e risolve con quello anche gli altri due problemi. Poi controlla le risposte provando tutto.

```python Un metodo, tre problemi
import random
from itertools import combinations

def indipendente(n, A):
    """Il più grande insieme senza archi: un nodo con vicini si prende o si lascia."""
    def cerca(liberi):
        scelto = max(liberi, key=lambda v: len(A[v] & liberi), default=None)
        if scelto is None or not A[scelto] & liberi:
            return liberi
        senza = cerca(liberi - {scelto})
        con = {scelto} | cerca(liberi - {scelto} - A[scelto])
        return max(senza, con, key=len)
    return cerca(set(range(n)))

def copertura(n, A):
    return set(range(n)) - indipendente(n, A)

def cricca(n, A):
    rovescio = [set(range(n)) - A[v] - {v} for v in range(n)]
    return indipendente(n, rovescio)

random.seed(1972)
for n, p in ((8, 0.3), (9, 0.5), (10, 0.7)):
    archi = [e for e in combinations(range(n), 2) if random.random() < p]
    A = [{b for a, b in archi if a == v} | {a for a, b in archi if b == v} for v in range(n)]
    gruppi = [set(g) for k in range(n + 1) for g in combinations(range(n), k)]
    vero = (
        max(len(g) for g in gruppi if not any({a, b} <= g for a, b in archi)),
        min(len(g) for g in gruppi if all(a in g or b in g for a, b in archi)),
        max(len(g) for g in gruppi if all(b in A[a] for a, b in combinations(sorted(g), 2))),
    )
    trovato = tuple(len(f(n, A)) for f in (indipendente, copertura, cricca))
    print(n, "nodi,", len(archi), "archi:", trovato, trovato == vero)
>>> uscita
8 nodi, 14 archi: (4, 4, 3) True
9 nodi, 15 archi: (4, 5, 3) True
10 nodi, 33 archi: (3, 7, 4) True
```

I primi due numeri di ogni terna sommano al numero dei nodi: è la prima equivalenza, letta sui dati.

## Gli errori tipici {#errori}

::: errore Verso errato di una riduzione
Mostra che il nuovo è al più difficile quanto l'altro. Per dire che è **almeno** altrettanto difficile la freccia parte dal problema NP-completo noto e arriva al nuovo.
:::

::: errore Equivalenza dimostrata in un solo verso
Trasformare soluzioni in soluzioni è metà del lavoro. Bisogna anche mostrare che, quando la domanda tradotta ha risposta sì, l'aveva anche quella di partenza.
:::

::: errore Approssimabilità di problemi equivalenti
Una copertura grande al più il **doppio** della migliore si trova subito. Per gli insiemi indipendenti nessuna garanzia simile è possibile, se $P\ne NP$. Con $100$ nodi, coperture da $49$ e da $98$ lasciano fuori $51$ e $2$ nodi: un fattore due è diventato venticinque.
:::

## Esercizi {#esercizi}

::: esercizio Tre parametri di un ciclo [base]
In un ciclo di $5$ nodi trova la dimensione del più grande insieme indipendente, della più piccola copertura, della più grande cricca. E in un ciclo di $6$?
>>> soluzione
**Cinque.** Indipendente: $2$. Copertura: $5-2=3$. Cricca: $2$, un arco.
---
**Sei.** Un nodo sì e uno no: $3$. Copertura $3$. Cricca $2$.
:::

::: esercizio Uso di un problema NP-completo noto [base]
Sai che $X$ è NP-completo. Quale affermazione dimostra che $Y$ è NP-arduo: $X\le_pY$ oppure $Y\le_pX$? E quale segue dal solo fatto che $Y\in NP$?
>>> soluzione
**NP-arduo.** $X\le_pY$: chi risolve $Y$ risolve $X$, e quindi tutto NP.
---
**Dal solo stare in NP.** $Y\le_pX$, perché a un problema NP-completo si riduce ogni problema di NP.
:::

::: esercizio Isomorfismo di sottografi [medio]
**Sottografo**: dati due grafi $G$ e $M$, dentro $G$ c'è una copia di $M$ (nodi diversi, con almeno gli archi di $M$)? Dimostra che è NP-completo, sapendo che la cricca lo è.
>>> soluzione
**In NP.** Certificato: a quale nodo di $G$ corrisponde ogni nodo di $M$. Si controllano gli archi.
---
**La riduzione.** Dalla domanda «$G$ ha una cricca di $k$ nodi?» si passa a $\langle G,M\rangle$, con $M$ il grafo di $k$ nodi collegati tutti fra loro. Si costruisce in tempo $k^2$.
---
**La doppia freccia.** Una copia di $M$ in $G$ è una cricca di $k$ nodi, e viceversa.
:::

::: esercizio Copertura con fattore due [medio]
Finché resta un arco scoperto, prendi **entrambi** i suoi estremi. Dimostra che la copertura ottenuta ha al più il doppio dei nodi della migliore.
>>> soluzione
**Gli archi scelti.** Due archi scelti in momenti diversi sono senza estremi in comune: il secondo era scoperto. Siano $m$: la copertura ha $2m$ nodi.
---
**Il limite.** Qualunque copertura deve toccare ciascuno di quegli $m$ archi, e un nodo ne tocca al più uno: servono almeno $m$ nodi.
---
**Il rapporto.** $2m\le2\cdot OPT$. $\square$
:::

::: esercizio Riduzione da somma fissata a partizione [avanzato]
Riduci la somma fissata (numeri positivi $a_1,\dots,a_n$, obiettivo $T$, totale $s\ge T$) alla partizione, aggiungendo due numeri. Dimostra la doppia freccia.
>>> soluzione
**I due numeri.** $u=2s-T$ e $v=s+T$. Il nuovo totale è $s+2s-T+s+T=4s$: ogni gruppo deve fare $2s$.
---
**Se la somma T esiste.** Quei numeri con $u$ fanno $T+2s-T=2s$. Gli altri con $v$ fanno $s-T+s+T=2s$.
---
**Se la partizione esiste.** $u+v=3s>2s$: stanno in gruppi diversi. Nel gruppo di $u$ gli altri numeri fanno $2s-(2s-T)=T$. $\square$
:::

## Hai capito? {#domande}

::: domanda Conseguenze di un algoritmo polinomiale
Qualcuno trova un algoritmo polinomiale per la copertura di un grafo. Che cosa segue?
( ) Che i problemi indecidibili diventano decidibili. | Restano fuori: NP contiene soltanto problemi decidibili.
( ) Che anche l'insieme indipendente è veloce, e nient'altro. | La copertura è NP-completa: segue molto di più.
(x) Che ogni problema di NP è in P. | Ognuno si riduce alla copertura.
:::

::: domanda Requisiti di una riduzione polinomiale
Quali condizioni deve rispettare $f$ perché sia $A\le_pB$?
(x) Conservare la risposta in entrambi i versi e calcolarsi in tempo polinomiale. | Sono le due parti della definizione.
( ) Trasformare soltanto i sì in sì. | Anche i no devono diventare no.
( ) Essere invertibile. | Può mandare domande diverse nella stessa.
:::

::: domanda Utilità pratica della NP-completezza
Il tuo capo ti chiede un metodo veloce ed esatto per un problema, e tu dimostri che è NP-completo. Che cosa gli hai detto?
( ) Che ogni caso concreto del problema è intrattabile. | Molti casi reali si risolvono bene.
( ) Che il metodo è impossibile. | Nessuno lo ha dimostrato: dipende da P e NP.
(x) Che trovarlo risolverebbe anche migliaia di altri problemi su cui si cerca da decenni. | Conviene accontentarsi di qualcosa di meno.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Insieme indipendente, copertura e cricca sono la stessa domanda, vista da tre lati.
- Una riduzione polinomiale trasporta algoritmi veloci all'indietro e difficoltà in avanti.
- Un problema NP-completo sta in NP e riceve riduzioni da ogni problema di NP.
- Risolverne uno in fretta vorrebbe dire $P=NP$.
:::

**Prima di questa lezione**: [Le classi P e NP](unit:p-np-e-np-completezza-1), [Riduzioni e teorema di Rice](unit:indecidibilita-e-riduzioni-3).

**Dopo questa lezione**: [Teorema di Cook e Levin](unit:p-np-e-np-completezza-3).

**Per approfondire**: M. R. Garey, D. S. Johnson, *Computers and Intractability*, 1979; R. M. Karp, *Reducibility among Combinatorial Problems*, 1972.
