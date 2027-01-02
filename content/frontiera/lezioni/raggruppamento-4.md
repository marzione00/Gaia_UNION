---
unit: raggruppamento-4
titolo: Scelta del numero di gruppi
sottotitolo: Confrontarsi con il caso, con sé stessi e con chi conosce il campo
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Verifica di una segmentazione di clienti
Un consulente presenta quattro tipi di clienti, ognuno con un nome e un colore. I dati erano una nuvola sola, senza alcuna divisione. Il metodo gliene ha dati quattro perché quattro ne aveva chiesti. Come si poteva accorgersene prima della riunione?
:::

Le domande sono due. Quanti gruppi convengono, se gruppi ci sono? E soprattutto: ce ne sono? Nessuna formula risponde con certezza. Ci sono però prove che un raggruppamento inventato fatica a superare.

## L'idea in parole {#idea}

::: idea Costellazioni
Da sempre gli uomini vedono figure nelle stelle. Popoli diversi, davanti allo stesso cielo, hanno disegnato figure diverse: segno che le figure stanno negli occhi. Le Pleiadi invece le hanno viste quasi tutti. Per sapere se un gruppo di stelle è davvero un gruppo si può spargere lo stesso numero di stelle a caso, molte volte, e contare quanto spesso ne compare uno così fitto.
:::

Due prove, dunque: il confronto con il caso, e l'accordo fra osservatori diversi.

L'analogia ha due limiti.

- «A caso» può voler dire molte cose. Va detto quale nuvola senza gruppi si usa come termine di paragone.
- Le Pleiadi hanno una spiegazione fisica: sono nate insieme. È quella, alla fine, che convince.

## L'esperimento guidato {#esperimento}

::: previsione Inerzia e numero di gruppi
Su una nuvola di ottanta punti provi da uno a ottanta gruppi e tieni il numero con l'inerzia più bassa. Quale vince?
( ) Il numero vero.
( ) Uno.
( ) Dipende dalla forma della nuvola.
(x) Ottanta.
>>> esito
Con un centro per punto l'inerzia è zero. È lo stesso inganno del polinomio che passa per tutti i dati: un punteggio che migliora sempre va confrontato con quanto migliorerebbe da solo.
:::

::: laboratorio raggruppa
{"vista":"quanti"}
---
Cambia la nuvola e il numero di gruppi, e guarda che cosa consigliano la sagoma e il confronto con il caso. Su quali nuvole sbagliano entrambi?
:::

## Il formalismo {#formalismo}

**Il gomito.** Si disegna l'inerzia $W_k$ in funzione di $k$. Fino al numero giusto scende in fretta, poi piano: il punto in cui piega suggerisce la risposta. Spesso il gomito è dubbio, e ognuno lo vede dove vuole.

::: lettura La sagoma
{"w":420,"h":186,"items":[{"t":"line","p":[142,92,62,60],"c":"force","w":2.2,"parte":"a"},{"t":"line","p":[142,92,52,108],"c":"force","w":2.2,"parte":"a"},{"t":"line","p":[142,92,92,132],"c":"force","w":2.2,"parte":"a"},{"t":"line","p":[142,92,104,44],"c":"force","w":2.2,"parte":"a"},{"t":"line","p":[142,92,300,60],"c":"force2","w":1.6,"dash":true,"parte":"b"},{"t":"line","p":[142,92,330,96],"c":"force2","w":1.6,"dash":true,"parte":"b"},{"t":"line","p":[142,92,296,130],"c":"force2","w":1.6,"dash":true,"parte":"b"},{"t":"line","p":[142,92,352,58],"c":"force2","w":1.6,"dash":true,"parte":"b"},{"t":"line","p":[142,92,362,128],"c":"force2","w":1.6,"dash":true,"parte":"b"},{"t":"circle","p":[62,60,7],"c":"force"},{"t":"circle","p":[52,108,7],"c":"force"},{"t":"circle","p":[92,132,7],"c":"force"},{"t":"circle","p":[104,44,7],"c":"force"},{"t":"circle","p":[300,60,7],"c":"force2"},{"t":"circle","p":[330,96,7],"c":"force2"},{"t":"circle","p":[296,130,7],"c":"force2"},{"t":"circle","p":[352,58,7],"c":"force2"},{"t":"circle","p":[362,128,7],"c":"force2"},{"t":"circle","p":[142,92,9],"c":"accent"},{"t":"text","p":[80,172],"s":"a: distanza da casa","size":15,"c":"force","parte":"a"},{"t":"text","p":[306,172],"s":"b: distanza dai vicini","size":15,"c":"force2","parte":"b"},{"t":"text","p":[200,26],"s":"s = 0,60","size":17,"c":"accent"}]}
---
Per il punto al centro del disegno i vicini di casa sono molto più vicini degli altri, e la sagoma vale $0{,}60$.

