---
unit: metodi-kernel-3
titolo: Margine morbido
sottotitolo: Quando i gruppi si mescolano: il prezzo di ogni torto
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Classi non separabili e margine morbido
Fra le due specie di iris una strada senza fiori è impossibile, perché qualche *versicolor* ha il petalo di una *virginica*. Il metodo della strada più larga, con la sua regola di zero errori, si rifiuta di rispondere. E anche quando la strada esiste, un solo dato trascritto male può ridurla a un sentiero.
:::

Serve un compromesso: qualche casa può stare sulla strada, pagando. Quanto costa ogni metro di invasione è una scelta, e quella scelta decide che modello si ottiene.

## L'idea in parole {#idea}

::: idea Una multa proporzionale
Il sindaco vuole una strada larga e accetta qualche tettoia che sporge. Chi sporge paga una multa proporzionale ai metri occupati. Se la multa è altissima la strada torna strettissima, pur di evitare ogni tettoia. Se è bassa la strada si allarga e passa sopra molti giardini. Il livello della multa decide il carattere della città.
:::

Nel metodo la multa per unità si chiama $C$.

L'analogia ha due limiti.

- La multa si paga anche stando dalla parte giusta, se si è troppo vicini alla mezzeria.
- Il sindaco conosce il valore di un giardino. Qui $C$ si sceglie provando, con la validazione.

## L'esperimento guidato {#esperimento}

::: previsione Effetto del parametro $C$
Sui petali si passa da $C=0{,}1$ a $C=100$. Che cosa succede alla strada e ai punti che la decidono?
( ) Si allarga, e i punti di supporto aumentano.
(x) Si stringe, e i punti di supporto diminuiscono.
( ) Resta uguale, cambiano gli errori.
( ) Gli errori scendono a zero.
>>> esito
La larghezza passa da $1{,}31$ a $0{,}22$ centimetri e i punti di supporto da $50$ a $12$. Gli errori sui fiori visti sono $5$ nel primo caso e $6$ nel secondo: la multa conta i metri, e un modello può pagare di meno sbagliando un fiore in più.
:::

::: laboratorio margine
{"vista":"morbido","dati":"lune","kernel":"gauss"}
---
Con il kernel a campana muovi $C$ e $\gamma$. Cerca la coppia che sbaglia di meno sui punti mai visti, e guarda che forma ha il confine.
:::

## Il formalismo {#formalismo}

::: lettura Margine morbido
{"w":424,"h":214,"items":[{"t":"rect","p":[150,18,140,164],"c":"accent","vuoto":true,"r":0,"parte":"w"},{"t":"line","p":[220,18,220,182],"c":"accent","w":2,"dash":true},{"t":"arrow","p":[220,32,289,32],"c":"accent","w":2,"parte":"w"},{"t":"arrow","p":[220,32,151,32],"c":"accent","w":2,"parte":"w"},{"t":"circle","p":[60,60,6],"c":"force"},{"t":"circle","p":[100,120,6],"c":"force"},{"t":"circle","p":[44,150,6],"c":"force"},{"t":"circle","p":[150,96,6],"c":"force"},{"t":"circle","p":[120,40,6],"c":"force"},{"t":"circle","p":[84,86,6],"c":"force"},{"t":"circle","p":[330,60,6],"c":"force2"},{"t":"circle","p":[360,130,6],"c":"force2"},{"t":"circle","p":[312,160,6],"c":"force2"},{"t":"circle","p":[290,118,6],"c":"force2"},{"t":"circle","p":[386,84,6],"c":"force2"},{"t":"circle","p":[340,100,6],"c":"force2"},{"t":"arrow","p":[150,66,178,66],"c":"ax","w":2,"parte":"x"},{"t":"circle","p":[185,66,6.5],"c":"force","parte":"x"},{"t":"text","p":[185,53],"s":"0,5","size":15,"c":"ax","parte":"x"},{"t":"arrow","p":[150,140,241,140],"c":"ax","w":2,"parte":"x"},{"t":"circle","p":[248,140,6.5],"c":"force","parte":"x"},{"t":"text","p":[248,127],"s":"1,4","size":15,"c":"ax","parte":"x"},{"t":"arrow","p":[290,88,248,88],"c":"ax","w":2,"parte":"x"},{"t":"circle","p":[241,88,6.5],"c":"force2","parte":"x"},{"t":"text","p":[241,75],"s":"0,7","size":15,"c":"ax","parte":"x"},{"t":"text","p":[220,204],"s":"multa = invasione × C","size":15.5,"c":"ax","parte":"c"}]}
---
Tre punti fuori posto. Misurate in mezze strade, le invasioni valgono $0{,}5$, $0{,}7$ e $1{,}4$: l'ultimo ha superato la metà, ed è dal lato sbagliato.

