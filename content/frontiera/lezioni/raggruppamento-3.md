---
unit: raggruppamento-3
titolo: Metodi gerarchici e metodi di densità
sottotitolo: Fondere i vicini, o seguire le zone fitte: gruppi di ogni forma
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Gruppi di forma non convessa
Guardi due mezzelune di punti, una abbracciata all'altra. Per l'occhio i gruppi sono due, evidenti. Le medie li tagliano con una retta e mandano dalla parte sbagliata $26$ punti su $110$. Che cosa vede l'occhio che le medie ignorano?
:::

Segue i vicini. Da un punto passa al più vicino, poi al seguente, e percorre tutta la mezzaluna senza mai saltare il vuoto. Due famiglie di metodi traducono questa idea: gli **alberi di fusioni** e la **densità**.

## L'idea in parole {#idea}

::: idea Isole quando scende la marea
Immagina un arcipelago con la marea alta: tante isolette. L'acqua scende, e due isole vicine diventano una. Poi se ne uniscono altre, finché resta una terra sola. Annotando a quale livello avviene ogni unione hai una storia completa: puoi scegliere il livello dopo, e vedere quante isole c'erano.
:::

La densità guarda lo stesso arcipelago a un livello fissato, e chiama gruppo ogni terra emersa. Gli scogli isolati restano senza gruppo.

L'analogia ha due limiti.

- Il mare ha un livello solo per tutti. Dove le isole sono fitte e dove sono rade servirebbero livelli diversi.
- «Quanto distano due isole» ha più risposte: fra le rive più vicine, fra le più lontane, in media.

## L'esperimento guidato {#esperimento}

::: previsione Effetto di due punti isolati
Tre gruppi compatti di sei punti, più due punti isolati che stanno fra due di loro, come pietre in un guado. Si fondono i gruppi misurando la distanza fra i punti **più vicini**. Che cosa succede?
( ) I tre gruppi restano separati fino alla fine.
(x) I due gruppi uniti dalle pietre si fondono presto, come se fossero uno.
( ) I due punti isolati formano un quarto gruppo stabile.
( ) L'albero cambia a ogni esecuzione.
>>> esito
Si uniscono a distanza $0{,}95$, mentre il terzo gruppo aspetta $2{,}58$. Misurando invece fra i punti più lontani, la stessa unione avviene a $3{,}89$ e l'ultima a $5{,}03$: i gruppi tornano a sembrare tre.
:::

::: laboratorio raggruppa
{"vista":"dendro"}
---
Cambia il modo di misurare la distanza fra gruppi e abbassa il taglio. A quale altezza l'albero ha i rami verticali più lunghi?
:::

::: laboratorio raggruppa
{"vista":"densita"}
---
Allarga il raggio finché le mezzelune diventano due gruppi interi. Poi guarda che cosa fanno due centri con gli stessi punti.
:::

## Il formalismo {#formalismo}

**L'albero delle fusioni.** Si parte con ogni punto da solo. A ogni passo si uniscono i due gruppi più vicini, e si annota la distanza. Dopo $n-1$ fusioni resta un gruppo. Il disegno si chiama **dendrogramma**: l'altezza di ogni nodo è la distanza a cui avviene la fusione.

::: lettura Tre distanze fra gruppi
{"w":402,"h":190,"items":[{"t":"line","p":[60,50,318,44],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[60,50,276,82],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[60,50,340,118],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[112,84,318,44],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[112,84,276,82],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[112,84,340,118],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[70,124,318,44],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[70,124,276,82],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[70,124,340,118],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[112,84,276,82],"c":"accent","w":4,"parte":"s"},{"t":"line","p":[60,50,340,118],"c":"ax","w":3,"dash":true,"parte":"c"},{"t":"circle","p":[60,50,7],"c":"force"},{"t":"circle","p":[112,84,7],"c":"force"},{"t":"circle","p":[70,124,7],"c":"force"},{"t":"circle","p":[318,44,7],"c":"force2"},{"t":"circle","p":[276,82,7],"c":"force2"},{"t":"circle","p":[340,118,7],"c":"force2"},{"t":"text","p":[34,92],"s":"A","size":20,"c":"force"},{"t":"text","p":[376,86],"s":"B","size":20,"c":"force2"},{"t":"text","p":[70,172],"s":"i più vicini","size":15,"c":"accent","parte":"s"},{"t":"text","p":[196,172],"s":"i più lontani","size":15,"c":"ax","parte":"c"},{"t":"text","p":[330,172],"s":"tutte le coppie","size":15,"c":"force3","parte":"m"}]}
---
Due gruppi di tre punti, nove coppie. I primi due legami ne ascoltano una sola, il terzo le ascolta tutte.

