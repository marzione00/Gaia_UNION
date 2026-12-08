---
id: m03
titolo: La vasca delle serre di Arto
sottotitolo: Capitolo di campo nelle serre della colonia, dove una vasca d'acqua da cinquanta metri cubi e settanta metri quadrati di telo porta a un sistema che si riduce a un'equazione di terzo grado con due soluzioni fisiche, per imparare a separare e scegliere le radici, distinguere il residuo dall'errore, riportare l'approssimazione nelle equazioni di partenza e certificare un valore trovato con un altro metodo
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:serre
concetti: separazione delle radici; unicità e monotonia stretta; monotonia dimostrata senza derivate; residuo; errore sulla radice; controllo nelle equazioni di partenza; certificazione di un'approssimazione; confronto fra metodi
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafo «Dalla soluzione esatta all'errore controllato», ed esercizi svolti B.06 e B.12; le misure della vasca sono di fantasia
---
## Una vasca e due condizioni {#vasca}

Nelle Domus vitreae Arto dieci coltivatori producono una parte del cibo di {{colonia}}. La stella arancione dà a questa distanza un flusso pari a {{flux|2}} volte quello terrestre, e l'anno, di {{year|0}} giorni terrestri, scandisce stagioni brevi. L'acqua arriva dalla colonia, e i coltivatori vogliono una riserva propria: una vasca a base quadrata, scavata nel pavimento della serra, che contenga 50 m³. Per rivestirla hanno a disposizione 70 m² di telo impermeabile, recuperato da un modulo dismesso, che deve coprire il fondo e le quattro pareti, senza avanzi.

In una colonia sigillata ogni materiale arriva da lontano o si recupera, e il telo, robusto e flessibile, va tagliato senza sprechi, tanto più che il recupero di un altro rotolo richiederebbe mesi: i coltivatori vogliono sapere, prima di scavare, quali misure usano esattamente tutto il telo e niente di più. Nerina Orlandini porta il problema in classe. Con $x$ il lato della base e $y$ la profondità, in metri, le due condizioni sono
$$x^2y=50,\qquad x^2+4xy=70.$$
Iacopo Testoni ricava $y$ dalla prima, $y=50/x^2$, e la sostituisce nella seconda: $x^2+\tfrac{200}{x}=70$. Moltiplicando per $x$, che è positivo,
$$f(x)=x^3-70x+200=0.$$

## Quante soluzioni {#quante}

Iacopo cerca i candidati razionali fra i divisori di 200, e quelli plausibili falliscono tutti: $f(4)=-16$, $f(5)=-25$, $f(8)=152$. Le radici, se ci sono, hanno parte decimale. Una tabella di valori le separa:

| $x$ | 0 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|
| $f(x)$ | 200 | 17 | $-16$ | $-25$ | $-4$ | 53 |

Due cambi di segno, fra 3 e 4 e fra 6 e 7: per il teorema degli zeri ci sono almeno due radici positive. Una terza radice, negativa, sta fra $-10$ e $-9$, dove $f(-10)=-100$ e $f(-9)=101$; per un lato di una vasca non ha senso.

Nerina chiede se nei due intervalli possano nascondersi altre radici. Per rispondere serve la monotonia, e Iacopo la dimostra senza derivate, come per il numero plastico. Per $x<y$,
$$f(y)-f(x)=(y-x)\,(y^2+xy+x^2-70).$$
Se $x$ e $y$ sono entrambi almeno 5, la seconda parentesi è almeno $25+25+25-70=5$, positiva: $f$ è strettamente crescente su $[5;+\infty)$, e lì ha una sola radice. Se $x$ e $y$ stanno entrambi fra 0 e 4,8, la parentesi è al più $3\cdot4{,}8^2-70\approx-0{,}9$, negativa: $f$ è strettamente decrescente su $[0;\,4{,}8]$, e lì ha una sola radice. Le radici positive sono esattamente due, una fra 3 e 4 e una fra 6 e 7.

## Due vasche possibili {#scelta}

Le due radici corrispondono a due vasche diverse, entrambe con 50 m³ e 70 m² di telo. Con il lato vicino a 3,4 m la profondità è $y=50/x^2\approx4{,}2$ m: una vasca stretta e profonda. Con il lato vicino a 6,1 m la profondità è circa 1,3 m: una vasca larga e bassa. Il calcolo da solo non sceglie. Scelgono i coltivatori: una vasca profonda più di quattro metri sarebbe difficile da pulire e pericolosa, e la pressione sul fondo metterebbe alla prova il telo. Prendono la vasca bassa. Iacopo sottolinea che il problema ha due soluzioni, e che una procedura capace di restituirne una sola, senza dirlo, avrebbe nascosto una scelta.

