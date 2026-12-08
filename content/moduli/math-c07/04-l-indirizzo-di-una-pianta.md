---
id: m04
titolo: L'indirizzo di una pianta
sottotitolo: Nelle serre a membrana ogni pianta ha un indirizzo fatto di una fila e di un posto; l'immagine spiega che cosa sono le coordinate cartesiane, perché l'ordine dei numeri conta e perché spostare l'origine cambia gli indirizzi senza cambiare le distanze, e mostra dove smette di funzionare
tipo: analogia
livello: base
minuti: 25
luogo: sito:serre
concetti: coordinate cartesiane; distanza fra due punti; punto medio; luogo geometrico
fonti: Matematica di base, dispensa del corso, capitolo «Geometria analitica», paragrafi «Coordinate, distanze e punti medi» ed «Equazioni di luoghi e appartenenza»
c-fl: flux
---
## Le file delle serre {#file}

Nelle Domus vitreae Orara otto coltivatori producono cibo per {{colonia}}. La stella, una nana gialla, dà a questa distanza un flusso di energia pari a {{fl|2}} volte quello che la Terra riceve dal Sole, e lampade a luce rossa e blu integrano quella che manca. Le serre sono grandi membrane tese su un'intelaiatura leggera, e dentro le piante crescono in file ordinate.

Isotta Vannucci, la coltivatrice responsabile, tiene un registro in cui ogni pianta ha un indirizzo: il numero della fila, contato dall'ingresso, e il numero del posto lungo la fila, contato dal corridoio di sinistra. Il pomodoro che le dà più problemi è in fila 7, posto 12. Ludmilla Ghislieri porta qui la classe per spiegare le coordinate, e Fulvio Gherardesca osserva che il registro di Isotta è già un piano cartesiano.

## Due numeri, un posto {#coppia}

Un indirizzo come «fila 7, posto 12» funziona perché due numeri bastano a individuare un punto su una superficie: uno dice quanto ci si allontana dall'ingresso, l'altro quanto ci si sposta di lato. Nel piano cartesiano succede lo stesso: l'origine è l'angolo da cui si parte, l'asse $x$ è la direzione dei posti, l'asse $y$ quella delle file, e il punto è la coppia $(12,7)$.

L'ordine dei numeri conta. «Fila 7, posto 12» e «fila 12, posto 7» sono due piante diverse, e Isotta ha imparato a sue spese che scambiarli manda l'acqua alla pianta sbagliata. Nel piano cartesiano $(12,7)$ e $(7,12)$ sono punti diversi, simmetrici rispetto alla bisettrice del primo quadrante. Per questo si parla di coppia ordinata.

## Spostare l'origine {#origine}

Durante l'ampliamento della serra, Isotta ha dovuto aggiungere tre file prima dell'ingresso vecchio. Tutti gli indirizzi sono cambiati: la fila 7 è diventata la fila 10. Le piante, però, sono rimaste al loro posto, e la distanza fra due piante è rimasta la stessa. Spostare l'origine cambia le coordinate di ogni punto della stessa quantità, e lascia invariate le differenze fra le coordinate, quindi le distanze. In geometria analitica questo si chiama traslazione degli assi, e la dispensa del corso la usa per portare il centro di una circonferenza o di un'ellisse nell'origine, dove l'equazione è più semplice.

La scelta dell'origine è una convenzione, come la scelta dell'ingresso da cui contare le file. Un buon cartografo la sceglie dove rende i calcoli più semplici, e la scrive sulla mappa perché chi legge sappia da dove partono i numeri.

## La distanza fra due piante {#distanza}

Isotta deve stendere un tubo di irrigazione dalla pianta in fila 7, posto 12, a quella in fila 3, posto 9. I posti distano 50 centimetri l'uno dall'altro e le file 50 centimetri. Lo spostamento è di 3 posti e 4 file, cioè 1,5 metri e 2 metri; il tubo, steso in linea retta sopra le piante, è lungo $\sqrt{1{,}5^2+2^2}=2{,}5$ metri, per il teorema di Pitagora. Camminando lungo i corridoi, che seguono le file e i posti, Isotta percorre invece $1{,}5+2=3{,}5$ metri.

Le due distanze rispondono a domande diverse: quanto tubo serve, quanta strada si fa. La geometria analitica usa di solito la prima, la distanza in linea retta, perché resta la stessa comunque si orientino gli assi: se la serra fosse costruita in diagonale, il tubo sarebbe ancora lungo 2,5 metri, mentre la strada lungo i corridoi cambierebbe.

Anche il punto medio ha un significato pratico. Isotta vuole mettere un sensore di umidità a metà fra le due piante: la media dei posti, 10,5, e la media delle file, 5, danno l'indirizzo del sensore, anche se cade fra due piante.

