---
unit: metodi-kernel-1
titolo: Classificatori a massimo margine
sottotitolo: Fra tutti i confini che dividono, quello con più spazio intorno
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Scelta fra infinite rette separatrici
Due gruppi di punti sono ben separati. Fra l'uno e l'altro passano infinite rette, e tutte fanno zero errori. Ne scegli una a caso? Arriverà un punto nuovo, vicino al bordo di un gruppo, e una retta che sfiora quel gruppo lo sbaglierà.
:::

L'errore sui dati visti ha smesso di parlare: vale zero per tutte. Occorre un altro criterio, che dica quanto un confine è **prudente**.

## L'idea in parole {#idea}

::: idea Una strada fra due villaggi
Fra due villaggi si vuole costruire una strada dritta, la più larga possibile, senza abbattere case. La si allarga finché tocca le case più vicine da entrambi i lati. A quel punto poche case decidono tutto: la strada è incastrata fra loro. Le altre, più lontane, potrebbero spostarsi senza che nessuno se ne accorga.
:::

La linea di mezzeria è il confine. Le case toccate si chiamano **vettori di supporto**.

L'analogia ha due limiti.

- Le case sono ferme. I dati sono un campione: con altri fiori le case di confine sarebbero altre.
- Se i villaggi si mescolano, la strada senza case non esiste. Se ne occupa la terza lezione.

## L'esperimento guidato {#esperimento}

::: previsione Rimozione di un vettore di supporto
Nel laboratorio ci sono dodici punti, e la strada più larga ne tocca tre. Se togli uno degli altri nove e ricalcoli, che cosa cambia?
(x) Nulla: la strada è identica.
( ) La strada si allarga un poco.
( ) La strada si sposta verso il punto tolto.
( ) Dipende da quanto era lontano.
>>> esito
Con una regressione logistica ogni punto tira un poco il confine. Qui contano soltanto i tre che toccano il bordo: togliendo $(5;\,3{,}2)$ la strada passa da $2{,}37$ a $2{,}83$.
:::

::: laboratorio margine
{"vista":"strada"}
---
Gira la strada con le tue mani e cerca la larghezza massima. Poi confrontala con quella calcolata. Quante case la fermano?
:::

## Il formalismo {#formalismo}

Le classi si scrivono $y=\pm1$. Il confine è $w\cdot x+b=0$, e la regola dichiara il segno di $f(x)=w\cdot x+b$.

Moltiplicare $w$ e $b$ per lo stesso numero lascia uguale il confine. Si usa questa libertà per fissare la scala: i punti più vicini hanno $f=\pm1$. Allora la distanza di quei punti dal confine è $\tfrac1{\lVert w\rVert}$, e la strada è larga $\tfrac2{\lVert w\rVert}$.

::: lettura Il confine di margine massimo
{"w":430,"h":222,"items":[{"t":"line","p":[13.2,13.4,173.0,213.1],"c":"accent","w":3,"parte":"w"},{"t":"line","p":[115.2,11.7,275.0,211.5],"c":"accent","w":3,"parte":"w"},{"t":"line","p":[64.2,12.6,224.0,212.3],"c":"accent","w":2,"dash":true},{"t":"circle","p":[54,159.6,6],"c":"force","parte":"v"},{"t":"circle","p":[74.4,112,6],"c":"force","parte":"v"},{"t":"circle","p":[101.6,180,6],"c":"force","parte":"v"},{"t":"circle","vuoto":true,"p":[108.4,132.4,12],"c":"ax","parte":"v"},{"t":"circle","p":[108.4,132.4,6],"c":"force","parte":"v"},{"t":"circle","p":[47.2,78,6],"c":"force","parte":"v"},{"t":"circle","vuoto":true,"p":[135.6,166.4,12],"c":"ax","parte":"v"},{"t":"circle","p":[135.6,166.4,6],"c":"force","parte":"v"},{"t":"circle","p":[162.8,50.8,6],"c":"force2","parte":"v"},{"t":"circle","vuoto":true,"p":[190,105.2,12],"c":"ax","parte":"v"},{"t":"circle","p":[190,105.2,6],"c":"force2","parte":"v"},{"t":"circle","p":[217.2,64.4,6],"c":"force2","parte":"v"},{"t":"circle","p":[149.2,10,6],"c":"force2","parte":"v"},{"t":"circle","p":[237.6,125.6,6],"c":"force2","parte":"v"},{"t":"circle","p":[203.6,16.8,6],"c":"force2","parte":"v"},{"t":"arrow","p":[157.7,129.3,189.2,104.1],"c":"ax","w":2.2,"parte":"w"},{"t":"arrow","p":[157.7,129.3,126.2,154.5],"c":"ax","w":2.2,"parte":"w"},{"t":"text","p":[308,60],"s":"2 / ‖w‖ = 2,37","size":16,"c":"accent","a":"start","parte":"w"},{"t":"text","p":[308,104],"s":"cerchiati: i tre","size":14.5,"c":"ax","a":"start","parte":"v"},{"t":"text","p":[308,122],"s":"che la fermano","size":14.5,"c":"ax","a":"start","parte":"v"}]}
---
Il villaggio del laboratorio con la sua strada più larga, $2{,}37$. La fermano tre punti, due da una parte e uno dall'altra.

