---
id: m01
titolo: Le proporzioni dei moduli
sottotitolo: Capitolo di campo fra i moduli sigillati della colonia, le cui lunghezze seguono una successione in cui ogni termine è la somma di due precedenti, per imparare il teorema degli zeri e il ruolo della continuità, l'unicità che viene dalla monotonia stretta, la separazione delle radici con una tabella e i primi passi del metodo di bisezione
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: teorema degli zeri; continuità come ipotesi; esistenza di una radice; unicità e monotonia stretta; monotonia dimostrata senza derivate; separazione delle radici; tabulazione e cambi di segno; metodo di bisezione
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafi «Esistenza e unicità sono risultati distinti», con l'esempio B.1, e «Bisezione: un intervallo che certifica la risposta», ed esercizi svolti B.01, B.02 e B.03; Ian Stewart, Tales of a neglected number, Scientific American, giugno 1996
---
## Moduli di lunghezze crescenti {#moduli}

La colonia {{colonia}} cresce un modulo alla volta, e ogni modulo è un cilindro sigillato appoggiato al suolo, collegato agli altri da corridoi. Quirino Lazzarini, il tecnico che cura le antenne e i calcoli di navigazione, ha ereditato dalla prima spedizione anche il piano di espansione. Le lunghezze dei moduli, in unità di sei metri, seguono una regola insolita: ogni nuovo modulo è lungo quanto la somma del secondo e del terzo modulo precedenti. Partendo da tre moduli di lunghezza 1, la successione è
$$1,\ 1,\ 1,\ 2,\ 2,\ 3,\ 4,\ 5,\ 7,\ 9,\ 12,\ 16,\ 21,\ 28,\ 37,\ 49,\ \dots$$
Si chiama successione di Padovan, dal nome dell'architetto inglese Richard Padovan, che la attribuì all'architetto olandese Hans van der Laan, e fu resa nota da Ian Stewart in un articolo del 1996. La regola ha un vantaggio pratico: ogni modulo nuovo si può sostituire con due moduli già in uso, uniti testa a testa, se il materiale scarseggia, e i corridoi di collegamento hanno sempre le stesse misure. Nerina Orlandini, l'insegnante, porta la classe a misurare i moduli. Iacopo Testoni, lo studente che non si fida delle cifre che sembrano stabili, calcola i rapporti fra lunghezze consecutive: $\tfrac{21}{16}\approx1{,}3125$, $\tfrac{28}{21}\approx1{,}3333$, $\tfrac{37}{28}\approx1{,}3214$, $\tfrac{49}{37}\approx1{,}3243$. I rapporti oscillano e sembrano avvicinarsi a un numero vicino a 1,32.

## Un'equazione per il rapporto {#equazione}

Nerina chiede quale numero sia. Se a lungo andare il rapporto fra un termine e il precedente si stabilizzasse su un valore $x$, un termine sarebbe $x$ volte il precedente, $x^2$ volte quello prima ancora e $x^3$ volte quello di tre posti prima. La regola, che dice che un termine è la somma di quelli di due e di tre posti prima, diventerebbe $x^3=x+1$, cioè
$$x^3-x-1=0.$$
Il rapporto limite, se esiste, è una radice di questa equazione. Iacopo prova i candidati razionali: con coefficiente principale e termine noto uguali a 1 e a $-1$, sono soltanto $\pm1$, e $f(1)=-1$, $f(-1)=-1$. Nessuno funziona. Se una radice c'è, è irrazionale, e nessuna frazione la scriverà esattamente.

Prima di calcolarla, Nerina pone due domande diverse. La radice esiste? E, se esiste, è una sola?

## Il teorema degli zeri {#zeri}

Per l'esistenza serve un risultato che la classe assume, perché la sua dimostrazione richiede una trattazione rigorosa della continuità: il teorema degli zeri. Se una funzione $f$ è continua sull'intervallo $[a;b]$ e i valori agli estremi hanno segni opposti, cioè $f(a)\,f(b)<0$, allora esiste almeno un punto interno all'intervallo in cui $f$ si annulla.

