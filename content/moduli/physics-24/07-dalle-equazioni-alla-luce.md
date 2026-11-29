---
id: m07
titolo: Dalle equazioni alla luce
sottotitolo: Dimostrazione, sotto un arco di roccia che incornicia il mare, che le leggi di Faraday e di Ampère e Maxwell applicate a due piccoli rettangoli nello spazio vuoto portano all'equazione delle onde, che la velocità dell'onda è $1/\sqrt{\mu_0\varepsilon_0}$, che i campi dell'onda sono perpendicolari fra loro e alla direzione di propagazione e che l'energia scorre secondo il vettore di Poynting
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:arco
concetti: equazioni di Maxwell; onde elettromagnetiche; corrente di spostamento; energia e vettore di Poynting; flusso magnetico e legge di Faraday
fonti: Libro della galassia, capitolo «Induzione elettromagnetica», paragrafo «Onde elettromagnetiche, energia e quantità di moto», con le sezioni «Derivazione dell'equazione delle onde» e «Teorema di Poynting: derivazione»
---
## L'arco sul mare {#arco}

L'arco di Zaul è un ponte di roccia scavato dal mare in una punta della costa, a sud del porto. Da sotto l'arco si vede il golfo come attraverso una finestra, e Thandiwe Mokoena ci porta Tommaso Rizzi in una giornata di riposo. Tommaso le ha chiesto una cosa precisa: vuole vedere con i propri occhi come dalle equazioni di Maxwell esca la velocità della luce, senza passare per gli operatori che ancora non conosce bene. Thandiwe gli propone di lavorare con due piccoli rettangoli e con un'onda che viaggia lungo una sola direzione.

## Le ipotesi {#ipotesi}

Si considera lo spazio vuoto, senza cariche e senza correnti. Si cerca un'onda che viaggia lungo l'asse $x$ e che dipende soltanto da $x$ e dal tempo $t$, come un'onda piana. Si suppone che il campo elettrico sia diretto lungo l'asse $y$, $E_y(x,t)$, e il campo magnetico lungo l'asse $z$, $B_z(x,t)$. Più avanti si vedrà perché queste direzioni sono obbligate.

## Faraday su un rettangolo verticale {#faraday}

Si prende nel piano $xy$ un rettangolo piccolo, largo $\mathrm{d}x$ lungo l'asse $x$ e alto $h$ lungo l'asse $y$. La circuitazione del campo elettrico lungo il suo bordo riceve contributo soltanto dai due lati verticali, perché il campo è lungo $y$. Sul lato a destra, in $x + \mathrm{d}x$, il contributo è $E_y(x + \mathrm{d}x)\,h$, su quello a sinistra, percorso in verso opposto, $-E_y(x)\,h$. La circuitazione vale quindi

$$\oint \vec E \cdot \mathrm{d}\vec l = \left[E_y(x + \mathrm{d}x) - E_y(x)\right] h = \frac{\partial E_y}{\partial x}\,\mathrm{d}x\,h.$$

Il flusso magnetico attraverso il rettangolo è $B_z\,h\,\mathrm{d}x$. La legge di Faraday chiede che la circuitazione sia l'opposto della derivata del flusso:

$$\frac{\partial E_y}{\partial x} = -\frac{\partial B_z}{\partial t}.$$

## Ampère e Maxwell su un rettangolo orizzontale {#ampere}

Ora si prende un rettangolo nel piano $xz$, largo $\mathrm{d}x$ e profondo $\ell$ lungo l'asse $z$. La circuitazione del campo magnetico riceve contributo dai lati paralleli a $z$, e con il verso di percorrenza fissato dalla regola della mano destra rispetto all'asse $y$ vale $-\frac{\partial B_z}{\partial x}\,\mathrm{d}x\,\ell$. Nello spazio vuoto le cariche sono assenti, e resta soltanto la corrente di spostamento: il flusso elettrico attraverso il rettangolo è $E_y\,\ell\,\mathrm{d}x$. La legge di Ampère e Maxwell dà

$$-\frac{\partial B_z}{\partial x} = \mu_0\varepsilon_0\,\frac{\partial E_y}{\partial t}.$$

Senza la corrente di spostamento il secondo membro sarebbe zero, e l'onda sarebbe impossibile: nello spazio vuoto un campo magnetico variabile produrrebbe un campo elettrico, ma il campo elettrico variabile non restituirebbe nulla.

## L'equazione delle onde {#onde}

