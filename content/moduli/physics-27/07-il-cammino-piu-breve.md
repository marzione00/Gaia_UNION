---
id: m07
titolo: Il cammino più breve
sottotitolo: Dimostrazione svolta sulle terrazze di travertino di Tonza, fra vasche d'acqua limpida che scendono a gradini, per ricavare la legge della riflessione e la legge di Snell dal principio del tempo minimo, l'equazione di una superficie sferica rifrangente nell'approssimazione dei piccoli angoli e, mettendo insieme due superfici, la formula del costruttore di lenti e l'equazione delle lenti sottili
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:travertino
concetti: rifrazione e legge di Snell; riflessione e specchi piani; lenti sottili e punti coniugati; specchi sferici
fonti: Libro della galassia, capitolo «Specchi, lenti e telescopi», paragrafi «Riflessione e rifrazione», «Specchi sferici» e «Lenti sottili»
---
## Le vasche di Tonza {#vasche}

Le terrazze di Tonza sono una scalinata di vasche bianche di travertino, costruite in migliaia di anni da una sorgente calda che deposita carbonato di calcio, sulle colline dietro {{colonia}}. L'acqua scende da una vasca all'altra limpida come vetro, e sul fondo di ogni vasca si vedono le increspature bianche del travertino. Sakura Hayashi ed Eitan Mizrahi si siedono sul bordo di una vasca, e Sakura propone di ricavare tutte le leggi dell'ottica geometrica da un solo principio.

## Il principio del tempo minimo {#fermat}

Nel Seicento Pierre de Fermat enunciò un principio che riassume il comportamento dei raggi: la luce, per andare da un punto a un altro, segue il cammino che richiede il tempo minimo, o più esattamente un cammino il cui tempo non cambia, al primo ordine, per piccole deviazioni. Per un tratto percorso in un materiale d'indice $n$ il tempo è la lunghezza moltiplicata per $n/c$, e il principio chiede quindi che il cammino ottico, la somma delle lunghezze moltiplicate per gli indici, sia stazionario.

## La riflessione {#riflessione}

Un raggio parte dal punto $A$, a altezza $a$ sopra uno specchio piano, tocca lo specchio nel punto a distanza $x$ e arriva al punto $B$, ad altezza $b$ e a distanza orizzontale $d$ da $A$. La lunghezza del cammino è

$$L(x) = \sqrt{a^2 + x^2} + \sqrt{b^2 + (d - x)^2}.$$

Annullando la derivata rispetto a $x$ si ottiene

$$\frac{x}{\sqrt{a^2 + x^2}} = \frac{d - x}{\sqrt{b^2 + (d - x)^2}},$$

cioè l'uguaglianza dei seni dei due angoli con la normale: l'angolo di riflessione è uguale all'angolo d'incidenza.

## La rifrazione {#snell}

Ora il punto $A$ sta nell'aria, ad altezza $a$ sopra la superficie dell'acqua, e $B$ sta nell'acqua, a profondità $b$. Il raggio attraversa la superficie nel punto a distanza $x$. Il tempo è

$$t(x) = \frac{n_1}{c}\sqrt{a^2 + x^2} + \frac{n_2}{c}\sqrt{b^2 + (d - x)^2}.$$

Annullando la derivata,

$$n_1\frac{x}{\sqrt{a^2 + x^2}} = n_2\frac{d - x}{\sqrt{b^2 + (d - x)^2}},$$

e le due frazioni sono i seni degli angoli con la normale: $n_1\sin\theta_1 = n_2\sin\theta_2$. È la legge di Snell. Eitan riconosce il problema del bagnino, che per raggiungere chi chiede aiuto in acqua corre di più sulla sabbia, dove è veloce, e nuota di meno: il percorso più rapido si piega sulla linea della riva esattamente come la luce.

## Una superficie sferica {#superficie}

Per le lenti serve un passo in più. Una superficie sferica di raggio $R$ separa l'aria, d'indice $n_1$, da un vetro d'indice $n_2$, con il centro di curvatura dalla parte del vetro. Un punto $P$ sull'asse, a distanza $p$ dalla superficie, manda un raggio che colpisce la superficie a un'altezza piccola $h$ e, dopo la rifrazione, taglia di nuovo l'asse nel punto $Q$, a distanza $q$ nel vetro.

Nell'approssimazione dei piccoli angoli, in cui i seni e le tangenti si confondono con gli angoli, il raggio incidente forma con l'asse un angolo $h/p$, il raggio rifratto un angolo $h/q$, e la normale, che passa per il centro, un angolo $h/R$. Gli angoli con la normale valgono quindi $\theta_1 = h/p + h/R$ e $\theta_2 = h/R - h/q$. La legge di Snell per piccoli angoli, $n_1\theta_1 = n_2\theta_2$, dà

