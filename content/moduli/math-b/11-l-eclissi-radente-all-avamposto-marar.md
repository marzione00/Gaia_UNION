---
id: m11
titolo: L'eclissi radente all'avamposto Marar
sottotitolo: Un dialogo sotto l'antenna di un avamposto, mentre si decide se una luna oscurerà la stella; un'eclissi radente in cui l'esistenza stessa delle radici dipende dalle cifre dei dati, un residuo minuscolo che decide poco, e la certificazione di un istante di contatto con un intervallo di segni opposti
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:avamposto
concetti: residuo; errore sulla radice; certificazione di un'approssimazione; esistenza di una radice; segno calcolato con valori arrotondati; confronto fra metodi
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafo «Dalla soluzione esatta all'errore controllato», ed esercizi svolti B.06 e B.12; il dialogo è di fantasia
---
## La scena {#scena}

L'Excubitorium Marar sta a 1,6 km dalla colonia {{colonia}}, e i suoi dati arrivano alla base attraverso un ponte radio. Quirino Lazzarini è salito sul tetto per riallineare l'antenna, e ha portato con sé il terminale con le effemeridi delle due lune. Domani una delle lune passerà davanti alla stella, vista dall'avamposto, e i ricercatori vogliono sapere se i pannelli solari resteranno in ombra e per quanto. Nerina Orlandini e Iacopo Testoni lo aspettano sotto il traliccio.

Per decidere se c'è eclissi, il programma di Quirino calcola una funzione $g(t)$: il quadrato della distanza apparente fra i centri della luna e della stella, meno il quadrato della somma dei raggi apparenti. Quando $g$ è negativa i dischi si sovrappongono; gli istanti di contatto sono gli zeri di $g$. Vicino al momento di massimo avvicinamento il programma usa l'approssimazione $g(t)=(t-t_0)^2-\delta$, con il tempo misurato in ore e $\delta$ uguale alla differenza fra il quadrato della somma dei raggi e il quadrato della distanza minima.

## Il dialogo {#dialogo}

**Quirino.** Il programma dice che il massimo avvicinamento cade alle 3 di domani notte e che $\delta=0{,}0004$. Le radici di $(t-3)^2-0{,}0004$ sono $3\pm0{,}02$: un'eclissi radente di 0,04 ore, cioè due minuti e mezzo circa.

**Iacopo.** In $t=3$ il valore di $g$ è $-0{,}0004$. È negativo, quindi i dischi si sovrappongono e le radici esistono, una prima e una dopo. Fin qui mi sembra un ragionamento corretto.

**Nerina.** Il ragionamento è corretto. Da dove viene il numero 0,0004?

**Quirino.** È la differenza fra due numeri grandi. La somma dei raggi apparenti, nelle unità del programma, vale circa 10, e la distanza minima fra i centri pure. I quadrati sono vicini a 100, e ciascuno è noto con un'incertezza di circa 0,02.

**Iacopo.** Allora $\delta$ è $0{,}0004\pm0{,}02$, almeno. Potrebbe essere $-0{,}0196$, e in quel caso $g(3)$ sarebbe positivo, i dischi si sfiorerebbero senza toccarsi e le radici non esisterebbero.

**Quirino.** Il programma ha stampato le radici con sei cifre.

**Nerina.** Il programma ha risolto con grande precisione un'equazione i cui dati non permettono di decidere se abbia soluzioni. Qui la domanda giusta riguarda l'esistenza: con questi dati il segno di $g(3)$ è sconosciuto.

**Iacopo.** Ed è il segno che serve per cominciare una bisezione. Senza un punto in cui $g$ è certamente negativa, manca un intervallo con estremi di segno opposto.

**Quirino.** Supponiamo che domani ci venga data una distanza minima più precisa e che $\delta$ risulti 0,0004 con un'incertezza di 0,0001. Le radici sono $3\pm\sqrt\delta$. Con $\delta$ fra 0,0003 e 0,0005, $\sqrt\delta$ va da 0,0173 a 0,0224.

**Iacopo.** Un'incertezza del 25% su $\delta$ diventa un'incertezza fra il 12 e il 13% sugli istanti di contatto. E se $\delta$ fosse 0,000001, la radice quadrata sarebbe 0,001, mentre con $\delta$ quattro volte più grande la radice raddoppia. Vicino al caso in cui le due radici si toccano, piccoli cambiamenti dei dati le spostano molto.

**Nerina.** È quello che succede vicino a una radice doppia: la funzione è piatta, e per spostare il suo valore di poco basta spostarsi molto lungo l'asse dei tempi. Lo stesso fatto rende ingannevole il residuo. Quirino, che residuo dà il programma in $t=3$?

**Quirino.** $-0{,}0004$. Quattro decimillesimi.

**Nerina.** Un residuo minuscolo, in un punto che dista 0,02 ore da entrambe le radici, se esistono. Il residuo misura quanto l'equazione è quasi soddisfatta; la distanza dalla radice è un'altra cosa.