## Se il telo fosse meno {#telo}

Un coltivatore chiede che cosa sarebbe successo con meno telo. Iacopo riscrive la condizione come $A(x)=x^2+\tfrac{200}{x}$, l'area di telo necessaria per una vasca da 50 m³ con lato $x$, e la tabula: $A(4)=66$, $A(4{,}5)\approx64{,}7$, $A(4{,}64)\approx64{,}6$, $A(5)=65$, $A(6)\approx69{,}3$. Il telo necessario è minimo per un lato vicino a 4,64 m, cioè per una vasca con la profondità uguale a metà del lato, e vale circa 64,6 m². Con 70 m² ci sono due vasche possibili, una a sinistra e una a destra del minimo. Con esattamente 64,6 m² le due vasche si fonderebbero in una sola, e l'equazione avrebbe una radice doppia. Con 64 m², nessuna vasca da 50 m³ si potrebbe rivestire, e l'equazione $x^3-64x+200=0$ resterebbe senza radici positive, come mostrerebbe una tabella con valori tutti positivi per $x>0$. Nerina sottolinea che l'esistenza di una soluzione dipende dai dati, e che va controllata ogni volta che i dati cambiano.

## La radice negativa e il dominio {#dominio}

Iacopo torna sulla radice negativa, fra $-10$ e $-9$. Moltiplicando per $x$ l'equazione $x^2+\tfrac{200}x=70$ non si sono introdotte soluzioni nuove, perché si è moltiplicato per un numero diverso da zero; la radice negativa soddisfa davvero anche l'equazione con la frazione. È il problema fisico a escluderla, perché il lato di una vasca è positivo. Il dominio di un problema concreto è spesso più stretto di quello dell'equazione che lo traduce, e le radici fuori dal dominio vanno scartate per ragioni che l'algebra da sola non conosce.

## La radice che serve, con la bisezione {#bisezione}

I coltivatori vogliono il lato al centimetro. Partendo da $[6;7]$, un errore del punto medio di mezzo centimetro richiede $\tfrac1{2^{n+1}}\le0{,}005$, cioè sette passi. Iacopo li esegue: i punti medi sono 6,5, 6,25, 6,125, 6,0625, 6,09375, 6,109375 e 6,1015625, e l'intervallo finale è $[6{,}09375;\,6{,}1015625]$. Il punto medio, 6,098, ha un errore garantito di quattro millimetri.

## Il residuo non è l'errore {#residuo}

Iacopo nota che $f(6{,}1)\approx-0{,}019$, un numero molto piccolo, e propone di prendere 6,1 come risposta, perché lì la funzione quasi si annulla. Nerina chiede quanto disti 6,1 dalla radice. Il numero $f(6{,}1)$ si chiama residuo: misura quanto l'approssimazione manca di soddisfare l'equazione, e lascia aperta la sua distanza dalla soluzione. I due numeri sono legati dalla ripidità della funzione. Vicino a 6,1, $f$ cresce di circa 42 per ogni metro, come mostrano $f(6)=-4$ e $f(6{,}2)\approx4{,}3$; un residuo di 0,019 corrisponde quindi a uno scarto di circa $0{,}019/42\approx0{,}0005$ m, mezzo millimetro.

Per una funzione molto piatta il legame cambia del tutto. Per $g(x)=10^{-6}\,x$, l'unica radice è 0, e in $x=1$ il residuo è appena $10^{-6}$, mentre l'errore è 1. Un residuo piccolo diventa un errore piccolo soltanto se si sa che la funzione è abbastanza ripida. L'intervallo della bisezione, invece, riguarda direttamente la posizione della radice, e fa a meno di questa informazione.

## Ritornare alle equazioni di partenza {#ritorno}

La vasca è descritta da due incognite, e l'approssimazione di $x$ va riportata nell'altra. Con $x\approx6{,}100$ si ottiene $y=50/x^2\approx1{,}344$ m. Iacopo controlla entrambe le equazioni iniziali: $x^2y\approx37{,}21\cdot1{,}344\approx50{,}0$ e $x^2+4xy\approx37{,}21+32{,}79=70{,}0$. Il controllo è necessario, perché l'equazione di terzo grado è stata ottenuta moltiplicando per $x$, e un errore algebrico nella riduzione resterebbe invisibile a ogni calcolo successivo sull'equazione ridotta.