Per $f(x)=x^3-x-1$ si ha $f(1)=-1$ e $f(2)=8-2-1=5$: segni opposti. Un polinomio è continuo, e il teorema garantisce almeno una radice fra 1 e 2. Iacopo osserva che il teorema dice dove cercare, e tace sul numero delle radici e sul loro valore. Una dimostrazione puramente analitica del teorema fu pubblicata a Praga nel 1817 da Bernard Bolzano, e per questo il risultato porta spesso il suo nome.

## La continuità è un'ipotesi {#continuita}

Nerina mostra perché la continuità non è un dettaglio. La funzione $g(x)=\tfrac1x$ vale $-1$ in $x=-1$ e 1 in $x=1$: segni opposti. Eppure non si annulla mai, perché $\tfrac1x=0$ porterebbe, moltiplicando per $x$, a $1=0$. Il teorema resta fuori gioco, perché $g$ non è definita in zero, e quindi non è continua sull'intero intervallo $[-1;1]$. Il grafico salta da valori molto negativi a valori molto positivi senza passare per lo zero.

Lo stesso vale per molte funzioni con un denominatore: prima di dedurre una radice da un cambio di segno, bisogna controllare che la funzione sia continua fra i due punti, cioè che il denominatore non si annulli in mezzo. Per i polinomi la continuità è garantita ovunque, e per le funzioni costruite con somme, prodotti e quozienti di polinomi è garantita dove i denominatori sono diversi da zero.

## L'unicità {#unicita}

Per l'unicità serve un'informazione in più. Una funzione strettamente crescente assume ogni valore al più una volta, e quindi si annulla al più una volta, perché da $x_1<x_2$ segue $f(x_1)<f(x_2)$. La monotonia non stretta non basta, perché una funzione costante su un tratto potrebbe valere zero in tutti i punti di quel tratto.

Iacopo dimostra che $f(x)=x^3-x-1$ ha una sola radice, senza derivate, in due tappe. Prima mostra che per $x\le1$ la funzione è negativa. Per $x\le-1$ si ha $x^3-x=x(x^2-1)\le0$, perché $x$ è negativo e $x^2-1$ non negativo, e quindi $f(x)\le-1<0$. Per $-1<x<0$, posto $t=-x$, con $t$ fra 0 e 1, $f(x)=-t^3+t-1$, e poiché $t-t^3<1$ il valore è negativo. Per $0\le x\le1$ si ha $x^3\le x$, quindi $f(x)\le-1$. In nessun punto con $x\le1$ c'è una radice.

Poi mostra che per $x\ge1$ la funzione è strettamente crescente. Per $y>x\ge1$,
$$f(y)-f(x)=y^3-x^3-(y-x)=(y-x)\,(y^2+xy+x^2-1).$$
Il primo fattore è positivo. Nel secondo, $y^2$, $xy$ e $x^2$ sono tutti almeno 1, e la parentesi è almeno 2. Il prodotto è positivo, quindi $f(y)>f(x)$. Una funzione strettamente crescente su $[1;+\infty)$ si annulla al più una volta.

Mettendo insieme: nessuna radice per $x\le1$, al più una per $x\ge1$, e almeno una fra 1 e 2. L'equazione ha esattamente una radice reale, compresa fra 1 e 2. Nerina sottolinea che il ragionamento ha fatto a meno di grafici disegnati a occhio, e che ogni affermazione è stata dimostrata.

## Separare la radice con una tabella {#tabella}

Prima di calcolare con precisione conviene stringere l'intervallo con qualche valore. Iacopo calcola $f$ a passi di un decimo fra 1 e 2:

| $x$ | 1,1 | 1,2 | 1,3 | 1,4 | 1,5 |
|---|---|---|---|---|---|
| $f(x)$ | $-0{,}769$ | $-0{,}472$ | $-0{,}103$ | 0,344 | 0,875 |

