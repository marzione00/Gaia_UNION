---
id: m01
titolo: La soglia dello scorrimento
sottotitolo: Come si misura una forza, che cosa fanno i vincoli e perché una cassa resta ferma finché la spinta supera un valore preciso, seguiti nel magazzino del porto
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: misura delle forze; forze di contatto e forze di campo; reazioni vincolari; attrito statico e soglia di scorrimento; attrito dinamico; condizione di equilibrio
fonti: Libro della galassia, capitolo «Attrito e vincoli», paragrafi «Che cosa significa misurare una forza», «Forze di contatto e forze di campo» e «Attrito statico e dinamico»; B. N. J. Persson, Sliding Friction: Physical Principles and Applications (Springer, 2000)
c-pc: 150*g
c-th: 0.55*150*g
c-dy: 0.45*150*g
c-dd: 0.55*150*g-0.45*150*g
c-phi: atan(0.55)*180/pi
c-fo: 0.55*150*g/sqrt(1+0.55^2)
c-fp: 0.55*150*g/(cos(pi/6)-0.55*sin(pi/6))
c-ft: 0.55*150*g/(cos(pi/6)+0.55*sin(pi/6))
c-ww: 0.3*150*g
---
## Una cassa che non si muove {#cassa}

Nel magazzino del porto di {{colonia}}, Farida Nazari deve spostare una cassa di tubi d'acciaio da 150 chilogrammi, appoggiata sul pavimento di basalto levigato. Aggancia alla maniglia un dinamometro e tira, orizzontalmente, aumentando la forza a poco a poco. Il dinamometro segna 200 newton, poi 400, poi 600, e la cassa resta immobile. A circa 740 newton la cassa si stacca di colpo dal pavimento, scivola in avanti, e l'indice del dinamometro scende a poco più di 600 newton, dove resta finché Farida continua a tirare a velocità costante.

L'esperimento dura pochi secondi e contiene quasi tutto ciò che questo modulo vuole spiegare: come si misura una forza, che cosa fa il pavimento sulla cassa, perché la cassa resta ferma mentre la spinta cresce, che cosa succede alla soglia e perché, dopo la soglia, basta una forza minore. Ogni risposta usa le leggi di Newton, applicate a un corpo che tocca altri corpi.

## Misurare una forza {#misura}

Una forza si misura in due modi. Il primo è dinamico: si applica la forza a una massa nota, si misura l'accelerazione che produce, e il secondo principio dà la forza come prodotto della massa per l'accelerazione. Il metodo è concettualmente il più diretto, ma richiede di misurare un'accelerazione, e in pratica si usa poco.

Il secondo metodo è statico, ed è quello del dinamometro. Si confronta la forza da misurare con una forza nota in una situazione di equilibrio. Il dinamometro di Farida contiene una molla; la molla è stata tarata appendendole masse note, il cui peso, sul pianeta, vale la massa per {{g|2}} m/s². A ogni peso corrisponde un allungamento, e sulla scala del dinamometro ogni allungamento porta scritta la forza corrispondente. Quando Farida tira la cassa, la molla si allunga finché la sua forza equilibra quella di Farida; la lettura dell'allungamento dà la forza.

Il metodo statico si fonda sulla condizione di equilibrio. Un corpo è in equilibrio, nel senso della traslazione, quando la risultante delle forze che agiscono su di esso è nulla: allora, per il primo principio, il corpo resta fermo o si muove di moto rettilineo uniforme. L'equilibrio permette di confrontare due forze come una bilancia confronta due pesi. Se la molla del dinamometro è ferma, la forza della mano da un lato e quella della maniglia dall'altro sono uguali in intensità.

La scelta del newton come unità rende i confronti universali. Un newton è la forza che imprime a un chilogrammo un'accelerazione di un metro al secondo quadrato, e questa definizione vale su qualunque pianeta. Un dinamometro tarato in newton misura le forze correttamente ovunque; uno tarato in chilogrammi sulla Terra, invece, sbaglia di qualche per cento su {{pianeta}}, dove una massa di un chilogrammo pesa circa {{g|2}} N invece dei 9,81 terrestri.

## Forze di contatto e forze di campo {#contatto}

Sulla cassa agiscono quattro forze, e conviene dividerle in due famiglie. Il peso è una forza di campo: il pianeta attrae la cassa anche senza toccarla, e la forza agisce su ogni sua parte, come se fosse applicata al centro di massa. Le altre tre sono forze di contatto: la forza del dinamometro, che agisce attraverso la maniglia; la spinta del pavimento perpendicolare alla superficie, la forza normale; e la forza del pavimento parallela alla superficie, l'attrito. Le forze di contatto agiscono soltanto dove la cassa tocca un altro corpo.