$$s_i=\frac{\parte{b}{b_i}-\parte{a}{a_i}}{\max(a_i,b_i)}$$

[a] distanza da casa : la distanza media del punto dagli altri del suo gruppo
[b] distanza dai vicini : la distanza media dal gruppo più vicino fra gli altri
:::

$s_i$ sta fra $-1$ e $1$. Vicino a $1$ il punto è ben collocato, vicino a $0$ è di confine, sotto zero starebbe meglio altrove. Si sceglie il $k$ con la sagoma media più alta. Con un gruppo solo la sagoma è indefinita, quindi questo metodo consiglia sempre almeno due gruppi.

::: definizione Statistica dello scarto
Si spargono molte nuvole di $n$ punti uniformi nello stesso rettangolo dei dati, e per ognuna si calcola l'inerzia migliore. Lo scarto è

$$G_k=\overline{\ln W_k^{\,\text{caso}}}-\ln W_k.$$

Si prende il $k$ più piccolo il cui scarto raggiunge il più alto, a meno della sua incertezza.
:::

| gruppi | tre nuvole: sagoma | scarto dal caso | una nuvola: sagoma | scarto dal caso |
|---|---|---|---|---|
| $1$ | manca | $0{,}11$ | manca | $0{,}52\pm0{,}06$ |
| $2$ | $0{,}47$ | $0{,}15$ | $0{,}38$ | $0{,}54\pm0{,}06$ |
| $3$ | $0{,}66$ | $0{,}95$ | $0{,}35$ | $0{,}37$ |
| $4$ | $0{,}55$ | $0{,}72$ | $0{,}37$ | $0{,}27$ |

Sulle tre nuvole i due metodi concordano. Su quella unica lo scarto risponde **uno**, e la sagoma ne propone comunque qualcuno, con valori bassi.

**Con le campane** c'è una strada in più. La verosimiglianza sale con il numero di campane, e si paga ogni parametro: il criterio $\mathrm{BIC}=p\ln n-2\ln L$, con $p$ parametri, va reso minimo.

**L'accordo fra due divisioni.** Si contano le coppie di punti su cui sono d'accordo, insieme in entrambe o separati in entrambe, e si toglie ciò che farebbe la sorte. L'indice vale $1$ se coincidono e in media $0$ se una è casuale. Serve in due modi: per confrontare i gruppi con etichette note, e per misurare la **stabilità**, rifacendo il raggruppamento su sottocampioni.

::: approfondimento Tipi cellulari e raggruppamento
Oggi si può leggere quali geni sono accesi in ogni singola cella, per centinaia di migliaia di cellule. Raggruppandole si scoprono tipi cellulari mai descritti. Nel $2018$ due gruppi di ricerca trovarono così, nelle vie respiratorie, una cellula rara: meno di una su cento, ricchissima del gene che si guasta nella fibrosi cistica. Cambiando il numero di gruppi sarebbe rimasta nascosta dentro un tipo più comune. Per crederci servirono altre prove: colorarla al microscopio, trovarla in laboratori diversi, vedere che cosa succede quando manca.
:::

