---
id: m03
titolo: L'acqua e l'energia per il villaggio
sottotitolo: Capitolo di approfondimento sull'accordo fra la colonia e il villaggio, dove il volume pompato, il livello di una cisterna e il costo dell'energia si legano l'uno all'altro, per imparare l'iniettività, la suriettività e la funzione inversa, la composizione con il controllo degli ingressi, le funzioni definite a tratti e quelle a gradini
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: villaggio
concetti: iniettività e suriettività; funzione inversa; composizione di funzioni; funzioni definite a tratti; funzioni a gradini
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Iniettività, suriettività e possibilità di invertire», «Comporre funzioni e controllare gli ingressi» e «Funzioni definite a tratti»; unità «Funzioni» del percorso guidato
c-e: 1000*g*40/0.5/3.6e6
c-et: 2.4*1000*g*40/0.5/3.6e6
c-ef: 28.27*1000*g*40/0.5/3.6e6
---
## L'accordo {#accordo}

La colonia {{colonia}} e il {{villaggio}} hanno firmato un accordo: la colonia pompa acqua dal proprio pozzo verso una cisterna nuova, costruita vicino al villaggio, e fornisce energia elettrica dai suoi bioreattori. Il villaggio ha incaricato Ilvari di seguire l'accordo, e Ginevra Salimbeni rappresenta la colonia. Benedetta Marangoni ha chiesto di poter assistere alle riunioni con la classe, perché ogni clausola dell'accordo è una funzione.

Ilvari porta tre domande. Quanto tempo serve per riempire la cisterna? A che livello arriva l'acqua dopo un certo numero di ore? Quanto costerà l'energia consumata dal villaggio in un giorno? Ginevra risponde che le tre domande sono collegate, e che per rispondere bisogna saper invertire e comporre le funzioni.

## Dal tempo al volume, e ritorno {#inversa}

La pompa porta 2,4 metri cubi d'acqua all'ora. Se $t$ è il tempo in ore dall'accensione, il volume pompato è $V(t)=2{,}4\,t$ metri cubi. La cisterna contiene al massimo 28,27 metri cubi, quindi il tempo utile va da zero a $28{,}27/2{,}4\approx11{,}78$ ore. Come funzione da $[0;11{,}78]$ a $[0;28{,}27]$, la regola associa a ogni istante un solo volume.

La prima domanda di Ilvari chiede il percorso inverso: dato il volume, trovare il tempo. Per 18 metri cubi basta risolvere $2{,}4\,t=18$, e si ottiene $t=7{,}5$ ore. Per un volume qualsiasi $y$ si risolve $2{,}4\,t=y$ e si trova $t=y/2{,}4$. La regola che a ogni volume associa il tempo necessario si chiama funzione inversa, e si scrive $V^{-1}(y)=y/2{,}4$.

Tobia Ranuzzi controlla l'inversa nei due versi. Partendo da un tempo, $V^{-1}(V(t))=2{,}4\,t/2{,}4=t$; partendo da un volume, $V(V^{-1}(y))=2{,}4\cdot y/2{,}4=y$. Le due composizioni restituiscono l'ingresso, ed è questa la proprietà che definisce l'inversa. Benedetta avverte che il simbolo $V^{-1}$ indica l'inversa e niente ha a che fare con il reciproco $1/V$: per 18 metri cubi l'inversa dà 7,5 ore, mentre il reciproco di $V(7{,}5)$ vale $1/18$.

Il grafico dell'inversa si ottiene scambiando le coordinate: il punto $(7{,}5;18)$ di $V$ diventa il punto $(18;7{,}5)$ di $V^{-1}$. Scambiare le coordinate equivale a riflettere il grafico rispetto alla bisettrice $y=x$, purché i due assi abbiano la stessa unità di misura.

## Iniettiva, suriettiva, biettiva {#proprieta}

Non ogni funzione si può invertire. Ilvari mostra il registro dei consumi d'acqua del villaggio, ora per ora: alle 7 e alle 19 il consumo è lo stesso, 1,1 metri cubi all'ora. Chi conosce soltanto il consumo non può risalire all'ora, perché due ore diverse danno la stessa uscita. Una funzione si dice iniettiva se ingressi diversi hanno sempre uscite diverse; in modo equivalente, se da $f(x_1)=f(x_2)$ segue $x_1=x_2$. Sul grafico, ogni retta orizzontale incontra una funzione iniettiva al massimo una volta. Il test orizzontale riguarda l'iniettività, quello verticale la definizione stessa di funzione.

Una funzione si dice suriettiva se la sua immagine coincide con il codominio, cioè se ogni elemento del codominio è uscita di almeno un ingresso. La proprietà dipende dal codominio scelto: $V$ con codominio $[0;28{,}27]$ è suriettiva, perché ogni volume fra zero e la capienza si raggiunge; con codominio $\mathbb R$ perde la suriettività, perché i volumi negativi restano fuori. Una funzione iniettiva e suriettiva si dice biettiva, e soltanto le funzioni biettive hanno un'inversa definita su tutto il codominio.

