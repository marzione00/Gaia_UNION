---
unit: impostazione-e-validazione-2
titolo: Distorsione, varianza, rumore
sottotitolo: I tre pezzi di ogni errore, e come si scambiano
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Variabilità fra campioni diversi
Dieci squadre ripetono lo stesso esperimento, ognuna con dodici misure proprie, e adattano una curva. Con le rette le dieci risposte quasi coincidono, e sono tutte lontane dal vero. Con i polinomi di grado sette il vero sta nel mezzo, e le dieci curve sono una diversa dall'altra. Quale metodo sceglieresti, potendo fare l'esperimento una volta sola?
:::

Sono due difetti diversi, e una squadra sola non può vederne nessuno dei due. Questa lezione li separa, ne misura il peso e mostra che spesso conviene accettare un poco del primo per togliere molto del secondo.

## L'idea in parole {#idea}

::: idea Il centro e la rosa
Immagina di rifare tutto molte volte: dati nuovi, regola nuova. In ogni punto le regole danno una rosa di risposte. La **distorsione** è la distanza fra il centro della rosa e la verità. La **varianza** è quanto la rosa è larga. Il **rumore** è ciò che resterebbe anche conoscendo la verità, perché due misure dello stesso caso sono diverse.
:::

Una regola rigida ha una rosa stretta attorno al posto sbagliato. Una regola libera ha una rosa larga attorno al posto giusto. L'errore medio conta entrambe le cose.

L'immagine della rosa ha due limiti.

- Chi tira a un bersaglio vede dove cadono i colpi e corregge la mira. Chi ha un solo campione vede un solo colpo, e il bersaglio resta coperto.
- Distorsione e varianza cambiano da punto a punto: una curva può essere precisa al centro e inaffidabile ai bordi.

## L'esperimento guidato {#esperimento}

::: previsione Grado di errore minimo
Nel laboratorio duecento squadre adattano polinomi alla stessa onda, con dodici punti e parecchio rumore. Passando dal grado $1$ al grado $7$, che cosa fanno distorsione e varianza?
( ) Calano entrambe, perché la curva è sempre più adatta.
( ) La distorsione sale e la varianza cala.
(x) La distorsione crolla quasi a zero e la varianza cresce senza sosta.
( ) La varianza resta uguale, perché il rumore è lo stesso.
>>> esito
Dal grado $3$ in poi la famiglia contiene una curva vicinissima all'onda, e la distorsione è quasi nulla. Ogni coefficiente in più va stimato con gli stessi dodici punti, e porta con sé la propria incertezza.
:::

::: laboratorio validazione
{"vista":"scomposta","curva":"onda","n":12,"rumore":0.4,"grado":1}
---
Le linee sottili sono le curve delle squadre, quella spessa è la loro media. Trova il grado con l'errore totale più piccolo, poi raddoppia i punti e cercalo di nuovo.
:::

Fra il grado $1$ e il grado $2$ la distorsione resta uguale: un'onda intera è simmetrica attorno al suo centro, e una parabola non aiuta. Il termine che serve arriva al grado $3$. Aumentare la libertà a caso costa varianza e può non dare nulla in cambio.

## Il formalismo {#formalismo}

La verità è $y=g(x)+\varepsilon$, con $E(\varepsilon)=0$ e $\operatorname{Var}(\varepsilon)=\sigma^2$. La regola $\hat f$ dipende dal campione con cui è stata imparata: è una variabile casuale. Si guarda un punto fissato $x$, e un caso nuovo indipendente dal campione.