$$\parte{s}{d_{\min}}=\min_{a\in A,\,b\in B}d(a,b)\qquad \parte{c}{d_{\max}}=\max_{a\in A,\,b\in B}d(a,b)\qquad \parte{m}{\bar d}=\frac1{|A||B|}\sum_{a,b}d(a,b)$$

[s] legame singolo : segue forme di ogni genere, e si lascia ingannare dai ponti
[c] legame completo : gruppi compatti, di diametro simile
[m] legame medio : una via di mezzo
:::

Tagliando l'albero a un'altezza $h$ si ottengono i gruppi. Il numero di gruppi si sceglie dopo, guardando: un salto lungo senza fusioni segnala una divisione naturale.

**Le zone fitte.** Si fissano un raggio $\varepsilon$ e un numero $m$. Un punto è **interno** se entro $\varepsilon$ ci sono almeno $m$ punti, lui compreso. Due interni a distanza al più $\varepsilon$ stanno nello stesso gruppo, e così di vicino in vicino. Chi è vicino a un interno senza esserlo sta al **bordo**. Tutti gli altri sono **rumore**.

::: legge Legame singolo e parti connesse
I gruppi del legame singolo tagliato ad altezza $\varepsilon$ sono le parti connesse del grafo che unisce i punti a distanza al più $\varepsilon$. Il metodo della densità con $m=2$ dà gli stessi gruppi, con i punti soli chiamati rumore.
:::

Chiedere $m$ vicini serve a rompere i ponti: due pietre in un guado hanno pochi vicini, quindi smettono di fare da passaggio.

| | $k$ medie | Albero | Densità |
|---|---|---|---|
| si sceglie prima | $k$ | la distanza fra gruppi | $\varepsilon$ e $m$ |
| forma dei gruppi | rotonda | secondo il legame | qualunque |
| punti isolati | assegnati a forza | assegnati, tardi | lasciati fuori |
| lavoro | $nk$ a giro | $n^2$ distanze | $n^2$, meno con un indice |

::: approfondimento Tassonomia numerica e DBSCAN
Alla fine degli anni cinquanta Robert Sokal, prima con Charles Michener e poi con Peter Sneath, propose di classificare gli esseri viventi contando le somiglianze e fondendo i più simili: il legame medio nacque lì, per la biologia. Gli alberi evolutivi di oggi usano metodi più raffinati, perché specie che cambiano a velocità diverse ingannano le distanze. Il metodo della densità, DBSCAN, è del $1996$, opera di Martin Ester, Hans-Peter Kriegel, Jörg Sander e Xiaowei Xu. Nel $2014$ ricevette un premio per avere retto alla prova del tempo: con dati geografici, dove i gruppi hanno le forme dei fiumi e delle strade, resta fra i primi da provare.
:::

## Le dimostrazioni {#dimostrazione}

**Legame singolo e parti connesse.** Si mostra che, eseguite tutte le fusioni con distanza $\le h$, due punti stanno nello stesso gruppo se e solo se una catena di punti li unisce con passi $\le h$.

Se stanno insieme, ogni fusione ha aggiunto un ponte fra due punti a distanza $\le h$: percorrendo i ponti si ha la catena. Viceversa, se la catena esiste e i due fossero in gruppi diversi, un suo passo collegherebbe due gruppi a distanza $\le h$, e la fusione sarebbe già avvenuta. $\square$

**Le altezze crescono.** Con i tre legami la distanza fra un gruppo $C$ e l'unione $A\cup B$ è almeno $\min\big(d(A,C),d(B,C)\big)$: è il minimo, il massimo o una media dei due valori. Entrambi erano $\ge d(A,B)$, altrimenti si sarebbe fuso prima. Quindi ogni fusione avviene più in alto della precedente, o alla stessa altezza, e l'albero si disegna senza incroci. $\square$

## Esempi svolti {#esempi}

::: esempio Confronto fra tre criteri di legame
Fondi $0,1,3,7,8$ con i tre legami. A quali altezze avvengono le fusioni?

**I primi due passi** sono uguali: $\{0,1\}$ e $\{7,8\}$, ad altezza $1$.

**Poi il $3$ si unisce a $\{0,1\}$:** singolo $2$, completo $3$, medio $2{,}5$.

**L'ultima fusione:** singolo $4$, completo $8$, medio $\tfrac{7+8+6+7+4+5}6\approx 6{,}17$.

**La lettura.** I gruppi sono gli stessi, le altezze cambiano. Il salto più grande è sempre l'ultimo: due gruppi.
:::

::: esempio Confronto di tre metodi sulle mezzelune
Sulle mezzelune del laboratorio il legame singolo separa le due forme senza un errore, il medio e il completo le mescolano. La densità con $m=4$ dà due gruppi interi per un raggio fra $0{,}8$ e $1{,}0$. Che cosa succede fuori da quell'intervallo?