$$\min_{w,b,\xi}\ \parte{w}{\tfrac12\lVert w\rVert^2}+\parte{c}{C}\sum_i\parte{x}{\xi_i}\qquad\text{con}\quad y_i(w\cdot x_i+b)\ge1-\xi_i,\quad \xi_i\ge0$$

[w] strada larga : lo stesso termine di prima, che spinge ad allargare
[c] prezzo : quanto costa un'unità di invasione; con $C\to\infty$ si torna alla strada senza errori
[x] invasione : zero per chi sta al suo posto, fra $0$ e $1$ per chi è sulla strada dal lato giusto, oltre $1$ per chi è dal lato sbagliato
:::

Nell'ottimo $\xi_i=\max(0,\,1-y_if(x_i))$. Quindi il problema si riscrive come una perdita più un freno:

$$\min_{w,b}\ \sum_i\max\big(0,\,1-y_if(x_i)\big)+\frac1{2C}\lVert w\rVert^2.$$

La perdita si chiama **cerniera**, per la forma del suo grafico. La logistica con il freno ha la stessa struttura, con $\ln(1+e^{-yf})$ al posto della cerniera. Un $C$ grande corrisponde a un freno leggero.

::: legge Coefficienti e posizione dei punti
Nella soluzione $w=\sum\alpha_iy_ix_i$ si ha $0\le\alpha_i\le C$, e

- $\alpha_i=0$: il punto sta fuori dalla strada, dal lato giusto;
- $0<\alpha_i<C$: il punto sta esattamente sul bordo;
- $\alpha_i=C$: il punto sta sulla strada o dal lato sbagliato.
:::

Nessun punto può pesare più di $C$: un dato assurdo ha un'influenza limitata.

| $C$ | larghezza | punti di supporto | errori sui visti | lasciando fuori uno |
|---|---|---|---|---|
| $0{,}1$ | $1{,}31$ | $50$ | $5$ | $7$ |
| $1$ | $0{,}64$ | $24$ | $5$ | $5$ |
| $10$ | $0{,}36$ | $15$ | $5$ | $6$ |
| $100$ | $0{,}22$ | $12$ | $6$ | $7$ |

**Con un kernel** le manopole sono due. La $\gamma$ della campana fissa la distanza oltre cui i punti si ignorano, $C$ quanto si è severi. Si provano insieme, su una griglia di potenze di dieci, con la validazione incrociata. Alcuni programmi usano come nome $\lambda=1/C$, altri dividono per il numero di dati: va controllato.

**Più di due classi.** Si addestra un confine per ogni coppia di classi, $\tfrac{K(K-1)}2$ in tutto, e si fanno votare. Con dieci cifre sono $45$ confini, ognuno su un quinto dei dati.

::: approfondimento Cortes e Vapnik, 1995
Nel $1995$ Corinna Cortes e Vladimir Vapnik pubblicarono il margine morbido, provandolo su cifre scritte a mano prese dalle buste postali. Lo stesso anno, ai laboratori Bell, Vapnik e il suo capo Larry Jackel firmarono due scommesse, con una cena in palio. Jackel sosteneva che entro il $2000$ si sarebbe capito perché le grandi reti neurali funzionano. Vapnik, che entro il $2005$ nessuno sano di mente avrebbe usato reti come quelle di allora. Testimone, Yann LeCun. Persero entrambi. Le macchine a vettori di supporto dominarono per quindici anni, e poi le reti tornarono.
:::

