---
unit: p-np-e-np-completezza-4
titolo: Strategie per problemi intrattabili
sottotitolo: Il tuo computer risolve ogni giorno problemi NP-completi con migliaia di variabili: ecco come ci riesce
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Risoluzione delle dipendenze di un programma
Premi «installa». Il programma vuole la libreria A dalla versione $2$ in su, A vuole B sotto la $5$, un altro programma già presente vuole B almeno $4$, e così via per migliaia di pezzi. Trovare versioni che vadano tutte d'accordo è un problema **NP-completo**. Eppure dopo un secondo è fatto. Dov'è finita la difficoltà?
:::

«NP-completo» parla di un metodo che sia insieme **esatto**, **veloce** e valido per **ogni** ingresso. Basta rinunciare a una delle tre parole, e si aprono molte strade.

## L'idea in parole {#idea}

::: idea I nodi delle cuffie
Un marinaio cattivo può fare con un filo un nodo che richiede un pomeriggio per essere sciolto. Le cuffie che tiri fuori dalla tasca si sciolgono in un minuto. Dire «sciogliere nodi è difficile» descrive il nodo **peggiore**, preparato apposta. I nodi che capitano hanno una struttura: pochi incroci, capi liberi, tratti già dritti. Chi li scioglie bene impara a riconoscerla.
:::

L'analogia ha due limiti.

- Nodi terribili capitano anche senza marinai cattivi: fra i problemi presi a caso ce n'è una fascia stretta in cui quasi tutti sono faticosi.
- Chi scioglie un filo vede tutto l'intrico. Un programma vede i vincoli uno alla volta, e deve scoprire la struttura cercando.

## L'esperimento guidato {#esperimento}

::: previsione Transizione di fase di 3-SAT
Si prendono formule a caso con $20$ variabili e tre letterali per clausola, e si aumenta il numero delle clausole. Quando la ricerca incontra più vicoli ciechi?
( ) Con pochissime clausole.
( ) Con moltissime clausole.
(x) In mezzo, dove metà delle formule ha soluzione.
( ) È sempre uguale.
>>> esito
Con poche clausole le soluzioni sono tantissime, e se ne trova una subito. Con molte, ogni tentativo si scontra presto con una contraddizione, e la risposta «no» arriva in fretta. In mezzo le soluzioni sono poche o nessuna, e i rami sbagliati sembrano buoni a lungo.
:::

::: laboratorio certificati
{"vista":"soglia","variabili":20,"prove":40,"rapporto":4.3}
---
Sposta il numero di clausole per variabile e guarda le due curve. Poi porta le variabili da $8$ a $30$: che cosa succede alla discesa della prima curva? E all'altezza della seconda?
:::

Con più variabili la discesa si fa ripida. Per formule grandissime diventa quasi un gradino, intorno a $4{,}27$ clausole per variabile: come l'acqua che gela, un piccolo spostamento cambia tutto.

## Il formalismo {#formalismo}

| A che cosa si rinuncia | Che cosa si ottiene | Esempio |
|---|---|---|
| alla velocità garantita | la risposta esatta, spesso presto | programmi per SAT |
| all'esattezza | una risposta vicina, con garanzia | [due volte l'ottimo](unit:progettazione-di-algoritmi-4) |
| a ogni ingresso | esattezza e velocità su una famiglia | alberi, 2-SAT |
| alla grandezza di **un** numero | esattezza e velocità se quel numero è piccolo | copertura con $k$ nodi |

L'ultima riga merita una definizione.

::: definizione Trattabile a parametro fissato
Un problema con un parametro $k$ è **trattabile a parametro fissato** se si risolve in tempo $f(k)\cdot n^c$, con $c$ indipendente da $k$. L'esplosione resta chiusa dentro $f(k)$.
:::

::: legge Copertura a parametro fissato
In un grafo con $m$ archi si decide se esiste una [copertura](unit:p-np-e-np-completezza-2) con al più $k$ nodi in un numero di passi proporzionale a $2^k\,m$.
:::