**Raggio $0{,}3$.** Undici gruppetti e $44$ punti lasciati fuori.

**Raggio $1{,}05$.** Le due mezzelune si toccano: un gruppo solo.

**La lettura.** L'intervallo buono è stretto. Si trova disegnando, per ogni punto, la distanza dal quarto vicino in ordine crescente, e cercando il gomito.
:::

::: esempio Classificazione dei punti in DBSCAN
Punti $0;\,0{,}5;\,1;\,1{,}8;\,5$ con $\varepsilon=1$ e $m=3$. Classificali.

**I vicinati.** $0$: $\{0;0{,}5;1\}$. $0{,}5$: $\{0;0{,}5;1\}$. $1$: $\{0;0{,}5;1;1{,}8\}$. $1{,}8$: $\{1;1{,}8\}$. $5$: solo se stesso.

**Le specie.** Interni $0$, $0{,}5$, $1$. Al bordo $1{,}8$, perché vicino a un interno. Rumore $5$.

**La lettura.** Un gruppo di quattro punti e un isolato, senza avere detto prima quanti gruppi cercare.
:::

```python Seguire i vicini
from math import cos, hypot, pi, sin
from random import Random

caso = Random(7)
P = []
for i in range(120):
    t = caso.uniform(0, pi)
    x, y = (cos(t), sin(t)) if i < 60 else (1 - cos(t), 0.5 - sin(t))
    P.append((x + caso.gauss(0, 0.06), y + caso.gauss(0, 0.06)))

def densita(raggio, m):
    vicini = [[j for j, q in enumerate(P) if hypot(p[0] - q[0], p[1] - q[1]) <= raggio] for p in P]
    g, k = [None] * len(P), 0
    for i in range(len(P)):
        if g[i] is not None or len(vicini[i]) < m:
            continue
        fila, g[i] = [i], k
        while fila:
            u = fila.pop()
            if len(vicini[u]) >= m:
                for v in vicini[u]:
                    if g[v] is None:
                        g[v] = k
                        fila.append(v)
        k += 1
    return g, k

for raggio in (0.1, 0.2, 0.3, 0.4, 0.6):
    g, k = densita(raggio, 4)
    puri = all(len({i < 60 for i in range(120) if g[i] == c}) == 1 for c in range(k))
    print(raggio, "gruppi", k, "fuori", g.count(None), "forme separate" if puri else "forme mescolate")
>>> uscita
0.1 gruppi 9 fuori 54 forme separate
0.2 gruppi 6 fuori 3 forme separate
0.3 gruppi 2 fuori 0 forme separate
0.4 gruppi 2 fuori 0 forme separate
0.6 gruppi 1 fuori 0 forme mescolate
```

Al crescere del raggio i frammenti si uniscono, le due mezzelune emergono, e alla fine si fondono in una sola.

## Gli errori tipici {#errori}

::: errore Distanze lette in orizzontale
In un dendrogramma due foglie vicine sulla carta possono essere lontane nei dati: ogni nodo si può girare senza cambiare nulla. Conta l'altezza a cui i loro rami si incontrano.
:::

::: errore Raggio unico per densità diverse
Un gruppo fitto e uno rado chiedono raggi diversi. Con quello piccolo il rado diventa rumore, con quello grande il fitto inghiotte i vicini.
:::

::: errore Eliminazione dei punti di rumore
I punti lasciati fuori sono spesso i più interessanti: una transazione strana, uno strumento guasto, una specie nuova. Vanno guardati, prima di toglierli.
:::

## Esercizi {#esercizi}

::: esercizio Costruzione di un dendrogramma [base]
Fondi $1,2,6,9$ con il legame singolo e con il completo. Scrivi le altezze. Con quale taglio si hanno due gruppi, nei due casi?
>>> soluzione
**Singolo.** $\{1,2\}$ a $1$; $\{6,9\}$ a $3$; tutti a $4$. Taglio fra $3$ e $4$.
---
**Completo.** $1$; $3$; $8$. Taglio fra $3$ e $8$.
:::

::: esercizio Tipi di punto al variare di $m$ [base]
Punti $0,1,2,3,7,8$ con $\varepsilon=1$. Classificali per $m=3$ e per $m=2$.
>>> soluzione
**Con $m=3$.** Interni $1$ e $2$; bordo $0$ e $3$; rumore $7$ e $8$, che hanno due punti ciascuno.
---
**Con $m=2$.** Tutti interni: gruppi $\{0,1,2,3\}$ e $\{7,8\}$.
:::

