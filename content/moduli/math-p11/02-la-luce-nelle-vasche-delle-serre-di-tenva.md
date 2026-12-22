---
id: m02
titolo: La luce nelle vasche delle serre di Tenva
sottotitolo: Capitolo applicativo sulla misura di una concentrazione con la luce e sulla sua diminuzione nel tempo, a partire da un colorante tracciante sciolto nelle vasche di coltura; la legge di Beer e Lambert, la trasmittanza e l'assorbanza, la retta di calibrazione con i suoi residui, l'errore che cresce quando passa poca luce, la cinetica del primo ordine, il confronto con il secondo ordine e una reazione reversibile
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:serre
concetti: legge di Beer e Lambert e assorbanza; retta di calibrazione e incertezza; cinetica del primo ordine e tempo di dimezzamento; ordini di reazione e reazioni reversibili; dimensioni e omogeneità delle leggi
fonti: Matematica di base, dispensa del corso, argomento avanzato P11 «Scala, energia, equilibrio e trasformazioni», paragrafi «La stessa frazione in tempi uguali», «L'ordine della reazione non si legge dai coefficienti», «Una misura di luce diventa una concentrazione» e «Calibrazione, interpolazione e incertezza»; il colorante e le misure delle serre sono di fantasia
---
## Un colorante nelle vasche {#colorante}

Nelle serre di Tenva dodici coltivatori della colonia {{colonia}} fanno crescere ortaggi su vasche di soluzione nutritiva, sotto la luce della stella integrata da lampade. Per controllare come l'acqua si mescola fra le vasche, Ambrogina Tomasello, la chimica dell'acqua e delle serre, scioglie in una vasca una piccola quantità di un colorante blu e ne segue la concentrazione nelle altre. Il colorante ha un difetto utile per una lezione: sotto le lampade si scolorisce lentamente. Tecla Pedrazzini porta la classe nelle serre per vedere due cose insieme, come una misura di luce diventi una concentrazione e come una concentrazione diminuisca nel tempo. In entrambe compare la stessa funzione, l'esponenziale.

## Strati sottili che assorbono {#strati}

Lo strumento di Ambrogina è un fotometro: invia un fascio di luce rossa, di una sola lunghezza d'onda, attraverso una cuvetta di vetro larga un centimetro piena di soluzione, e misura la potenza luminosa che esce. Per capire che cosa misuri, immaginiamo la soluzione divisa in strati sottilissimi. Se ogni strato di spessore $dx$ assorbe una frazione della luce che lo attraversa proporzionale al proprio spessore e alla concentrazione $c$ del colorante, la potenza $I$ soddisfa
$$\frac{dI}{dx}=-\kappa cI,\qquad I(\ell)=I_0e^{-\kappa c\ell},$$
dove $I_0$ è la potenza che entra e $\ell$ lo spessore attraversato. È la legge di Beer e Lambert nella sua forma ideale. Il rapporto $T=I/I_0$ si chiama trasmittanza ed è un numero puro. Il fotometro riporta di solito l'assorbanza, definita con il logaritmo in base dieci:
$$A=-\log_{10}T=\log_{10}\frac{I_0}I=\varepsilon c\ell,\qquad\varepsilon=\frac\kappa{\ln10}.$$
L'assorbanza è proporzionale alla concentrazione e allo spessore. Il coefficiente $\varepsilon$, detto coefficiente di assorbimento molare, dipende dalla sostanza, dalla lunghezza d'onda e dal solvente; con la concentrazione in moli per litro e lo spessore in centimetri si misura in litri per mole e per centimetro. Arcangelo Iacobelli controlla le unità: il prodotto $\varepsilon c\ell$ è un numero puro, come deve essere l'argomento di un logaritmo.

Il logaritmo trasforma prodotti in somme, e questo rende l'assorbanza additiva. Due cuvette in fila, ciascuna con trasmittanza un mezzo, lasciano passare un quarto della luce; le loro assorbanze sono $\log_{10}2\approx0{,}30$ ciascuna, e la somma $0{,}60$ è l'assorbanza della coppia. Tecla mette in guardia la classe da una lettura sbagliata: un'assorbanza 2 corrisponde a una trasmittanza di un centesimo, cioè all'uno per cento della luce. Un'assorbanza 1 lascia passare il dieci per cento: raddoppiare l'assorbanza divide per dieci la luce trasmessa, invece di raddoppiare la luce assorbita.