$$\frac{n_1}{p} + \frac{n_2}{q} = \frac{n_2 - n_1}{R}.$$

L'altezza $h$ è sparita: tutti i raggi vicini all'asse che partono da $P$ passano per lo stesso punto $Q$, che è quindi l'immagine di $P$. Per raggi lontani dall'asse l'approssimazione cede, e i raggi convergono in punti diversi a seconda dell'altezza: è l'origine dell'aberrazione sferica.

::: figura libro-snell
{"w":760,"h":285,"items":[{"t":"rect","p":[60,150,640,120],"c":"muted","r":0},{"t":"line","p":[60,150,700,150],"c":"ax","w":1.6},{"t":"line","p":[380,30,380,270],"c":"ax","w":1.2,"dash":true},{"t":"arrow","p":[288.1,58.1,380,150],"c":"force","w":2.4,"head":8},{"t":"arrow","p":[380,150,471.9,58.1],"c":"force3","w":2.0,"head":8},{"t":"arrow","p":[380,150,449.0,260.2],"c":"force2","w":2.4,"head":8},{"t":"poly","pts":[[346.1,116.1],[347.4,114.8],[348.8,113.5],[350.3,112.3],[351.8,111.2],[353.3,110.1],[354.9,109.1],[356.5,108.1],[358.2,107.2],[359.9,106.4],[361.6,105.7],[363.4,105.0],[365.2,104.3],[367.0,103.8],[368.8,103.3],[370.6,102.9],[372.5,102.6],[374.4,102.3],[376.2,102.1],[378.1,102.0],[380.0,102.0]],"c":"force","w":1.4},{"t":"text","p":[346,94],"s":"45°","c":"force","size":11},{"t":"poly","pts":[[380.0,102.0],[381.9,102.0],[383.8,102.1],[385.6,102.3],[387.5,102.6],[389.4,102.9],[391.2,103.3],[393.0,103.8],[394.8,104.3],[396.6,105.0],[398.4,105.7],[400.1,106.4],[401.8,107.2],[403.5,108.1],[405.1,109.1],[406.7,110.1],[408.2,111.2],[409.7,112.3],[411.2,113.5],[412.6,114.8],[413.9,116.1]],"c":"force3","w":1.4},{"t":"text","p":[414,94],"s":"45°","c":"force3","size":11},{"t":"poly","pts":[[380.0,198.0],[381.3,198.0],[382.7,197.9],[384.0,197.8],[385.4,197.7],[386.7,197.5],[388.0,197.3],[389.3,197.1],[390.6,196.8],[392.0,196.5],[393.2,196.1],[394.5,195.7],[395.8,195.3],[397.1,194.9],[398.3,194.4],[399.5,193.8],[400.8,193.3],[402.0,192.7],[403.1,192.0],[404.3,191.4],[405.5,190.7]],"c":"force2","w":1.4},{"t":"text","p":[410,216],"s":"32°","c":"force2","size":11},{"t":"text","p":[90,136],"s":"aria, n = 1,000","c":"ax","size":12,"a":"start"},{"t":"text","p":[90,178],"s":"acqua, n = 1,333","c":"ax","size":12,"a":"start"},{"t":"text","p":[282.1,50.1],"s":"incidente","c":"force","size":11,"a":"end"},{"t":"text","p":[477.9,50.1],"s":"riflesso","c":"force3","size":11,"a":"start"},{"t":"text","p":[457.0,260.2],"s":"rifratto","c":"force2","size":11,"a":"start"},{"t":"text","p":[386,40],"s":"normale","c":"muted","size":10,"a":"start"}]}
---
Un raggio che passa dall'aria all'acqua con angolo di incidenza di $45°$ viene in parte riflesso con lo stesso angolo e in parte rifratto verso la normale, a circa $32°$, secondo la legge di Snell.
:::

## Due superfici, una lente {#lente}

Una lente sottile ha due superfici, di raggi $R_1$ e $R_2$, con la convenzione che un raggio è positivo se il centro di curvatura sta dalla parte da cui la luce esce. La prima superficie, dall'aria al vetro, forma un'immagine intermedia a distanza $q_1$:

$$\frac{1}{p} + \frac{n}{q_1} = \frac{n - 1}{R_1}.$$

Quell'immagine fa da oggetto per la seconda superficie, dal vetro all'aria. Se la lente è sottile, l'oggetto per la seconda superficie sta alla stessa distanza $q_1$, ma dalla parte da cui la luce esce, e va contato con il segno opposto:

