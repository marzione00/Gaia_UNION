---
id: m12
titolo: La luce sui banconi delle Domus vitreae Isto II
sottotitolo: Dati sull'illuminazione di un bancone di coltivazione; nove misure interpolate da un polinomio che diventa negativo verso i bordi, i nodi scelti come proiezioni di angoli equidistanti, i polinomi di Chebyshev che li producono, e il confronto con la legge fisica della lampada
tipo: dati
livello: applica
minuti: 45
luogo: sito:serre
concetti: interpolazione di Lagrange; polinomi di Chebyshev; forma polare e prodotto come rotazione; radici n-esime e radici dell'unità
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafi «Polinomi nascosti negli angoli multipli», «Dai valori di un polinomio ai suoi coefficienti» e «Dati finiti e famiglie indistinguibili sui campioni»; legge dell'illuminamento prodotto da una sorgente puntiforme su un piano orizzontale, proporzionale al cubo del coseno dell'angolo di incidenza diviso il quadrato dell'altezza; le misure sono calcolate da questa legge e arrotondate
---
## Lampade sopra i banconi {#lampade}

Nelle Domus vitreae Isto II otto coltivatori producono cibo per la colonia {{colonia}}. La stella, bianco-gialla e molto luminosa, è però così lontana che al pianeta arriva poco più di due quinti dell'energia che la Terra riceve dal Sole, e lampade a luce rossa e blu integrano la luce che manca. Un anno del pianeta dura {{year|0}} giorni terrestri, e le serre seguono stagioni tutte loro. I coltivatori vogliono sapere quanta luce arriva in ogni punto di un bancone largo 2 m, sotto una lampada appesa a 40 cm di altezza sopra il centro, per disporre le piantine che ne richiedono di più vicino al centro. Hanno misurato l'illuminamento in nove punti equidistanti, e Smeralda Ricciotti porta i dati in classe. Le posizioni $x$ sono in metri dal centro, da $-1$ a $1$, e i valori sono in proporzione all'illuminamento al centro; il profilo è simmetrico, e la tabella riporta la metà destra.

| posizione $x$ (m) | 0 | 0,25 | 0,50 | 0,75 | 1,00 |
|---|---|---|---|---|---|
| illuminamento relativo | 1,000 | 0,610 | 0,244 | 0,104 | 0,051 |

## Un polinomio per nove punti {#interpolazione}

Dalila Giacomazzi propone di usare l'interpolazione di Lagrange: per nove punti con ascisse distinte passa un solo polinomio di grado al più 8, e da quel polinomio si leggerebbe l'illuminamento ovunque. Smeralda la lascia fare con il calcolatore della scuola. Nei punti misurati il polinomio riproduce i dati, come deve. Fra un punto e l'altro, vicino al centro, si comporta bene: in $x=0{,}1$ dà 0,924. Verso i bordi, però, oscilla: in $x=0{,}6$ dà 0,241, e in $x=0{,}9$ dà $-0{,}315$, un illuminamento negativo, privo di senso. Lo scarto più grande, circa 0,40, cade intorno a $x=\pm0{,}92$, fra le ultime due misure.

Dalila chiede se più misure risolverebbero il problema. Smeralda le fa ripetere il calcolo con tredici punti equidistanti: lo scarto massimo sale a circa 0,60, ancora vicino ai bordi. Aggiungere punti equidistanti peggiora le oscillazioni agli estremi dell'intervallo. Il fenomeno è noto da più di un secolo: con nodi equidistanti, il polinomio interpolante di funzioni a forma di campana può allontanarsi sempre di più dalla funzione vicino ai bordi, anche quando i nodi aumentano.

## Angoli equidistanti, nodi addensati {#chebyshev}

Smeralda propone di scegliere diversamente i punti di misura. Su un semicerchio di raggio 1 si prendono nove direzioni equidistanti, agli angoli 10°, 30°, 50° e così via fino a 170°, e si proiettano sul diametro: i nodi sono $x_j=\cos\theta_j$. Le proiezioni si addensano verso gli estremi, perché vicino a 0° e a 180° il coseno cambia lentamente. Per la metà destra del bancone i nodi sono 0, 0,342, 0,643, 0,866 e 0,985.

I coltivatori ripetono le misure in questi punti:

| posizione $x$ (m) | 0 | 0,342 | 0,643 | 0,866 | 0,985 |
|---|---|---|---|---|---|
| illuminamento relativo | 1,000 | 0,439 | 0,147 | 0,074 | 0,053 |

Il nuovo polinomio di grado 8 dà 0,148 in $x=0{,}6$, dove il valore vero è 0,171, e 0,044 in $x=0{,}9$, dove il valore vero è 0,067. Lo scarto massimo su tutto il bancone scende a circa 0,05, otto volte meno di prima. Con tredici nodi scelti nello stesso modo scende a circa 0,013. Con questa scelta, aggiungere nodi migliora l'approssimazione.

## Le misure hanno un'incertezza {#incertezza}

Un coltivatore ricorda che il luxmetro della serra ha un'incertezza di circa mezzo centesimo sul valore relativo. Smeralda chiede che cosa succeda al polinomio interpolante quando ogni misura è spostata di una quantità così piccola. Il polinomio passa comunque per tutti i punti, compreso l'errore, e fra un nodo e l'altro può amplificarlo. Dalila prova al calcolatore il caso peggiore, con errori di mezzo centesimo di segno alterno su tutte le misure. Con i nove nodi equidistanti il polinomio può spostarsi fino a circa cinque centesimi vicino ai bordi, dieci volte l'errore delle misure; con i nove nodi di Chebyshev lo spostamento resta sotto un centesimo e un quarto. Il fattore di amplificazione vale circa 11 contro 2,4 con nove nodi, circa 89 contro 2,6 con tredici, circa 930 contro 2,8 con diciassette. Smeralda spiega che con i nodi equidistanti questo fattore cresce in modo esponenziale con il numero dei nodi, mentre con i nodi di Chebyshev cresce soltanto in modo logaritmico, cioè lentissimo. La scelta dei nodi protegge quindi anche dagli errori di misura.

