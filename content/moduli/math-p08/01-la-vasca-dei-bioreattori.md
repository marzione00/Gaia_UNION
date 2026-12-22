---
id: m01
titolo: La vasca dei bioreattori
sottotitolo: Capitolo introduttivo sulle funzioni ripetute, a partire dal ricambio di una vasca di nutrienti nella sala centrale della colonia; orbite e punti fissi, la costruzione a ragnatela, i cicli, le contrazioni con le loro stime dell'errore prima e dopo il calcolo, e l'iterazione del coseno
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: orbite e punti fissi; costruzione a ragnatela; contrazioni e stime dell'errore; stabilità e derivata nel punto fisso
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», paragrafi «Orbite, punti fissi e costruzione a ragnatela» e «Un intero intervallo che si contrae», ed esercizi svolti B.10 e B.11; la vasca, il regolatore e le misure sono di fantasia
---
## Un ricambio ogni ora {#vasca}

Nella sala centrale della colonia {{colonia}} i bioreattori coltivano alghe che producono una parte del cibo e dell'ossigeno. Ogni bioreattore è alimentato da una vasca di soluzione nutritiva, e Romualdo Pezzimenti, che cura i calcolatori e i sistemi di controllo, mostra alla classe di Benvenuta Lazzarotto come viene regolata. Ogni ora un sistema di pompe sostituisce due terzi del liquido della vasca con soluzione fresca. Se si misura la concentrazione in unità tali che la soluzione fresca valga 1, la concentrazione dopo il ricambio è
$$c_{n+1}=\frac{c_n}3+\frac23=\frac{c_n+2}3,$$
perché resta un terzo del liquido vecchio e arrivano due terzi di liquido nuovo. Romualdo precisa che il modello trascura il consumo dei nutrienti da parte delle alghe fra un ricambio e l'altro, che il sistema di controllo corregge a parte.

Soravi, uno studente che viene dal {{villaggio}} e frequenta la scuola della colonia, chiede che cosa accada ripetendo il ricambio per molte ore, partendo da una vasca d'acqua pura, con concentrazione zero. Romualdo fa scorrere i valori sullo schermo: $\frac23$, $\frac89$, $\frac{26}{27}$, $\frac{80}{81}$. La concentrazione sale verso 1 e sembra non raggiungerlo mai esattamente.

## Orbite e punti fissi {#orbite}

Benvenuta introduce il linguaggio. Data una funzione $f$ che manda un intervallo $I$ in sé stesso, e un valore iniziale $x_0$ in $I$, la successione $x_{n+1}=f(x_n)$ si chiama orbita di $x_0$. La richiesta che $f$ mandi $I$ in $I$ garantisce che ogni risultato sia un ingresso ammesso al passo successivo; per la vasca significa che la concentrazione resta fra 0 e 1, come deve essere per una miscela di acqua e soluzione fresca. Un numero $p$ con $f(p)=p$ è un punto fisso: partendo da $p$ l'orbita resta costante. Per la vasca il punto fisso è $p=1$, perché $(1+2)/3=1$.

Soravi chiede perché l'orbita si avvicini al punto fisso. Benvenuta sottrae 1 dai due membri della ricorrenza e ottiene
$$c_{n+1}-1=\frac{c_n-1}3,\qquad c_n-1=\frac{c_0-1}{3^n}.$$
Ogni ricambio divide per tre la distanza da 1. Dopo dieci ore, partendo da zero, la distanza vale $3^{-10}$, circa diciassette milionesimi. La formula descrive tutte le ore insieme, e la convergenza non dipende dal numero di passi che si riescono a calcolare sullo schermo.

Romualdo racconta un incidente di qualche anno prima. Un regolatore di prova, montato con un segno sbagliato, correggeva lo scarto dalla concentrazione desiderata nel verso opposto, e la sua legge era $g(c)=2c-1$. Il punto fisso è ancora 1, ma questa volta $g(c)-1=2(c-1)$: ogni scarto raddoppia. Una vasca partita con concentrazione 0,99 arrivava dopo un'ora a 0,98, poi a 0,96, poi a 0,92, e dopo sei ore era scesa sotto 0,4, finché il controllo di sicurezza ha bloccato le pompe. Le due leggi hanno lo stesso punto fisso: quello della prima attira le orbite vicine, quello della seconda le respinge.

## La costruzione a ragnatela {#ragnatela}

