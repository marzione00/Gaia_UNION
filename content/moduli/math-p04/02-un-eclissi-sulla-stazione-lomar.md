---
id: m02
titolo: Un'eclissi sulla Stazione Lomar
sottotitolo: Capitolo applicativo sulla derivata, a partire dalla temperatura di un sensore durante un'eclissi; la velocità media e quella istantanea, la tangente come migliore approssimazione lineare, le regole di derivazione e la regola della catena, il teorema del valor medio che smaschera una misura sbagliata, la derivata seconda e l'errore della tangente
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: derivata come approssimazione lineare; regole di derivazione e regola della catena; teorema del valor medio e stime; derivata seconda e convessità; formula di Taylor e ordine dell'errore
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafi «La derivata come parte lineare della variazione» e «Dalla pendenza locale a un controllo su un intervallo», e problema AV-P04.04; legge di Stefan–Boltzmann per la potenza irradiata da un corpo nero; il modello della temperatura del sensore è di fantasia
---
## Una piastra sotto la luna {#piastra}

La Stazione meteorologica Lomar è automatica, e i tecnici della colonia {{colonia}} la visitano una volta al mese. Registra al suolo una temperatura media di {{Tc|0}} gradi e una pressione di {{pBar|2}} bar; senza l'effetto serra dell'atmosfera la temperatura sarebbe di circa 18 gradi più bassa. Fra i suoi strumenti c'è una piastra metallica annerita, esposta alla luce della stella, la cui temperatura segue da vicino l'energia ricevuta. Durante un'eclissi la luna copre la stella, e la piastra si raffredda. Le eclissi sono brevi e avvengono soltanto quando la luna passa esattamente fra la stella e la stazione, e per questo i loro dati sono preziosi: mostrano come risponde la piastra quando la sorgente di energia viene tolta all'improvviso.

Gilberta Mazzocchi porta in classe le registrazioni dell'ultima eclissi. Nella mezz'ora dopo l'inizio dell'oscuramento, la temperatura della piastra, in gradi, è descritta bene dal polinomio
$$T(t)=86-0{,}3\,t+0{,}005\,t^2,\qquad 0\le t\le30,$$
con $t$ in minuti. I valori calcolati sono 86 all'inizio, 83,5 dopo dieci minuti, 82 dopo venti e 81,5 dopo trenta. Ninfa Bellagamba chiede quanto rapidamente la piastra si stesse raffreddando nell'istante in cui è cominciata l'eclissi.

## Dalla velocità media a quella istantanea {#derivata}

Nei primi dieci minuti la temperatura è scesa di 2,5 gradi: la velocità media di variazione è $-0{,}25$ gradi al minuto. In un intervallo più breve, da 0 a $h$, il rapporto vale
$$\frac{T(h)-T(0)}{h}=\frac{-0{,}3\,h+0{,}005\,h^2}{h}=-0{,}3+0{,}005\,h.$$
Con $h=1$ si ottiene $-0{,}295$, con $h=0{,}1$ si ottiene $-0{,}2995$. Il fattore $h$ si semplifica prima di passare al limite, e quando $h$ tende a zero il rapporto tende a $-0{,}3$. Questo limite è la derivata, $T'(0)=-0{,}3$ gradi al minuto: la velocità istantanea di raffreddamento all'inizio dell'eclissi. Le sue unità sono quelle della grandezza divise per quelle del tempo.

In generale la derivata di $f$ in $a$ è il limite, quando esiste, di $\bigl(f(a+h)-f(a)\bigr)/h$ per $h\to0$, e la retta $y=f(a)+f'(a)(x-a)$ è la tangente. Gilberta insiste su una lettura più utile: la derivata è la parte lineare della variazione. Si può scrivere
$$f(a+h)=f(a)+f'(a)\,h+r(h),$$
dove il resto $r(h)$ diventa trascurabile rispetto a $h$ quando $h$ tende a zero. Per la piastra la tangente in $t=0$ è $86-0{,}3\,t$, e il resto è esattamente $0{,}005\,t^2$: dopo due minuti la tangente sbaglia di due centesimi di grado, dopo venti minuti di due gradi. Vicino al punto di contatto nessun'altra retta approssima meglio. Ninfa nota che la funzione valore assoluto, continua in zero, è priva lì di tangente, perché i rapporti valgono 1 da destra e $-1$ da sinistra. Una funzione derivabile è continua, e la continuità da sola non basta per avere una derivata.

## Derivate dai dati {#differenze}