## Le dimostrazioni {#dimostrazione}

**La cerniera.** Fissati $w$ e $b$, ogni $\xi_i$ deve essere almeno $0$ e almeno $1-y_if(x_i)$, e costa. Conviene il valore più piccolo, cioè il massimo fra i due. Sostituendo e dividendo per $C$ si trova la forma con la perdita. $\square$

**Le tre specie.** Con moltiplicatori $\alpha_i$ per i margini e $\mu_i$ per $\xi_i\ge0$, la derivata rispetto a $\xi_i$ dà $C=\alpha_i+\mu_i$: quindi $0\le\alpha_i\le C$. Nell'ottimo $\alpha_i[y_if(x_i)-1+\xi_i]=0$ e $\mu_i\xi_i=0$.

Se $\xi_i>0$ allora $\mu_i=0$ e $\alpha_i=C$. Se $0<\alpha_i<C$ allora $\mu_i>0$, $\xi_i=0$ e $y_if(x_i)=1$. Se $\alpha_i=0$ allora $\xi_i=0$ e $y_if(x_i)\ge1$. $\square$

**Un tetto agli errori.** Ogni punto sbagliato ha $\xi_i\ge1$, quindi la somma delle invasioni è un tetto al numero di errori. Renderla piccola tiene bassi gli errori, senza renderli minimi. $\square$

## Esempi svolti {#esempi}

::: esempio Variabili di scarto sui petali
Con $C=1$ sui petali $f=-14{,}415+2{,}183\,\ell+2{,}254\,w$. Quanto pagano una *virginica* di $5{,}0\times1{,}7$ e una *versicolor* con le stesse misure? E una *versicolor* di $4{,}5\times1{,}5$?

**Il primo punto.** $f\approx 0{,}33$. Se è *virginica*, $\xi=1-0{,}33=0{,}67$: dal lato giusto, sulla strada. Se è *versicolor*, $\xi=1{,}33$: dal lato sbagliato.

**Il secondo.** $f\approx-1{,}21$: per una *versicolor* $y f=1{,}21\ge1$, niente da pagare.

**La lettura.** Dei cento fiori, $25$ stanno sul bordo o oltre. Gli altri settantacinque potrebbero mancare.
:::

::: esempio Ricerca a griglia di $C$ e $\gamma$
Sui due archi del laboratorio, con dieci pieghe su cento punti, gli errori sono $15$ per $(\gamma=0{,}1,\,C=0{,}1)$, $8$ per $(1,1)$, $18$ per $(30;\,0{,}1)$, $18$ per $(30,100)$. Quale coppia tieni?

**La scelta.** $(1,1)$. Sui mille punti nuovi quella coppia sbaglia il $10{,}2\%$, le altre $18{,}7\%$, $19{,}3\%$ e $15{,}6\%$.

**La lettura.** Ai due estremi si sbaglia per motivi opposti. Con $\gamma$ piccola il confine è quasi dritto; con $\gamma$ grande ogni punto ha il suo cerchietto.
:::

::: esempio Classi sbilanciate e pesi
Con classi così diverse il modello può pagare le dieci multe e dichiarare tutti sani. Come si rimedia?

**Due prezzi.** Si usa $C_+$ per i malati e $C_-$ per i sani, per esempio $C_+=9C_-$: così i due gruppi pesano uguale.

**La lettura.** È come copiare nove volte ogni malato. Il rapporto fra i prezzi va poi deciso dai costi veri degli errori, come per la soglia.
:::