::: lettura I tre pezzi dell'errore
{"w":412,"h":236,"items":[{"t":"line","p":[24,190,300,190],"c":"muted","w":1.6},{"t":"rect","p":[32,134.0,28,56.0],"c":"muted","r":1,"parte":"r"},{"t":"rect","p":[32,60.8,28,73.1],"c":"force2","r":1,"parte":"b"},{"t":"rect","p":[32,50.7,28,10.2],"c":"force","r":1,"parte":"v"},{"t":"text","p":[46,208],"s":"1","size":13.5,"c":"muted"},{"t":"rect","p":[70,134.0,28,56.0],"c":"muted","r":1,"parte":"r"},{"t":"rect","p":[70,60.8,28,73.1],"c":"force2","r":1,"parte":"b"},{"t":"rect","p":[70,46.2,28,14.7],"c":"force","r":1,"parte":"v"},{"t":"text","p":[84,208],"s":"2","size":13.5,"c":"muted"},{"t":"rect","p":[108,134.0,28,56.0],"c":"muted","r":1,"parte":"r"},{"t":"rect","p":[108,131.9,28,2.1],"c":"force2","r":1,"parte":"b"},{"t":"rect","p":[108,112.0,28,19.9],"c":"force","r":1,"parte":"v"},{"t":"text","p":[122,208],"s":"3","size":13.5,"c":"muted"},{"t":"rect","p":[146,134.0,28,56.0],"c":"muted","r":1,"parte":"r"},{"t":"rect","p":[146,131.6,28,2.5],"c":"force2","r":1,"parte":"b"},{"t":"rect","p":[146,102.8,28,28.7],"c":"force","r":1,"parte":"v"},{"t":"text","p":[160,208],"s":"4","size":13.5,"c":"muted"},{"t":"rect","p":[184,134.0,28,56.0],"c":"muted","r":1,"parte":"r"},{"t":"rect","p":[184,95.5,28,38.5],"c":"force","r":1,"parte":"v"},{"t":"text","p":[198,208],"s":"5","size":13.5,"c":"muted"},{"t":"rect","p":[222,134.0,28,56.0],"c":"muted","r":1,"parte":"r"},{"t":"rect","p":[222,81.5,28,52.5],"c":"force","r":1,"parte":"v"},{"t":"text","p":[236,208],"s":"6","size":13.5,"c":"muted"},{"t":"rect","p":[260,134.0,28,56.0],"c":"muted","r":1,"parte":"r"},{"t":"rect","p":[260,29.4,28,104.3],"c":"force","r":1,"parte":"v"},{"t":"text","p":[274,208],"s":"7","size":13.5,"c":"muted"},{"t":"text","p":[162,228],"s":"grado","size":14,"c":"muted"},{"t":"text","p":[312,168],"s":"rumore","size":15.5,"c":"muted","a":"start","parte":"r"},{"t":"text","p":[312,84],"s":"varianza","size":15.5,"c":"force","a":"start","parte":"v"},{"t":"text","p":[110,66],"s":"distorsione","size":15.5,"c":"force2","a":"start","parte":"b"},{"t":"text","p":[110,85],"s":"al quadrato","size":15.5,"c":"force2","a":"start","parte":"b"}]}
---
L'onda con dodici punti e rumore $0{,}4$: duecento campioni simulati per ogni grado. L'altezza della colonna è l'errore atteso.

$$E\big[(y-\hat f(x))^2\big]=\parte{r}{\sigma^2}+\parte{b}{\big(E[\hat f(x)]-g(x)\big)^2}+\parte{v}{\operatorname{Var}\big(\hat f(x)\big)}$$

[r] rumore : resta anche con la regola perfetta
[b] distorsione al quadrato : quanto sbaglia la media delle regole
[v] varianza : quanto cambia la regola cambiando il campione
:::

Rigidità e libertà si regolano con una manopola, diversa per ogni metodo: il grado di un polinomio, il numero di vicini, la profondità di un albero. Girandola, un pezzo scende e l'altro sale.

**Il freno.** Si può tenere una regola con molti coefficienti e farli restare piccoli. Nella regressione si rende minima

$$\sum_i(y_i-x_i^{\mathsf T}b)^2+\lambda\sum_jb_j^2,\qquad b_\lambda=(X^{\mathsf T}X+\lambda I)^{-1}X^{\mathsf T}y.$$

Con $\lambda=0$ si ritrovano i minimi quadrati, con $\lambda$ molto grande i coefficienti si spengono. Il nome inglese è *ridge*; mettendo $\sum|b_j|$ al posto dei quadrati si ha il *lasso*, che porta molti coefficienti esattamente a zero. La costante si lascia libera, e le colonne si portano prima alla stessa scala.

::: legge Vantaggio della contrazione
Sia $t$ una stima centrata di $\theta\ne0$, con varianza $v$. Moltiplicandola per $c$, l'errore quadratico medio è $(1-c)^2\theta^2+c^2v$, minimo per $c=\tfrac{\theta^2}{\theta^2+v}<1$. Il valore minimo è $\tfrac{\theta^2v}{\theta^2+v}<v$.
:::

Il freno ideale dipende da $\theta$, che è ignoto: per questo $\lambda$ si sceglie con dati messi da parte, come nella prossima lezione.

**La media di molte regole.** L'altra strada lascia ogni regola libera e ne fa la media. Se $B$ regole hanno varianza $v$ e correlazione $\rho$ fra loro, la media ha la stessa distorsione di ognuna e varianza

$$\rho\,v+\frac{1-\rho}B\,v.$$