::: lettura Un arco, due possibilità
{"w":464,"h":190,"items":[{"t":"line","p":[213.8,40.8,134.2,85.2],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[238.2,40.8,317.8,85.2],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[112.5,102.2,77.5,139.8],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[131.5,102.2,166.5,139.8],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[320.5,102.2,285.5,139.8],"c":"force2","w":2.4,"parte":"r"},{"t":"line","p":[339.5,102.2,374.5,139.8],"c":"force2","w":2.4,"parte":"r"},{"t":"circle","p":[226,34,9],"c":"force","fill":"force","parte":"m"},{"t":"circle","p":[122,92,9],"c":"force","fill":"force","parte":"m"},{"t":"circle","p":[330,92,9],"c":"force","fill":"force","parte":"m"},{"t":"circle","p":[68,150,9],"c":"muted","fill":"muted","parte":"m"},{"t":"circle","p":[176,150,9],"c":"force3","fill":"force3","parte":"m"},{"t":"circle","p":[276,150,9],"c":"muted","fill":"muted","parte":"m"},{"t":"circle","p":[384,150,9],"c":"muted","fill":"muted","parte":"m"},{"t":"text","p":[158,58],"s":"prendo a","c":"force2","size":15,"a":"end","parte":"r"},{"t":"text","p":[296,58],"s":"prendo b","c":"force2","size":15,"a":"start","parte":"r"},{"t":"text","p":[82,122],"s":"c","c":"force2","size":15,"a":"end","parte":"r"},{"t":"text","p":[164,122],"s":"d","c":"force2","size":15,"a":"start","parte":"r"},{"t":"text","p":[290,122],"s":"c","c":"force2","size":15,"a":"end","parte":"r"},{"t":"text","p":[374,122],"s":"d","c":"force2","size":15,"a":"start","parte":"r"},{"t":"text","p":[226,18],"s":"arco ab scoperto","c":"force","size":14,"parte":"m"},{"t":"text","p":[176,178],"s":"tutti coperti","c":"force3","size":14},{"t":"arrow","p":[430,34,430,150],"c":"force4","w":2.4,"parte":"k"},{"t":"text","p":[446,98],"s":"k","c":"force4","size":18,"parte":"k"}]}
---
$$\text{passi}\;\approx\;\parte{r}{2}^{\parte{k}{k}}\cdot\parte{m}{m}$$

[r] $2$ : di ogni arco va preso un capo oppure l'altro
[k] $k$ : dopo $k$ nodi presi ci si ferma: la profondità dell'albero
[m] $m$ : a ogni bivio si cerca un arco ancora scoperto
:::

::: legge Numero medio di soluzioni
In una formula a caso con $n$ variabili e $m$ clausole da tre letterali, il numero medio di soluzioni è $2^n\left(\tfrac78\right)^m$. Se $\tfrac mn>5{,}2$, al crescere di $n$ la probabilità che esista una soluzione tende a zero.
:::

::: approfondimento Terne pitagoriche e risolutori SAT
Si possono colorare i numeri interi con due colori in modo che nessuna terna come $3,4,5$, con $a^2+b^2=c^2$, sia di un solo colore? Nel $2016$ Marijn Heule, Oliver Kullmann e Victor Marek tradussero la domanda in una formula e la affidarono a un programma per SAT, per due giorni, su ottocento processori. Fino a $7824$ una colorazione esiste. Con $7825$ è impossibile, e la prova di quel «no» occupava duecento terabyte, controllati da un secondo programma. Il segreto di questi programmi, dagli anni Novanta, è **imparare dagli errori**: davanti a un vicolo cieco ricavano una nuova clausola che ne spiega il motivo, e in quel vicolo non entrano più.
:::

## Le dimostrazioni {#dimostrazione}