Ninfa fa notare che la stazione ignora il polinomio, perché registra una temperatura al minuto, e il polinomio è stato ricavato dopo, adattandolo ai dati. Come si stima una derivata da una tabella di valori? Gilberta propone di usare i rapporti incrementali con il passo più piccolo disponibile. Per il minuto 10, il rapporto in avanti usa i valori dei minuti 10 e 11, 83,500 e 83,305, e dà $-0{,}195$ gradi al minuto. Il rapporto centrato usa i valori dei minuti 9 e 11, 83,705 e 83,305, divide la differenza per 2 e dà $-0{,}200$. La derivata vera è $T'(10)=-0{,}3+0{,}1=-0{,}2$: il rapporto centrato è esatto, quello in avanti sbaglia di cinque millesimi.

Gilberta spiega la differenza con l'errore della tangente. Nel rapporto in avanti resta un errore proporzionale al passo, perché la curvatura del grafico resta senza compenso. Nel rapporto centrato i due errori, uno a destra e uno a sinistra, si compensano quasi del tutto, e resta un errore proporzionale al quadrato del passo. Per un polinomio di secondo grado quell'errore è nullo.

Tarcisio aggiunge un'avvertenza pratica. Il sensore misura la temperatura con una precisione di un centesimo di grado. Se si usassero letture a un secondo di distanza, un errore di un centesimo diviso per un sessantesimo di minuto produrrebbe un errore di 0,6 gradi al minuto sulla derivata, il doppio della derivata iniziale. Ridurre il passo diminuisce l'errore del metodo e aumenta quello dovuto al rumore delle misure, e la scelta migliore sta in mezzo. Per la stazione Lomar, un minuto è un buon compromesso.

## Regole e catena {#regole}

Le regole di derivazione traducono in operazioni l'approssimazione lineare. La derivata di una somma è la somma delle derivate; per il prodotto vale $(uv)'=u'v+uv'$, per il quoziente $(u/v)'=(u'v-uv')/v^2$ dove $v$ non si annulla. Da qui segue $(x^n)'=n\,x^{n-1}$, e con due limiti fondamentali si ottengono $(\sin x)'=\cos x$ con gli angoli in radianti, $(e^x)'=e^x$ e $(\ln x)'=1/x$. Per la piastra, $T'(t)=-0{,}3+0{,}01\,t$.

Tarcisio Pignatelli, che ha installato la piastra, chiede di quanto cali la potenza che essa irradia. Per la legge di Stefan–Boltzmann un corpo nero irradia, per ogni metro quadrato, $P=\sigma\,\Theta^4$, dove $\Theta$ è la temperatura assoluta in kelvin e $\sigma\approx5{,}67\cdot10^{-8}$ W m⁻² K⁻⁴. All'inizio dell'eclissi $\Theta=359{,}15$ K, e la piastra irradia circa 943 W per metro quadrato. La potenza dipende dal tempo attraverso la temperatura, e la sua derivata segue la regola della catena: se $g$ è derivabile in $a$ e $f$ in $g(a)$,
$$(f\circ g)'(a)=f'\bigl(g(a)\bigr)\,g'(a).$$
Qui $dP/dt=4\sigma\Theta^3\cdot d\Theta/dt$. Il primo fattore vale circa 10,5 W m⁻² K⁻¹, il secondo $-0{,}3$ K al minuto, perché una variazione di un grado Celsius è una variazione di un kelvin. La potenza irradiata cala di circa 3,2 W per metro quadrato ogni minuto. Ninfa osserva che il fattore $4\sigma\Theta^3$ cresce con la temperatura: lo stesso raffreddamento di un grado al minuto toglierebbe molta più potenza a una lava incandescente.

## Una misura che non può essere vera {#valormedio}

Nei dati della stazione c'è un'anomalia: fra il minuto 12 e il minuto 13 il registro segna una caduta di 2 gradi. Gilberta mostra come escluderla senza nuove misure. Il teorema del valor medio afferma che, se $f$ è continua su $[a,b]$ e derivabile all'interno, esiste un punto $c$ fra $a$ e $b$ in cui
$$f'(c)=\frac{f(b)-f(a)}{b-a}.$$
La pendenza della secante è raggiunta da una tangente in un punto intermedio. Il teorema garantisce che il punto $c$ esiste, e lascia aperta la questione di dove si trovi: per una parabola è il punto medio dell'intervallo, per altre funzioni può essere più vicino a uno degli estremi, e possono esserci più punti con la stessa pendenza. Per la stima che segue, però, basta sapere che esiste. Nei primi dieci minuti la secante ha pendenza $-0{,}25$, e infatti $T'(c)=-0{,}3+0{,}01\,c=-0{,}25$ per $c=5$.