C'è anche da capire quanto l'errore su $x$ si trasmette a $y$. Poiché $y=50/x^2$, un errore relativo su $x$ diventa un errore relativo circa doppio su $y$: mezzo centimetro su 6,1 m è lo 0,08 per cento, e diventa lo 0,16 per cento sulla profondità, circa due millimetri. Per scavare la vasca, una precisione più che sufficiente: gli attrezzi dei coltivatori non vanno oltre il centimetro, e il telo si adatta a piccole irregolarità del fondo.

## Certificare un valore trovato altrove {#certificare}

Quirino Lazzarini, passando dalle serre, propone il valore che il calcolatore della navigazione ha trovato con un metodo più rapido: 6,10046. Nerina chiede di certificarlo senza rifare il calcolo e senza sapere come il calcolatore abbia lavorato. Iacopo calcola $f$ agli estremi di un intervallo stretto attorno al valore proposto: $f(6{,}1004)\approx-0{,}0023$ e $f(6{,}1005)\approx+0{,}0018$. I segni sono opposti, $f$ è continua e, su $[5;+\infty)$, strettamente crescente: nell'intervallo $[6{,}1004;\,6{,}1005]$ c'è esattamente una radice, quella cercata. Quirino spiega che il suo calcolatore usa un metodo che sfrutta la pendenza della funzione e raddoppia, a ogni passo, il numero di cifre esatte, molto più rapido della bisezione; la classe lo incontrerà in un percorso avanzato. Il valore 6,10045 si trova a metà di quell'intervallo, e il suo errore è al più la metà della sua lunghezza, cinque centomillesimi; il valore di Quirino, che sta nell'intervallo, ha un errore inferiore a un decimillesimo.

Per la certificazione il metodo che ha prodotto il numero è indifferente; conta che qualcuno abbia mostrato due valori di segno opposto agli estremi di un intervallo, e l'unicità della radice al suo interno.

## Che cosa resta {#bilancio}

Un sistema si riduce spesso a un'equazione in una sola incognita, che può avere più soluzioni accettabili; una tabella le separa, e la monotonia sui singoli tratti, dimostrata scomponendo $f(y)-f(x)$, dice che in ciascun tratto ce n'è una sola. La scelta fra soluzioni accettabili spetta al problema. Il residuo misura quanto l'equazione non è soddisfatta, l'errore quanto si è lontani dalla radice, e il legame fra i due dipende dalla ripidità della funzione. Un'approssimazione va riportata nelle equazioni di partenza, e l'errore si propaga alle altre incognite. Un valore trovato con qualunque metodo si certifica con un intervallo stretto, due segni opposti e l'unicità. La vasca delle serre di Arto avrà il lato di 6,10 m e una profondità di 1,34 m.

## Domande di controllo {#controllo}

::: esercizio La vasca profonda [avanzato]
Esegui tre passi di bisezione per la radice di $x^3-70x+200$ fra 3 e 4, e calcola la profondità corrispondente al punto medio finale.
>>> soluzione
$f(3{,}5)\approx-2{,}1$: $[3;3{,}5]$. $f(3{,}25)\approx34{,}3-227{,}5+200=6{,}8$: $[3{,}25;3{,}5]$. $f(3{,}375)\approx38{,}4-236{,}3+200=2{,}2$: $[3{,}375;3{,}5]$. Punto medio 3,4375, profondità $50/3{,}4375^2\approx4{,}23$ m.
:::

::: esercizio Un residuo ingannevole [avanzato]
Per $g(x)=0{,}001\,(x-2)$, quanto vale il residuo in $x=2{,}5$? E l'errore?
>>> soluzione
Residuo $g(2{,}5)=0{,}0005$, errore $|2{,}5-2|=0{,}5$: mille volte più grande del residuo, perché la funzione cresce di appena 0,001 per unità.
:::

::: esercizio Certificare una radice [avanzato]
Un calcolo propone 1,4142 come radice di $x^2-2$. Certifica un errore inferiore a $10^{-4}$ con l'intervallo $[1{,}4142;\,1{,}4143]$.
>>> soluzione
$1{,}4142^2=1{,}99996\ldots<2$ e $1{,}4143^2=2{,}00024\ldots>2$: segni opposti di $x^2-2$, crescente per $x>0$. L'unica radice positiva sta nell'intervallo, lungo $10^{-4}$, e 1,4142 dista da essa meno di $10^{-4}$.
:::