## Le dimostrazioni {#dimostrazione}

**L'inerzia migliore non sale mai con $k$.** Dalla divisione migliore in $k$ gruppi se ne stacca un punto qualunque, che diventa un gruppo da solo con inerzia zero. Togliere un punto a un gruppo ne abbassa l'inerzia, o la lascia uguale. Quindi esiste una divisione in $k+1$ gruppi con inerzia non maggiore, e la migliore fa almeno altrettanto. $\square$

**Quanto scende senza gruppi.** Dividendo $n$ punti uniformi su un segmento lungo $\ell$ in $k$ parti uguali, ognuna ha $\tfrac nk$ punti con varianza $\tfrac{(\ell/k)^2}{12}$: in tutto $W_k\approx\tfrac{n\ell^2}{12k^2}$. In due dimensioni la discesa è come $\tfrac1k$, in $p$ dimensioni come $k^{-2/p}$. Una curva che scende così segue il caso. $\square$

**L'indice corretto.** Siano $I$ le coppie insieme in entrambe le divisioni, $A$ e $B$ le coppie insieme nella prima e nella seconda, $N=\binom n2$. Se i nomi della seconda sono mescolati a caso, il valore medio di $I$ è $\tfrac{AB}N$. L'indice è

$$\frac{I-\tfrac{AB}N}{\tfrac{A+B}2-\tfrac{AB}N},$$

che vale $1$ se $I=A=B$ e zero quando $I$ è quello atteso dalla sorte. $\square$

## Esempi svolti {#esempi}

::: esempio Calcolo della silhouette
Gruppi $\{1,2,3\}$ e $\{8,10\}$. Trova la sagoma di $3$ e quella di $8$.

**Il $3$.** $a=\tfrac{2+1}2=1{,}5$, $b=\tfrac{5+7}2=6$: $s=\tfrac{4{,}5}6=0{,}75$.

**L'$8$.** $a=2$, $b=\tfrac{7+6+5}3=6$: $s=\tfrac46\approx 0{,}67$.

**La lettura.** Entrambi stanno bene dove sono. Un valore di $0{,}2$ li direbbe di confine.
:::

::: esempio Scelta con il criterio BIC
Alle cento larghezze senza nome si adattano una, due, tre campane. Le verosimiglianze, in logaritmo, sono $-55{,}77$, $-47{,}97$, $-45{,}08$. Quante ne consiglia il BIC?

**I parametri.** $2$, $5$, $8$: due per campana, più le quote.

**I conti.** $\ln100\approx 4{,}605$: $9{,}2+111{,}5\approx 120{,}8$; $23{,}0+95{,}9\approx 119{,}0$; $36{,}8+90{,}2\approx 127{,}0$.

**La lettura.** Vince due, che è la verità, e vince di poco. Con cinquanta fiori invece di cento la risposta potrebbe essere una.
:::

::: esempio Errore comune a più criteri
Una nuvola larga di novanta punti ha accanto due nuvolette fitte di quattordici. La sagoma consiglia $2$ gruppi, lo scarto dal caso $7$. Perché?

**La causa comune.** Entrambi giudicano divisioni fatte con le $k$ medie, che tagliano la nuvola larga e non trovano mai la terna giusta.

**Il rimedio.** Cambiare metodo: un miscuglio di campane con larghezze diverse, o la densità.

**La lettura.** Un criterio sul numero di gruppi vale quanto il metodo che li costruisce.
:::