La conseguenza pratica è una stima. Se in un intervallo $|f'|\le K$, allora $|f(y)-f(x)|\le K\,|y-x|$. Per la piastra, $|T'(t)|\le0{,}3$ in tutta la mezz'ora, e quindi in un minuto la temperatura cambia al più di 0,3 gradi. Una caduta di 2 gradi in un minuto è incompatibile con una piastra che segue quel modello: Tarcisio controlla e trova un contatto ossidato nel cavo del sensore, che a ogni oscillazione del vento produceva un salto nella lettura.

Dal teorema seguono anche due criteri. Se $f'>0$ in un intervallo, $f$ è strettamente crescente; se $f'$ è identicamente nulla, $f$ è costante. Ninfa nota che la derivata della piastra è negativa fino al minuto 30: la temperatura scende per tutta la mezz'ora.

## La pendenza che cambia {#seconda}

La derivata può essere derivata a sua volta. La derivata seconda misura come cambia la pendenza; per una posizione è l'accelerazione. Per la piastra $T''(t)=0{,}01$, positiva: la pendenza cresce, da $-0{,}3$ verso zero, e il grafico è convesso, curvato verso l'alto. Al minuto 30 la derivata si annulla e la derivata seconda è positiva: è un minimo. La temperatura minima è $T(30)=81{,}5$ gradi, quando l'oscuramento è massimo e la luce comincia a tornare.

Olimpia Sbaraglia, la vulcanologa dell'avamposto, legge la convessità in termini fisici. All'inizio dell'eclissi la piastra è molto più calda dell'ambiente oscurato e perde energia in fretta; man mano che si raffredda la differenza diminuisce, la perdita rallenta, e la pendenza si avvicina a zero. Se l'eclissi durasse più a lungo, la temperatura continuerebbe a scendere sempre più lentamente verso un valore di equilibrio, e un polinomio di secondo grado smetterebbe di descriverla: dopo il minuto 30 la parabola risale, mentre la piastra al buio continuerebbe a raffreddarsi. Il modello vale nell'intervallo in cui è stato adattato ai dati, e la sua derivata seconda positiva descrive bene il rallentamento del raffreddamento soltanto lì.

Gilberta collega la derivata seconda all'errore della tangente. Se $f$ ha derivata seconda continua fra $a$ e $x$, esiste un punto intermedio $\xi$ con
$$f(x)=f(a)+f'(a)(x-a)+\tfrac12 f''(\xi)(x-a)^2,$$
e se $|f''|\le M$ l'errore della tangente è al più $M\,(x-a)^2/2$. Per la piastra $M=0{,}01$, e la stima dà proprio $0{,}005\,t^2$. Raddoppiando la distanza dal punto di contatto l'errore si quadruplica: si dice che l'errore è dell'ordine di $h^2$, e si scrive $O(h^2)$. Ninfa chiede che cosa succeda con un $h$ molto piccolo: con un decimo di minuto l'errore è di cinque centomillesimi di grado, molto al di sotto della precisione del sensore.

## Domande di controllo {#controllo}

::: esercizio Una derivata dalla definizione [base]
Calcola dalla definizione la derivata di $f(x)=x^3-x-1$ nel punto $a$.
>>> soluzione
$f(a+h)-f(a)=3a^2h+3ah^2+h^3-h$. Dividendo per $h$: $3a^2+3ah+h^2-1$, che tende a $3a^2-1$.
:::

::: esercizio La catena [base]
Calcola la derivata di $(1+x^2)^5$ e quella di $\ln(1+x^2)$.
>>> soluzione
$5(1+x^2)^4\cdot2x=10x(1+x^2)^4$ e $\frac{2x}{1+x^2}$.
:::

::: esercizio Una stima con il valor medio [medio]
Mostra che $|\ln(1+y^2)-\ln(1+x^2)|\le|y-x|$ per tutti i reali $x$ e $y$.
>>> soluzione
La derivata $2x/(1+x^2)$ ha valore assoluto al più 1, perché $1+x^2-2|x|=(1-|x|)^2\ge0$. Per il valor medio la differenza dei valori è al più 1 per la distanza degli ingressi.
:::

::: esercizio Un rapporto centrato [medio]
Con i valori del modello ai minuti 19 e 21, stima la derivata al minuto 20 con il rapporto centrato e confrontala con $T'(20)$.
>>> soluzione
$T(19)=86-5{,}7+1{,}805=82{,}105$ e $T(21)=86-6{,}3+2{,}205=81{,}905$. Il rapporto centrato è $(81{,}905-82{,}105)/2=-0{,}1$, uguale a $T'(20)=-0{,}3+0{,}2=-0{,}1$.
:::
