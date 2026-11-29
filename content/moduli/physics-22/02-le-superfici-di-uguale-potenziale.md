---
id: m02
titolo: Le superfici di uguale potenziale
sottotitolo: Capitolo di campo alla stazione meteorologica, dove il tecnico della protezione dalle scariche controlla il parafulmine sull'antenna prima della stagione delle tempeste, sulle superfici equipotenziali, sul campo come gradiente del potenziale, sui conduttori in equilibrio e sul potere delle punte
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:stazione
concetti: superfici equipotenziali; campo come gradiente del potenziale; conduttori in equilibrio e potere delle punte; potenziale e differenza di potenziale; potenziale di cariche puntiformi
fonti: Libro della galassia, capitolo «Potenziale ed energia elettrica», paragrafi «Dal potenziale al campo» e «Potenziale, conduttori, capacità e dielettrici»
c-bp: pBar*293/T
---
## La stazione sul bordo dell'altopiano {#stazione}

La stazione meteorologica Paca sta sul bordo dell'altopiano, dove il basalto precipita verso una pianura di dune. È un blocco a tenuta piccolo come una cabina, con un'antenna d'acciaio alta venti metri sulla cui cima ruotano gli anemometri. Sopra gli anemometri si alza un'asta più sottile, terminata da una punta di rame: il parafulmine. Prima di ogni stagione delle tempeste Rodrigo Albornoz, il tecnico che protegge la colonia dalle scariche, ne controlla i collegamenti, e questa volta porta con sé Elisa Lombardi.

Mentre il rover sale lungo la pista, Rodrigo tira fuori una carta topografica dell'altopiano, fitta di linee marroni. Le chiama curve di livello: ciascuna unisce i punti che stanno alla stessa quota. Dove le curve si addensano il pendio è ripido, dove si diradano il terreno è quasi piano. Rodrigo sostiene che con la stessa carta si può capire quasi tutto del campo elettrico intorno all'antenna.

## Superfici di uguale potenziale {#equipotenziali}

Nello spazio intorno a un insieme di cariche ogni punto ha il suo potenziale. I punti che hanno lo stesso potenziale formano una superficie, detta superficie equipotenziale, l'equivalente tridimensionale di una curva di livello. Intorno a una carica puntiforme il potenziale $kQ/r$ dipende soltanto dalla distanza, e le superfici equipotenziali sono sfere concentriche. Fra due piastre piane e parallele, dove il campo è uniforme, sono piani paralleli alle piastre.

Spostare una carica lungo una superficie equipotenziale richiede un lavoro nullo: la sua energia potenziale resta la stessa, e il campo non compie lavoro. Ne discende la proprietà più utile delle superfici equipotenziali. Il campo elettrico, in ogni punto, è perpendicolare alla superficie equipotenziale che passa per quel punto. Se avesse una componente lungo la superficie, uno spostamento in quella direzione richiederebbe lavoro, contro l'ipotesi.

Sulla carta di Rodrigo le linee di massima pendenza, quelle che seguirebbe l'acqua scendendo, tagliano ad angolo retto le curve di livello. Le linee di campo fanno lo stesso con le superfici equipotenziali.

## Il campo come pendenza {#gradiente}

Il potenziale si ottiene dal campo sommando lavori lungo un percorso. Il cammino inverso, dal potenziale al campo, richiede una derivata. In una dimensione

$$E_x = -\frac{\mathrm{d}V}{\mathrm{d}x},$$

