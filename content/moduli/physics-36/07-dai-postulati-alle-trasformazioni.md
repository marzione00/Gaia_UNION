---
id: m07
titolo: Dai postulati alle trasformazioni
sottotitolo: Dimostrazione svolta in cima a un monolite che domina la foresta, dove da due sole ipotesi, il principio di relatività e la costanza della velocità della luce, si ricavano le trasformazioni di Lorentz, la regola relativistica per comporre le velocità e l'invarianza dell'intervallo fra due eventi
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: trasformazioni di Lorentz; composizione delle velocità; intervallo e diagramma di Minkowski
fonti: Libro della galassia, capitolo «Relatività ristretta», paragrafi «I postulati di Einstein», «Le trasformazioni di Lorentz» e «La composizione delle velocità»
---
## Sopra le chiome {#monolite}

Il Monolithus Lerbe è una cupola di granito che sporge di duecento metri sopra la foresta, a sud di {{colonia}}. Dalla cima si vedono il fiume, la piana e, nelle giornate limpide, il {{villaggio}}. Settimia Gualdoni vi sale con Ivano Calamai per osservare un'eclissi di una delle due lune, e nell'attesa propone un esercizio che si può fare con carta e matita: ricavare le trasformazioni di Lorentz dai soli postulati, senza prenderle da un libro.

## Le ipotesi {#ipotesi}

Si considerino due sistemi di riferimento inerziali, $S$ e $S'$. Il sistema $S'$ si muove rispetto a $S$ con velocità $v$ lungo l'asse $x$, e le origini coincidono all'istante $t=t'=0$. Un evento ha coordinate $(x,t)$ in $S$ e $(x',t')$ in $S'$. Le coordinate perpendicolari al moto restano uguali, e Settimia le lascia da parte.

Prima ipotesi: la trasformazione è lineare. Un corpo che si muove di moto uniforme in un sistema deve muoversi di moto uniforme anche nell'altro, e lo spazio e il tempo non hanno punti privilegiati; una relazione con quadrati o radici violerebbe una delle due cose. Poiché l'origine di $S'$, che ha $x'=0$, si trova in $S$ nella posizione $x=vt$, la trasformazione dello spazio deve avere la forma

$$x'=A\,(x-vt),$$

con $A$ costante da trovare. Per Galileo $A=1$.

Seconda ipotesi, il principio di relatività: nessuno dei due sistemi è privilegiato. Visto da $S'$, il sistema $S$ si muove con velocità $-v$, e la trasformazione inversa deve avere la stessa forma, con la stessa costante:

$$x=A\,(x'+vt').$$

Terza ipotesi, la costanza della velocità della luce. All'istante zero un lampo parte dall'origine comune verso le $x$ positive. In $S$ la sua posizione è $x=ct$, in $S'$ è $x'=ct'$, con lo stesso $c$.

## Il fattore $\gamma$ {#gamma}

Basta sostituire. Per il lampo, la prima relazione dà $ct'=A\,(c-v)\,t$ e la seconda $ct=A\,(c+v)\,t'$. Moltiplicando membro a membro,

$$c^2\,t\,t'=A^2\,(c^2-v^2)\,t\,t',$$

e quindi

$$A=\frac1{\sqrt{1-v^2/c^2}}=\gamma.$$

La costante è il fattore di Lorentz. Ivano nota che la radice esiste soltanto se $v<c$: le ipotesi stesse vietano a un sistema di riferimento di muoversi alla velocità della luce.

## La trasformazione del tempo {#tempo}

