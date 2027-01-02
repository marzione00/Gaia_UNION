---
unit: ordinamento-e-ricerca-2
titolo: Limite inferiore dei confronti
sottotitolo: Perché nessuno, mai, ordinerà un elenco qualunque con meno di log₂ n! domande
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Esistenza di un limite inferiore
Ordinare un milione di elementi per inserimento costa in media $250$ miliardi di confronti. Per fusione ne bastano meno di venti milioni. Viene da sperare che un'idea ancora migliore ne chieda dieci, o due. Quanto si può scendere? E come si dimostra qualcosa su **tutti** gli algoritmi, compresi quelli che nessuno ha ancora inventato?
:::

Sembra impossibile ragionare su programmi sconosciuti. Eppure basta guardare che cosa hanno in comune: fanno domande con due risposte, e alla fine devono distinguere un caso dall'altro.

## L'idea in parole {#idea}

::: idea Il gioco delle venti domande
Un amico pensa a un oggetto e tu puoi fare domande da sì o no. Con una domanda distingui due oggetti, con due al più quattro, con venti al più $2^{20}$, circa un milione. Se gli oggetti possibili sono due milioni, venti domande sono **troppo poche**, per quanto tu sia abile. Due oggetti avranno ricevuto le stesse venti risposte.
:::

Ordinare è questo gioco. L'oggetto misterioso è l'**ordine** in cui sono arrivati gli elementi, e di ordini possibili ce ne sono $n!$. Ogni confronto è una domanda.

L'analogia ha due limiti.

- Nel gioco puoi inventare qualunque domanda. Un ordinamento per confronti può chiedere soltanto «chi è più piccolo fra questi due?», e a volte questo costringe a fare una domanda in più.
- L'amico ha scelto un oggetto. Qui il limite riguarda il caso **peggiore**: con fortuna si può finire prima.

## L'esperimento guidato {#esperimento}

::: previsione Confronti per tre elementi
Tre numeri diversi in ordine sconosciuto. Bastano sempre due confronti per ordinarli?
( ) Sì, scegliendo bene quali.
(x) No, a volte ne servono tre.
( ) No, ne servono sempre tre.
( ) Ne servono sei, uno per ordine possibile.
>>> esito
Due confronti hanno al più quattro esiti, e gli ordini possibili sono sei: qualcuno resterebbe indistinto. Con fortuna due bastano: se $a<b$ e $b<c$ è finita. Nel caso peggiore ne servono tre, e tre bastano.
:::

::: laboratorio ordina
{"vista":"decisioni","scelte":[{"nome":"20, 10, 30","valori":[20,10,30]},{"nome":"30, 20, 10","valori":[30,20,10]},{"nome":"10, 20, 30","valori":[10,20,30]}]}
---
Segui la strada accesa dall'alto. Quante domande fa ciascuna fila? Conta le foglie dell'albero: perché sono proprio sei?
:::

Ogni algoritmo che ordina tre elementi si può disegnare così: un nodo per confronto, due rami per le risposte, una foglia per ogni ordine. Le foglie devono essere almeno sei, una per ordine, e un albero con sei foglie ha almeno tre piani di domande.

## Il formalismo {#formalismo}

::: definizione Albero di decisione
L'**albero di decisione** di un ordinamento per confronti su $n$ elementi ha in ogni nodo interno un confronto $a_i<a_j$, con un ramo per ogni risposta, e in ogni foglia un ordine finale. I confronti fatti su un certo ingresso sono i nodi interni lungo la sua strada; nel caso peggiore sono l'altezza dell'albero.
:::