Le forze di campo conosciute sono poche: la gravità, che agisce su tutto ciò che ha massa, e le forze elettriche e magnetiche, che agiscono sulle cariche e sulle correnti. Le forze di contatto sono molte, ma alla scala degli atomi si riducono a forze elettriche fra gli atomi delle due superfici, che si respingono quando vengono premuti uno contro l'altro. La distinzione fra le due famiglie ha soprattutto un uso pratico: quando si disegna il diagramma di corpo libero di un oggetto, si mettono le forze di campo, quasi sempre il solo peso, e poi una o più forze di contatto per ogni corpo che lo tocca.

Su {{pianeta}} l'elenco delle forze di contatto comprende spesso anche la spinta dell'aria. L'atmosfera è così densa che un oggetto in moto, perfino lento, subisce una resistenza apprezzabile, e il vento, anche moderato, spinge con forza sulle pareti. Per la cassa ferma nel magazzino, però, l'aria agisce quasi allo stesso modo su tutte le facce, e il suo effetto si riduce a una piccola spinta verso l'alto, che il modulo trascura.

## Le reazioni dei vincoli {#vincoli}

Il pavimento è un vincolo: impedisce alla cassa di muoversi verso il basso, attraverso la superficie. Un vincolo esercita una forza, la reazione vincolare, che ha una proprietà particolare: il suo valore si adatta a ciò che serve per rispettare il vincolo. La forza normale vale esattamente quanto basta a impedire alla cassa di affondare nel pavimento, né di più né di meno.

Per questo la reazione di un vincolo si trova con le equazioni del moto, e mai a priori. Nel caso della cassa ferma su un pavimento orizzontale, tirata da una forza orizzontale, le forze verticali sono soltanto il peso e la normale; la cassa non accelera verso l'alto né verso il basso, quindi la normale è uguale al peso, circa {{pc|0}} N. Se Farida tirasse la maniglia verso l'alto, una parte del peso sarebbe sostenuta dalla sua forza, e la normale diminuirebbe; se spingesse la cassa verso il basso, la normale aumenterebbe. Lo stesso vale per i vincoli più comuni: una rotaia reagisce a ciò che spinge il carrello fuori dal binario, un cardine a ciò che stacca la porta, una fune tesa a ciò che allontana i suoi capi.

Il vincolo ideale reagisce soltanto nella direzione in cui impedisce il moto. Un pavimento perfettamente liscio eserciterebbe soltanto la forza normale, e la cassa scivolerebbe sotto qualunque spinta orizzontale. I pavimenti reali esercitano anche una forza parallela alla superficie, che si oppone allo scivolamento: l'attrito.

## L'attrito statico e la sua soglia {#statico}

Mentre Farida tira con 200 newton e la cassa resta ferma, la risultante delle forze orizzontali deve essere nulla, perché la cassa non accelera. Il pavimento, quindi, esercita sulla cassa una forza di attrito di 200 newton, opposta alla trazione. Con 400 newton l'attrito vale 400 newton, con 600 vale 600. L'attrito statico si comporta come una reazione vincolare: assume il valore necessario a impedire lo scivolamento.

Questa capacità di adattamento ha un limite. L'attrito statico può crescere soltanto fino a un valore massimo, proporzionale alla forza normale:

$$ f_s \le \mu_s\,N . $$

Il coefficiente $\mu_s$, il coefficiente di attrito statico, dipende dalle due superfici a contatto, dal loro stato e dalla loro pulizia. Per l'acciaio della cassa sul basalto asciutto del magazzino vale circa 0,55, e la soglia vale $0{,}55 \times {{pc|0}}$, circa {{th|0}} N. È il valore al quale la cassa si è staccata. Sotto la soglia la cassa resta in equilibrio; alla soglia l'equilibrio si rompe.

Un errore frequente è scrivere $f_s = \mu_s N$ in ogni situazione. La formula dà soltanto il valore massimo, quello che l'attrito raggiunge al momento del distacco; prima del distacco l'attrito vale quanto la forza che si oppone, e può essere molto più piccolo. Una cassa ferma su un pavimento orizzontale, senza nessuno che la spinga, subisce un attrito nullo.

## L'attrito dinamico {#dinamico}

Appena la cassa scivola, l'attrito cambia natura. Diventa attrito dinamico, e il suo valore smette di adattarsi: dipende soltanto dalla forza normale e da un secondo coefficiente,

$$ f_d = \mu_d\,N . $$

Per le stesse superfici, $\mu_d$ è di solito un poco più piccolo di $\mu_s$. Sul pavimento del magazzino vale circa 0,45, e l'attrito dinamico sulla cassa vale circa {{dy|0}} N. È la lettura del dinamometro mentre Farida tira a velocità costante: con la cassa in moto uniforme la risultante è di nuovo nulla, e la trazione eguaglia l'attrito dinamico.

La differenza fra i due valori, circa {{dd|0}} N, spiega lo scatto del distacco. Nell'istante in cui la cassa si stacca, Farida tira ancora con la forza della soglia, mentre l'attrito scende al valore dinamico: per un attimo la risultante è positiva, e la cassa accelera in avanti. Lo stesso meccanismo, ripetuto molte volte al secondo, produce il moto a scatti di un oggetto trascinato lentamente, il cigolio di una porta e la nota di un archetto sulla corda di un violino.