Benedetta ricorda l'esempio più importante. Il quadrato $f(x)=x^2$ da $\mathbb R$ a $\mathbb R$ fallisce entrambe le prove: $f(2)=f(-2)$, e i numeri negativi non sono quadrati. Cambiando il codominio in $[0;+\infty)$ diventa suriettiva; restringendo anche il dominio a $[0;+\infty)$ diventa biettiva, e la sua inversa è la radice quadrata. Le proprietà appartengono alla funzione completa, con dominio e codominio, e la formula da sola non basta a deciderle.

Lo stesso rimedio vale per il registro dei consumi. Se Ilvari considera soltanto le ore del mattino, fra le 5 e le 9, quando il consumo cresce a ogni ora, la funzione ristretta diventa iniettiva: un consumo di 1,1 metri cubi all'ora corrisponde allora soltanto alle 7, e dal consumo si risale all'ora. Restringere il dominio a un intervallo in cui la funzione è monotona è il modo abituale per ottenere un'inversa da una funzione che, nel complesso, ne è priva.

Una funzione strettamente crescente è sempre iniettiva: se $x_1<x_2$, allora $f(x_1)<f(x_2)$, e due ingressi diversi danno uscite diverse. È il caso di $V$, e per questo Ginevra ha potuto invertirla senza esitare.

## Il livello della cisterna {#livello}

La seconda domanda riguarda il livello. La cisterna ha la forma di un cono rovesciato, alto 3 metri e con un raggio di 3 metri all'orlo; il raggio della superficie dell'acqua è uguale al livello $h$, e il volume contenuto è quello di un cono:
$$W(h)=\frac\pi3\,h^3,\qquad 0\le h\le3.$$
Con $h=3$ si ritrova la capienza, $9\pi\approx28{,}27$ metri cubi. La funzione è strettamente crescente, quindi invertibile, e risolvendo $y=\tfrac\pi3h^3$ rispetto ad $h$ si ottiene il livello in funzione del volume:
$$H(y)=\sqrt[3]{\frac{3y}{\pi}},\qquad 0\le y\le28{,}27.$$

Il livello dopo $t$ ore si ottiene applicando prima $V$, che trasforma il tempo in volume, e poi $H$, che trasforma il volume in livello. Questa operazione si chiama composizione, e si scrive $(H\circ V)(t)=H(V(t))$:
$$h(t)=\sqrt[3]{\frac{3\cdot2{,}4\,t}{\pi}}\approx\sqrt[3]{2{,}29\,t}.$$
Dopo 5 ore il livello è circa $\sqrt[3]{11{,}46}\approx2{,}25$ metri; dopo 2 ore circa 1,66. Ilvari nota che nelle prime ore il livello sale in fretta e poi rallenta, perché il cono si allarga verso l'alto e ogni centimetro richiede più acqua.

La composizione richiede un controllo degli ingressi. L'uscita della prima funzione deve essere un ingresso ammesso dalla seconda: $H$ accetta volumi fra zero e 28,27 metri cubi, e quindi $t$ deve stare fra zero e 11,78 ore. Oltre quel tempo la formula di $h(t)$ darebbe livelli maggiori di 3 metri, mentre in realtà la cisterna trabocca.

L'ordine delle funzioni conta. Benedetta propone alla classe $f(x)=x-3$ e $g(x)=\sqrt x$. Nella composizione $g\circ f$ agisce prima $f$: $(g\circ f)(x)=\sqrt{x-3}$, definita per $x\ge3$. Nella composizione $f\circ g$ agisce prima la radice: $(f\circ g)(x)=\sqrt x-3$, definita per $x\ge0$. Per $x=3$ la prima vale 0 e la seconda circa $-1{,}27$; per $x=1$ la prima è indefinita e la seconda vale $-2$. La funzione più vicina all'ingresso agisce per prima.

## L'energia della pompa {#energia}

La pompa solleva l'acqua di 40 metri, con un rendimento del 50%. Per sollevare un metro cubo, cioè mille chilogrammi, serve un lavoro pari a $mgh=1000\cdot{{g|2}}\cdot40$ joule, e con il rendimento l'energia elettrica raddoppia. Convertita in kilowattora, ogni metro cubo costa circa {{e|3}} kWh. Con la gravità del pianeta, superiore a quella terrestre, la stessa pompa consuma circa un quinto in più che sulla Terra.

L'energia consumata in funzione del tempo è un'altra composizione: prima il tempo diventa volume, poi il volume diventa energia, $E(V(t))\approx{{et|3}}\,t$ kWh. Per riempire la cisterna servono circa {{ef|1}} kWh.

## Una tariffa a tratti {#tariffa}