```python Provare tutte le strade
x = [0, 1, 1, 2, 4, 5]
y = [-1, -1, -1, 1, 1, 1]

def spesa(w, b, C):
    return w * w / 2 + C * sum(max(0, 1 - s * (w * v + b)) for v, s in zip(x, y))

for C in (0.3, 1, 1.5, 2, 10):
    migliore = None
    for k in range(1, 3001):
        w = k / 1000
        # per ogni w, la b migliore mette un punto sul bordo
        for v, s in zip(x, y):
            b = s - w * v
            c = spesa(w, b, C)
            if migliore is None or c < migliore[0] - 1e-12:
                migliore = (c, w, b)
    c, w, b = migliore
    print(f"C={C:<4} larga {2 / w:5.2f}  confine {-b / w:5.2f}  f(2) = {w * 2 + b:5.2f}")
>>> uscita
C=0.3  larga  3.00  confine  2.50  f(2) = -0.33
C=1    larga  2.00  confine  2.00  f(2) =  0.00
C=1.5  larga  1.33  confine  1.67  f(2) =  0.50
C=2    larga  1.00  confine  1.50  f(2) =  1.00
C=10   larga  1.00  confine  1.50  f(2) =  1.00
```

Il punto in $2$ è positivo, vicinissimo ai negativi. Con $C$ grande la strada gli si stringe accanto. Abbassando $C$ si allarga, e il punto finisce sul confine, poi oltre.

## Gli errori tipici {#errori}

::: errore Parametri predefiniti
$C=1$ e $\gamma=1$ non hanno nulla di speciale. Cambiando l'unità di una misura, la stessa $\gamma$ diventa cento volte troppo grande o troppo piccola.
:::

::: errore Scelta con l'errore di addestramento
Con $\gamma$ grande scende sempre a zero. Un segnale d'allarme è il numero di punti di supporto: se sono quasi tutti, il modello è un elenco di dati.
:::

::: errore Valore di $C$ e qualità della previsione
Un $C$ alto è severo con i dati visti, compresi quelli trascritti male. Sui dati nuovi può sbagliare di più.
:::

## Esercizi {#esercizi}

::: esercizio Calcolo della perdita a cerniera [base]
Quattro punti hanno $y f=2$, $1$, $0{,}4$, $-0{,}5$. Trova le invasioni, quanti sono sbagliati, e la spesa totale con $C=2$ e $\lVert w\rVert=1$.
>>> soluzione
**Le invasioni.** $0$, $0$, $0{,}6$, $1{,}5$. È sbagliato soltanto l'ultimo.
---
**La spesa.** $\tfrac12+2\cdot2{,}1=4{,}7$.
:::

::: esercizio Posizione dei punti dai moltiplicatori [base]
Con $C=1$ tre punti hanno $\alpha=0$, $0{,}3$, $1$. Dove stanno rispetto alla strada? Quale, tolto, lascia tutto uguale?
>>> soluzione
**I posti.** Fuori, dal lato giusto. Sul bordo. Sulla strada o oltre.
---
**Quello inutile** è il primo.
:::

::: esercizio Soluzione in una dimensione [medio]
Un negativo in $0$, due in $1$; positivi in $2$, $4$, $5$. Il bordo negativo passa per $1$. Scrivi la spesa in funzione di $w$ per $\tfrac23\le w\le2$, e trova la strada migliore per ogni $C$ fra $\tfrac23$ e $2$. Per quale $C$ il punto in $2$ sta sul confine?
>>> soluzione
**La spesa.** $f(x)=w(x-1)-1$, quindi $f(2)=w-1$ e $\xi=2-w$. Gli altri positivi stanno a posto se $3w-1\ge1$. La spesa è $\tfrac12w^2+C(2-w)$.
---
**Il minimo.** La derivata $w-C$ si annulla in $w=C$: la strada è larga $\tfrac2C$. Da $C=2$ in poi si ha la strada senza errori, larga $1$.
---
**Sul confine.** $f(2)=0$ per $w=1$, cioè $C=1$.
:::