Resta il tempo. Si sostituisce la prima relazione nella seconda: $x=\gamma\,(\gamma\,(x-vt)+vt')$. Isolando $t'$ e usando l'identità $\gamma^2(1-v^2/c^2)=1$, si arriva a

$$t'=\gamma\left(t-\frac{vx}{c^2}\right).$$

Le quattro relazioni complete sono le **trasformazioni di Lorentz**: $x'=\gamma(x-vt)$, $t'=\gamma(t-vx/c^2)$, $y'=y$, $z'=z$. Settimia fa notare il termine $vx/c^2$: due eventi con lo stesso $t$ e posizioni diverse hanno in $S'$ tempi diversi. È la relatività della simultaneità, scritta in una formula. Per velocità piccole rispetto a $c$, $\gamma\approx1$ e il termine $vx/c^2$ diventa trascurabile: si ritrovano le trasformazioni di Galileo, $x'=x-vt$ e $t'=t$, ed è per questo che la meccanica di Newton funziona così bene nella vita di tutti i giorni.

## Dilatazione e contrazione ritrovate {#ritrovate}

Le trasformazioni contengono i risultati già incontrati, e Settimia chiede a Ivano di ritrovarli. Un orologio fermo nell'origine di $S'$ segna due istanti separati da $\Delta t'$, sempre nel punto $x'=0$. Usando la trasformazione inversa, $t=\gamma(t'+vx'/c^2)$, con $x'=0$ si ottiene $\Delta t=\gamma\,\Delta t'$: chi sta in $S$ misura un intervallo più lungo, ed è la dilatazione dei tempi. Un'asta ferma in $S'$, lunga $L_0$, ha gli estremi in $x'=0$ e $x'=L_0$. Per misurarla in $S$ bisogna segnare la posizione dei due estremi nello stesso istante $t$; la prima trasformazione dà $L_0=\gamma\,\Delta x$, cioè $\Delta x=L_0/\gamma$: è la contrazione delle lunghezze. Ivano osserva che la contrazione nasce proprio dalla parola «stesso istante», che per $S'$ significa due istanti diversi.

## Gli assi inclinati {#assi}

Le formule si possono anche disegnare. Nel diagramma di Minkowski del sistema $S$, l'asse del tempo di $S'$ è l'insieme degli eventi con $x'=0$, cioè $x=vt$: una retta che sale con pendenza $c/v$ rispetto all'asse orizzontale, inclinata verso la linea della luce. L'asse dello spazio di $S'$ è l'insieme degli eventi con $t'=0$, cioè $t=vx/c^2$: una retta con pendenza $v/c$, inclinata anch'essa verso la linea della luce, dall'altra parte. I due assi si chiudono come le lame di una forbice attorno alla retta a 45 gradi, e più $v$ si avvicina a $c$, più si stringono. Ivano traccia le rette per $v=0{,}5\,c$ sul quaderno e verifica che due eventi su una stessa orizzontale, simultanei per $S$, stanno su rette diverse parallele all'asse dello spazio di $S'$.

## La composizione delle velocità {#velocita}

Un corpo si muove in $S'$ con velocità $u'$, e in $S$ con velocità $u$. Le velocità sono rapporti fra spostamenti e intervalli di tempo, e trasformando entrambi con le formule appena trovate si ottiene

$$u'=\frac{u-v}{1-uv/c^2},\qquad u=\frac{u'+v}{1+u'v/c^2}.$$

Ivano prova subito due casi. Una navetta che si allontana a $0{,}8\,c$ e lancia in avanti una sonda a $0{,}8\,c$ rispetto a sé: la sonda viaggia rispetto al pianeta a $1{,}6\,c/1{,}64$, circa $0{,}976\,c$. Un raggio di luce lanciato dalla navetta, con $u'=c$: $u=(c+v)/(1+v/c)=c$, qualunque sia $v$. La formula rispetta il secondo postulato da cui è nata, e componendo velocità inferiori a $c$ dà sempre una velocità inferiore a $c$. Per velocità piccole il denominatore vale quasi uno, e si ritrova la somma di Galileo.

## L'intervallo che resta {#intervallo}

L'ultimo passo è il più elegante. Si calcoli in $S'$ la combinazione $(ct')^2-x'^2$:

$$(ct')^2-x'^2=\gamma^2\left[\left(ct-\frac{vx}{c}\right)^2-(x-vt)^2\right].$$

Sviluppando i quadrati, i doppi prodotti si cancellano e restano $\gamma^2(1-v^2/c^2)(c^2t^2-x^2)$, cioè

$$(ct')^2-x'^2=(ct)^2-x^2.$$

Lo stesso vale per le differenze fra due eventi qualsiasi. L'**intervallo** $(c\Delta t)^2-(\Delta x)^2$ è uguale per tutti gli osservatori inerziali: è la distanza dello spazio-tempo, quella che nel diagramma di Minkowski resta uguale anche quando gli assi si inclinano. Mentre l'eclissi comincia, Settimia osserva che tutta la relatività ristretta sta in quella riga: tempi e distanze cambiano da un osservatore all'altro, l'intervallo no.

## Una storia di nomi {#storia}

Settimia racconta, mentre la luna comincia a mordere il disco della stella, che le formule hanno una storia più lunga della teoria. Già nel 1887 Woldemar Voigt aveva scritto trasformazioni simili per le equazioni delle onde. Hendrik Lorentz le trovò nella forma attuale fra il 1899 e il 1904, cercando di spiegare perché l'esperimento di Michelson e Morley non mostrasse il vento d'etere, e le interpretò come effetti del moto attraverso l'etere su cariche e corpi. Nel 1905 Henri Poincaré le chiamò trasformazioni di Lorentz e ne mostrò la struttura matematica. Nello stesso anno Einstein le ricavò, come qui, da due postulati, senza alcun etere: per lui quelle formule descrivevano il modo in cui lo spazio e il tempo stessi si presentano a osservatori diversi, senza alcuna deformazione dei corpi. La derivazione sulla cima del monolite, conclude Settimia, è la sua.

Ivano nota un'ultima cosa: nella dimostrazione la luce compare soltanto come qualcosa che ha la stessa velocità per tutti. Qualunque segnale con una velocità invariante avrebbe portato alle stesse formule. Il ruolo di $c$ è quello di una velocità limite dello spazio-tempo, e la luce, priva di massa, si limita a viaggiare a quella velocità.

Quando l'eclissi finisce, Ivano ripassa la catena logica: tre ipotesi, una costante determinata da un lampo di luce, due trasformazioni, una regola per le velocità e un invariante. Settimia gli suggerisce di rifare il conto la settimana successiva senza guardare gli appunti, perché una dimostrazione si possiede davvero soltanto quando la si sa ricostruire da sé.

## Domande di controllo {#controllo}

::: esercizio Metà e metà [base]
Una navetta si allontana a $0{,}50\,c$ e lancia in avanti una sonda a $0{,}50\,c$ rispetto a sé. Con quale velocità si muove la sonda rispetto al pianeta?
>>> soluzione
$u=(0{,}50+0{,}50)c/(1+0{,}25)=0{,}80\,c$.
:::

::: esercizio Nove decimi più nove decimi [medio]
Si compongano due velocità di $0{,}90\,c$ con la formula relativistica.
>>> soluzione
$u=1{,}80\,c/(1+0{,}81)=1{,}80\,c/1{,}81\approx0{,}994\,c$.
:::

::: esercizio Un evento visto da due sistemi [avanzato]
Un evento ha in $S$ le coordinate $x=600$ m e $t=3{,}0$ μs. Si calcolino $x'$ e $t'$ in un sistema che si muove a $0{,}80\,c$, e si verifichi che $(ct)^2-x^2$ resta uguale.
>>> soluzione
$\gamma=5/3$; $vt=720$ m, quindi $x'=\tfrac53(600-720)=-200$ m; $vx/c^2=1{,}6$ μs, quindi $t'=\tfrac53\times1{,}4\approx2{,}33$ μs e $ct'=700$ m. In $S$: $900^2-600^2=4{,}5\times10^5$ m²; in $S'$: $700^2-200^2=4{,}5\times10^5$ m².
:::

::: esercizio La sonda che torna indietro [medio]
Una navetta si allontana dal pianeta a $0{,}60\,c$ e lancia all'indietro, verso il pianeta, una sonda a $0{,}80\,c$ rispetto a sé. Con quale velocità si muove la sonda rispetto al pianeta, e in quale verso?
>>> soluzione
Con $u'=-0{,}80\,c$ e $v=0{,}60\,c$: $u=(-0{,}80+0{,}60)c/(1-0{,}48)\approx-0{,}38\,c$. La sonda si avvicina al pianeta a circa $0{,}38\,c$.
:::