$$\min_{w,b}\ \parte{w}{\tfrac12\lVert w\rVert^2}\qquad\text{con}\qquad\parte{v}{y_i\,(w\cdot x_i+b)\ge1}\quad\text{per ogni }i$$

[w] strada larga : rendere piccolo $w$ equivale ad allargare la strada $2/\lVert w\rVert$
[v] nessuna casa sulla strada : ogni punto sta dalla sua parte, almeno sul bordo
:::

È un problema convesso con vincoli lineari: la soluzione è unica, se una strada esiste.

::: legge Vettori di supporto
La soluzione ha la forma

$$w=\sum_i\alpha_iy_ix_i,\qquad \alpha_i\ge0,\qquad \sum_i\alpha_iy_i=0,$$

e $\alpha_i>0$ soltanto per i punti che toccano il bordo.
:::

Sostituendo, la regola diventa $f(x)=\sum_i\alpha_iy_i\,(x_i\cdot x)+b$. I dati compaiono soltanto attraverso **prodotti scalari**: è l'osservazione su cui poggia la lezione seguente.

**Perché larga è meglio.** Se le misure hanno un errore fino a $\tfrac1{\lVert w\rVert}$, nessun punto visto cambia lato. C'è anche una garanzia sulla validazione: togliendo un punto che non è di supporto la soluzione resta uguale, e quel punto è classificato bene. Quindi gli errori lasciando fuori un dato alla volta sono al massimo quanti i vettori di supporto.

**Come si calcola.** I moltiplicatori sono tanti quanti i dati, e il vincolo $\sum\alpha_iy_i=0$ vieta di cambiarne uno solo. Se ne spostano due alla volta, scelti fra quelli che violano di più le condizioni di ottimo: con due soli numeri il problema è una parabola, e il suo minimo si scrive in una riga. Qualche decina di mosse basta per il laboratorio, molte migliaia per un archivio grande.

| | Logistica | Margine massimo |
|---|---|---|
| chi decide | tutti i punti, poco o tanto | i soli vettori di supporto |
| risponde con | una probabilità | un lato e una distanza |
| classi separate | coefficienti senza fine | una soluzione sola |

::: approfondimento Vapnik e Červonenkis, 1963
Vladimir Vapnik e Aleksej Červonenkis lavoravano nel laboratorio di Aleksandr Lerner, all'Istituto di scienze del controllo di Mosca, quando, all'inizio degli anni sessanta, descrissero il confine con il margine più largo. L'idea rimase quasi ignota in Occidente. Negli stessi anni cercavano una risposta a una domanda più generale: quando l'errore sui dati visti dice qualcosa di quello futuro? La loro misura della ricchezza di una famiglia di modelli, la dimensione VC, è un pilastro della teoria. La strada larga divenne famosa trent'anni dopo, quando Vapnik lavorava negli Stati Uniti e il metodo sfidò le reti neurali nella lettura dei codici postali.
:::