**Copertura a parametro fissato.** Se tutti gli archi sono coperti, la risposta è sì. Altrimenti si prende un arco scoperto $ab$: ogni copertura contiene $a$ oppure $b$. Se restano nodi da spendere, si prova con $a$ nella copertura e poi con $b$, ciascuna volta con un nodo in meno a disposizione; se sono finiti, il ramo fallisce. L'albero delle prove ha due rami per bivio e profondità al più $k$, quindi al più $2^{k+1}$ nodi, e in ciascuno si scorrono gli $m$ archi. $\square$

**Numero medio di soluzioni.** Fissiamo una scelta dei valori. Una clausola a caso con tre variabili diverse è falsa soltanto se tutti e tre i segni sono sbagliati, con probabilità $\tfrac18$. Le $m$ clausole sono indipendenti, quindi la scelta le soddisfa tutte con probabilità $\left(\tfrac78\right)^m$. Le scelte sono $2^n$, e per la [linearità della media](unit:variabili-discrete-2) il numero medio di soluzioni è

$$2^n\left(\tfrac78\right)^m=\left(2\left(\tfrac78\right)^{m/n}\right)^{n}.$$

La probabilità che ce ne sia almeno una è al più questa media. La parentesi è minore di $1$ quando $\tfrac mn>\frac{\log2}{\log(8/7)}\approx5{,}19$, e allora la potenza tende a zero. $\square$

**E la soglia vera?** Gli esperimenti la mettono a $4{,}27$, più in basso. Fra $4{,}27$ e $5{,}19$ la media è grande, perché poche formule fortunate hanno un numero enorme di soluzioni, e tutte le altre nessuna.

## Esempi svolti {#esempi}

::: esempio Albero di ricerca limitato
Un museo con $200$ sale e $300$ corridoi vuole sapere se bastano $12$ telecamere.

**A tappeto.** I gruppi di $12$ sale sono $\binom{200}{12}\approx6{,}1\cdot10^{18}$: a un miliardo al secondo, quasi due secoli.

**Un arco alla volta.** Al più $2^{13}=8192$ nodi dell'albero, per $300$ archi: due milioni e mezzo di operazioni, pochi millesimi di secondo.

**Che cosa è cambiato.** Il problema resta NP-completo. È piccolo il numero che conta, $k$.
:::

Il programma nasconde una copertura di $k$ nodi in un grafo che cresce. Prima la ritrova, poi pone la domanda più faticosa: ne bastano $k-1$? La risposta è no, e per esserne certi bisogna percorrere **tutto** l'albero.

```python L'esplosione chiusa in k
import random
from math import comb

def copri(archi, k):
    """Una copertura con al più k nodi, oppure None. Conta le chiamate."""
    global chiamate
    chiamate += 1
    if not archi:
        return set()
    if k == 0:
        return None
    for v in archi[0]:
        resto = copri([e for e in archi if v not in e], k - 1)
        if resto is not None:
            return resto | {v}
    return None

random.seed(7825)
chiamate = 0
print("  n  k-1  chiamate   a tappeto")
for n, k in ((30, 6), (60, 6), (120, 6), (240, 6), (60, 8), (60, 10), (60, 12)):
    nascosti = random.sample(range(n), k)
    archi = {tuple(sorted((random.choice(nascosti), v))) for v in range(n) for _ in range(2)}
    archi = sorted((a, b) for a, b in archi if a != b)
    random.shuffle(archi)
    trovata = copri(archi, k)
    assert all(a in trovata or b in trovata for a, b in archi)
    chiamate = 0
    assert copri(archi, k - 1) is None
    print(f"{n:3}{k - 1:5}{chiamate:10}{comb(n, k - 1):12.1e}")
>>> uscita
  n  k-1  chiamate   a tappeto
 30    5        63     1.4e+05
 60    5        63     5.5e+06
120    5        63     1.9e+08
240    5        63     6.4e+09
 60    7       255     3.9e+08
 60    9      1023     1.5e+10
 60   11      4095     3.4e+11
```

Nelle prime quattro righe il grafo diventa otto volte più grande e le chiamate sono sempre $63=2^6-1$: l'albero intero di profondità $5$. Nelle ultime tre cresce $k$, e a ogni nodo in più il lavoro raddoppia.