## La retta di calibrazione {#calibrazione}

Il coefficiente $\varepsilon$ del colorante è noto soltanto in modo approssimato, e Ambrogina lo determina con una calibrazione: prepara cinque soluzioni di concentrazione nota e ne misura l'assorbanza. Con $x$ uguale alla concentrazione in micromoli per litro, i dati sono

| $x$ | 0 | 5 | 10 | 15 | 20 |
|---|---|---|---|---|---|
| $A$ | 0,012 | 0,226 | 0,447 | 0,659 | 0,874 |

Si adatta una retta $A=b+mx$. L'intercetta $b$ descrive un piccolo contributo del fondo, per esempio la luce assorbita dal vetro e dall'acqua che il confronto con la cuvetta di riferimento non ha eliminato del tutto; porla uguale a zero senza una ragione sperimentale sarebbe un'ipotesi in più. Le medie sono $\bar x=10$ e $\bar A=0{,}4436$, e il metodo dei minimi quadrati dà
$$m=\frac{\sum(x_i-\bar x)(A_i-\bar A)}{\sum(x_i-\bar x)^2}=\frac{10{,}785}{250}=0{,}04314,\qquad b=\bar A-m\bar x\approx0{,}0122.$$
I residui, cioè le differenze fra le assorbanze misurate e quelle della retta, valgono $-0{,}0002$, $-0{,}0019$, $0{,}0034$, $-0{,}0003$, $-0{,}0010$. Sono piccoli e cambiano segno senza un ordine riconoscibile: la retta descrive bene i dati in questo intervallo.

Un campione prelevato dalla seconda vasca ha assorbanza 0,530. Invertendo la retta,
$$x=\frac{0{,}530-0{,}0122}{0{,}04314}\approx12{,}0,$$
cioè circa 12 micromoli per litro. Il valore cade dentro l'intervallo degli standard: si tratta di un'interpolazione. Usare la stessa retta per un campione con assorbanza 2, ben oltre lo standard più concentrato, richiederebbe di verificare che la proporzionalità valga anche lì.