L'attrito dinamico, per molte coppie di superfici, varia poco con la velocità di scivolamento, ed è quasi indipendente dall'area di contatto apparente: una cassa appoggiata sul lato largo o sul lato stretto, con lo stesso peso, scivola con la stessa forza. Le due regole sono empiriche e approssimate, e altri moduli del pianeta ne esplorano i limiti.

## Tirare in obliquo {#obliquo}

Farida sa per esperienza che una cassa pesante si sposta meglio tirandola leggermente verso l'alto. Il secondo principio spiega perché. Se la forza della fune forma un angolo $\varphi$ sopra l'orizzontale, la sua componente verticale sostiene in parte la cassa e riduce la forza normale, quindi anche la soglia dell'attrito. La componente orizzontale, intanto, si riduce di poco. Imponendo che la componente orizzontale eguagli la soglia, si ottiene la forza minima per staccare la cassa,

$$ F = \frac{\mu_s\,m g}{\cos\varphi + \mu_s \sin\varphi} . $$

Il denominatore è massimo quando la tangente dell'angolo vale $\mu_s$, cioè per un angolo di circa {{phi|0}} gradi. A quell'angolo la forza minima scende a circa {{fo|0}} N, contro i circa {{th|0}} N della trazione orizzontale. Con una fune inclinata di 30 gradi la forza vale circa {{ft|0}} N, quasi la stessa.

L'effetto opposto riguarda chi spinge la cassa da dietro, con le braccia inclinate verso il basso. La componente verticale della spinta preme la cassa sul pavimento, e aumenta la soglia. Con una spinta inclinata di 30 gradi sotto l'orizzontale, la forza necessaria sale a circa {{fp|0}} N, molto più di quella necessaria tirando. Per un lavoro pesante, nel magazzino del porto, si tira.

## Il basalto bagnato {#bagnato}

Nella stagione delle tempeste, l'acqua salata portata dal vento entra nel magazzino e copre il pavimento di un velo sottile. L'acqua cambia il contatto fra le superfici, e il coefficiente di attrito dell'acciaio sul basalto bagnato scende a circa 0,3. La soglia scende di conseguenza, a circa {{ww|0}} N: la stessa cassa si stacca con una spinta molto minore, e, una volta in moto, si ferma con più difficoltà. Per i carrelli del porto è un vantaggio, per i piedi dei portuali un pericolo, e il regolamento del magazzino prescrive suole di gomma scolpita nei giorni di pioggia.

## Che cosa portare con sé {#portare}

Una forza si misura per confronto con una forza nota, in equilibrio, oppure attraverso l'accelerazione che produce. Le forze si dividono in forze di campo, come il peso, e forze di contatto, come la normale, l'attrito e la tensione. I vincoli esercitano reazioni che si adattano a ciò che serve per rispettarli, e il loro valore si ricava dalle equazioni del moto. L'attrito statico è una di queste reazioni, e cresce fino a una soglia, $\mu_s N$; oltre la soglia il corpo scivola e l'attrito diventa dinamico, con un valore fisso, $\mu_d N$, di solito minore.

Per approfondire la soglia e il cigolio dello scorrimento a scatti si può leggere il paragrafo del libro [«Attrito reale: modello, soglia e limiti»](unit:physics-07#s-2-10).

## Domande di controllo {#controllo}

::: esercizio La cassa a metà [base]
Farida tira la cassa da 150 kg con 500 N, orizzontalmente, e la cassa resta ferma. Quanto vale l'attrito? Quanto varrebbe se Farida tirasse con 800 N?
>>> soluzione
Con 500 N la cassa è in equilibrio e l'attrito statico vale 500 N. Con 800 N si supera la soglia di circa {{th|0}} N: la cassa scivola, e l'attrito diventa dinamico, circa {{dy|0}} N.
:::

::: esercizio Il coefficiente dal dinamometro [base]
Una cassetta di 20 kg, trascinata a velocità costante sul pavimento del magazzino, richiede una trazione orizzontale di 81 N. Quanto vale il coefficiente di attrito dinamico?
>>> soluzione
$\mu_d = 81/(20 \times {{g|2}}) \approx 0{,}45$, lo stesso valore della cassa di tubi, come deve essere per le stesse superfici.
:::

::: esercizio Il vincolo della mensola [medio]
Un libro di 2 kg è appoggiato su una mensola orizzontale, e una mano lo preme verso il basso con 10 N. Quanto vale la forza normale della mensola? Quanto vale se la mano, invece, lo tira verso l'alto con 10 N?
>>> soluzione
Nel primo caso $N = 2 \times {{g|2}} + 10 \approx 28{,}1$ N; nel secondo $N = 2 \times {{g|2}} - 10 \approx 8{,}1$ N. La reazione del vincolo si adatta alle altre forze.
:::