Il segno cambia fra 1,3 e 1,4. Per il teorema degli zeri la radice sta lì, e per l'unicità è la sola. Con un'equazione che ha più radici, una tabella così serve a separarle: ogni cambio di segno indica un intervallo con almeno una radice, e la monotonia nei singoli tratti dice se ce n'è una sola.

## Il metodo di bisezione {#bisezione}

Per avvicinarsi alla radice senza tabelle sempre più fitte, Nerina introduce la bisezione. Si parte da un intervallo agli estremi del quale $f$ ha segni opposti, si calcola il valore nel punto medio, e si conserva la metà agli estremi della quale i segni sono ancora opposti. Ripetendo, l'intervallo si dimezza a ogni passo e continua a contenere una radice.

Partendo da $[1;2]$:

| Passo | Punto medio $m$ | $f(m)$ | Nuovo intervallo |
|---|---|---|---|
| 1 | 1,5 | 0,875 | $[1;\,1{,}5]$ |
| 2 | 1,25 | $-0{,}297$ | $[1{,}25;\,1{,}5]$ |
| 3 | 1,375 | 0,225 | $[1{,}25;\,1{,}375]$ |
| 4 | 1,3125 | $-0{,}052$ | $[1{,}3125;\,1{,}375]$ |

Al primo passo $f(1{,}5)=3{,}375-1{,}5-1=0{,}875$, positivo; poiché $f(1)$ è negativo, la radice sta nella metà sinistra. Al secondo, $f(1{,}25)$ è negativo, e si conserva la metà destra. Dopo quattro passi l'intervallo è lungo $\tfrac1{16}=0{,}0625$, e il suo punto medio, 1,34375, dista dalla radice al più metà di quella lunghezza, 0,03125.

Iacopo confronta con i rapporti dei moduli: $\tfrac{49}{37}\approx1{,}3243$ cade dentro l'intervallo. La bisezione dice dove sta la radice e con quale errore massimo; i rapporti della successione la avvicinano, senza un errore garantito a ogni passo.