```python Il confronto con il caso
from math import log
from random import Random

caso = Random(11)
def d2(p, q):
    return (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2

def migliore(P, k):
    w = 1e18
    for _ in range(6):
        C = caso.sample(P, k)
        for _ in range(15):
            G = [[] for _ in C]
            for p in P:
                G[min(range(k), key=lambda m: d2(p, C[m]))].append(p)
            C = [(sum(p[0] for p in g) / len(g), sum(p[1] for p in g) / len(g)) if g else c for g, c in zip(G, C)]
        w = min(w, sum(min(d2(p, c) for c in C) for p in P))
    return log(w)

def nuvola(centri, n, s):
    return [(caso.gauss(a, s), caso.gauss(b, s)) for a, b in centri for _ in range(n)]

for nome, P in (("tre", nuvola([(0, 0), (5, 0), (2, 4)], 20, 0.8)), ("una", nuvola([(0, 0)], 60, 2))):
    lati = [(min(c), max(c)) for c in zip(*P)]
    finte = [[tuple(caso.uniform(a, b) for a, b in lati) for _ in P] for _ in range(12)]
    scarti = [sum(migliore(F, k) for F in finte) / 12 - migliore(P, k) for k in range(1, 6)]
    print(nome, " ".join(f"{s:.2f}" for s in scarti))
>>> uscita
tre -0.11 -0.01 0.96 0.83 0.64
una 0.59 0.34 0.44 0.31 0.27
```

Le colonne vanno da uno a cinque gruppi. Nella prima riga il salto è al tre. Nella seconda nessun numero stacca il primo: la nuvola è una.

## Gli errori tipici {#errori}

::: errore Criterio scelto in base al risultato
Ne esistono decine, e su dati dubbi consigliano numeri diversi. Si sceglie prima quale usare, e si racconta anche il disaccordo.
:::

::: errore Stabilità scambiata per prova
Tagliare una nuvola allungata a metà è un risultato stabilissimo, e i gruppi restano inventati. Un risultato instabile va scartato; uno stabile va ancora difeso.
:::

::: errore Numero vero e numero utile di gruppi
Per ridurre i colori di un'immagine, o dividere la città in zone di consegna, conta il costo. Con otto furgoni i gruppi sono otto.
:::

## Esercizi {#esercizi}

::: esercizio Interpretazione della curva delle inerzie [base]
Le inerzie da uno a sei gruppi sono $900$, $420$, $130$, $112$, $98$, $87$. Dove sta il gomito? Quanto scende in proporzione a ogni passo?
>>> soluzione
**I rapporti.** $0{,}47$; $0{,}31$; $0{,}86$; $0{,}88$; $0{,}89$.
---
**Il gomito** è a tre: fin lì ogni gruppo in più dimezza l'inerzia o fa meglio, poi ne toglie poco più di un decimo.
:::

::: esercizio Silhouette negativa [base]
Gruppi $\{0,1,6\}$ e $\{7,8\}$. Trova la sagoma di $6$. Che cosa suggerisce?
>>> soluzione
**Il conto.** $a=\tfrac{6+5}2=5{,}5$, $b=\tfrac{1+2}2=1{,}5$: $s=\tfrac{1{,}5-5{,}5}{5{,}5}\approx-0{,}73$.
---
**Il suggerimento.** Il $6$ starebbe molto meglio con $7$ e $8$.
:::

::: esercizio Indice di Rand corretto [medio]
Sei punti: la prima divisione è $(a,a,a,b,b,b)$, la seconda $(c,c,d,d,d,d)$. Conta le coppie insieme in entrambe, e calcola l'indice corretto per la sorte.
>>> soluzione
**Le coppie.** Nella prima $3+3=6$; nella seconda $1+6=7$; in entrambe $1$ (i primi due) più $3$ (gli ultimi tre) $=4$. Le coppie totali sono $15$.
---
**L'indice.** Attese $\tfrac{42}{15}=2{,}8$: $\tfrac{4-2{,}8}{6{,}5-2{,}8}\approx 0{,}32$.
---
**La lettura.** Un punto solo cambia posto, e con sei punti l'accordo scende molto.
:::