## Gli errori tipici {#errori}

::: errore Rinuncia davanti alla NP-completezza
È una frase sul caso peggiore, al crescere di $n$ senza limite. Con $n=30$ si prova tutto; con $n=10\,000$ e una buona struttura spesso si risolve lo stesso. Prima di rinunciare si guardano i dati veri.
:::

::: errore Euristica scambiata per garanzia
Un metodo che finora ha dato buone risposte è un'**euristica**: può fallire domani. Un algoritmo di approssimazione porta con sé una dimostrazione che il fallimento è limitato. In una relazione tecnica la differenza va scritta.
:::

::: errore Crittografia fondata su un problema NP-completo
Alla crittografia serve che siano difficili i casi **estratti a caso** quando si crea una chiave. Molti problemi NP-completi hanno casi tipici facili, e i primi sistemi basati sullo zaino furono violati in pochi anni.
:::

## Esercizi {#esercizi}

::: esercizio Scelta della strategia [base]
Che cosa consiglieresti? (a) Assegnare $9$ turni una volta all'anno. (b) Decidere ogni mattina il giro di $400$ consegne. (c) Invitare più dipendenti possibile a una cena, senza che ci siano insieme un capo e un suo diretto sottoposto.
>>> soluzione
**(a)** Provare tutto: $9!=362\,880$ ordini, meno di un secondo.
---
**(b)** Un'approssimazione o un'euristica: serve un buon giro presto, e l'ottimo esatto vale poco di più.
---
**(c)** La struttura: i rapporti fra capi e sottoposti formano un albero, e sugli alberi l'insieme indipendente è facile (esercizio $3$).
:::

::: esercizio Esponenziale nel parametro e nella dimensione [base]
Una rete ha $n=1000$ nodi e $m=1000$ archi, e si cerca una copertura con $k=20$ nodi. A un miliardo di operazioni al secondo, quanto impiega l'algoritmo da $2^k\,m$ passi? E provare tutti i gruppi, che sono $3{,}4\cdot10^{41}$?
>>> soluzione
**Con il parametro.** $2^{20}\cdot1000\approx1{,}05\cdot10^9$: un secondo.
---
**A tappeto.** Contando un'operazione per gruppo, $3{,}4\cdot10^{32}$ secondi, circa $10^{25}$ anni.
:::

::: esercizio Insieme indipendente in un albero [medio]
In un albero, per ogni nodo $v$ sia $s(v)$ il massimo numero di invitati nel sottoalbero di $v$ se $v$ viene, e $a(v)$ se $v$ resta a casa. Scrivi le due regole e risolvi per un capo con due sottoposti, ciascuno con tre sottoposti.
>>> soluzione
**Le regole.** Se $v$ viene, i figli restano a casa: $s(v)=1+\sum a(f)$. Se manca, ognuno può fare come conviene: $a(v)=\sum\max(s(f),a(f))$.
---
**Le foglie.** $s=1$, $a=0$. **I sottoposti.** $s=1+0=1$, $a=3$.
---
**Il capo.** $s=1+3+3=7$, $a=3+3=6$. Si invitano il capo e i sei in fondo: sette persone. Il lavoro è proporzionale al numero dei nodi.
:::

::: esercizio Nodi obbligati e riduzione a nucleo [medio]
Cerchi una copertura con al più $k$ nodi. Dimostra che un nodo con più di $k$ archi va preso per forza. Dopo aver preso tutti i nodi di questo tipo, resta un budget $k'$: mostra che, se restano più di $k\,k'$ archi, la risposta è no.
>>> soluzione
**Il nodo obbligato.** Lasciandolo fuori, servono tutti i suoi vicini, che sono più di $k$.
---
**Gli archi rimasti.** Ogni nodo rimasto ha al più $k$ archi, e $k'$ nodi ne coprono al più $k\,k'$. Se sono di più, qualcuno resta scoperto.
---
**La conseguenza.** Dopo una pulizia veloce, il problema si riduce a un **nocciolo** con al più $k^2$ archi, qualunque fosse la grandezza del grafo. $\square$
:::