cioè il campo è la pendenza del potenziale cambiata di segno. Nello spazio, dove il potenziale dipende da tre coordinate, la pendenza diventa il [gradiente](unit:physics-22#g-gradiente), il vettore che punta nella direzione in cui il potenziale cresce più rapidamente e ha per modulo quel tasso di crescita:

$$\vec E = -\nabla V = -\left(\frac{\partial V}{\partial x}, \frac{\partial V}{\partial y}, \frac{\partial V}{\partial z}\right).$$

Il segno meno dice che il campo punta verso i potenziali che diminuiscono. Il modulo del campo è tanto maggiore quanto più le superfici equipotenziali sono fitte. Se due superfici che differiscono di 100 V distano due centimetri, il campo fra di esse vale circa $100/0{,}02 = 5000$ V/m; se distano due millimetri, dieci volte di più.

Per una carica puntiforme si può disegnare una famiglia di sfere a passi uguali di potenziale. Poiché il potenziale cala come $1/r$, le sfere si diradano allontanandosi dalla carica: se i potenziali stanno come $3:2:1$, i raggi stanno come $1 : 1{,}5 : 3$. Lo spazio crescente fra una sfera e l'altra è il segno visibile di un campo che si indebolisce.

## L'aria fra il suolo e il cielo {#atmosfera}

Anche quando il cielo è sereno l'atmosfera di un pianeta abitato da tempeste porta un campo elettrico. Sulla Terra, al livello del suolo e con il bel tempo, il campo vale in media un centinaio di volt al metro e punta verso il basso; l'alta atmosfera, conduttrice, sta a qualche centinaio di migliaia di volt rispetto al suolo, e le tempeste di tutto il pianeta mantengono quella differenza. Sopra un terreno piano le superfici equipotenziali sono orizzontali, come i piani di una pila di fogli.

Elisa fa un conto semplice: se a ogni metro di quota il potenziale cresce di un centinaio di volt, fra i suoi piedi e la sua testa ci dovrebbero essere quasi duecento volt. Rodrigo le risponde che quella tensione nessuno la sente, e il motivo è il comportamento dei conduttori.

## I conduttori in equilibrio {#conduttori}

In un conduttore le cariche libere si muovono finché sentono un campo. Quando si fermano, il conduttore è in equilibrio elettrostatico, e da questo fatto discendono alcune conseguenze precise.

All'interno del materiale il campo è nullo, altrimenti le cariche continuerebbero a muoversi. Tutto il conduttore, quindi, sta allo stesso potenziale, e la sua superficie è una superficie equipotenziale. Il campo appena fuori dalla superficie le è perpendicolare. L'eventuale carica netta si dispone sulla superficie esterna, come mostra la legge di Gauss applicata a una superficie chiusa tutta interna al materiale.

Il corpo di Elisa, umido e salato all'interno, è un discreto conduttore collegato al suolo dalle suole dello scafandro, che il regolamento vuole conduttive. Il suo corpo è quindi una superficie equipotenziale alla stessa tensione del terreno: le superfici equipotenziali dell'aria si piegano per avvolgerla, come l'acqua di un torrente si apre attorno a un sasso, e si stringono sopra la sua testa. Fra i piedi e la testa non c'è alcuna tensione, e il campo si concentra sopra di lei.

## Il potere delle punte {#punte}

Rodrigo prende due sfere metalliche di raggio diverso, una di un centimetro e una di dieci, collegate da un filo. Il filo le rende un solo conduttore, e quindi le porta allo stesso potenziale $V$. Per ciascuna sfera, lontana dall'altra, vale $V = kQ/r$, e quindi

$$\frac{Q_1}{r_1} = \frac{Q_2}{r_2}.$$

La sfera grande porta dieci volte la carica della piccola, ma su una superficie cento volte maggiore: la densità di carica sulla piccola è dieci volte più alta. Il campo sulla superficie di una sfera vale $kQ/r^2 = V/r$, e risulta dieci volte più intenso sulla sfera piccola. Con le due sfere a 30 kV, il campo sulla grande vale $3 \times 10^5$ V/m, quello sulla piccola $3 \times 10^6$ V/m.

Un conduttore di forma qualunque si comporta allo stesso modo. Dove la superficie è piatta il campo è debole, dove è curva e appuntita il campo si concentra. È il potere delle punte. Quando il campo vicino a una punta supera il valore che l'aria sopporta, l'aria intorno alla punta si ionizza e si illumina di una luce violacea, l'effetto corona, e la punta perde carica. I marinai chiamavano fuochi di Sant'Elmo i bagliori che comparivano in cima agli alberi delle navi durante i temporali.

## Il parafulmine {#parafulmine}

Benjamin Franklin propose a metà del Settecento di proteggere gli edifici con aste metalliche appuntite collegate al suolo. La punta, in un campo intenso, concentra il campo e diventa il punto da cui partono più facilmente le scariche verso l'alto, in modo che il fulmine trovi un percorso preferenziale e scenda a terra lungo il conduttore invece che attraverso il tetto. L'idea di Franklin che le punte potessero scaricare lentamente le nuvole e impedire i fulmini si è rivelata sbagliata: la carica di una nube temporalesca è troppo grande. Il parafulmine funziona perché offre un percorso sicuro, e la qualità del collegamento a terra conta quanto la punta.

Rodrigo controlla con uno strumento la resistenza del collegamento fra l'asta e i picchetti piantati nel basalto, e misura la continuità delle trecce di rame che scendono lungo l'antenna. Ogni giunto ossidato è un punto dove, al passaggio di una corrente di decine di migliaia di ampere, si concentrerebbe calore.

## Le punte nell'aria densa {#aria-densa}

Sul pianeta le punte si comportano in un modo particolare. Il campo a cui un gas comincia a condurre dipende dalla sua densità: nell'aria più densa le molecole sono più vicine, un elettrone libero percorre un tratto più breve fra un urto e l'altro e raccoglie meno energia dal campo. Serve allora un campo più intenso per strappare elettroni alle molecole. L'aria del pianeta, a {{pBar|1}} bar e {{Tc|0}} gradi, ha la stessa densità che avrebbe l'aria terrestre compressa a circa {{bp|1}} bar a temperatura ambiente, e la soglia della corona si alza di conseguenza. Le punte dell'antenna cominciano a emettere più tardi, con campi più intensi, e il collegamento a terra deve reggere scariche di potenza maggiore.

## Riassunto {#riassunto}

Le superfici equipotenziali uniscono i punti allo stesso potenziale; il campo è perpendicolare a esse e punta verso i potenziali minori. Il campo è il gradiente del potenziale cambiato di segno, e il suo modulo è grande dove le superfici sono fitte. Un conduttore in equilibrio ha campo nullo all'interno, è tutto allo stesso potenziale e porta la carica netta sulla superficie. Due parti di un conduttore allo stesso potenziale hanno densità di carica e campo superficiale maggiori dove il raggio di curvatura è minore: è il potere delle punte, che spiega l'effetto corona e il funzionamento del parafulmine.

## Domande di controllo {#controllo}

::: esercizio Due superfici vicine [base]
Due superfici equipotenziali piane, a 250 V e 200 V, distano 1,0 cm. Quanto vale il campo e da che parte punta?
>>> soluzione
$E = 50/0{,}010 = 5{,}0 \times 10^3$ V/m, perpendicolare alle superfici e diretto dalla superficie a 250 V verso quella a 200 V.
:::

::: esercizio Il lavoro lungo una superficie [base]
Quanto lavoro compie il campo su una carica di 3 µC che si sposta di 2 m lungo una superficie equipotenziale?
>>> soluzione
Nessuno: il potenziale resta lo stesso, e il lavoro $q\,\Delta V$ è nullo.
:::

::: esercizio La sfera piccola [medio]
Due sfere di raggio 2,0 cm e 8,0 cm, molto lontane fra loro, sono collegate da un filo e portano in tutto 50 nC. Come si divide la carica e su quale sfera il campo superficiale è più intenso?
>>> soluzione
Allo stesso potenziale $Q \propto r$: 10 nC sulla piccola e 40 nC sulla grande. Il campo superficiale $V/r$ è quattro volte più intenso sulla sfera piccola.
:::

::: esercizio Il campo dentro lo scafo [medio]
Un rover d'acciaio è fermo sotto una nube temporalesca. Quanto vale il campo elettrostatico dentro la lamiera della scocca, e perché?
>>> soluzione
È nullo: la lamiera è un conduttore in equilibrio, le sue cariche libere si dispongono in superficie in modo da annullare il campo all'interno del metallo.
:::