## Una terza coordinata {#spazio}

Nelle serre di Isotta alcune piantine stanno su mensole a diverse altezze, e il registro ha una terza colonna: l'altezza della mensola. Ludmilla fa notare che servono tre numeri per un indirizzo nello spazio, e che l'ordine conta ancora: posto, fila, altezza. Anche la distanza si estende. Fra la piantina in $(2;3;0{,}5)$ e quella in $(8;11;2)$, in metri, lo spostamento sul pavimento ha componenti 6 e 8, e la distanza misurata sul pavimento è $\sqrt{36+64}=10$ metri. Questo segmento e il dislivello di 1,5 metri sono i cateti di un secondo triangolo rettangolo, verticale, e il teorema di Pitagora, applicato una seconda volta, dà

$$d=\sqrt{6^2+8^2+1{,}5^2}=\sqrt{102{,}25}\approx10{,}11\ \text{metri}.$$

La formula nello spazio ha la stessa struttura di quella nel piano, con un quadrato in più sotto la radice. Fulvio osserva che il dislivello conta poco quando è piccolo rispetto agli spostamenti orizzontali, qui undici centimetri su dieci metri, e molto quando le due piantine stanno una sopra l'altra.

## Dove l'indirizzo non basta {#limiti}

Ludmilla chiede alla classe di cercare i limiti dell'analogia. Il primo è che gli indirizzi delle piante sono numeri interi, mentre le coordinate cartesiane sono numeri reali: il sensore al posto 10,5 manca dal registro di Isotta e ha comunque coordinate perfettamente definite nel piano. Il piano cartesiano è continuo, la serra è fatta di posti.

Il secondo limite riguarda i numeri negativi. Nella serra non esistono file prima dell'ingresso, mentre nel piano cartesiano le coordinate negative indicano i punti dall'altra parte degli assi. Dopo l'ampliamento, Isotta avrebbe potuto numerare le file nuove con $-1$, $-2$ e $-3$, invece di cambiare tutti gli indirizzi. Ha preferito evitarlo, temendo che i colleghi si confondessero, mentre nel piano cartesiano le coordinate negative sono la norma.

Il terzo limite è che un indirizzo individua una pianta e non dice nulla delle relazioni fra le piante. La geometria analitica va oltre: con le coordinate descrive intere figure. La frase «tutte le piante a due metri dal sensore» diventa un'equazione, quella di una circonferenza, e la frase «tutte le piante sulla diagonale della serra» diventa l'equazione di una retta. Il registro di Isotta elenca punti; la geometria analitica scrive le regole che i punti rispettano.

## Che cosa resta {#bilancio}

Le coordinate cartesiane sono indirizzi: una coppia ordinata di numeri individua un punto, e l'ordine dei numeri conta. Spostare l'origine cambia gli indirizzi e lascia invariate le distanze. La distanza in linea retta si calcola con il teorema di Pitagora, e il punto medio con la media delle coordinate. L'analogia si ferma dove il piano diventa continuo, dove compaiono i numeri negativi e dove le equazioni descrivono figure intere invece di singoli punti. Isotta, alla fine della lezione, scrive sul registro le coordinate del sensore con una virgola: posto 10,5, fila 5.

## Domande di controllo {#controllo}

::: esercizio Un indirizzo scambiato [base]
Una pianta sta in fila 4, posto 9. Scrivi le sue coordinate con l'asse $x$ lungo i posti e l'asse $y$ lungo le file. Quale pianta riceverebbe l'acqua se qualcuno scambiasse i due numeri?
>>> soluzione
Le coordinate sono $(9,4)$. Scambiando i numeri si ottiene $(4,9)$, cioè la pianta in fila 9, posto 4: una pianta diversa, nella metà opposta della serra.
:::

::: esercizio Le file aggiunte [base]
Se si aggiungono cinque file prima dell'ingresso e si rinumera tutto, come cambiano le coordinate delle piante $(3,6)$ e $(8,2)$? Cambia la loro distanza?
>>> soluzione
Le file aumentano di 5: le piante diventano $(3,11)$ e $(8,7)$. Le differenze delle coordinate restano 5 e $-4$, quindi la distanza resta $\sqrt{25+16}=\sqrt{41}$ unità.
:::

::: esercizio Tubo e corridoio [base]
Fra due piante ci sono 6 posti e 8 file di differenza, con posti e file distanti mezzo metro. Quanto tubo serve in linea retta e quanta strada si fa lungo i corridoi?
>>> soluzione
Gli spostamenti sono 3 metri e 4 metri. Il tubo è lungo $\sqrt{9+16}=5$ metri, la strada lungo i corridoi $3+4=7$ metri.
:::