::: esercizio Costo del caso a più classi [medio]
Con $K$ classi di $m$ casi ciascuna si addestra un confine per coppia. Il tempo di un addestramento cresce come il quadrato dei casi. Confronta il lavoro con quello di $K$ confini «una contro tutte».
>>> soluzione
**A coppie.** $\tfrac{K(K-1)}2\,(2m)^2\approx2K^2m^2$.
---
**Una contro tutte.** $K\,(Km)^2=K^3m^2$: con dieci classi circa cinque volte tanto. Tanti problemi piccoli costano meno di pochi grandi.
:::

::: esercizio Minimo della perdita a cerniera attesa [avanzato]
In un punto la classe $+1$ ha probabilità $p$. Trova la $f$ che rende minima la perdita media con la cerniera e con la logistica $\ln(1+e^{-yf})$. Quale delle due permette di risalire a $p$?
>>> soluzione
**La cerniera.** Fra $-1$ e $1$ la media è $p(1-f)+(1-p)(1+f)=1+(1-2p)f$, una retta; fuori cresce. Il minimo è in $f=1$ se $p>\tfrac12$, in $f=-1$ se $p<\tfrac12$.
---
**La logistica.** Annullando $-p\,\sigma(-f)+(1-p)\,\sigma(f)$ si trova $f=\ln\tfrac p{1-p}$.
---
**La lettura.** La cerniera punta diritta alla decisione e dimentica la probabilità. Chi ne ha bisogno usa la logistica, o tara i punteggi dopo.
:::

## Hai capito? {#domande}

::: domanda Limite di $C$ infinito
Che cosa succede con $C\to\infty$ quando le classi sono mescolate?
( ) Il modello dichiara sempre la classe più numerosa. | Succede semmai con $C$ piccolissimo.
(x) Conta soltanto la somma delle invasioni, e la larghezza smette di pesare. | Il freno sparisce, e con un kernel ricco il modello insegue ogni punto.
( ) Si ottiene la strada più larga senza errori. | Con classi mescolate quella strada non esiste.
:::

::: domanda Molti vettori di supporto
Un modello con kernel a campana ha zero errori sui dati visti e $96$ punti di supporto su $100$. Che cosa sospetti?
( ) Che $C$ sia troppo piccolo. | Con $C$ piccolo molti punti stanno sulla strada, e gli errori sui visti di solito compaiono.
( ) Che i dati siano pochi e vadano bene così. | Il conto dei punti di supporto parla del modello.
(x) Che $\gamma$ sia troppo grande: ogni punto decide soltanto per sé. | Nel laboratorio, con $\gamma=100$, sui punti nuovi si sbaglia il $20\%$.
:::

::: domanda Influenza di un errore di registrazione
Una *versicolor* è stata registrata con misure enormi, in piena zona *virginica*. Quale metodo ne risente di meno?
(x) Il margine morbido con $C$ moderato. | Il suo $\alpha$ è al massimo $C$, per quanto sia lontana.
( ) La strada senza errori. | Con quel dato la strada smette di esistere.
( ) I minimi quadrati sulle classi $\pm1$. | Il quadrato di uno scarto enorme domina la somma.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il margine morbido ammette invasioni e le fa pagare $C$ per unità.
- È una perdita a cerniera più un freno: $C$ grande vuol dire freno leggero.
- Contano i punti sul bordo e oltre; nessuno pesa più di $C$.
- Con la campana, $C$ e $\gamma$ si scelgono insieme, con la validazione incrociata.
:::

**Prima di questa lezione**: [Il trucco del kernel](unit:metodi-kernel-2); [Validazione incrociata](unit:impostazione-e-validazione-3).

**Dopo questa lezione**: [Processi gaussiani](unit:metodi-kernel-4).

**Per approfondire**: C. Cortes, V. Vapnik, «Support-Vector Networks», *Machine Learning*, 1995; G. James, D. Witten, T. Hastie, R. Tibshirani, *An Introduction to Statistical Learning*, capitolo 9.