::: figura calcolo-math-p11
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,280.0,552,280.0],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52.0,284,52.0,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,314.0],"s":"concentrazione (µmol/L)","c":"ax","size":13,"a":"end"},{"t":"text","p":[61.0,22],"s":"assorbanza A","c":"ax","size":13,"a":"start"},{"t":"line","p":[162.45,280.0,162.45,285.0],"c":"ax"},{"t":"text","p":[162.45,299.0],"s":"5","c":"muted","size":12,"a":"middle"},{"t":"line","p":[272.91,280.0,272.91,285.0],"c":"ax"},{"t":"text","p":[272.91,299.0],"s":"10","c":"muted","size":12,"a":"middle"},{"t":"line","p":[383.36,280.0,383.36,285.0],"c":"ax"},{"t":"text","p":[383.36,299.0],"s":"15","c":"muted","size":12,"a":"middle"},{"t":"line","p":[493.82,280.0,493.82,285.0],"c":"ax"},{"t":"text","p":[493.82,299.0],"s":"20","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47.0,229.6,52.0,229.6],"c":"ax"},{"t":"text","p":[43.0,233.6],"s":"0,2","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,179.2,52.0,179.2],"c":"ax"},{"t":"text","p":[43.0,183.2],"s":"0,4","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,128.8,52.0,128.8],"c":"ax"},{"t":"text","p":[43.0,132.8],"s":"0,6","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,78.4,52.0,78.4],"c":"ax"},{"t":"text","p":[43.0,82.4],"s":"0,8","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[52.0,276.93],[524.75,44.28]],"c":"force2","w":2.4},{"t":"poly","pts":[[52.0,146.44],[317.15,146.44],[317.15,280.0]],"c":"force3","w":2,"dash":1},{"t":"circle","p":[52.0,276.98,5],"c":"force"},{"t":"circle","p":[162.45,223.05,5],"c":"force"},{"t":"circle","p":[272.91,167.36,5],"c":"force"},{"t":"circle","p":[383.36,113.93,5],"c":"force"},{"t":"circle","p":[493.82,59.75,5],"c":"force"},{"t":"text","p":[65.25,138.44],"s":"campione 0,530","c":"force3","size":13,"a":"start"},{"t":"text","p":[323.15,272.0],"s":"12,0","c":"force3","size":13,"a":"start"}]}
---
La retta di calibrazione adattata alle cinque soluzioni note, $A=0{,}0122+0{,}04314\,x$. Un campione con assorbanza 0,530 corrisponde a circa 12 micromoli per litro, dentro l'intervallo degli standard.
:::

## Quando passa poca luce {#errore}

Il fotometro misura la trasmittanza con un errore assoluto di circa 0,002. Arcangelo chiede quanto pesi sull'assorbanza. La derivata della trasformazione è
$$\frac{dA}{dT}=-\frac1{T\ln10},$$
e cresce in valore assoluto quando la trasmittanza diminuisce. Per il campione della seconda vasca $T=10^{-0{,}530}\approx0{,}295$, e l'errore sull'assorbanza è circa $0{,}002/(0{,}295\cdot2{,}303)\approx0{,}003$, che corrisponde a circa 0,07 micromoli per litro. Per un campione dieci volte più concentrato, con assorbanza intorno a 5, la trasmittanza sarebbe dieci alla meno cinque, e lo stesso errore sulla trasmittanza renderebbe la misura inutile. Per questo i campioni troppo concentrati si diluiscono prima della misura. Ambrogina precisa che l'analisi isola un solo contributo: nella misura reale sono incerti anche la pendenza e l'intercetta della retta, le concentrazioni degli standard e lo spessore della cuvetta.

## Il colorante che si scolorisce {#decadimento}

Per studiare lo scolorimento, Ambrogina riempie una vasca di prova con il colorante e la lascia sotto le lampade, misurando l'assorbanza ogni ora:

| ore | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $A$ | 0,789 | 0,683 | 0,585 | 0,508 | 0,437 | 0,381 | 0,327 |

Con la retta di calibrazione le concentrazioni diventano, in micromoli per litro, 18,01; 15,55; 13,28; 11,49; 9,85; 8,55; 7,30. In ogni ora la concentrazione si riduce di circa un settimo: da 18,01 a 15,55 resta l'86 per cento, da 9,85 a 8,55 ancora l'87. Una perdita della stessa frazione in tempi uguali è il segno di una legge del primo ordine.

L'ipotesi è che in un breve intervallo $\Delta t$ la quantità che si scolorisce sia proporzionale a quella presente: circa $kc\Delta t$, con $k>0$. Dividendo per $\Delta t$ e passando al limite,
$$c'(t)=-kc(t),\qquad c(t)=c_0e^{-kt}.$$
La costante $k$ ha la dimensione dell'inverso di un tempo. Il rapporto $c(t+\tau)/c(t)=e^{-k\tau}$ dipende soltanto dalla durata $\tau$, e il tempo di dimezzamento è $t_{1/2}=\ln2/k$, lo stesso a qualunque istante si cominci a contare. Per stimare $k$ conviene usare il logaritmo: $\ln c=\ln c_0-kt$ è una retta nel tempo. I logaritmi delle sette concentrazioni sono 2,891; 2,744; 2,586; 2,442; 2,287; 2,146; 1,987, e la retta dei minimi quadrati ha pendenza $-0{,}150$ per ora. Il colorante si dimezza dunque in circa $\ln2/0{,}150\approx4{,}6$ ore, e dopo un giorno di luce ne resterebbe poco meno del tre per cento. Ambrogina usa il risultato per programmare le aggiunte: per tenere la concentrazione sopra la metà del valore iniziale deve ripristinarla almeno ogni quattro ore e mezza.

## Primo o secondo ordine {#ordine}

Arcangelo chiede come si possa essere sicuri che la legge sia proprio del primo ordine. Un'alternativa è una velocità proporzionale al quadrato della concentrazione, $c'=-kc^2$, che vale per esempio quando due molecole devono incontrarsi per reagire. In quel caso la derivata di $1/c$ vale $k$, e $1/c=1/c_0+kt$ è una retta: il tempo di dimezzamento, $1/(kc_0)$, dipende dalla concentrazione iniziale e si allunga man mano che la reazione procede. Anche le dimensioni della costante cambiano: nel primo ordine $k$ si misura nell'inverso di un tempo, nel secondo in litri per micromole e per ora. Un valore di $k$ letto in un registro, con le sue unità, dice già a quale modello appartiene.

Con i dati della vasca si possono provare entrambe le rette. I residui della retta per $\ln c$ sono, nell'ordine, $0{,}000$; $0{,}003$; $-0{,}005$; $0{,}001$; $-0{,}003$; $0{,}006$; $-0{,}002$, senza un andamento. Quelli della retta per $1/c$ seguono invece un arco: positivi all'inizio, negativi al centro, di nuovo positivi alla fine. Un andamento sistematico dei residui indica che il modello è sbagliato, anche quando la retta sembra passare vicino ai punti. Tecla aggiunge un'avvertenza: l'ordine di una reazione si ricava dai dati, e la scrittura stechiometrica della reazione globale da sola non lo determina. Una concentrazione può diminuire in modo esponenziale anche perché un secondo reagente, molto abbondante, resta quasi costante durante la misura.

## Due forme che si scambiano {#reversibile}

Il colorante ha anche una seconda forma, incolore, in cui si trasforma e da cui ritorna rapidamente al buio. Ambrogina descrive lo scambio con il modello più semplice: la forma blu $A$ diventa incolore $B$ con una velocità $k_f[A]$, e la forma incolore torna blu con una velocità $k_b[B]$, mentre la somma $C=[A]+[B]$ resta costante. Con $b=[B]$,
$$b'=k_f(C-b)-k_bb=-(k_f+k_b)(b-b^*),\qquad b^*=\frac{k_f}{k_f+k_b}C.$$
La soluzione è $b(t)=b^*+(b(0)-b^*)e^{-(k_f+k_b)t}$. Con $k_f=0{,}6$ e $k_b=0{,}2$ al secondo, all'equilibrio tre quarti del colorante sono nella forma incolore, e lo scarto dall'equilibrio si riduce di un fattore $e$ in $1/0{,}8=1{,}25$ secondi. Il rapporto $k_f/k_b$ fissa la composizione finale, la somma $k_f+k_b$ la rapidità con cui ci si arriva: raddoppiando entrambi i coefficienti si raggiunge lo stesso equilibrio in metà tempo. È la distinzione fra equilibrio e velocità che tornerà nei moduli sull'energia libera.

## Domande di controllo {#controllo}

::: esercizio Due strati di soluzione [base]
Due cuvette in fila hanno assorbanze 0,20 e 0,50. Quanta luce passa attraverso entrambe?
>>> soluzione
Le assorbanze si sommano: 0,70. La trasmittanza è $10^{-0{,}70}\approx0{,}20$, cioè circa il 20 per cento della luce.
:::

::: esercizio Il coefficiente del colorante [base]
La pendenza della calibrazione è 0,04314 per micromole al litro, con cuvette di un centimetro. Calcola il coefficiente di assorbimento molare in litri per mole e per centimetro.
>>> soluzione
Una micromole al litro è $10^{-6}$ moli al litro, quindi $\varepsilon=0{,}04314/(10^{-6}\cdot1)\approx4{,}3\cdot10^4$ litri per mole e per centimetro.
:::

::: esercizio Un dimezzamento da verificare [medio]
Con $k=0{,}150$ per ora e $c_0=18{,}0$ micromoli per litro, calcola la concentrazione dopo 9 ore e il tempo necessario per scendere a un decimo del valore iniziale.
>>> soluzione
Dopo 9 ore $c=18{,}0\,e^{-1{,}35}\approx4{,}67$ micromoli per litro. Un decimo si raggiunge per $e^{-0{,}150t}=0{,}1$, cioè $t=\ln10/0{,}150\approx15{,}4$ ore: poco più di tre dimezzamenti, dopo i quali ne resterebbe un ottavo.
:::

::: esercizio Il secondo ordine con lo stesso inizio [medio]
Un processo del secondo ordine parte dalla stessa concentrazione e ha lo stesso primo tempo di dimezzamento, 4,6 ore. Quanto tempo serve per passare da metà a un quarto della concentrazione iniziale?
>>> soluzione
Da $c=c_0/(1+kc_0t)$, il primo dimezzamento impone $kc_0=1/4{,}6$ per ora. Il quarto si raggiunge quando $kc_0t=3$, cioè a $t=13{,}8$ ore. Il secondo dimezzamento dura quindi $9{,}2$ ore, il doppio del primo, mentre nel primo ordine durerebbe ancora 4,6 ore.
:::
