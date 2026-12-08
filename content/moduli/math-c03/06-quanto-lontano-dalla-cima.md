---
id: m06
titolo: Quanto lontano dalla cima
sottotitolo: Stima di Fermi in cima a un monolite di granito alto cinquantadue metri, per ricavare con il teorema di Pitagora la distanza dell'orizzonte, valutarne l'incertezza con una radice e confrontare il risultato con quello che si avrebbe sulla Terra
tipo: stima
livello: applica
minuti: 30
luogo: raro:inselberg
concetti: teorema di Pitagora e distanze; leggi di scala; approssimazione e cifre significative; stima e confronto di radicali
fonti: Matematica di base, dispensa del corso, capitolo «Radicali», paragrafi «Stima e confronto di radicali» e «Dalla forma esatta a una misura», e capitolo «Geometria analitica», paragrafo «Pitagora e distanza cartesiana»
c-dm: sqrt(2*R*1000*52)/1000
c-de: sqrt(2*R*1000*1.7)/1000
c-dt: sqrt(2*6371000*1.7)/1000
c-dt52: sqrt(2*6371000*52)/1000
c-tf: sqrt(2*52/g)
c-hx: 52^2/(2*R*1000)
---
## In cima al monolite {#cima}

Il Monolithus Mifen è un blocco di granito alto 52 metri e lungo 161, rimasto in piedi mentre l'erosione asportava le rocce intorno, più fratturate. Alla base la roccia sostiene il peso dell'intera colonna sovrastante, con una pressione di circa 1,3 megapascal, e il granito, liberato dal peso delle rocce erose, si espande appena e si stacca in lastre curve, come gli strati di una cipolla. Una scala di servizio, installata dai topografi di {{colonia}}, porta in cima. Tiziano Ravizza vi sale con Nora Buscaglia per installare un riflettore per il telemetro, e Nora, guardando la pianura, chiede quanto sia lontano l'orizzonte.

Tiziano propone di stimarlo prima di misurarlo, con una stima alla Fermi: ipotesi dichiarate, un modello semplice, un numero con la sua incertezza.

## Le ipotesi {#ipotesi}

1. Il pianeta è una sfera di raggio $R$ pari a circa {{R|0}} km. La forma reale può essere un poco schiacciata ai poli dalla rotazione, e l'errore che ne deriva è trascurabile per questa stima.
2. La pianura intorno al monolite è piatta fino all'orizzonte, senza colline più alte dell'occhio dell'osservatore.
3. La luce viaggia in linea retta. Sulla Terra l'atmosfera curva un poco i raggi e allunga l'orizzonte, in condizioni medie, di circa l'otto per cento; qui l'aria ha una pressione di poco più di un centesimo di quella terrestre, e l'effetto è molto più piccolo.
4. L'occhio di Nora, in piedi sulla cima, è a circa $h=52$ m sopra la pianura; la sua statura aggiunge meno di due metri, una correzione che terremo nell'incertezza.

## Il modello con Pitagora {#pitagora}

La linea di vista verso l'orizzonte sfiora la superficie del pianeta, ed è quindi tangente alla sfera nel punto di contatto. Il raggio che arriva in quel punto è perpendicolare alla tangente. Si forma un triangolo rettangolo: un cateto è il raggio $R$, l'altro cateto è la distanza $d$ dall'occhio all'orizzonte, l'ipotenusa è la distanza dal centro del pianeta all'occhio, $R+h$. Per il teorema di Pitagora
$$(R+h)^2=R^2+d^2,\qquad\text{cioè}\qquad d^2=2Rh+h^2.$$
Il termine $h^2$ è minuscolo rispetto a $2Rh$: il rapporto fra i due vale $h/(2R)$, circa {{hx}}, cioè qualche milionesimo. Si può trascurare, e resta la formula approssimata
$$d\approx\sqrt{2Rh}.$$
Le unità devono essere coerenti: con $R$ e $h$ in metri, $d$ esce in metri. Con i numeri del pianeta,
$$d\approx\sqrt{2\cdot{{R|0}}\,000\cdot52}\ \text{m}\approx{{dm|1}}\ \text{km}.$$

## L'incertezza {#incertezza}

L'altezza dell'occhio è nota soltanto in modo approssimativo. Fra la cima irregolare e la statura di Nora, può valere da circa 50 a circa 54 metri, cioè $h=52\pm2$ m, un'incertezza relativa di circa il 4%. Poiché $d$ è proporzionale a $\sqrt h$, l'incertezza relativa su $d$ è circa la metà di quella su $h$, cioè circa il 2%: mezzo chilometro, su un orizzonte di circa {{dm|0}} chilometri. La regola vale in generale: se una grandezza è proporzionale alla radice quadrata di un'altra, gli errori relativi si dimezzano. È una delle poche situazioni in cui un'operazione riduce l'incertezza invece di amplificarla.