Le due equazioni legano le derivate dei due campi. Derivando la prima rispetto a $x$ e la seconda rispetto a $t$, e scambiando l'ordine delle derivate miste di $B_z$, si elimina il campo magnetico:

$$\frac{\partial^2 E_y}{\partial x^2} = -\frac{\partial^2 B_z}{\partial x\,\partial t} = \mu_0\varepsilon_0\,\frac{\partial^2 E_y}{\partial t^2}.$$

È l'equazione delle onde, $\partial^2\psi/\partial x^2 = (1/v^2)\,\partial^2\psi/\partial t^2$, già incontrata per le onde su una corda, e la velocità dell'onda è

$$v = \frac{1}{\sqrt{\mu_0\varepsilon_0}} = \frac{1}{\sqrt{4\pi \times 10^{-7} \cdot 8{,}854 \times 10^{-12}}}\ \text{m/s} \approx 2{,}998 \times 10^8\ \text{m/s}.$$

Due costanti misurate con bobine e condensatori danno la velocità della luce. Qualunque funzione della forma $E_y = f(x - ct)$ è una soluzione: un'onda di forma qualsiasi che avanza senza deformarsi verso le $x$ positive.

## Il rapporto fra i campi {#rapporto}

Con $E_y = f(x - ct)$, la prima equazione dà $\partial B_z/\partial t = -f'(x - ct)$. La funzione $B_z = f(x - ct)/c$ la soddisfa, perché la sua derivata rispetto al tempo vale $-f'$. Quindi, in ogni punto e in ogni istante,

$$B_z = \frac{E_y}{c}.$$

I due campi oscillano in fase, e il campo magnetico è più piccolo del campo elettrico di un fattore $c$ nelle unità del Sistema Internazionale.

## Perché l'onda è trasversale {#trasversale}

Resta da giustificare la scelta delle direzioni. Se il campo elettrico avesse una componente lungo la direzione di propagazione, $E_x(x,t)$, la legge di Gauss nel vuoto, applicata a una scatoletta con le facce perpendicolari all'asse $x$, darebbe $\partial E_x/\partial x = 0$: quella componente non potrebbe variare lungo $x$, e quindi non potrebbe far parte di un'onda che avanza. Lo stesso vale per il campo magnetico con la legge di Gauss per il magnetismo. I campi di un'onda piana sono perpendicolari alla direzione di propagazione. Le due equazioni di Faraday e di Ampère e Maxwell mostrano inoltre che una componente $E_y$ si accompagna a una $B_z$, e una componente $E_z$ a una $B_y$: i due campi sono perpendicolari anche fra loro, e il loro prodotto vettoriale punta nel verso in cui l'onda avanza.

## L'onda dentro la materia {#materia}

La stessa dimostrazione vale dentro un materiale trasparente, purché alla costante dielettrica del vuoto si sostituisca quella del materiale, $\varepsilon_r\varepsilon_0$, e alla permeabilità del vuoto la sua, che per quasi tutti i materiali trasparenti è praticamente uguale a $\mu_0$. La velocità dell'onda diventa $c/\sqrt{\varepsilon_r}$, e il rapporto fra la velocità nel vuoto e quella nel materiale, l'indice di rifrazione, vale $n = \sqrt{\varepsilon_r}$.

Il risultato nasconde una trappola che Tommaso scopre da solo. L'acqua ha una costante dielettrica di circa 80, e la formula darebbe un indice di quasi 9; l'acqua del golfo ha invece un indice di 1,33. La spiegazione è che la costante dielettrica dipende dalla frequenza. Il valore 80 descrive campi lenti, che le molecole d'acqua fanno in tempo a seguire orientandosi; alle frequenze della luce le molecole restano quasi ferme, e risponde soltanto la nube dei loro elettroni, con una costante dielettrica di circa 1,8. La sua radice quadrata è proprio 1,33.

## Dove va l'energia {#poynting}

La densità d'energia dei campi è $u = \frac12\varepsilon_0E^2 + B^2/2\mu_0$. Derivandola nel tempo e usando le due equazioni trovate,

$$\frac{\partial u}{\partial t} = \varepsilon_0E_y\frac{\partial E_y}{\partial t} + \frac{B_z}{\mu_0}\frac{\partial B_z}{\partial t} = -\frac{1}{\mu_0}\left(E_y\frac{\partial B_z}{\partial x} + B_z\frac{\partial E_y}{\partial x}\right) = -\frac{\partial}{\partial x}\left(\frac{E_yB_z}{\mu_0}\right).$$