## Da dove vengono quei nodi {#polinomi}

Dalila chiede perché proprio quegli angoli. Smeralda risponde con la formula di de Moivre, che lega la potenza di un numero complesso di modulo 1 al multiplo del suo angolo. Da essa, o dalle formule di addizione, segue
$$\cos\bigl((n+1)\theta\bigr)+\cos\bigl((n-1)\theta\bigr)=2\cos\theta\,\cos(n\theta).$$
Posto $T_0(x)=1$, $T_1(x)=x$ e $T_{n+1}(x)=2x\,T_n(x)-T_{n-1}(x)$, si dimostra per induzione che $T_n(\cos\theta)=\cos(n\theta)$. I primi polinomi sono $T_2=2x^2-1$, $T_3=4x^3-3x$, $T_4=8x^4-8x^2+1$: si chiamano polinomi di Chebyshev. Su $[-1,1]$ ogni $x$ è il coseno di un angolo, quindi $|T_n(x)|\le1$, e gli zeri di $T_n$ sono i coseni degli angoli $(2j-1)\pi/(2n)$, con $j$ da 1 a $n$. Per $n=9$ sono proprio gli angoli 10°, 30°, …, 170°: i nodi scelti da Smeralda sono gli zeri di $T_9$.

Dalila verifica un caso piccolo per due strade. Gli zeri di $T_3=4x^3-3x$ si trovano fattorizzando, $x(4x^2-3)=0$, e sono $0$ e $\pm\sqrt3/2$. Con gli angoli, $\cos3\theta=0$ per $\theta=30^\circ, 90^\circ, 150^\circ$, i cui coseni sono gli stessi tre numeri. La fattorizzazione separa i fattori, il cerchio dispone tutte le soluzioni in un colpo d'occhio.

## Il modello giusto batte i nodi migliori {#modello}

Un coltivatore osserva che la lampada è quasi puntiforme, e che la fisica dice già come varia l'illuminamento su un piano orizzontale. Una sorgente puntiforme ad altezza $h$ illumina il punto a distanza $x$ dalla verticale in proporzione a $\cos^3\alpha/h^2$, dove $\alpha$ è l'angolo fra il raggio e la verticale: un fattore $\cos^2\alpha$ viene dall'aumento della distanza, un fattore $\cos\alpha$ dall'inclinazione dei raggi sul piano. Rispetto al centro,
$$\frac{E(x)}{E(0)}=\Bigl(1+\frac{x^2}{h^2}\Bigr)^{-3/2}.$$
Con $h=0{,}40$ m la formula riproduce tutte le misure della tabella, che infatti erano state calcolate con essa e arrotondate. Dalila conclude che le nove misure lasciavano aperta la scelta della curva. Un polinomio di grado 8, uno di grado 12 e la legge della lampada passano tutti per gli stessi punti e differiscono altrove. La legge fisica aggiunge un'informazione che i dati da soli non contengono, e con una sola misura, quella al centro, fissa l'intera curva, a patto che la lampada sia davvero puntiforme e l'altezza nota.

## Che cosa resta {#bilancio}

Interpolare con un polinomio di grado alto su nodi equidistanti può produrre oscillazioni crescenti vicino ai bordi, e aggiungere nodi equidistanti può peggiorarle. I nodi ottenuti proiettando angoli equidistanti, gli zeri dei polinomi di Chebyshev, si addensano verso gli estremi e controllano molto meglio l'errore. I polinomi di Chebyshev nascono dalla formula di de Moivre, con $T_n(\cos\theta)=\cos(n\theta)$. Quando esiste una legge che descrive il fenomeno, conviene usarla: i dati fissano i parametri, e il modello decide il comportamento fra un punto e l'altro.

## Domande di controllo {#controllo}

::: esercizio Il quarto polinomio [base]
Calcola $T_4$ dalla ricorrenza e verifica che $T_4(\cos60^\circ)=\cos240^\circ$.
>>> soluzione
$T_4=2x\,T_3-T_2=2x(4x^3-3x)-(2x^2-1)=8x^4-8x^2+1$. Con $x=\tfrac12$: $8\cdot\tfrac1{16}-8\cdot\tfrac14+1=\tfrac12-2+1=-\tfrac12=\cos240^\circ$.
:::

::: esercizio Cinque nodi [base]
Quali sono i cinque nodi di Chebyshev su $[-1,1]$? Confrontali con i cinque nodi equidistanti.
>>> soluzione
Gli zeri di $T_5$ sono i coseni di 18°, 54°, 90°, 126° e 162°: circa 0,951, 0,588, 0, $-0{,}588$ e $-0{,}951$. I nodi equidistanti sono 1, 0,5, 0, $-0{,}5$ e $-1$: i nodi di Chebyshev evitano gli estremi e si addensano verso di essi.
:::

::: esercizio La lampada più alta [medio]
Con la lampada a 0,80 m di altezza, quale illuminamento relativo arriva al bordo del bancone, a 1 m dal centro? Perché in questo caso l'interpolazione con nodi equidistanti funziona meglio?
>>> soluzione
$(1+1/0{,}64)^{-3/2}=(2{,}5625)^{-3/2}\approx0{,}24$. La curva è più larga e meno appuntita, cambia lentamente su tutto il bancone, e un polinomio la segue senza grandi oscillazioni.
:::
