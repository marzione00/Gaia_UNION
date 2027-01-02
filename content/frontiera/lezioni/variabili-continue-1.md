---
unit: variabili-continue-1
titolo: Densità di probabilità
sottotitolo: Quando i valori possibili sono infiniti, ogni punto pesa zero e un tratto pesa qualcosa
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Attesa uniforme a una fermata
Un autobus passa ogni dieci minuti esatti. Arrivi alla fermata senza guardare l'orologio. Quanto è probabile che l'attesa sia di quattro minuti? Quattro minuti precisi, fino all'ultimo decimale?
:::

La risposta è zero, e vale per ogni attesa che si voglia indicare con precisione infinita. Eppure un'attesa ci sarà. Con infiniti valori possibili l'elenco dei pesi usato finora si inceppa: se ogni valore avesse un peso positivo, anche minuscolo, la somma supererebbe uno. Serve un modo diverso di distribuire la probabilità, che la assegni ai tratti invece che ai punti. È lo stesso passaggio che si fa da una collana di perle a un filo di metallo.

## L'idea in parole {#idea}

::: idea Il peso di un filo
Una collana pesa perché pesano le perle. Un filo di metallo pesa in un altro modo: un suo punto non ha peso, un suo tratto sì, e tratti più lunghi o più spessi pesano di più. Lo spessore in un punto dice quanto peso c'è lì attorno per ogni centimetro. La **densità di probabilità** è lo spessore del filo, e la probabilità di un tratto è il suo peso.
:::

Disegnando lo spessore come altezza di una curva, il peso di un tratto diventa l'area sotto la curva. L'area totale è uno.

L'analogia ha due limiti.

- Un filo vero è fatto di atomi, e ingrandendolo si ritrovano le perle. La variabile continua è un modello, comodo quando i valori sono così fitti che distinguerli è inutile.
- Lo spessore di un filo ha un limite, la densità può superare uno, dieci, mille. A essere limitata è l'area.

## L'esperimento guidato {#esperimento}

::: previsione Probabilità di un intervallo
Autobus ogni dieci minuti, arrivo a caso. Quanto è probabile un'attesa fra tre e cinque minuti? E una di quattro minuti esatti?
(x) $20\%$ e zero.
( ) $20\%$ e $10\%$.
( ) $30\%$ e $10\%$, contando i minuti $3$, $4$ e $5$.
( ) Serve l'orario.
>>> esito
Le attese fra $0$ e $10$ minuti sono tutte ugualmente plausibili, quindi conta la lunghezza del tratto: $\tfrac{5-3}{10}=0{,}2$. Un punto ha lunghezza zero e probabilità zero. «Quattro minuti» nel linguaggio di tutti i giorni significa «fra tre e mezzo e quattro e mezzo», e questa probabilità è $0{,}1$.
:::

::: laboratorio leggi
{"legge":"uniforme","a":0,"b":10,"intervallo":[3,5],"scelte":["uniforme","normale","esponenziale"]}
---
L'area colorata è la probabilità. Stringi l'intervallo attorno a $4$, da $3{,}9$ a $4{,}1$ e poi fino a farlo diventare un punto. Che cosa accade all'area, e che cosa resta uguale nella curva? Guarda infine le altre due forme.
:::

Da $3{,}9$ a $4{,}1$ l'area è $0{,}02$, su un punto è zero. L'altezza resta $0{,}1$ in ogni caso: è la probabilità per minuto. Dividendo l'area per la larghezza si ottiene sempre l'altezza, e questa è la definizione pratica di densità. Nella normale l'altezza cambia da punto a punto: tratti ugualmente lunghi hanno pesi diversi, più grandi vicino al centro.

## Il formalismo {#formalismo}

::: definizione Densità di probabilità
$X$ è **continua** con densità $f$ se $f(x)\ge 0$, $\int_{-\infty}^{\infty}f(x)\,dx=1$ e $P(a\le X\le b)=\int_a^b f(x)\,dx$ per ogni $a\le b$.
:::

::: definizione Funzione di ripartizione
$F(x)=P(X\le x)=\int_{-\infty}^{x}f(t)\,dt$. Cresce da $0$ a $1$, e $P(a<X\le b)=F(b)-F(a)$. Dove $f$ è continua, $F'(x)=f(x)$.
:::