**Iacopo.** Allora per l'avamposto la risposta onesta è: con i dati attuali non si può dire se ci sarà eclissi.

**Quirino.** Per fortuna la seconda luna, giovedì, fa un'eclissi vera. Lì il programma dà $\delta=0{,}25$, con la stessa incertezza di 0,02, e il primo contatto in $t=2{,}5$.

**Iacopo.** Con $\delta$ fra 0,23 e 0,27, la radice $3-\sqrt\delta$ va da 2,480 a 2,520. L'esistenza è certa, perché $\delta$ resta positivo in tutto l'intervallo di incertezza.

**Nerina.** E la cifra che il programma stampa, 2,50000, si può certificare?

**Quirino.** Calcolo $g$ in $2{,}49995$ e in $2{,}50005$. Viene $(0{,}50005)^2-0{,}25=0{,}0000500025$, positivo, e $(0{,}49995)^2-0{,}25=-0{,}0000499975$, negativo. Segni opposti: c'è una radice fra i due valori, e il punto medio 2,5 dista da essa al più 0,00005 ore.

**Iacopo.** Meno di due decimi di secondo. Per certificarlo ho dovuto calcolare due quadrati con dieci cifre. Con cinque cifre i due valori sarebbero diventati 0,25005 e 0,24995, e la differenza con 0,25 si sarebbe letta ancora. Con quattro cifre sarebbero diventati 0,2501 e 0,2500, e il secondo segno sarebbe andato perso.

**Quirino.** E il metodo con cui il programma ha trovato 2,5 non conta. Avrebbe potuto essere un metodo rapido che usa la pendenza della curva, o un tentativo a caso.

**Nerina.** Una volta che l'intervallo di segni opposti è stato verificato, il valore è certificato, comunque sia stato trovato. Resta la parte che riguarda i dati. L'errore di calcolo è di due decimi di secondo, quello dovuto all'incertezza su $\delta$ è di 0,02 ore, più di un minuto.

**Iacopo.** Una domanda ancora. Se la distanza minima fosse misurata dieci volte più precisa, il martedì diventerebbe decidibile?

**Quirino.** Con un'incertezza di 0,002 su $\delta$, l'intervallo andrebbe da $-0{,}0016$ a $0{,}0024$. Il segno resterebbe incerto.

**Nerina.** Per decidere servirebbe un'incertezza inferiore a 0,0004, cinquanta volte più piccola di quella attuale. Vicino a un contatto radente le misure devono essere molto più precise che per un'eclissi piena.

**Quirino.** Allora scrivo ai ricercatori: «Martedì eclissi incerta, con i dati attuali impossibile dire se avverrà. Giovedì primo contatto alle 2 e 30, con un'incertezza di poco più di un minuto».

**Iacopo.** Senza le sei cifre.

## Che cosa resta {#bilancio}

Un residuo piccolo è diverso da un errore piccolo, e la differenza è massima vicino a una radice doppia, dove la funzione è piatta. In quei casi un'incertezza minima sui dati sposta molto le radici, e può decidere se esistano. Prima di cercare le cifre di una radice occorre stabilire che esista, con un segno certo e una funzione continua. Un valore trovato con qualunque metodo si certifica con due calcoli: un intervallo stretto attorno a esso con estremi di segno opposto. I segni vanno calcolati con cifre sufficienti, e l'errore finale tiene conto sia del calcolo sia dei dati.

## Domande di controllo {#controllo}

::: esercizio La radice che scompare [avanzato]
Per $g(t)=(t-3)^2-\delta$, trova le radici per $\delta=0{,}01$ e per $\delta=0{,}0001$. Quanto vale la durata dell'eclissi nei due casi? Che cosa succede per $\delta<0$?
>>> soluzione
Radici $3\pm0{,}1$ e $3\pm0{,}01$: durate 0,2 ore e 0,02 ore. Dividere $\delta$ per 100 divide la durata per 10. Per $\delta<0$, $g$ è sempre positiva e le radici non esistono.
:::

::: esercizio Certificare un contatto [avanzato]
Certifica che $g(t)=(t-3)^2-0{,}09$ ha una radice entro 0,001 da 2,7.
>>> soluzione
$g(2{,}699)=(0{,}301)^2-0{,}09=0{,}000601>0$ e $g(2{,}701)=(0{,}299)^2-0{,}09=-0{,}000599<0$. La funzione è continua, i segni sono opposti, e 2,7 è il punto medio di un intervallo lungo 0,002.
:::

::: esercizio Residuo e distanza [avanzato]
Per $g(t)=(t-3)^2-0{,}0004$, quanto vale il residuo in $t=3{,}01$? Quanto dista $3{,}01$ dalla radice più vicina? Confronta con $h(t)=100\,(t-3{,}02)$ nello stesso punto.
>>> soluzione
$g(3{,}01)=0{,}0001-0{,}0004=-0{,}0003$; la radice più vicina è 3,02, a distanza 0,01. Per $h$ il residuo è $-1$ alla stessa distanza dalla radice. Residui molto diversi corrispondono allo stesso errore.
:::