::: esercizio Soglia per clausole più lunghe [avanzato]
Ripeti il ragionamento sul numero medio di soluzioni per clausole con $q$ letterali. Dimostra che oltre $2^q\ln2$ clausole per variabile le formule a caso sono quasi sempre senza soluzione. Usa $\ln(1-t)\le-t$.
>>> soluzione
**La media.** Una clausola è falsa con probabilità $2^{-q}$: il numero medio è $2^n(1-2^{-q})^{m}$.
---
**Il logaritmo.** Con $r=\tfrac mn$: $\tfrac1n\ln(\text{media})=\ln2+r\ln(1-2^{-q})\le\ln2-r\,2^{-q}$.
---
**Il confronto.** Se $r>2^q\ln2$ l'ultimo numero è negativo, e la media tende a zero. Per $q=3$ dà $5{,}55$, un po' peggio di $5{,}19$. Si sa che la soglia vera, per $q$ grande, è vicinissima a $2^q\ln2$. $\square$
:::

## Hai capito? {#domande}

::: domanda Conclusioni lecite dalla NP-completezza
Il problema delle versioni compatibili è NP-completo, e il tuo computer lo risolve in un secondo. Come stanno insieme le due cose?
(x) La difficoltà riguarda i casi peggiori, e quelli veri hanno di solito una struttura favorevole. | Il programma la sfrutta con deduzioni obbligate.
( ) Il computer usa un algoritmo segreto per P uguale NP. | Nessuno ne conosce uno.
( ) La risposta trovata è soltanto approssimata. | Le versioni scelte rispettano tutti i vincoli.
:::

::: domanda Trattabilità a parametro fissato
Due algoritmi per lo stesso problema impiegano $2^k\,n$ e $n^k$ passi. Con $n=10^6$ e $k=10$, quale scegli?
( ) Il secondo, perché è un polinomio in $n$. | L'esponente cresce con $k$: $10^{60}$ passi.
( ) Sono equivalenti, dato che $k$ è fissato. | Differiscono di cinquantuno ordini di grandezza.
(x) Il primo: circa un miliardo di passi. | $2^{10}\cdot10^6\approx10^9$, contro $10^{60}$.
:::

::: domanda Facilità oltre la soglia
Con otto clausole per variabile quasi nessuna formula a caso ha soluzione. Perché la ricerca trova meno fatica che vicino a cinque?
( ) Perché ci sono più soluzioni. | Sono sparite quasi tutte.
(x) Perché ogni scelta sbagliata si scopre prima. | Tanti vincoli producono presto una contraddizione.
( ) Perché le clausole sono più corte. | Hanno sempre tre letterali.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- «NP-completo» esclude, finché $P\ne NP$, un metodo esatto, veloce e valido sempre: si può rinunciare a una delle tre cose.
- I programmi per SAT sono esatti e, sui casi reali, spesso velocissimi.
- Se il numero $k$ che conta è piccolo, l'esplosione si può chiudere in un fattore $f(k)$.
- Fra le formule a caso i casi più faticosi stanno vicino alla soglia fra «quasi sempre sì» e «quasi sempre no».
:::

**Prima di questa lezione**: [Teorema di Cook e Levin](unit:p-np-e-np-completezza-3), [Algoritmi di approssimazione](unit:progettazione-di-algoritmi-4).

**Dopo questa lezione**: [Complessità in spazio](unit:spazio-casualita-e-bqp-1); [QAOA e taglio massimo](unit:metodi-variazionali-vqe-e-qaoa-3).

**Per approfondire**: M. J. H. Heule, O. Kullmann, V. W. Marek, *Solving and Verifying the Boolean Pythagorean Triples Problem via Cube-and-Conquer*, 2016; R. G. Downey, M. R. Fellows, *Fundamentals of Parameterized Complexity*, 2013.