La terza domanda riguarda il prezzo. L'accordo prevede che il villaggio paghi l'energia in crediti, la moneta interna della colonia, con una tariffa in due fasce: 0,2 crediti al kilowattora per i primi 50 kWh di ogni giorno, e 0,3 crediti per i kilowattora successivi. Il costo giornaliero è una funzione definita a tratti:
$$C(E)=\begin{cases}0{,}2\,E & 0\le E\le50,\\ 10+0{,}3\,(E-50) & E>50.\end{cases}$$
Ogni ingresso usa una sola formula: per 30 kWh il primo tratto dà 6 crediti, per 80 kWh il secondo dà $10+9=19$ crediti. I due tratti si raccordano nel punto $(50;10)$, perché il secondo tratto parte dal costo della prima fascia: il grafico è una spezzata senza salti, con una pendenza maggiore dopo il raccordo.

La funzione è strettamente crescente, e quindi invertibile. Ilvari vuole sapere quanta energia può comprare il villaggio con 25 crediti al giorno. Il valore supera 10, quindi si usa il secondo tratto: $10+0{,}3\,(E-50)=25$ dà $E=100$ kWh. L'inversa è anch'essa a tratti, con il raccordo nel punto $(10;50)$.

Ginevra mostra infine una clausola diversa, quella della manutenzione: un tecnico della colonia viene pagato 3 crediti per ogni ora di lavoro iniziata. Per 20 minuti si pagano 3 crediti, per un'ora esatta 3, per un'ora e un minuto 6. Il grafico di questa funzione è fatto di gradini orizzontali, con salti in corrispondenza delle ore intere: su ogni intervallo $(n-1;n]$ la funzione vale $3n$. Le funzioni a gradini descrivono tariffe, fasce e arrotondamenti, e mancano di iniettività, perché tutti gli ingressi dello stesso gradino hanno la stessa uscita. Le parole della clausola, «per ogni ora iniziata» oppure «in proporzione al tempo», decidono quale formula scrivere.

## La tariffa e la sua inversa sul grafico {#grafico-tariffa}

Tobia disegna la tariffa e la sua inversa sullo stesso piano, con la stessa unità sui due assi. I due grafici sono simmetrici rispetto alla bisettrice: il raccordo $(50;10)$ della tariffa diventa il raccordo $(10;50)$ dell'inversa. Anche le pendenze si scambiano. Il primo tratto della tariffa sale di 0,2 crediti per ogni kilowattora, e il primo tratto dell'inversa di 5 kilowattora per ogni credito; il secondo tratto passa da 0,3 a circa 3,33. Riflettere una retta di pendenza $m$ rispetto alla bisettrice dà una retta di pendenza $1/m$, perché lo scambio delle coordinate scambia anche gli spostamenti orizzontale e verticale.

## Che cosa resta {#bilancio}

Una funzione biettiva, iniettiva e suriettiva, ha un'inversa che riporta ogni uscita al suo ingresso, e il grafico dell'inversa è il simmetrico rispetto alla bisettrice. L'iniettività si legge con le rette orizzontali, la suriettività dipende dal codominio, e le funzioni strettamente monotone sono iniettive. La composizione applica una funzione all'uscita di un'altra; il dominio della composizione comprende soltanto gli ingressi per cui l'uscita della prima è ammessa dalla seconda, e l'ordine conta. Le funzioni a tratti usano formule diverse su intervalli diversi, e quelle a gradini descrivono tariffe per unità iniziate. Il grafico dell'inversa è il riflesso di quello della funzione, e le pendenze dei tratti si scambiano con i loro reciproci. A fine riunione Ilvari chiede di allegare all'accordo il grafico della tariffa.

## Domande di controllo {#controllo}

::: esercizio Un'inversa [avanzato]
Trova l'inversa di $f(x)=3x-6$ e verificala nei due versi.
>>> soluzione
Da $y=3x-6$ si ottiene $x=(y+6)/3$, quindi $f^{-1}(y)=(y+6)/3$. Verifica: $f^{-1}(f(x))=(3x-6+6)/3=x$ e $f(f^{-1}(y))=3\cdot\tfrac{y+6}3-6=y$.
:::

::: esercizio Il dominio di una composizione [avanzato]
Con $f(x)=1/x$ e $g(x)=x-2$, scrivi $g\circ f$ e $f\circ g$ con i rispettivi domini.
>>> soluzione
$(g\circ f)(x)=\tfrac1x-2$, definita per $x\neq0$. $(f\circ g)(x)=\tfrac1{x-2}$, definita per $x\neq2$. L'ingresso 2 è ammesso dalla prima e non dalla seconda; l'ingresso 0 il contrario.
:::

::: esercizio La tariffa invertita [avanzato]
Con la tariffa a due fasce, quanta energia si compra con 8 crediti? E con 40?
>>> soluzione
8 crediti stanno sotto il raccordo, che vale 10: $0{,}2\,E=8$ dà $E=40$ kWh. 40 crediti stanno sopra: $10+0{,}3\,(E-50)=40$ dà $E=150$ kWh.
:::