::: lettura Perché log₂ n!
{"w":440,"h":218,"items":[{"t":"line","p":[220,41,120,67],"c":"force2","w":2,"parte":"p"},{"t":"line","p":[220,41,320,67],"c":"force2","w":2,"parte":"p"},{"t":"line","p":[120,97,166,123],"c":"force2","w":2,"parte":"p"},{"t":"line","p":[320,97,366,123],"c":"force2","w":2,"parte":"p"},{"t":"line","p":[120,97,44,123],"c":"muted","w":1.8,"parte":"f"},{"t":"line","p":[166,153,120,179],"c":"muted","w":1.8,"parte":"f"},{"t":"line","p":[166,153,196,179],"c":"muted","w":1.8,"parte":"f"},{"t":"line","p":[320,97,274,123],"c":"muted","w":1.8,"parte":"f"},{"t":"line","p":[366,153,328,179],"c":"muted","w":1.8,"parte":"f"},{"t":"line","p":[366,153,404,179],"c":"muted","w":1.8,"parte":"f"},{"t":"poly","pts":[[186,11],[254,11],[254,41],[186,41]],"close":true,"c":"force2","w":2,"parte":"p"},{"t":"text","p":[220,31],"s":"a < b","c":"force2","size":15,"parte":"p"},{"t":"poly","pts":[[86,67],[154,67],[154,97],[86,97]],"close":true,"c":"force2","w":2,"parte":"p"},{"t":"text","p":[120,87],"s":"b < c","c":"force2","size":15,"parte":"p"},{"t":"poly","pts":[[286,67],[354,67],[354,97],[286,97]],"close":true,"c":"force2","w":2,"parte":"p"},{"t":"text","p":[320,87],"s":"a < c","c":"force2","size":15,"parte":"p"},{"t":"poly","pts":[[132,123],[200,123],[200,153],[132,153]],"close":true,"c":"force2","w":2,"parte":"p"},{"t":"text","p":[166,143],"s":"a < c","c":"force2","size":15,"parte":"p"},{"t":"poly","pts":[[332,123],[400,123],[400,153],[332,153]],"close":true,"c":"force2","w":2,"parte":"p"},{"t":"text","p":[366,143],"s":"b < c","c":"force2","size":15,"parte":"p"},{"t":"poly","pts":[[20,124],[68,124],[68,152],[20,152]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[44,143],"s":"abc","c":"force","size":15,"parte":"f"},{"t":"poly","pts":[[96,180],[144,180],[144,208],[96,208]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[120,199],"s":"acb","c":"force","size":15,"parte":"f"},{"t":"poly","pts":[[172,180],[220,180],[220,208],[172,208]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[196,199],"s":"cab","c":"force","size":15,"parte":"f"},{"t":"poly","pts":[[250,124],[298,124],[298,152],[250,152]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[274,143],"s":"bac","c":"force","size":15,"parte":"f"},{"t":"poly","pts":[[304,180],[352,180],[352,208],[304,208]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[328,199],"s":"bca","c":"force","size":15,"parte":"f"},{"t":"poly","pts":[[380,180],[428,180],[428,208],[380,208]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[404,199],"s":"cba","c":"force","size":15,"parte":"f"},{"t":"text","p":[158,46],"s":"sì","c":"muted","size":13},{"t":"text","p":[284,46],"s":"no","c":"muted","size":13},{"t":"text","p":[14,178],"s":"3 domande","c":"force3","size":14,"a":"start","parte":"r"}]}
---
$$\parte{p}{2^{\,p}}\;\ge\;\text{foglie}\;\ge\;\parte{f}{n!}\qquad\Longrightarrow\qquad\parte{r}{p\ge\log_2n!}$$

[p] $2^p$ : con $p$ domande una dopo l'altra si distinguono al più $2^p$ casi
[f] $n!$ : i casi da distinguere: se due ordini finissero nella stessa foglia, uno dei due uscirebbe sbagliato
[r] $\log_2n!$ : quindi nel caso peggiore servono almeno tante domande
:::

::: legge Limite inferiore dell'ordinamento
Ogni algoritmo che ordina $n$ elementi usando soltanto confronti ne fa, nel caso peggiore, almeno

$$\lceil\log_2n!\rceil\;\ge\;n\log_2n-1{,}443\,n.$$
:::

| $n$ | $\lceil\log_2n!\rceil$ | fusione, caso peggiore | inserimento |
|---|---|---|---|
| $3$ | $3$ | $3$ | $3$ |
| $5$ | $7$ | $8$ | $10$ |
| $10$ | $22$ | $25$ | $45$ |
| $1000$ | $8530$ | $8977$ | $499\,500$ |

L'ordinamento per fusione sta a pochi punti percentuali dal limite: l'idea «ancora migliore» non può esistere, finché si fanno confronti.

**Ordinare senza confronti.** Il teorema ha un'ipotesi, e chi la rompe passa sotto. Se le chiavi sono numeri fra $0$ e $99$ si contano quante volte compare ciascuno: nessun confronto, una passata. La prossima lezione lo mette alla prova.

::: definizione Ordinamento stabile
Un ordinamento è **stabile** se due elementi con la stessa chiave escono nell'ordine in cui sono entrati.
:::

La stabilità permette di ordinare per più criteri: prima per nome, poi per città con un metodo stabile, e dentro ogni città i nomi restano in ordine. Fusione e inserimento sono stabili; la selezione, che scambia elementi lontani, può rovesciare due uguali.

::: approfondimento Ordinamento di Ford e Johnson
Nel suo libro di giochi matematici il polacco Hugo Steinhaus chiedeva come ordinare dei giocatori di tennis con meno partite possibile, e congetturava la risposta. Nel $1959$ Lester Ford e Selmer Johnson trovarono un metodo che faceva meglio: accoppiare tutti, ordinare i vincitori, e infilare gli altri scegliendo ogni volta gruppi di grandezza giusta. Con $12$ giocatori usa $30$ partite, mentre $\lceil\log_212!\rceil$ è $29$. Chi aveva ragione, il limite o il metodo? Nel $1965$ Mark Wells fece esplorare tutti gli alberi a un calcolatore, e la risposta fu $30$: il limite dice quante domande servono **almeno**, e a volte nessun albero lo raggiunge. Per numeri più grandi di giocatori la risposta esatta è arrivata soltanto da enormi ricerche al calcolatore, e oltre una certa soglia è ancora ignota.
:::

## Le dimostrazioni {#dimostrazione}

**Le foglie.** Un albero in cui ogni nodo ha al più due rami e la strada più lunga ha $p$ nodi interni ha al più $2^p$ foglie: vero per $p=0$, e aggiungendo una domanda in cima si uniscono due alberi con al più $2^{p-1}$ foglie ciascuno.

**Una foglia per ordine.** Supponiamo che due ordini di arrivo diversi degli stessi $n$ valori seguano la stessa strada fino alla stessa foglia. L'algoritmo ha ricevuto le stesse risposte, quindi muove gli elementi nello stesso modo. Gli stessi spostamenti applicati a due file diverse danno due file diverse, e una sola può essere ordinata. L'algoritmo sbaglia sull'altra. Perciò $2^p\ge n!$. $\square$

**Quanto vale il logaritmo.** Dalla serie dell'esponenziale $e^n>\tfrac{n^n}{n!}$, cioè $n!>\bigl(\tfrac ne\bigr)^n$. Quindi $\log_2n!>n\log_2n-n\log_2e$, e $\log_2e\approx1{,}4427$. $\square$

## Esempi svolti {#esempi}

::: esempio Cinque elementi in sette confronti
$\log_2120\approx6{,}9$: servono almeno $7$ confronti. La fusione nel caso peggiore ne usa $8$. Trova un metodo con $7$.

**Primi tre.** Confronta $a$ con $b$ e $c$ con $d$: sia $a<b$, $c<d$. Confronta $b$ con $d$: sia $b<d$. Ora $a<b<d$ e $c<d$.

**Il quinto.** Infila $e$ nella catena $a<b<d$ cominciando da $b$: due confronti. Ora quattro elementi sono in fila.

**L'ultimo.** $c$ sta prima di $d$, e davanti a $d$ ci sono al più tre elementi, $a$, $b$ e forse $e$: altri due confronti. In tutto $3+2+2=7$. Il trucco è infilare fra $3$ elementi, che sfrutta due domande fino in fondo.
:::

::: esempio Massimo e secondo massimo
Per trovare il massimo di $n$ elementi servono $n-1$ confronti: ognuno degli altri deve perdere almeno una volta. Quanti per avere anche il **secondo**?

**A torneo.** Con $n=8$ si gioca a eliminazione: $4+2+1=7$ partite.

**Chi può essere secondo.** Soltanto chi ha perso contro il campione, cioè i suoi $3$ avversari. Altre $2$ partite: $9$ in tutto.

**In generale.** $n-1+\lceil\log_2n\rceil-1$, e si dimostra che meno è impossibile. Il metodo ingenuo ne usa $2n-3=13$.
:::

Il programma costruisce per piccoli $n$ il miglior albero possibile, provando tutte le strategie, e lo confronta con $\log_2n!$ e con la fusione.

```python Il miglior albero possibile
from functools import cache
from itertools import combinations, permutations
from math import ceil, factorial, log2

@cache
def minimo(casi):
    """Domande necessarie, nel caso peggiore, per distinguere questi ordini."""
    if len(casi) <= 1:
        return 0
    n, meglio = len(next(iter(casi))), 99
    soglia = ceil(log2(len(casi)))
    tagli = []
    for i, j in combinations(range(n), 2):
        si = frozenset(p for p in casi if p[i] < p[j])
        tagli.append((max(len(si), len(casi) - len(si)), i, j, si))
    for grande, _, _, si in sorted(tagli, key=lambda t: t[:3]):
        if grande == len(casi) or 1 + ceil(log2(grande)) >= meglio:
            continue
        meglio = min(meglio, 1 + max(minimo(si), minimo(casi - si)))
        if meglio == soglia:
            break
    return meglio

def fusione(n):
    return 0 if n < 2 else fusione(n // 2) + fusione(n - n // 2) + n - 1

print("n  log2 n!  albero  fusione")
for n in range(2, 7):
    print(f"{n}{log2(factorial(n)):9.2f}{minimo(frozenset(permutations(range(n)))):8}{fusione(n):9}")
print([ceil(sum(log2(k) for k in range(1, n + 1))) for n in (10, 100, 1000)], [fusione(n) for n in (10, 100, 1000)])
>>> uscita
n  log2 n!  albero  fusione
2     1.00       1        1
3     2.58       3        3
4     4.58       5        5
5     6.91       7        8
6     9.49      10       11
[22, 525, 8530] [25, 573, 8977]
```

Fino a sei elementi il miglior albero raggiunge il limite arrotondato. La fusione paga qualcosa in più da cinque in poi.

## Gli errori tipici {#errori}

::: errore Limite inferiore letto come garanzia
$\log_2n!$ dice che sotto quel numero è impossibile scendere nel caso peggiore. Che lo si possa raggiungere va dimostrato a parte, mostrando un algoritmo; per dodici elementi è falso.
:::

::: errore Ipotesi del limite trascurata
«Ordinare costa almeno $n\log_2n$» vale per chi usa **soltanto confronti**. Un conteggio su chiavi piccole è più veloce, e il teorema resta vero.
:::

::: errore Caso peggiore confuso con caso generico
Su dati già in ordine l'inserimento fa $n-1$ confronti, meno di $\log_2n!$. Nessuna contraddizione: la strada più lunga dell'albero è un'altra.
:::

## Esercizi {#esercizi}

::: esercizio Limite per quattro elementi [base]
Quanti confronti servono almeno per ordinare quattro elementi nel caso peggiore? La fusione quanti ne usa? È ottima?
>>> soluzione
**Il limite.** $4!=24$ e $2^4=16<24\le32=2^5$: almeno $5$.
---
**La fusione.** Due coppie, un confronto ciascuna; fondere due file da due ne costa al più $3$. Totale $5$: ottima.
:::

::: esercizio Stabilità dell'ordinamento per selezione [base]
Ordina per selezione le coppie $(2,a),(2,b),(1,c)$ guardando soltanto il numero. In che ordine escono $a$ e $b$? E per inserimento?
>>> soluzione
**Selezione.** Il minimo $(1,c)$ si scambia con il primo: $(1,c),(2,b),(2,a)$. I due uguali si sono rovesciati.
---
**Inserimento.** $(2,b)$ si ferma dopo $(2,a)$, perché $2$ non è maggiore di $2$. Poi $(1,c)$ passa davanti a entrambi: $(1,c),(2,a),(2,b)$. Stabile.
:::

::: esercizio Moneta falsa fra nove [medio]
Fra $9$ monete una è più leggera. Con una bilancia a due piatti, che ha **tre** esiti, quante pesate servono almeno? Trova un metodo che le raggiunge. E se la falsa è una fra $13$, più leggera **o** più pesante: tre pesate possono dire sempre qual è e com'è?
>>> soluzione
**Il limite.** $p$ pesate distinguono al più $3^p$ casi: $3^2=9$, almeno due.
---
**Il metodo.** Tre contro tre: si sa in quale terzina è la falsa. Poi una contro una dentro la terzina.
---
**Tredici.** I casi sono $26$ e $3^3=27$: il conteggio lascia aperta la porta. Guardiamo la prima pesata, $k$ contro $k$. Se pende restano $2k$ casi, e due pesate ne distinguono $9$: $k\le4$. Se resta pari ne avanzano almeno $5$, cioè $10$ casi: troppi. Tre pesate sono poche. Il limite del conteggio è necessario, e qui è insufficiente.
:::

::: esercizio Minimo e massimo simultanei [medio]
Trova minimo e massimo di $8$ numeri con $10$ confronti. Quanti ne servono in generale con lo stesso metodo, per $n$ pari? Quanto si risparmia rispetto a due ricerche separate?
>>> soluzione
**Il metodo.** Si confrontano a coppie: $4$ confronti. Il massimo sta fra i $4$ vincitori, $3$ confronti; il minimo fra i $4$ perdenti, altri $3$. Totale $10$.
---
**In generale.** $\tfrac n2+2(\tfrac n2-1)=\tfrac{3n}2-2$.
---
**Il risparmio.** Due ricerche costano $2n-2$: circa un terzo in più del necessario. Il primo confronto di ogni coppia lavora per tutte e due le domande.
:::

::: esercizio Limite inferiore nel caso medio [avanzato]
Un algoritmo può essere lento nel caso peggiore e veloce quasi sempre? Dimostra che, su ordini tutti ugualmente probabili, il numero medio di confronti è almeno $\log_2n!$. Suggerimento: per le profondità $p_1,\dots,p_m$ delle foglie vale $\sum2^{-p_i}\le1$.
>>> soluzione
**La disuguaglianza.** Scendendo a caso, con una moneta a ogni nodo, si arriva alla foglia $i$ con probabilità $2^{-p_i}$. Le probabilità sommano al più $1$.
---
**La media.** Siano $m=n!$ le foglie raggiunte, ciascuna con peso $\tfrac1m$. La funzione $2^{-x}$ è convessa, quindi $2^{-\bar p}\le\tfrac1m\sum2^{-p_i}\le\tfrac1m$, dove $\bar p$ è la profondità media.
---
**La conclusione.** $2^{\bar p}\ge m$, cioè $\bar p\ge\log_2n!$. Il caso peggiore e quello medio hanno lo stesso limite: nessun metodo a confronti è molto veloce «quasi sempre». È lo stesso conto che dà l'entropia di $n!$ casi equiprobabili. $\square$
:::

## Hai capito? {#domande}

::: domanda Numero di foglie di un albero di decisione
Perché un albero che ordina $n$ elementi deve avere almeno $n!$ foglie?
( ) Perché fa $n!$ confronti. | I confronti sono i nodi interni di una strada, molti meno.
(x) Perché ordini di arrivo diversi richiedono spostamenti diversi. | Nella stessa foglia riceverebbero lo stesso trattamento.
( ) Perché ogni elemento può finire in $n$ posti. | Darebbe $n^n$, che conta anche posti doppi.
:::

::: domanda Prestazione incompatibile con il limite
Un'azienda annuncia un metodo che ordina qualunque elenco di un milione di elementi con dieci milioni di confronti. Che cosa rispondi?
( ) Bisogna provarlo su molti elenchi. | Nessuna prova può smentire un teorema.
(x) È impossibile: ne servono almeno $18{,}5$ milioni nel caso peggiore. | $\log_2(10^6!)\approx18{,}49$ milioni.
( ) È plausibile con calcolatori abbastanza veloci. | Il limite riguarda il numero di domande, e la velocità è estranea.
:::

::: domanda Utilità della stabilità
Un elenco è ordinato per data. Lo si riordina per cliente con un metodo stabile. Che cosa si ottiene?
( ) Le date in ordine in tutto l'elenco. | Il secondo ordinamento ha la precedenza.
( ) I clienti in ordine, e le date di ciascuno alla rinfusa. | Accadrebbe con un metodo instabile.
(x) I clienti in ordine, e per ciascuno le date in ordine. | A parità di cliente resta l'ordine precedente.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con $p$ domande da sì o no si distinguono al più $2^p$ casi.
- Ordinare per confronti richiede almeno $\log_2n!\approx n\log_2n-1{,}44\,n$ domande.
- Un limite inferiore parla di tutti gli algoritmi, sotto un'ipotesi precisa.
- Un ordinamento stabile conserva l'ordine degli uguali.
:::

**Prima di questa lezione**: [Ordinamenti elementari e inversioni](unit:ordinamento-e-ricerca-1), [Sorpresa ed entropia](unit:entropia-e-informazione-1).

**Dopo questa lezione**: [Ordinamento rapido e ordinamento per conteggio](unit:ordinamento-e-ricerca-3).

**Per approfondire**: D. E. Knuth, *The Art of Computer Programming*, volume 3, la sezione sull'ordinamento con il minimo numero di confronti; T. H. Cormen e altri, *Introduction to Algorithms*, il capitolo sull'ordinamento in tempo lineare.