::: lettura Una densità a triangolo
{"w":440,"h":250,"items":[{"t":"axes","o":[48,206],"x":[350,"x"],"y":[190,"f"],"sx":78,"sy":330,"xt":[[1,"1"],[2,"2"],[3,"3"],[4,"4"]],"yt":[[0.25,"1/4"],[0.5,"1/2"]]},{"t":"poly","pts":[[204,206],[204,123.5],[282,82.2],[282,206]],"close":true,"fill":true,"c":"accent","parte":"p"},{"t":"line","p":[48,206,360,41.0],"c":"force","w":3.2,"parte":"f"},{"t":"line","p":[360,41.0,360,206],"c":"force","w":1.6,"dash":true},{"t":"line","p":[204,206,204,123.5],"c":"force3","w":3,"parte":"a"},{"t":"line","p":[282,206,282,82.2],"c":"force3","w":3,"parte":"a"},{"t":"text","p":[291.4,171.4],"s":"5/16","size":16.5,"c":"accent","a":"start","parte":"p"},{"t":"text","p":[240.2,57.5],"s":"f(x) = x / 8","size":15.5,"i":true,"c":"force","a":"end","parte":"f"}]}
---
$$P(2\le X\le 3)=\int_{\parte{a}{2}}^{\parte{a}{3}}\parte{f}{\frac{x}{8}}\,dx=\parte{p}{\frac{5}{16}}$$

[f] $\tfrac x8$ : l'altezza della curva, cioè la probabilità per unità di lunghezza vicino a $x$
[a] $2,\,3$ : gli estremi del tratto; includerli o escluderli è lo stesso
[p] $\tfrac5{16}$ : l'area colorata, un trapezio con basi $\tfrac28$ e $\tfrac38$ e altezza $1$
:::

Le formule del caso discreto si trasferiscono sostituendo le somme con gli integrali e i pesi con $f(x)\,dx$.

| Discreta | Continua |
|---|---|
| $\sum_x p(x)=1$ | $\int f(x)\,dx=1$ |
| $P(X=x)=p(x)$ | $P(X=x)=0$; $P(x\le X\le x+dx)\approx f(x)\,dx$ |
| $E(X)=\sum_x x\,p(x)$ | $E(X)=\int x\,f(x)\,dx$ |
| $\operatorname{Var}(X)=\sum_x(x-m)^2p(x)$ | $\operatorname{Var}(X)=\int(x-m)^2f(x)\,dx$ |
| ripartizione a gradini | ripartizione continua |

La **legge uniforme** su $[a,b]$ ha densità $\tfrac1{b-a}$, media $\tfrac{a+b}2$ e varianza $\tfrac{(b-a)^2}{12}$. L'autobus ha attesa media di cinque minuti e deviazione standard $\tfrac{10}{\sqrt{12}}\approx 2{,}9$.

Per scegliere una densità si parte da ciò che si sa. Se conta soltanto l'intervallo dei valori, l'uniforme è la scelta più prudente. Se si hanno molti dati, un istogramma con colonne di area uno ne mostra la forma, e la curva si adatta alle colonne.

::: approfondimento Eventi di probabilità nulla
Ogni attesa precisa ha probabilità zero, e una di esse accadrà. «Probabilità zero» vuol dire quindi qualcosa di più debole di «impossibile»: indica un insieme così sottile da non pesare. Accade anche in geometria, dove un segmento ha area zero e contiene infiniti punti. Nella pratica il paradosso svanisce, perché ogni strumento ha una risoluzione. Un cronometro che segna $4{,}00$ dichiara un intervallo largo un centesimo, e quell'intervallo ha probabilità positiva. La densità serve proprio a questo: sapere quanto pesa un intervallo prima di aver deciso la risoluzione dello strumento.
:::

## Le dimostrazioni {#dimostrazione}

**Un punto pesa zero.** Per ogni $h>0$ vale $P(X=x)\le P(x\le X\le x+h)=\int_x^{x+h}f$, che tende a zero con $h$. $\square$

**Dalla ripartizione alla densità.** $\dfrac{F(x+h)-F(x)}{h}=\dfrac1h\int_x^{x+h}f(t)\,dt$ è la media di $f$ sul tratto fra $x$ e $x+h$. Se $f$ è continua in $x$, questa media tende a $f(x)$. $\square$

**L'uniforme.** Con $m=\tfrac{a+b}2$ ed $\ell=b-a$, spostando l'origine in $m$ la media è zero per simmetria e la varianza vale $\tfrac1\ell\int_{-\ell/2}^{\ell/2}u^2\,du=\tfrac1\ell\cdot\tfrac23\cdot\tfrac{\ell^3}{8}=\tfrac{\ell^2}{12}$. $\square$

## Esempi svolti {#esempi}