Per vedere un'orbita sul grafico, Benvenuta disegna la curva $y=f(x)$ e la bisettrice $y=x$. Si parte dall'ascissa $x_0$ e si sale verticalmente fino alla curva, nel punto $(x_0,f(x_0))$; poi ci si sposta orizzontalmente fino alla bisettrice, dove l'ordinata appena trovata diventa la nuova ascissa $x_1$. Ripetendo i due movimenti si leggono tutti gli iterati. Le intersezioni fra la curva e la bisettrice sono i punti fissi.

Per la vasca la retta $y=(x+2)/3$ è meno inclinata della bisettrice, e il percorso a gradini sale verso l'intersezione con segmenti sempre più corti. Per il regolatore sbagliato la retta $y=2x-1$ è più inclinata della bisettrice, e i gradini si allontanano dall'intersezione. Soravi nota che la pendenza della retta, confrontata con quella della bisettrice, decide il comportamento. Benvenuta conferma e generalizza: vicino a un punto fisso $p$ di una funzione derivabile vale $f(p+h)-p\approx f'(p)\,h$, e una pendenza con valore assoluto minore di 1 suggerisce che le piccole perturbazioni si riducano, una pendenza maggiore di 1 che crescano.

La costruzione rivela anche i cicli. Se $f(a)=b$ e $f(b)=a$ con $a\ne b$, l'orbita di $a$ alterna due valori e ha periodo due; nella ragnatela il percorso si chiude in un rettangolo. La funzione $f(x)=1-x$, per esempio, manda ogni numero diverso da $\frac12$ in un ciclo di periodo due. Benvenuta avverte su una notazione: $f^k$ indica la funzione ripetuta $k$ volte, mentre $[f(x)]^k$ è una potenza del numero $f(x)$. Per $f(x)=1-x$ si ha $f^2(x)=x$, mentre $[f(x)]^2=(1-x)^2$.