::: figura calcolo-math-b
{"w":560,"h":430,"items":[{"t":"arrow","p":[48,206.97,548,206.97],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52.0,264,52.0,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[548,240.97],"s":"x","c":"ax","size":13,"a":"end"},{"t":"text","p":[61.0,22],"s":"f(x)","c":"ax","size":13,"a":"start"},{"t":"line","p":[81.6,206.97,81.6,211.97],"c":"ax"},{"t":"text","p":[81.6,225.97],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[187.3,206.97,187.3,211.97],"c":"ax"},{"t":"text","p":[187.3,225.97],"s":"1,25","c":"muted","size":12,"a":"middle"},{"t":"line","p":[293.0,206.97,293.0,211.97],"c":"ax"},{"t":"text","p":[293.0,225.97],"s":"1,5","c":"muted","size":12,"a":"middle"},{"t":"line","p":[398.7,206.97,398.7,211.97],"c":"ax"},{"t":"text","p":[398.7,225.97],"s":"1,75","c":"muted","size":12,"a":"middle"},{"t":"line","p":[504.4,206.97,504.4,211.97],"c":"ax"},{"t":"text","p":[504.4,225.97],"s":"2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47.0,240.11,52.0,240.11],"c":"ax"},{"t":"text","p":[43.0,244.11],"s":"−1","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,173.83,52.0,173.83],"c":"ax"},{"t":"text","p":[43.0,177.83],"s":"1","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,107.54,52.0,107.54],"c":"ax"},{"t":"text","p":[43.0,111.54],"s":"3","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,41.26,52.0,41.26],"c":"ax"},{"t":"text","p":[43.0,45.26],"s":"5","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[68.91,242.01],[73.85,241.3],[78.78,240.55],[83.71,239.78],[88.64,238.98],[93.58,238.16],[98.51,237.3],[103.44,236.42],[108.37,235.51],[113.31,234.57],[118.24,233.6],[123.17,232.6],[128.11,231.58],[133.04,230.52],[137.97,229.43],[142.9,228.31],[147.84,227.16],[152.77,225.98],[157.7,224.77],[162.63,223.52],[167.57,222.25],[172.5,220.94],[177.43,219.6],[182.37,218.22],[187.3,216.81],[192.23,215.37],[197.16,213.89],[202.1,212.38],[207.03,210.83],[211.96,209.25],[216.89,207.64],[221.83,205.98],[226.76,204.29],[231.69,202.57],[236.63,200.81],[241.56,199.01],[246.49,197.17],[251.42,195.3],[256.36,193.39],[261.29,191.44],[266.22,189.45],[271.15,187.42],[276.09,185.36],[281.02,183.25],[285.95,181.11],[290.89,178.92],[295.82,176.69],[300.75,174.43],[305.68,172.12],[310.62,169.77],[315.55,167.38],[320.48,164.95],[325.42,162.47],[330.35,159.95],[335.28,157.39],[340.21,154.79],[345.15,152.14],[350.08,149.44],[355.01,146.71],[359.94,143.93],[364.88,141.1],[369.81,138.23],[374.74,135.31],[379.68,132.35],[384.61,129.34],[389.54,126.29],[394.47,123.19],[399.41,120.04],[404.34,116.84],[409.27,113.6],[414.2,110.3],[419.14,106.96],[424.07,103.57],[429.0,100.14],[433.94,96.65],[438.87,93.11],[443.8,89.52],[448.73,85.89],[453.67,82.2],[458.6,78.46],[463.53,74.67],[468.46,70.83],[473.4,66.94],[478.33,62.99],[483.26,58.99],[488.2,54.94],[493.13,50.84],[498.06,46.68],[502.99,42.47],[507.93,38.21],[512.86,33.89]],"c":"force2","w":2.4},{"t":"line","p":[218.89,206.97,218.89,404],"c":"force","dash":1},{"t":"line","p":[81.6,288,504.4,288],"c":"force3","w":4},{"t":"line","p":[81.6,282,81.6,294],"c":"force3"},{"t":"line","p":[504.4,282,504.4,294],"c":"force3"},{"t":"text","p":[73.6,292],"s":"partenza","c":"muted","size":12,"a":"end"},{"t":"line","p":[81.6,314,293.0,314],"c":"force3","w":4},{"t":"line","p":[81.6,308,81.6,320],"c":"force3"},{"t":"line","p":[293.0,308,293.0,320],"c":"force3"},{"t":"text","p":[525.54,318],"s":"passo 1","c":"muted","size":12,"a":"end"},{"t":"line","p":[187.3,340,293.0,340],"c":"force3","w":4},{"t":"line","p":[187.3,334,187.3,346],"c":"force3"},{"t":"line","p":[293.0,334,293.0,346],"c":"force3"},{"t":"text","p":[525.54,344],"s":"passo 2","c":"muted","size":12,"a":"end"},{"t":"line","p":[187.3,366,240.15,366],"c":"force3","w":4},{"t":"line","p":[187.3,360,187.3,372],"c":"force3"},{"t":"line","p":[240.15,360,240.15,372],"c":"force3"},{"t":"text","p":[525.54,370],"s":"passo 3","c":"muted","size":12,"a":"end"},{"t":"line","p":[213.72,392,240.15,392],"c":"force3","w":4},{"t":"line","p":[213.72,386,213.72,398],"c":"force3"},{"t":"line","p":[240.15,386,240.15,398],"c":"force3"},{"t":"text","p":[525.54,396],"s":"passo 4","c":"muted","size":12,"a":"end"},{"t":"text","p":[218.89,420],"s":"radice","c":"force","size":13,"a":"middle"},{"t":"circle","p":[218.89,206.97,4.5],"c":"force"}]}
---
I primi quattro passi della bisezione per $f(x)=x^3-x-1$ su $[1;2]$. Sotto il grafico stanno gli intervalli conservati, ciascuno lungo la metà del precedente; la linea tratteggiata indica la radice, circa $1{,}3247$.
:::

## Quanti passi servono {#passi}

Quirino ha bisogno del rapporto con tre decimali esatti, cioè con un errore non superiore a un millesimo. Iacopo calcola quanti passi servono prima di farli. Partendo da un intervallo lungo 1, dopo $n$ passi l'intervallo è lungo $\tfrac1{2^n}$ e l'errore del punto medio è al più $\tfrac1{2^{n+1}}$. Serve $\tfrac1{2^{n+1}}\le\tfrac1{1000}$, cioè $2^{n+1}\ge1000$. Poiché $2^9=512$ e $2^{10}=1024$, deve essere $n+1\ge10$: bastano nove passi. Nerina sottolinea l'ordine delle operazioni: il numero di passi si decide prima di calcolare, dalla precisione richiesta e dalla lunghezza dell'intervallo, mentre fermarsi quando le cifre sullo schermo sembrano non cambiare più è un criterio ingannevole.

Iacopo esegue i cinque passi mancanti e arriva all'intervallo $[1{,}32422;\,1{,}32617]$, con punto medio 1,3252 e un errore garantito inferiore a un millesimo. Il valore che i matematici danno per questa radice, chiamata numero plastico, è 1,32472.

## Il rapporto dei moduli e la garanzia {#garanzia}

Iacopo confronta le due strade. Il rapporto $\tfrac{49}{37}\approx1{,}3243$ dista dal numero plastico meno di mezzo millesimo, più della bisezione con nove passi. Ma senza conoscere già la radice, chi guardasse soltanto i rapporti ignorerebbe quanto si è vicini, perché i rapporti salgono e scendono, e una cifra che sembra stabile può cambiare al termine successivo. La bisezione, invece, porta con sé il suo errore massimo. Quirino userà il numero plastico per il prossimo modulo: la regola dà $28+37=65$ unità, e il rapporto $\tfrac{65}{49}\approx1{,}327$ conferma la tendenza.

## Che cosa resta {#bilancio}

Il teorema degli zeri garantisce almeno una radice fra due punti in cui una funzione continua ha segni opposti; senza continuità, come per $\tfrac1x$, il cambio di segno non basta. L'unicità richiede un'informazione in più, come la monotonia stretta, che si può dimostrare anche senza derivate, scomponendo la differenza $f(y)-f(x)$. Una tabella di valori separa le radici. La bisezione dimezza a ogni passo un intervallo che contiene la radice, e l'errore del punto medio è al più metà della lunghezza dell'intervallo. Il rapporto fra i moduli della colonia tende a un numero vicino a 1,325, e Quirino lo userà per dimensionare il prossimo.

## Domande di controllo {#controllo}

::: esercizio Un'altra radice da localizzare [base]
Mostra che $x^3+x-3=0$ ha almeno una radice fra 1 e 2.
>>> soluzione
$f(1)=1+1-3=-1$ e $f(2)=8+2-3=7$: segni opposti. Il polinomio è continuo, e il teorema degli zeri garantisce una radice in $(1;2)$.
:::

::: esercizio Un cambio di segno ingannevole [base]
La funzione $h(x)=\dfrac{1}{x-2}$ vale $-1$ in $x=1$ e 1 in $x=3$. Ha una radice fra 1 e 3?
>>> soluzione
No. $h$ non è definita in 2, quindi non è continua su $[1;3]$, e il teorema non si applica. Inoltre $\tfrac1{x-2}$ non si annulla mai.
:::

::: esercizio Due passi di bisezione [base]
Esegui due passi di bisezione per $x^2-3=0$ partendo da $[1;2]$, e indica l'errore massimo del punto medio finale.
>>> soluzione
$f(1{,}5)=-0{,}75$: intervallo $[1{,}5;2]$. $f(1{,}75)=0{,}0625$: intervallo $[1{,}5;1{,}75]$. Punto medio 1,625, errore al più 0,125.
:::