Il secondo pezzo svanisce con molte regole, il primo resta. Conviene quindi renderle poco somiglianti: è l'idea delle foreste, qualche lezione più avanti.

| Manopola | Verso la rigidità | Verso la libertà |
|---|---|---|
| grado del polinomio | basso | alto |
| vicini da ascoltare | molti | uno |
| freno $\lambda$ | grande | zero |
| profondità dell'albero | poca | molta |

::: approfondimento Paradosso di Stein
Nel $1956$ Charles Stein dimostrò una cosa che molti statistici faticarono a credere. Se si devono stimare almeno tre quantità senza alcun legame fra loro, ciascuna misurata una volta con lo stesso errore, usare le misure così come sono è una scelta che si può battere: esiste una ricetta con errore totale medio più piccolo, qualunque siano i valori veri. Con Willard James, nel $1961$, la scrisse in modo esplicito: basta tirare tutte le misure verso uno stesso punto, tanto di più quanto più sono vicine a quel punto. Ogni singola quantità può andarci peggio. L'insieme ci guadagna sempre, perché la varianza tolta supera la distorsione aggiunta.
:::

## Le dimostrazioni {#dimostrazione}

**I tre pezzi.** Sia $m=E[\hat f(x)]$. Si scrive $y-\hat f=\varepsilon+(g-m)+(m-\hat f)$. Elevando al quadrato e prendendo le medie, i doppi prodotti svaniscono: $\varepsilon$ ha media zero ed è indipendente da $\hat f$, e $m-\hat f$ ha media zero. Restano $\sigma^2$, $(g-m)^2$ e $\operatorname{Var}(\hat f)$. $\square$

**Il freno ideale.** $ct$ ha media $c\theta$ e varianza $c^2v$, quindi errore $h(c)=(1-c)^2\theta^2+c^2v$. La derivata $-2(1-c)\theta^2+2cv$ si annulla per $c=\tfrac{\theta^2}{\theta^2+v}$. Sostituendo, $h=\tfrac{v^2\theta^2+\theta^4v}{(\theta^2+v)^2}=\tfrac{\theta^2v}{\theta^2+v}$. $\square$

**La media di molte.** La varianza della somma è $Bv+B(B-1)\rho v$. Dividendo per $B^2$ si ha $\tfrac vB+\tfrac{B-1}B\rho v=\rho v+\tfrac{1-\rho}Bv$. $\square$

## Esempi svolti {#esempi}

::: esempio Scomposizione dell'errore atteso
Con dodici punti equidistanti sull'onda e rumore $\sigma=0{,}4$, rifacendo l'esperimento quattrocento volte si trovano questi valori medi.

| Grado | Distorsione² | Varianza | Rumore | Totale |
|---|---|---|---|---|
| $1$ | $0{,}208$ | $0{,}024$ | $0{,}160$ | $0{,}393$ |
| $3$ | $0{,}006$ | $0{,}058$ | $0{,}160$ | $0{,}224$ |
| $7$ | $0{,}001$ | $0{,}275$ | $0{,}160$ | $0{,}436$ |

**La lettura.** Il grado $1$ sbaglia quasi soltanto per rigidità, il grado $7$ per libertà, e i due totali si somigliano. Sotto $0{,}16$ non scende nessuno.

**Le cure.** Per la retta serve un'altra forma. Per il grado $7$ servono altri dati, oppure un freno.
:::

::: esempio Numero ottimale di vicini
Vicino a $x=0$ la verità è $g(x)=x^2$. Gli esempi stanno a distanza $0{,}1$ uno dall'altro, simmetrici attorno a zero, con rumore $\sigma=0{,}3$. La regola è la media dei $k$ più vicini. Quale $k$, fra $1$, $5$ e $15$?

**La distorsione.** La media dei quadrati delle posizioni è $0{,}01\cdot\tfrac{k^2-1}{12}$: vale $0$, $0{,}02$ e $0{,}187$.

**La varianza.** $\tfrac{0{,}09}k$: vale $0{,}09$, $0{,}018$ e $0{,}006$.

**La somma.** Distorsione al quadrato più varianza: $0{,}090$, $0{,}018$, $0{,}041$. Vince $k=5$.
:::

::: esempio Media di regole correlate
Ogni regola ha varianza $1$. Quanto vale la varianza della media di dieci regole, se fra loro sono scorrelate, e se hanno correlazione $0{,}6$? E con cento?

**Dieci.** $0{,}10$ se sono scorrelate, $0{,}6+\tfrac{0{,}4}{10}=0{,}64$ se si somigliano.