È un'equazione di continuità per l'energia: l'energia in un tratto di spazio cambia soltanto per un flusso d'energia $S_x = E_yB_z/\mu_0$ che entra o esce dai suoi bordi. In tre dimensioni il flusso diventa il vettore di Poynting, $\vec S = \vec E \times \vec B/\mu_0$, e la relazione completa, con le correnti, aggiunge il lavoro che il campo compie sulle cariche. Per l'onda, con $B_z = E_y/c$, si trova $S_x = c\varepsilon_0E_y^2 = cu$: l'energia viaggia alla velocità della luce.

## La verifica di Hertz {#hertz}

La previsione di Maxwell restò per vent'anni una conseguenza matematica; a metterla alla prova fu Heinrich Hertz, a Karlsruhe. Fra il 1886 e il 1888 costruì un oscillatore fatto di due conduttori separati da una piccola distanza, fra i quali una bobina d'induzione faceva scoccare scintille rapidissime. A qualche metro di distanza un anello di filo interrotto da una fessura sottile rivelava l'onda con scintille minuscole, visibili soltanto al buio. Facendo riflettere l'onda su una parete di zinco, Hertz ottenne onde stazionarie e ne misurò la distanza fra i nodi, cioè mezza lunghezza d'onda; conoscendo la frequenza dell'oscillatore, calcolò la velocità dell'onda e trovò un valore vicino a quello della luce. Mostrò anche che le sue onde si riflettono, si rifrangono attraversando un grande prisma di pece e si polarizzano, perché una griglia di fili paralleli le blocca o le lascia passare a seconda di come è orientata. Erano onde come la luce, con una lunghezza d'onda di qualche metro invece che di mezzo micrometro.

::: esercizio Le onde stazionarie [base]
Se i nodi delle onde stazionarie distano 3,0 m, quale lunghezza d'onda e quale frequenza ha l'onda?
>>> soluzione
$\lambda = 6{,}0$ m e $f = c/\lambda = 5{,}0 \times 10^7$ Hz, cinquanta milioni di oscillazioni al secondo.
:::

## Riassunto {#riassunto}

Applicando la legge di Faraday a un piccolo rettangolo nel piano $xy$ e quella di Ampère e Maxwell a uno nel piano $xz$, per un'onda piana nel vuoto si ottengono due equazioni che legano le derivate di $E_y$ e $B_z$. Eliminando $B_z$ si trova l'equazione delle onde, con velocità $1/\sqrt{\mu_0\varepsilon_0}$, la velocità della luce; senza la corrente di spostamento l'onda non esisterebbe. I campi sono in fase, con $B = E/c$, perpendicolari fra loro e alla direzione di propagazione per le leggi di Gauss. La densità d'energia obbedisce a un'equazione di continuità con il flusso $\vec E \times \vec B/\mu_0$, il vettore di Poynting, e nell'onda l'energia viaggia alla velocità $c$.

## Domande di controllo {#controllo}

::: esercizio La velocità nel vetro [medio]
In un materiale trasparente con $\varepsilon = \varepsilon_r\varepsilon_0$ e $\mu \approx \mu_0$, quale velocità hanno le onde se $\varepsilon_r = 2{,}25$?
>>> soluzione
$v = 1/\sqrt{\mu_0\varepsilon_r\varepsilon_0} = c/\sqrt{2{,}25} = c/1{,}5 = 2{,}0 \times 10^8$ m/s: l'indice di rifrazione è 1,5.
:::

::: esercizio L'onda verso sinistra [medio]
Mostrare che anche $E_y = f(x + ct)$ risolve l'equazione delle onde. Quale relazione lega allora $B_z$ ed $E_y$?
>>> soluzione
Le derivate seconde rispetto a $x$ e a $t$ danno $f''$ e $c^2f''$, e l'equazione è soddisfatta. Dalla prima equazione $\partial B_z/\partial t = -f'$, risolta da $B_z = -f/c$: per l'onda che va verso le $x$ negative $B_z = -E_y/c$, e il vettore di Poynting punta verso sinistra.
:::

::: esercizio L'energia che viaggia [avanzato]
Verificare che in un'onda $\frac12\varepsilon_0E^2 = B^2/2\mu_0$.
>>> soluzione
Con $B = E/c$, $B^2/2\mu_0 = E^2/(2\mu_0c^2) = \frac12\varepsilon_0E^2$, perché $1/\mu_0c^2 = \varepsilon_0$.
:::