## Le dimostrazioni {#dimostrazione}

**La larghezza.** Siano $x_+$ e $x_-$ due punti sui due bordi: $w\cdot x_++b=1$ e $w\cdot x_-+b=-1$. Sottraendo, $w\cdot(x_+-x_-)=2$. La distanza fra i bordi è la proiezione della differenza sul versore di $w$, cioè $\tfrac2{\lVert w\rVert}$. $\square$

**La forma della soluzione.** Con moltiplicatori $\alpha_i\ge0$ si scrive

$$\mathcal L=\tfrac12\lVert w\rVert^2-\sum_i\alpha_i\big[y_i(w\cdot x_i+b)-1\big].$$

Annullando le derivate rispetto a $w$ e a $b$ si trovano le due somme della legge. Nell'ottimo ogni prodotto $\alpha_i\big[y_if(x_i)-1\big]$ è zero: se un punto è lontano dal bordo la parentesi è positiva, quindi $\alpha_i=0$. $\square$

**Il problema visto dai punti.** Rimettendo $w$ nella formula resta da rendere massima $\sum_i\alpha_i-\tfrac12\sum_{i,j}\alpha_i\alpha_jy_iy_j\,x_i\cdot x_j$, con $\alpha_i\ge0$ e $\sum_i\alpha_iy_i=0$. Nell'ottimo $\sum_i\alpha_i=\lVert w\rVert^2$. $\square$

## Esempi svolti {#esempi}

::: esempio Calcolo del margine massimo
I tre punti che toccano il bordo sono $(2{,}6;\,2{,}4)$ e $(3{,}4;\,1{,}4)$ da un lato, $(5;\,3{,}2)$ dall'altro. Trova il confine e la larghezza.

**La direzione.** Il bordo passa per i primi due, lungo $(0{,}8;\,-1)$. La perpendicolare è $(5,4)$.

**I bordi.** $5x+4y$ vale $22{,}6$ sui primi due e $37{,}8$ sul terzo. La larghezza è $\tfrac{37{,}8-22{,}6}{\sqrt{41}}\approx 2{,}37$.

**Il confine.** A metà: $5x+4y=30{,}2$. Con la scala giusta $f=\tfrac{5x+4y-30{,}2}{7{,}6}$, quindi $w\approx(0{,}658;\,0{,}526)$.
:::

::: esempio Margine massimo in una dimensione
Classe $-1$ in $1$ e $2$, classe $+1$ in $5$ e $7$. Trova confine, larghezza, $w$, $b$.

**Il confine.** A metà fra $2$ e $5$: $3{,}5$. **La larghezza** è $3$.

**I numeri.** $2/|w|=3$ dà $w=\tfrac23$, e $b=-3{,}5\cdot\tfrac23=-\tfrac73$. Infatti $f(2)=-1$ e $f(5)=1$.

**La lettura.** I punti in $1$ e in $7$ potrebbero stare ovunque, purché più in là.
:::

::: esempio Limite sull'errore dai vettori di supporto
Con $200$ dati separati da una strada, i vettori di supporto sono $8$. Che cosa si può dire dell'errore?

**Il limite.** Lasciando fuori un dato alla volta gli errori sono al massimo $8$ su $200$, il $4\%$, senza rifare un solo calcolo.

**La lettura.** È un limite superiore, spesso generoso. Vale per dati presi come questi.
:::