::: esercizio Statistica gap su dati uniformi [medio]
Punti uniformi in un quadrato: di quanto cala $\ln W_k$ passando da $k$ a $2k$? E con dieci misure indipendenti? Perché il gomito si vede peggio con molte misure?
>>> soluzione
**Il quadrato.** $W_k\propto\tfrac1k$: cala di $\ln2\approx 0{,}69$.
---
**Dieci misure.** $W_k\propto k^{-1/5}$: cala di $\tfrac{\ln2}5\approx 0{,}14$.
---
**Il gomito.** In molte dimensioni la curva è quasi piatta e i punti sono tutti quasi equidistanti: una divisione vera sposta poco l'inerzia.
:::

::: esercizio Costo di una componente aggiuntiva [avanzato]
Aggiungere una campana su una retta costa tre parametri. Con il BIC, di quanto deve crescere $\ln L$ perché convenga, con $n=100$ e con $n=10\,000$? Se due campane vere danno un guadagno di $0{,}078$ per dato, da quale $n$ in poi il criterio le vede?
>>> soluzione
**La condizione.** $2\,\Delta\ln L>3\ln n$: $\Delta>6{,}9$ e $\Delta>13{,}8$.
---
**La soglia.** $0{,}156\,n>3\ln n$. Con $n=80$: $12{,}5<13{,}1$. Con $n=90$: $14{,}0>13{,}5$. Il pareggio è a circa $85$.
---
**La lettura.** Il guadagno cresce come $n$ e il prezzo come $\ln n$: con abbastanza dati ogni differenza vera viene a galla.
:::

## Hai capito? {#domande}

::: domanda Interpretazione di una silhouette bassa
La sagoma media è massima per $k=5$ e vale $0{,}28$. Che cosa ne pensi?
(x) Forse gruppi veri mancano: serve il confronto con il caso. | Valori intorno a $0{,}3$ compaiono anche dove la nuvola è una.
( ) I gruppi sono cinque. | Un massimo c'è sempre, anche in una nuvola sola.
( ) Bisogna provare con $k$ più grande. | Più gruppi dividono di più, senza rendere la struttura più vera.
:::

::: domanda Replicabilità su dati divisi
Dividi i dati a metà, raggruppi ogni metà, e confronti come assegnano gli stessi punti. L'accordo è $0{,}15$. Che cosa fai?
( ) Tieni la metà con l'inerzia più bassa. | Il problema è che le due metà raccontano storie diverse.
(x) Rinunci a dare un significato a quei gruppi. | Un accordo vicino a zero è quello di due divisioni a caso.
( ) Fai la media dei centri. | Centri di gruppi diversi hanno una media priva di senso.
:::

::: domanda Convalida esterna dei gruppi
Tre criteri consigliano quattro gruppi. Che cosa manca per sostenere che i gruppi esistono?
(x) Una differenza fra i gruppi in qualcosa che il metodo non ha usato. | Un'altra misura, un'altra raccolta, una causa: come per i lampi gamma.
( ) Un quarto criterio. | Sarebbe calcolato sugli stessi dati, con gli stessi limiti.
( ) Nulla: tre su tre bastano. | Criteri costruiti sulle stesse distanze sbagliano spesso insieme.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'inerzia scende sempre con il numero di gruppi: da sola non può sceglierlo.
- La sagoma confronta la distanza da casa con quella dai vicini; lo scarto dal caso può rispondere «uno».
- La stabilità scarta i gruppi fragili, senza dimostrare gli altri.
- Un raggruppamento è un'ipotesi: la conferma viene da misure che non ha usato.
:::

**Prima di questa lezione**: [Metodi gerarchici e metodi di densità](unit:raggruppamento-3); [Validazione incrociata](unit:impostazione-e-validazione-3).

**Dopo questa lezione**: [Direzione di massima varianza](unit:analisi-delle-componenti-principali-1).

**Per approfondire**: R. Tibshirani, G. Walther, T. Hastie, «Estimating the Number of Clusters in a Data Set via the Gap Statistic», *Journal of the Royal Statistical Society B*, 2001; P. J. Rousseeuw, «Silhouettes», *Journal of Computational and Applied Mathematics*, 1987.