::: figura calcolo-math-p08
{"w":460,"h":420,"items":[{"t":"arrow","p":[42,359.43,448,359.43],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[64.48,380,64.48,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[448,393.43],"s":"x","c":"ax","size":13,"a":"end"},{"t":"text","p":[73.48,22],"s":"y","c":"ax","size":13,"a":"start"},{"t":"line","p":[269.77,359.43,269.77,364.43],"c":"ax"},{"t":"text","p":[269.77,378.43],"s":"2/3","c":"muted","size":12,"a":"middle"},{"t":"line","p":[372.41,359.43,372.41,364.43],"c":"ax"},{"t":"text","p":[372.41,378.43],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[59.48,175.3,64.48,175.3],"c":"ax"},{"t":"text","p":[55.48,179.3],"s":"2/3","c":"muted","size":12,"a":"end"},{"t":"line","p":[59.48,83.24,64.48,83.24],"c":"ax"},{"t":"text","p":[55.48,87.24],"s":"1","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[49.08,373.24],[427.84,33.52]],"c":"muted","w":2},{"t":"poly","pts":[[49.08,179.9],[53.29,178.65],[57.5,177.39],[61.7,176.13],[65.91,174.87],[70.12,173.61],[74.33,172.36],[78.54,171.1],[82.75,169.84],[86.96,168.58],[91.16,167.32],[95.37,166.06],[99.58,164.81],[103.79,163.55],[108.0,162.29],[112.21,161.03],[116.41,159.77],[120.62,158.52],[124.83,157.26],[129.04,156.0],[133.25,154.74],[137.46,153.48],[141.67,152.22],[145.87,150.97],[150.08,149.71],[154.29,148.45],[158.5,147.19],[162.71,145.93],[166.92,144.68],[171.12,143.42],[175.33,142.16],[179.54,140.9],[183.75,139.64],[187.96,138.38],[192.17,137.13],[196.38,135.87],[200.58,134.61],[204.79,133.35],[209.0,132.09],[213.21,130.83],[217.42,129.58],[221.63,128.32],[225.83,127.06],[230.04,125.8],[234.25,124.54],[238.46,123.29],[242.67,122.03],[246.88,120.77],[251.09,119.51],[255.29,118.25],[259.5,116.99],[263.71,115.74],[267.92,114.48],[272.13,113.22],[276.34,111.96],[280.54,110.7],[284.75,109.45],[288.96,108.19],[293.17,106.93],[297.38,105.67],[301.59,104.41],[305.8,103.15],[310.0,101.9],[314.21,100.64],[318.42,99.38],[322.63,98.12],[326.84,96.86],[331.05,95.61],[335.26,94.35],[339.46,93.09],[343.67,91.83],[347.88,90.57],[352.09,89.31],[356.3,88.06],[360.51,86.8],[364.71,85.54],[368.92,84.28],[373.13,83.02],[377.34,81.77],[381.55,80.51],[385.76,79.25],[389.97,77.99],[394.17,76.73],[398.38,75.47],[402.59,74.22],[406.8,72.96],[411.01,71.7],[415.22,70.44],[419.42,69.18],[423.63,67.92],[427.84,66.67]],"c":"force2","w":2.4},{"t":"poly","pts":[[64.48,359.43],[64.48,175.3],[269.77,175.3],[269.77,113.93],[338.2,113.93],[338.2,93.47],[361.01,93.47],[361.01,86.65],[368.61,86.65]],"c":"force","w":2.2},{"t":"circle","p":[372.41,83.24,5.5],"c":"force3"},{"t":"text","p":[203.81,257.43],"s":"y = x","c":"muted","size":13,"a":"start"},{"t":"text","p":[156.86,125.68],"s":"y = (x + 2)/3","c":"force2","size":13,"a":"middle"},{"t":"text","p":[382.41,99.24],"s":"punto fisso","c":"force3","size":13,"a":"start"}]}
---
La costruzione a ragnatela per la vasca, con $f(x)=(x+2)/3$ e partenza da zero. La spezzata sale fra la retta e la bisettrice verso il punto fisso 1; gli iterati sono $\tfrac23$, $\tfrac89$, $\tfrac{26}{27}$.
:::

## Un intervallo che si contrae {#contrazioni}

Per progettare un calcolo, Romualdo preferisce una garanzia valida su un intero intervallo. Una funzione $g$ che manda l'intervallo chiuso $I$ in sé stesso si chiama contrazione se esiste un numero $q$, con $0\le q<1$, tale che
$$|g(x)-g(y)|\le q\,|x-y|\quad\text{per ogni }x,y\text{ in }I.$$
Ogni applicazione di $g$ avvicina due punti qualunque almeno del fattore $q$. La funzione della vasca è una contrazione su $[0,1]$ con $q=\frac13$.

Per una contrazione la distanza fra due iterati consecutivi soddisfa $|x_{n+1}-x_n|\le q^n|x_1-x_0|$, e sommando queste distanze si ottiene che gli iterati si avvicinano gli uni agli altri senza limite. Dalla completezza dei numeri reali segue che l'orbita converge a un punto $p$ dell'intervallo, che è un punto fisso, e che il punto fisso è unico: due punti fissi diversi $p$ e $r$ darebbero $|p-r|\le q|p-r|$, possibile soltanto con $p=r$. Benvenuta scrive le due stime dell'errore che seguono dallo stesso ragionamento:
$$|x_n-p|\le\frac{q^n}{1-q}|x_1-x_0|,\qquad |x_n-p|\le\frac{q}{1-q}|x_n-x_{n-1}|.$$
La prima si chiama stima a priori, perché permette di decidere il numero dei passi prima di cominciare; la seconda stima a posteriori, perché usa una differenza già calcolata. Per la vasca, partendo da zero, $|x_1-x_0|=\frac23$ e $q=\frac13$: la stima a priori dà esattamente $3^{-n}$, la distanza vera.

Soravi propone un criterio più semplice: fermarsi quando due iterati consecutivi sono quasi uguali. Benvenuta spiega che la vicinanza fra due iterati diventa una garanzia soltanto attraverso il fattore $q/(1-q)$. Con $q=0{,}99$ il fattore vale 99, e due iterati che differiscono di un millesimo possono distare dal punto fisso quasi un decimo. Senza conoscere $q$, un'orbita che procede lentamente può sembrare ferma quando è ancora lontana.

## Il coseno su un calcolatore {#coseno}

Romualdo propone un esperimento che tutti possono ripetere: scrivere un numero sul calcolatore, impostato in radianti, e premere più volte il tasto del coseno. Partendo da 0,7 si ottengono 0,7648, 0,7215, 0,7508, 0,7311, 0,7444, 0,7355, e i valori oscillano attorno a un numero vicino a 0,7391. Benvenuta dimostra che l'esperimento converge sempre, da ogni punto di $[0,1]$. Il coseno manda $[0,1]$ in $[\cos1,1]$, che è contenuto in $[0,1]$; la sua derivata, in valore assoluto, è $\sin x\le\sin1\approx0{,}8415$. Per il teorema del valor medio il coseno è una contrazione con $q=0{,}85$, e l'equazione $x=\cos x$ ha in $[0,1]$ una sola soluzione, circa 0,739085.

Le oscillazioni attorno alla soluzione dipendono dal fatto che il coseno è decrescente nell'intervallo: un valore troppo piccolo produce un valore troppo grande, e viceversa. La stima a priori, con $q=0{,}85$ e $|x_1-x_0|\approx0{,}065$, garantisce un errore inferiore a un milionesimo dopo 80 passi. In realtà ne bastano 27, perché vicino alla soluzione la pendenza vale circa 0,67, molto meno di 0,85. La stima a priori è prudente perché usa la pendenza peggiore dell'intervallo; la stima a posteriori, che sfrutta le differenze effettivamente calcolate, si avvicina di più all'errore vero. Dopo dieci pressioni, per esempio, gli ultimi due valori sono circa 0,74019 e 0,73834, con una differenza di circa 0,0018; moltiplicata per $0{,}85/0{,}15$, la differenza garantisce un errore inferiore a 0,011. L'errore effettivo è circa sette decimillesimi, quindici volte più piccolo, ma la garanzia è stata ottenuta senza conoscere la soluzione.

## Quando la pendenza vale uno {#soglia}

Soravi chiede che cosa accada quando la pendenza nel punto fisso vale esattamente 1 in valore assoluto. Benvenuta propone di premere ripetutamente il tasto del seno, partendo da 1. La funzione $\sin x$ ha il punto fisso 0, con derivata $\cos0=1$. I valori diminuiscono, ma con grande lentezza: dopo dieci pressioni si arriva a circa 0,46, dopo cento a circa 0,17, dopo mille a circa 0,055. Per orbite di questo tipo la distanza da zero si comporta all'incirca come $\sqrt{3/n}$, e per dimezzarla bisogna quadruplicare il numero di passi. Con la funzione $x+x^3$, che ha lo stesso punto fisso e la stessa derivata, accade l'opposto: ogni numero positivo cresce a ogni passo e l'orbita si allontana.

Quando il valore assoluto della derivata vale 1, il criterio della pendenza tace, e il comportamento dipende dai termini successivi dello sviluppo: per il seno il termine $-x^3/6$ avvicina l'orbita a zero, per $x+x^3$ la allontana. Benvenuta aggiunge che anche il criterio con pendenza minore di 1 ha un raggio limitato. Se la derivata è continua e $|g'(p)|<1$, esiste un piccolo intervallo attorno a $p$ in cui $g$ è una contrazione, e le orbite che vi partono convergono; il criterio non dice nulla sulle orbite che partono lontano.

## Domande di controllo {#controllo}

::: esercizio Tre ricambi [base]
Partendo da una vasca con concentrazione $\frac12$, quale concentrazione si ha dopo tre ricambi? Quanto dista da 1?
>>> soluzione
La distanza iniziale da 1 vale $\frac12$ e si divide per 3 a ogni ricambio: dopo tre ricambi vale $\frac1{54}$, e la concentrazione è $\frac{53}{54}\approx0{,}981$.
:::

::: esercizio Un ricambio più lento [base]
Se ogni ora si sostituisce soltanto metà del liquido, quale funzione descrive il ricambio? Qual è il fattore di contrazione?
>>> soluzione
$c_{n+1}=\frac{c_n}2+\frac12$, con punto fisso 1 e fattore $q=\frac12$: la distanza da 1 si dimezza a ogni ora.
:::

::: esercizio Una stima a posteriori [medio]
Per la vasca con $q=\frac13$, due iterati consecutivi differiscono di 0,006. Quale errore massimo garantisce la stima a posteriori per l'ultimo iterato?
>>> soluzione
Il fattore è $\frac{1/3}{2/3}=\frac12$, quindi l'errore è al massimo $0{,}003$.
:::

::: esercizio Il regolatore sbagliato [medio]
Con la legge $g(c)=2c-1$ e concentrazione iniziale 0,99, dopo quante ore la concentrazione scende sotto 0,5?
>>> soluzione
$g^n(c)-1=2^n(c-1)=-0{,}01\cdot2^n$. Serve $0{,}01\cdot2^n>0{,}5$, cioè $2^n>50$: dopo 6 ore la concentrazione vale $1-0{,}64=0{,}36$, mentre dopo 5 ore vale ancora $0{,}68$.
:::