L'incertezza sul raggio del pianeta pesa allo stesso modo, ma il raggio è noto con molte cifre dalle misure della prima spedizione, e il suo contributo è trascurabile. Il risultato si scrive dunque «circa {{dm|0}} km, con un'incertezza di mezzo chilometro», e scrivere più cifre suggerirebbe una precisione che le ipotesi non hanno.

## Confronti {#confronti}

Dal suolo, con l'occhio a circa 1,7 metri, l'orizzonte del pianeta è a circa {{de|1}} km. Salire in cima al monolite, cioè aumentare l'altezza di circa trenta volte, allarga l'orizzonte di un fattore $\sqrt{30}\approx5{,}5$: è la legge di scala della radice, per cui per raddoppiare la distanza visibile bisogna quadruplicare l'altezza.

Sulla Terra, con un raggio di circa 6371 km, l'orizzonte dal suolo è a circa {{dt|1}} km e dalla cima di una rupe di 52 metri a circa {{dt52|1}} km. Il pianeta è più piccolo della Terra, e quindi la superficie si incurva più in fretta e l'orizzonte è un po' più vicino; ma la differenza è contenuta, perché le distanze dipendono dalla radice quadrata del raggio, e un raggio più piccolo di circa il 7% accorcia l'orizzonte soltanto di circa il 3,5%.

## Un controllo con il telemetro {#verifica}

Nora vuole verificare la stima. Tiziano punta il telemetro verso un riflettore installato su un traliccio nella pianura, a una distanza nota di 20 chilometri, e mostra che dalla cima la base del traliccio si vede per intero. Un secondo traliccio, a 28 chilometri, mostra soltanto la parte superiore: la base è nascosta dalla curvatura. Il controllo è grossolano, eppure basta a confermare che l'orizzonte sta fra 20 e 28 chilometri, in accordo con la stima.

Prima di scendere, Nora calcola anche quanto impiegherebbe un sasso a cadere dalla cima fino alla base, senza aria a frenarlo: $t=\sqrt{2h/g}\approx{{tf|1}}$ secondi. Anche questa volta una radice, e anche questa volta un errore relativo sull'altezza che si dimezza nel risultato.

## Che cosa resta {#bilancio}

La stima ha seguito il percorso di ogni stima di Fermi. Le ipotesi sono state scritte prima del calcolo, e ciascuna ha un effetto valutato: la forma del pianeta, la pianura piatta, la rifrazione trascurabile nell'aria rarefatta. Il modello viene da un triangolo rettangolo e dal teorema di Pitagora, e il termine trascurato è stato confrontato con quello tenuto. Il risultato è stato scritto con le cifre che le ipotesi giustificano, e l'incertezza è stata propagata con la regola della radice, che dimezza gli errori relativi. Il controllo con i tralicci, infine, ha confermato l'ordine di grandezza senza pretendere di più.

## Domande di controllo {#controllo}

::: esercizio Dalla torre della colonia [medio]
La torre radio della colonia è alta 30 m. Stima la distanza dell'orizzonte dalla sua cima. Di quanto dovrebbe essere più alta per vedere a una distanza doppia?
>>> soluzione
$d\approx\sqrt{2Rh}$ con $h=30$ m; poiché la distanza è proporzionale a $\sqrt h$, rispetto ai 52 m del monolite si ottiene circa $\sqrt{30/52}\approx0{,}76$ volte l'orizzonte del monolite, cioè poco meno di 19 km. Per raddoppiare la distanza l'altezza deve quadruplicare, cioè arrivare a 120 m. Chi risponde 60 m tratta la distanza come proporzionale all'altezza.
:::

::: esercizio Il termine trascurato [medio]
Perché nella formula $d^2=2Rh+h^2$ si può trascurare $h^2$? In quale situazione non sarebbe più lecito?
>>> soluzione
Il rapporto $h^2/(2Rh)=h/(2R)$ è minuscolo quando l'altezza è molto più piccola del raggio, come per una rupe o un aereo. Non sarebbe lecito per un osservatore in orbita alta, per esempio a un'altezza paragonabile al raggio del pianeta: allora $h^2$ è dello stesso ordine di $2Rh$, e bisogna usare la formula completa.
:::

::: esercizio L'errore che si dimezza [medio]
Se l'altezza di un osservatore è nota con un'incertezza del 10%, quale incertezza relativa ha la distanza dell'orizzonte? E il tempo di caduta di un sasso da quell'altezza?
>>> soluzione
Entrambe le grandezze sono proporzionali alla radice quadrata dell'altezza, $d\approx\sqrt{2Rh}$ e $t=\sqrt{2h/g}$, quindi l'incertezza relativa si dimezza: circa il 5% in entrambi i casi. Chi risponde 10% dimentica che la radice smorza le variazioni relative.
:::