```python Una retta qualunque, e la più larga
from math import hypot
from random import Random

A = [(1, 1.6), (1.6, 3), (2.4, 1), (2.6, 2.4), (0.8, 4), (3.4, 1.4)]
B = [(4.2, 4.8), (5, 3.2), (5.8, 4.4), (3.8, 6), (6.4, 2.6), (5.4, 5.8)]

def larghezza(u, v):
    a = max(u * x + v * y for x, y in A)
    b = min(u * x + v * y for x, y in B)
    return (b - a) / hypot(u, v)

caso = Random(1)
for prova in range(4):
    dati = [(p, -1) for p in A] + [(p, 1) for p in B]
    caso.shuffle(dati)
    u = v = c = 0.0
    correzioni = 0
    ancora = True
    while ancora:
        ancora = False
        for (x, y), s in dati:
            if s * (u * x + v * y + c) <= 0:
                u, v, c = u + s * x, v + s * y, c + s
                correzioni += 1
                ancora = True
    print(correzioni, f"{larghezza(u, v):.3f}")
print("la più larga", f"{larghezza(5, 4):.3f}")
>>> uscita
37 2.236
84 2.175
38 1.754
62 1.262
la più larga 2.374
```

Il programma usa il **percettrone**: a ogni errore sposta la retta verso il punto sbagliato, e si ferma quando tutti sono a posto. Trova una retta giusta, diversa secondo l'ordine dei dati, con una strada spesso stretta.

## Gli errori tipici {#errori}

::: errore Variabili non standardizzate
La larghezza è una distanza, quindi mescola le misure. Con una in metri e una in millimetri la seconda comanda da sola. Prima si portano tutte sulla stessa scala.
:::

::: errore Punteggio letto come probabilità
$f(x)=0{,}8$ dice che il punto sta dentro la strada, dal lato positivo. Vale come punteggio. Per farne una probabilità serve un passo in più, per esempio una logistica adattata su dati tenuti da parte.
:::

::: errore Sufficienza dei soli vettori di supporto
Decidono pochi punti, e per sapere quali sono bisogna averli visti tutti. Gettare i dati lontani prima di cominciare significa indovinare la risposta.
:::

## Esercizi {#esercizi}

::: esercizio Distanza di tre punti da una retta [base]
Il confine è $3x+4y-10=0$. Quanto distano da esso $(3,4)$, $(2,1)$, $(0,0)$? Da quale lato stanno?
>>> soluzione
**I valori.** $f=15$, $0$, $-10$; $\lVert w\rVert=5$.
---
**Le distanze.** $3$ dal lato positivo, $0$ sul confine, $2$ dal lato negativo.
:::

::: esercizio Normalizzazione canonica [base]
Un confine ha $w=(3,4)$, $b=-10$, e il punto più vicino a esso ha $|f|=5$. Trova $w$ e $b$ con la scala del margine, e la larghezza della strada.
>>> soluzione
**La scala.** Si divide per $5$: $w=(0{,}6;\,0{,}8)$, $b=-2$.
---
**La larghezza.** $\lVert w\rVert=1$: la strada è larga $2$, purché il punto più vicino dell'altra classe stia alla stessa distanza.
:::

::: esercizio Margine massimo per tre punti [medio]
Classe $-1$ in $(0,0)$ e $(0,2)$, classe $+1$ in $(4,1)$. Trova $w$, $b$ e i tre moltiplicatori.
>>> soluzione
**Il confine.** Per simmetria $x=2$, con strada larga $4$: $w=(\tfrac12,0)$, $b=-1$.
---
**I moltiplicatori.** Da $w=\sum\alpha_iy_ix_i$: $4\alpha_3=\tfrac12$ e $\alpha_3-2\alpha_2=0$. Quindi $\alpha_3=\tfrac18$, $\alpha_2=\tfrac1{16}$, e $\alpha_1=\alpha_3-\alpha_2=\tfrac1{16}$.
---
**Il controllo.** $\sum\alpha_i=\tfrac14=\lVert w\rVert^2$.
:::

::: esercizio Margine e involucri convessi [medio]
Tendi un elastico intorno a ogni gruppo di punti. Spiega perché la strada più larga è larga quanto la distanza fra i due elastici, e usa l'idea per ritrovare $2{,}37$ con il segmento fra $(2{,}6;\,2{,}4)$ e $(3{,}4;\,1{,}4)$.
>>> soluzione
**L'idea.** Una striscia che lascia i punti ai due lati lascia ai due lati anche le loro medie pesate, cioè gli elastici pieni: è larga al massimo quanto la loro distanza. La striscia perpendicolare al segmento più corto fra i due la raggiunge.
---
**Il conto.** La distanza di $(5;\,3{,}2)$ dalla retta $5x+4y=22{,}6$ è $\tfrac{15{,}2}{\sqrt{41}}\approx 2{,}37$.
---
**Il controllo.** Il piede della perpendicolare è $\big(5-\tfrac{76}{41};\,3{,}2-\tfrac{60{,}8}{41}\big)\approx(3{,}15;\,1{,}72)$, dentro il segmento.
:::