**Cento.** $0{,}01$ e $0{,}604$.

**La lettura.** Cento pareri copiati uno dall'altro valgono poco più di uno. Conta quanto sono diversi.
:::

```python Rifare l'esperimento molte volte
from math import pi, sin
from random import Random
from statistics import fmean, pvariance

caso = Random(3)
onda = lambda x: sin(2 * pi * x)
posti = [(i + 0.5) / 30 for i in range(30)]
prove = [j / 40 for j in range(41)]

def vicini(y, k, x):
    scelti = sorted(range(30), key=lambda i: abs(posti[i] - x))[:k]
    return fmean(y[i] for i in scelti)

print("  k  distorsione  varianza  somma")
for k in (1, 5, 9, 21):
    risposte = []
    for _ in range(400):
        y = [onda(x) + caso.gauss(0, 0.4) for x in posti]
        risposte.append([vicini(y, k, x) for x in prove])
    colonne = list(zip(*risposte))
    b2 = fmean((fmean(c) - onda(x)) ** 2 for c, x in zip(colonne, prove))
    v = fmean(pvariance(c) for c in colonne)
    print(f"{k:3}  {b2:11.3f}  {v:8.3f}  {b2 + v:5.3f}")
>>> uscita
  k  distorsione  varianza  somma
  1        0.003     0.163  0.166
  5        0.021     0.032  0.052
  9        0.059     0.017  0.076
 21        0.215     0.007  0.223
```

Un esperimento così si può fare solo dove la verità è nota, perché la si è scritta. Con dati veri si misura la somma dei tre pezzi, mai ciascuno da solo.

## Gli errori tipici {#errori}

::: errore Assenza di distorsione come unico obiettivo
Una stima centrata con varianza enorme sbaglia di molto quasi ogni volta, e la sua media corretta consola poco chi ha un campione solo. Ciò che conta è la somma dei due pezzi.
:::

::: errore Varianza confusa con rumore
Il rumore $\sigma^2$ appartiene al mondo, e nessun metodo lo toglie. La varianza appartiene alla regola: cala con più dati, con un freno, con una media.
:::

::: errore Penalità su variabili non standardizzate
Il freno $\lambda\sum b_j^2$ confronta coefficienti fra loro. Se una lunghezza passa da metri a millimetri il suo coefficiente si divide per mille e il freno smette di vederlo. Prima si divide ogni colonna per la sua deviazione.
:::

## Esercizi {#esercizi}

::: esercizio Effetto di una modifica sulle tre componenti [base]
Di' se ognuna di queste mosse agisce soprattutto su distorsione, varianza o rumore: (a) raccogliere il doppio dei dati; (b) aggiungere il quadrato di una colonna che serve; (c) usare uno strumento di misura migliore per $y$; (d) alzare $\lambda$.
>>> soluzione
**(a)** Varianza: la regola oscilla meno. **(b)** Distorsione: la famiglia contiene una forma più vicina al vero, e la varianza sale un poco.
---
**(c)** Rumore, e con lui anche la varianza, che gli è proporzionale. **(d)** Varianza in giù, distorsione in su.
:::

::: esercizio Confronto fra tre metodi [base]
Con rumore $\sigma^2=1$, tre metodi hanno in un punto distorsione e varianza: A $(0,\,0{,}9)$, B $(0{,}5,\,0{,}3)$, C $(1{,}2,\,0{,}05)$. Ordina i loro errori medi.
>>> soluzione
**I totali.** A: $1+0+0{,}9=1{,}9$. B: $1+0{,}25+0{,}3=1{,}55$. C: $1+1{,}44+0{,}05=2{,}49$.
---
**L'ordine.** B, A, C. Il metodo centrato arriva secondo.
:::

::: esercizio Fattore di contrazione ottimale [medio]
Una stima centrata di $\theta=2$ ha varianza $1$. Trova il fattore $c$ migliore, l'errore che ne risulta e il guadagno rispetto a $c=1$. Che cosa succede con $c=0{,}5$?
>>> soluzione
**Il migliore.** $c=\tfrac45=0{,}8$, con errore $\tfrac{4\cdot1}{5}=0{,}8$: il $20\%$ in meno.
---
**Con un mezzo.** $0{,}25\cdot4+0{,}25\cdot1=1{,}25$: peggio che lasciarla stare. Il freno va dosato.
:::