$$-\frac{n}{q_1} + \frac{1}{q} = \frac{1 - n}{R_2}.$$

Sommando le due equazioni il termine $n/q_1$ si cancella, e resta

$$\frac{1}{p} + \frac{1}{q} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right).$$

Il primo membro è quello dell'equazione delle lenti, e il secondo è l'inverso della distanza focale: è la formula del costruttore di lenti. Per $p$ molto grande l'immagine va nel fuoco, a distanza $f$, e si ritrova $1/p + 1/q = 1/f$.

## Le ellissi e le parabole {#ellissi}

Il principio di Fermat spiega anche perché certe forme di specchio sono speciali. In un'ellisse la somma delle distanze di ogni punto dai due fuochi è costante: tutti i cammini che vanno da un fuoco all'altro rimbalzando sulla curva hanno la stessa lunghezza, e quindi la luce partita da un fuoco, riflessa in un punto qualsiasi, arriva sempre all'altro. È il principio delle sale dei sussurri, in cui una voce sommessa in un fuoco si sente chiaramente nell'altro, e dei forni a specchi che concentrano la luce di una lampada su un campione.

Se uno dei due fuochi si allontana all'infinito, l'ellisse diventa una parabola, e i raggi che arrivano paralleli dall'infinito si riflettono tutti nel fuoco rimasto. Per questo uno specchio parabolico non ha aberrazione sferica per le stelle sull'asse, mentre la sfera, che approssima la parabola soltanto vicino al vertice, ce l'ha.

## Lo specchio sferico {#specchio}

Sakura chiude con lo specchio concavo, che si tratta allo stesso modo. Un raggio che parte da un punto dell'asse e si riflette sulla superficie a un'altezza $h$ forma con la normale, che passa per il centro, due angoli uguali. Con gli stessi piccoli angoli, la condizione di riflessione dà

$$\frac{1}{p} + \frac{1}{q} = \frac{2}{R},$$

e il fuoco, l'immagine di un punto all'infinito, sta a metà strada fra lo specchio e il centro di curvatura: $f = R/2$.

## Riassunto {#riassunto}

Il principio di Fermat chiede che il cammino ottico della luce sia stazionario. Minimizzando la lunghezza di un cammino riflesso si ottiene l'uguaglianza degli angoli di incidenza e di riflessione; minimizzando il tempo di un cammino che attraversa due materiali si ottiene la legge di Snell. Per una superficie sferica, con angoli piccoli, vale $n_1/p + n_2/q = (n_2 - n_1)/R$, indipendente dall'altezza del raggio: c'è un'immagine. Due superfici in una lente sottile danno la formula del costruttore e l'equazione delle lenti, e uno specchio sferico dà $1/p + 1/q = 2/R$, con $f = R/2$. Oltre i piccoli angoli nasce l'aberrazione sferica.

## Domande di controllo {#controllo}

::: esercizio La sfera di vetro [medio]
Una sfera di vetro con $n = 1{,}5$ e raggio 2 cm riceve raggi paralleli. Dove forma l'immagine la prima superficie?
>>> soluzione
Con $p \to \infty$: $1{,}5/q = 0{,}5/2$, quindi $q = 6$ cm dalla prima superficie, oltre il fondo della sfera, che sta a 4 cm.
:::

::: esercizio La moneta nell'acqua [medio]
Usa l'equazione della superficie piana, $R \to \infty$, per ricavare la profondità apparente di una moneta a profondità $d$ sotto l'acqua, guardando dall'alto.
>>> soluzione
Con la luce che va dall'acqua, $n_1 = 1{,}33$, all'aria, $n_2 = 1$: $1{,}33/d + 1/q = 0$, quindi $q = -d/1{,}33$. L'immagine è virtuale, a profondità $d/1{,}33$.
:::

::: esercizio Lo specchio convesso [avanzato]
Uno specchio convesso ha raggio di curvatura $-1{,}0$ m. Dove forma l'immagine di un oggetto a 2,0 m?
>>> soluzione
$1/q = 2/R - 1/p = -2 - 0{,}5 = -2{,}5$, quindi $q = -0{,}40$ m: immagine virtuale dietro lo specchio, a 40 cm.
:::

::: esercizio Il bagnino [base]
Un bagnino corre a 6 m/s sulla sabbia e nuota a 1,5 m/s. Quale rapporto fra i seni degli angoli del suo percorso più rapido rispetto alla perpendicolare alla riva?
>>> soluzione
$\sin\theta_{\text{sabbia}}/\sin\theta_{\text{acqua}} = 6/1{,}5 = 4$, come per un indice relativo pari a 4.
:::