::: esempio Studio di una densità triangolare
$X$ ha densità $f(x)=\tfrac x8$ fra $0$ e $4$. Controllare che sia una densità e trovare ripartizione, media e mediana.

**L'area.** Il triangolo ha base $4$ e altezza $\tfrac12$: area $1$.

**La ripartizione.** $F(x)=\tfrac{x^2}{16}$ fra $0$ e $4$. Allora $P(X\le 2)=\tfrac14$: metà della base contiene un quarto dell'area.

**La media.** $\int_0^4\tfrac{x^2}{8}dx=\tfrac{64}{24}=\tfrac83\approx 2{,}67$.

**La mediana.** $\tfrac{x^2}{16}=\tfrac12$ dà $x=2\sqrt2\approx 2{,}83$, più a destra della media: la coda verso sinistra trascina il fulcro.
:::

::: esempio Distanza dal centro di un bersaglio
Una freccetta cade in un punto a caso di un bersaglio circolare di raggio $1$. Quanto dista in media dal centro?

**La ripartizione.** «A caso» significa in proporzione all'area: $P(R\le r)=\tfrac{\pi r^2}{\pi}=r^2$.

**La densità.** $f(r)=2r$: gli anelli esterni sono più grandi.

**La media.** $\int_0^1 2r^2dr=\tfrac23$. Metà delle freccette cade oltre $\tfrac1{\sqrt2}\approx 0{,}71$.
:::

::: esempio Densità con valori maggiori di uno
Un segnale arriva in un istante a caso fra $0$ e $0{,}2$ secondi. Quanto vale la densità, e quanto è probabile che arrivi nei primi $50$ millisecondi?

**La densità.** $\tfrac1{0{,}2}=5$ per secondo.

**La probabilità.** $5\cdot 0{,}05=0{,}25$.

**L'unità.** Misurando in millisecondi la densità diventa $0{,}005$, e la probabilità $0{,}005\cdot 50$ è ancora $0{,}25$. La densità dipende dall'unità di misura, la probabilità no.
:::

::: esempio Valore atteso di una funzione a tratti
L'autobus passa ogni dieci minuti e tu arrivi a caso. I primi sei minuti si sopportano; ogni minuto oltre il sesto costa un euro in taxi condiviso, che si paga in proporzione al tempo. Quanto costa in media la mattina?

**La funzione.** Il costo è $g(x)=0$ se $x\le 6$ e $g(x)=x-6$ altrimenti.

**L'integrale.** $\int_6^{10}(x-6)\cdot\tfrac1{10}\,dx=\tfrac1{10}\cdot\tfrac{4^2}2=0{,}8$ euro.

**Il controllo.** Con probabilità $0{,}4$ si supera il sesto minuto, e in quel caso il ritardo medio è di due minuti: $0{,}4\cdot 2=0{,}8$. Usare l'attesa media, cinque minuti, darebbe costo zero: la media nasconde proprio i giorni che costano.
:::

## Gli errori tipici {#errori}

::: errore Densità letta come probabilità
$f(4)=0{,}1$ vuol dire che un intervallo piccolo di larghezza $h$ attorno a $4$ pesa circa $0{,}1\,h$. Il valore da solo è uno spessore.
:::

::: errore Ripartizione fuori dal supporto
$F(x)=\tfrac{x^2}{16}$ vale fra $0$ e $4$. Oltre $4$ la ripartizione resta $1$: calcolare $F(5)=\tfrac{25}{16}$ produce una probabilità maggiore di uno.
:::

::: errore Scelta casuale priva di una legge dichiarata
Scegliere a caso il raggio della freccetta fra $0$ e $1$ è un esperimento diverso dallo scegliere a caso un punto del cerchio: i punti si affollerebbero al centro.
:::

::: errore Media confusa con mediana
A metà dell'area sta la mediana. La media è il punto di equilibrio, e una coda lunga la trascina dalla propria parte. Coincidono quando la curva è simmetrica.
:::

## Esercizi {#esercizi}

::: esercizio Normalizzazione di una densità parabolica [base]
$f(x)=c\,x(1-x)$ fra $0$ e $1$. Trova $c$ e la probabilità di $X\le\tfrac12$.
>>> soluzione
**La costante.** $\int_0^1x(1-x)dx=\tfrac12-\tfrac13=\tfrac16$, quindi $c=6$.
---
**La probabilità.** La curva è simmetrica attorno a $\tfrac12$: $\tfrac12$.
:::