::: esercizio Regressione ridge con una variabile [medio]
Con una colonna sola e senza costante, trova il $b$ che rende minima $\sum(y_i-bx_i)^2+\lambda b^2$. Mostra che è la stima dei minimi quadrati moltiplicata per $\tfrac{S}{S+\lambda}$, con $S=\sum x_i^2$. Con $S=20$ e $\lambda=5$, di quanto si accorcia?
>>> soluzione
**La derivata.** $-2\sum x_i(y_i-bx_i)+2\lambda b=0$, cioè $b(S+\lambda)=\sum x_iy_i$.
---
**Il fattore.** I minimi quadrati danno $\tfrac{\sum x_iy_i}S$, quindi $b_\lambda=\tfrac S{S+\lambda}\cdot b$.
---
**I numeri.** $\tfrac{20}{25}=0{,}8$: il $20\%$ in meno. Con più dati $S$ cresce e il freno si sente meno.
:::

::: esercizio Regressione ridge lungo gli assi principali [avanzato]
Sia $X^{\mathsf T}X=V\operatorname{diag}(d_1,\dots,d_p)V^{\mathsf T}$, con $V$ ortogonale. Scrivi $b_\lambda$ nelle coordinate $a=V^{\mathsf T}b$ e di' quali direzioni il freno accorcia di più. Che cosa succede se una $d_j$ è quasi zero?
>>> soluzione
**Le coordinate.** $X^{\mathsf T}X+\lambda I=V\operatorname{diag}(d_j+\lambda)V^{\mathsf T}$, quindi $a_{\lambda,j}=\tfrac{d_j}{d_j+\lambda}\,a_j$.
---
**Le più accorciate.** Quelle con $d_j$ piccolo, dove i dati variano poco.
---
**Colonne quasi uguali.** Senza freno la varianza di $a_j$ è $\tfrac{\sigma^2}{d_j}$, enorme. Con il freno diventa $\tfrac{\sigma^2d_j}{(d_j+\lambda)^2}$, piccola: la direzione che i dati non sanno decidere viene lasciata a zero.
:::

## Hai capito? {#domande}

::: domanda Quantità di dati ed errore di modello
Una retta è adattata a dati che seguono una curva. Raddoppiando i dati, sparsi allo stesso modo, che cosa succede?
( ) Distorsione e varianza si dimezzano entrambe. | La distorsione dipende dalla forma scelta, e la forma è rimasta una retta.
( ) La distorsione si dimezza, la varianza resta. | È il contrario: i dati fermano la regola, senza piegarla.
(x) La varianza circa si dimezza, la distorsione resta. | Molte squadre con più dati darebbero rette più simili fra loro, tutte lontane dalla curva.
:::

::: domanda Errore irriducibile
Sui casi nuovi la regola migliore che conosci ha errore quadratico medio $0{,}17$, e due misure ripetute dello stesso caso differiscono con varianza $0{,}32$. C'è ancora molto da guadagnare?
(x) Quasi nulla: il rumore vale $0{,}16$. | La differenza di due misure ha varianza $2\sigma^2$.
( ) Sì, si può scendere fino a zero con una regola abbastanza libera. | Sui casi nuovi il rumore resta, qualunque sia la regola.
( ) È impossibile: l'errore dovrebbe essere almeno $0{,}32$. | $0{,}32$ è la varianza di una differenza, doppia di quella di una misura.
:::

::: domanda Media di regole con la stessa distorsione
Cento regole molto rigide sbagliano tutte nello stesso verso. Che cosa si ottiene facendone la media?
(x) Lo stesso errore di prima, o quasi. | La media toglie varianza, e qui il difetto è la distorsione.
( ) Una regola quasi perfetta, perché gli errori si compensano. | Si compensano gli errori di segno diverso, e qui il segno è lo stesso.
( ) Una regola più libera. | La media di rette è ancora una retta.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'errore su un caso nuovo è rumore più distorsione al quadrato più varianza.
- Più libertà toglie distorsione e aggiunge varianza; il minimo della somma sta nel mezzo.
- Un freno accorcia i coefficienti: sbaglia un poco apposta per oscillare molto meno.
- La media di molte regole libere toglie varianza, tanto di più quanto meno si somigliano.
:::

**Prima di questa lezione**: [Generalizzazione e sovradattamento](unit:impostazione-e-validazione-1); [Distorsione, varianza, verosimiglianza](unit:stima-2).

**Dopo questa lezione**: [Validazione incrociata](unit:impostazione-e-validazione-3).

**Per approfondire**: T. Hastie, R. Tibshirani, J. Friedman, *The Elements of Statistical Learning*, capitoli 3 e 7; B. Efron, C. Morris, «Stein's Paradox in Statistics», *Scientific American*, 1977.