::: esercizio Effetto catena [medio]
Cento punti su una retta, a distanza $1$ l'uno dall'altro. Quanto distano, con legame singolo e con legame completo, i due estremi dell'albero? Che cosa vede ciascuno, se la catena unisce due nuvole compatte?
>>> soluzione
**Singolo.** Tutto si fonde ad altezza $1$. **Completo.** L'ultima fusione è a $99$.
---
**Le nuvole.** Il singolo vede una cosa sola, nuvole e catena insieme. Il completo spezza la catena in pezzi e tiene distinte le nuvole.
:::

::: esercizio Formula di aggiornamento di Lance e Williams [medio]
Dopo avere fuso $A$ e $B$, mostra che la distanza media fra $A\cup B$ e $C$ è $\tfrac{|A|\,\bar d(A,C)+|B|\,\bar d(B,C)}{|A|+|B|}$. Perché questa formula fa risparmiare molto lavoro?
>>> soluzione
**Il conto.** La somma delle distanze fra $A\cup B$ e $C$ è $|A||C|\bar d(A,C)+|B||C|\bar d(B,C)$. Si divide per $(|A|+|B|)|C|$.
---
**Il risparmio.** Le distanze fra i punti si calcolano una volta. Poi ogni fusione aggiorna una riga della tabella.
:::

::: esercizio Indipendenza dall'ordine dei dati [avanzato]
Nel metodo della densità mostra che i gruppi di punti interni dipendono soltanto da $\varepsilon$ e $m$, mentre un punto di bordo può cambiare gruppo secondo l'ordine in cui si leggono i dati. Costruisci un esempio su una retta.
>>> soluzione
**Gli interni.** Essere interno dipende dalle distanze. I gruppi di interni sono le parti connesse del grafo che li unisce a distanza $\le\varepsilon$: nessun ordine vi compare.
---
**Il bordo.** Un punto di bordo può essere vicino a interni di due gruppi, e lo prende il primo che arriva.
---
**L'esempio.** $\varepsilon=1$, $m=4$: punti $0;\,0{,}2;\,0{,}4;\,0{,}6;\,1{,}6;\,2{,}6;\,2{,}8;\,3{,}0;\,3{,}2$. Il punto $1{,}6$ ha tre vicini contando se stesso, quindi sta al bordo, a distanza $1$ da $0{,}6$ e da $2{,}6$, che sono interni di gruppi diversi.
:::

## Hai capito? {#domande}

::: domanda Riconoscimento dell'assenza di gruppi
Quale metodo può rispondere «qui non ci sono gruppi, soltanto punti sparsi»?
( ) Le $k$ medie. | Restituiscono sempre $k$ gruppi, anche in una nuvola uniforme.
( ) L'albero, tagliato a un'altezza qualunque. | Mette ogni punto in un gruppo, magari da solo, e tocca a chi guarda decidere.
(x) La densità. | Se nessun punto ha abbastanza vicini, tutti sono rumore.
:::

::: domanda Livello di taglio di un dendrogramma
In un dendrogramma le fusioni avvengono a $0{,}4$; $0{,}5$; $0{,}6$; $0{,}7$; $3{,}1$. Quanti gruppi suggerisce?
( ) Cinque, quante le fusioni. | Le fusioni sono sempre una in meno dei punti.
( ) Uno, perché alla fine tutto si fonde. | Succede in ogni albero. Conta a quale prezzo.
(x) Due: fra $0{,}7$ e $3{,}1$ non accade nulla. | Tagliando in quel vuoto manca una sola fusione.
:::

::: domanda Scelta del metodo per dati geografici
Vuoi trovare i paesi a partire dalla posizione delle case. I paesi seguono valli e coste, e ci sono cascine isolate. Da dove cominci?
( ) Dal legame singolo, senza altro. | Bastano poche cascine in fila per unire due paesi.
(x) Dalla densità. | Forme qualunque, numero ignoto, punti isolati da lasciare fuori: è il suo terreno.
( ) Dalle $k$ medie, con $k$ grande. | Un paese lungo una valle verrebbe tagliato in fette, e ogni cascina assegnata.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'albero fonde i gruppi più vicini e ricorda a quale distanza; il taglio si sceglie dopo.
- Il legame singolo segue ogni forma e cade nei ponti; il completo vuole gruppi compatti.
- La densità chiama gruppo una zona fitta, e lascia fuori i punti isolati.
- Ogni metodo contiene una definizione di gruppo: si sceglie guardando la forma dei dati.
:::

**Prima di questa lezione**: [Algoritmo delle k medie e modelli a miscuglio](unit:raggruppamento-2).

**Dopo questa lezione**: [Scelta del numero di gruppi](unit:raggruppamento-4).

**Per approfondire**: M. Ester, H.-P. Kriegel, J. Sander, X. Xu, «A Density-Based Algorithm for Discovering Clusters», *KDD*, 1996; T. Hastie, R. Tibshirani, J. Friedman, *The Elements of Statistical Learning*, capitolo 14.