::: esercizio Teorema di convergenza del percettrone [avanzato]
Un confine per l'origine separa i dati con distanza almeno $\gamma$ da ogni punto, e tutti i punti stanno entro $R$ dall'origine. Il percettrone parte da $w=0$ e a ogni errore fa $w\leftarrow w+y_ix_i$. Mostra che le correzioni sono al massimo $(R/\gamma)^2$.
>>> soluzione
**Si avvicina.** Sia $u$ il versore del confine buono: $y_i\,u\cdot x_i\ge\gamma$. Dopo $k$ correzioni $u\cdot w\ge k\gamma$.
---
**Cresce piano.** $\lVert w+y_ix_i\rVert^2=\lVert w\rVert^2+2y_iw\cdot x_i+\lVert x_i\rVert^2\le\lVert w\rVert^2+R^2$, perché il punto era sbagliato. Dopo $k$ correzioni $\lVert w\rVert\le R\sqrt k$.
---
**Insieme.** $k\gamma\le u\cdot w\le\lVert w\rVert\le R\sqrt k$, da cui $k\le(R/\gamma)^2$. Una strada larga rende il problema facile, comunque siano tante le misure.
:::

## Hai capito? {#domande}

::: domanda Aggiunta di punti lontani dal margine
Aggiungi un milione di punti, tutti dal lato giusto e lontani dalla strada. Il confine cambia?
(x) No. | I loro moltiplicatori sono nulli: la strada è fermata dagli stessi punti.
( ) Sì, la strada si allarga. | Aggiungendo vincoli la strada può soltanto restare uguale o stringersi.
( ) Sì, si sposta verso il gruppo più numeroso. | Succede con metodi in cui ogni punto pesa.
:::

::: domanda Punto nuovo all'interno del margine
Un caso nuovo cade a metà fra la mezzeria e il bordo positivo. Che cosa dichiara la regola?
( ) Nulla: la strada è vietata. | Era vietata ai dati usati per costruirla.
(x) La classe positiva, con $f=0{,}5$: meno sicura di ogni caso visto. | Tutti i dati usati hanno $|f|\ge1$.
( ) La classe negativa, per prudenza. | Decide il segno di $f$, che qui è positivo.
:::

::: domanda Sensibilità a un punto anomalo
Un solo punto positivo, forse trascritto male, sta vicinissimo al gruppo negativo. Che cosa succede alla strada?
( ) Resta uguale: è un punto solo. | Un punto solo, se è il più vicino, decide.
( ) Lo lascia dal lato sbagliato. | I vincoli lo vietano: zero errori, a qualunque costo.
(x) Si stringe e gira intorno a lui. | Il metodo si fida ciecamente dei punti più vicini. La terza lezione rimedia.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Fra i confini senza errori si sceglie quello con la strada più larga, $2/\lVert w\rVert$.
- Lo decidono i soli punti che toccano il bordo, i vettori di supporto.
- Il loro numero limita gli errori della validazione lasciando fuori un dato.
- I dati entrano nei calcoli soltanto con i prodotti scalari.
:::

**Prima di questa lezione**: [Regressione logistica](unit:classificazione-2); [Moltiplicatori di Lagrange](unit:ottimizzazione-libera-e-vincolata-3).

**Dopo questa lezione**: [Il trucco del kernel](unit:metodi-kernel-2).

**Per approfondire**: V. N. Vapnik, *The Nature of Statistical Learning Theory*, 1995; T. Hastie, R. Tibshirani, J. Friedman, *The Elements of Statistical Learning*, capitoli 4 e 12.