::: esercizio Legge uniforme su un intervallo [base]
$X$ è uniforme su $[2,10]$. Calcola $P(X>7)$, la media e la deviazione standard.
>>> soluzione
**La probabilità.** $\tfrac{10-7}{8}=\tfrac38$.
---
**Media e deviazione.** $6$ e $\tfrac{8}{\sqrt{12}}\approx 2{,}31$.
:::

::: esercizio Somma di errori di arrotondamento [medio]
Arrotondando all'intero più vicino si commette un errore uniforme fra $-0{,}5$ e $0{,}5$. Sommando cento numeri arrotondati, quanto vale la deviazione standard dell'errore totale, se gli errori sono indipendenti?
>>> soluzione
**Un errore.** Media $0$, varianza $\tfrac1{12}$.
---
**Cento errori.** Varianza $\tfrac{100}{12}$, deviazione $\approx 2{,}89$.
---
**Il confronto.** Il caso peggiore sarebbe $50$. La compensazione lo rende praticamente irraggiungibile.
:::

::: esercizio Minimo di due variabili uniformi [medio]
$U$ e $V$ sono uniformi su $[0,1]$ e indipendenti. Trova la densità e la media di $M=\min(U,V)$.
>>> soluzione
**La coda.** $M>x$ quando entrambe superano $x$: $(1-x)^2$.
---
**La densità.** $F(x)=1-(1-x)^2$, $f(x)=2(1-x)$.
---
**La media.** $\int_0^12x(1-x)dx=\tfrac13$. Il massimo ha media $\tfrac23$: due punti a caso dividono in media il segmento in tre parti uguali.
:::

::: esercizio Probabilità di un incontro con attesa limitata [avanzato]
Due amici arrivano al bar in istanti a caso, indipendenti, fra le $17$ e le $18$, e ciascuno aspetta quindici minuti. Quanto è probabile che si incontrino?
>>> soluzione
**Il quadrato.** I due arrivi, in ore, sono un punto $(x,y)$ a caso nel quadrato di lato $1$. Si incontrano se $|x-y|\le\tfrac14$.
---
**L'area esclusa.** Due triangoli rettangoli con cateti $\tfrac34$: in tutto $\left(\tfrac34\right)^2=\tfrac9{16}$.
---
**La risposta.** $1-\tfrac9{16}=\tfrac7{16}\approx 0{,}44$.
---
**La lettura.** Aspettando un quarto d'ora a testa ci si incontra quasi una volta su due. Con mezz'ora si arriverebbe a tre su quattro.
:::

## Hai capito? {#domande}

::: domanda Valori ammessi per una densità
Una densità vale $3$ in un punto. Che cosa si può dire?
( ) È un errore, perché le probabilità sono al massimo uno. | La densità è una probabilità per unità di lunghezza, e può superare uno.
(x) Va bene, se l'area totale è uno. | Per esempio l'uniforme su un tratto lungo un terzo.
( ) Quel valore è tre volte più probabile degli altri. | Ogni singolo valore ha probabilità zero.
:::

::: domanda Estremi di un intervallo
Per una variabile continua, $P(2<X<3)$ e $P(2\le X\le 3)$:
(x) Sono uguali. | I due estremi hanno probabilità zero.
( ) La seconda è un po' più grande. | Accade nel caso discreto, dove un punto può avere peso.
( ) Dipendono dalla densità in $2$ e in $3$. | Qualunque altezza, moltiplicata per una larghezza nulla, dà zero.
:::

::: domanda Pendenza della funzione di ripartizione
La curva $F$ è molto ripida attorno a $x=5$. Che cosa significa?
( ) Che $5$ è il valore massimo. | La ripartizione arriva a uno al valore massimo, e può essere ripida altrove.
( ) Che metà dei valori è sotto $5$. | Questo riguarda l'altezza $F(5)=\tfrac12$, che la pendenza lascia indeterminata.
(x) Che i valori vicini a $5$ sono molto frequenti. | La pendenza di $F$ è la densità.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Per una variabile continua la probabilità è un'area sotto la densità.
- Un punto ha probabilità zero; un intervallo piccolo pesa circa altezza per larghezza.
- La ripartizione accumula l'area da sinistra, e la sua pendenza è la densità.
- La densità ha un'unità di misura, e può superare uno.
:::

**Prima di questa lezione**: [Variabili aleatorie e valore atteso](unit:variabili-discrete-1).

**Dopo questa lezione**: [Legge esponenziale e legge normale](unit:variabili-continue-2).

**Per approfondire**: S. Ross, *Calcolo delle probabilità*, il capitolo sulle variabili continue; J. K. Blitzstein e J. Hwang, *Introduction to Probability*, il capitolo 5.
