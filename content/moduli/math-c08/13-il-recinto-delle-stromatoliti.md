---
id: m13
titolo: Il recinto delle stromatoliti
sottotitolo: Un recinto di 120 metri deve proteggere le cupole di microrganismi lungo una riva, con la riva come quarto lato; l'area è una funzione di secondo grado del lato, il massimo si trova completando il quadrato, i vincoli restringono il dominio fino a escludere il vertice, e un recinto curvo offre un'alternativa con un costo diverso
tipo: caso
livello: approfondisci
minuti: 40
luogo: raro:stromatoliti
concetti: ottimizzazione con vincoli; massimi e minimi; crescita e decrescenza; funzione, dominio e codominio; funzioni a gradini
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Massimi e minimi: punti e valori», «Area del rettangolo a perimetro fissato» e «Funzioni definite a tratti»; le misure del sito e i prezzi sono di fantasia
---
## Le cupole della riva {#cupole}

Le Crustae Ulza sono trentatré cupole stratificate, alte fino a 2,1 metri, lungo la riva e in parte sommerse. Le costruiscono tappeti di microrganismi che crescono verso la luce, intrappolano granuli di sedimento e fanno precipitare carbonato, uno strato sottile dopo l'altro. Negli ultimi mesi alcuni animali pascolatori hanno cominciato a salire sulle cupole emerse, e Ruggero Tassinari ha chiesto al consiglio di {{colonia}} di recintare la zona.

Il magazzino della colonia ha 120 metri di pannelli per recinzione, in moduli da 5 metri. La riva farà da quarto lato: gli animali arrivano dalla terraferma, e verso l'acqua la recinzione è inutile. Il consiglio affida il progetto a Ruggero, e Benedetta Marangoni segue il lavoro con la classe.

## Il modello {#modello}

Il recinto più semplice è un rettangolo con un lato lungo la riva. Chiamiamo $x$ la lunghezza dei due lati perpendicolari alla riva; il lato parallelo, l'unico altro lato da recintare, misura $120-2x$. L'area racchiusa è
$$A(x)=x\,(120-2x)=120x-2x^2.$$
I lati devono essere positivi, quindi $0<x<60$: questo è il dominio geometrico della funzione.

Tobia Ranuzzi completa il quadrato:
$$A(x)=-2\,(x^2-60x)=-2\,\big((x-30)^2-900\big)=1800-2\,(x-30)^2.$$
Il quadrato è maggiore o uguale a zero, quindi $A(x)\le1800$, con l'uguaglianza soltanto per $x=30$. Senza altri vincoli, il recinto migliore misura 30 metri verso terra e 60 lungo la riva, e racchiude 1800 metri quadrati. Il lato lungo la riva è il doppio degli altri due: il risultato coincide con metà del quadrato che si otterrebbe raddoppiando la figura rispetto alla riva.

## I vincoli {#vincoli}

Ruggero aggiunge due condizioni ricavate dalla mappa del sito. Le cupole emerse si distribuiscono lungo 70 metri di riva, e il lato parallelo deve coprirle tutte: $120-2x\ge70$, cioè $x\le25$. Le cupole più interne stanno a 18 metri dall'acqua, e Ruggero vuole due metri di margine: $x\ge20$. Il dominio del problema si restringe a $[20;25]$.

Il vertice della parabola, $x=30$, è fuori dal dominio. Benedetta chiede dove stia allora il massimo. La funzione $A$ cresce su $(0;30]$, perché lì la parabola sale verso il vertice: per $0<x_1<x_2\le30$ risulta $(x_1-30)^2>(x_2-30)^2$, e quindi $A(x_1)<A(x_2)$. Sull'intervallo $[20;25]$, tutto a sinistra del vertice, la funzione è quindi crescente, e il massimo si raggiunge nell'estremo destro, $x=25$:
$$A(25)=25\cdot70=1750\ \text{metri quadrati}.$$
Il minimo, sempre nel dominio, sta nell'estremo sinistro: $A(20)=20\cdot80=1600$. Tobia osserva che il vincolo sulla riva costa 50 metri quadrati rispetto al massimo libero, meno del 3%.

Il caso insegna una regola generale. Il massimo di una parabola rivolta verso il basso su un intervallo chiuso si trova nel vertice, se il vertice cade nell'intervallo, oppure in uno degli estremi. Cercare soltanto il vertice porterebbe a un recinto di 60 metri lungo la riva, che lascerebbe fuori dieci metri di cupole.

## Un recinto curvo {#curvo}

Una studentessa propone un recinto a semicerchio, con il diametro lungo la riva. La lunghezza della recinzione è metà circonferenza, $\pi r=120$, quindi $r\approx38{,}2$ metri, e l'area è $\tfrac12\pi r^2\approx2292$ metri quadrati, più di 1750. Il diametro, circa 76,4 metri, copre i 70 metri di cupole, e la profondità, 38,2 metri, supera i 20 richiesti. Fra le figure con un lato appoggiato a una retta e un contorno di lunghezza fissata, il semicerchio è quella di area massima, e il calcolo lo conferma su questo caso.

Il problema è la costruzione. I pannelli del magazzino sono rettilinei e lunghi 5 metri; un semicerchio di 120 metri si approssima con 24 pannelli disposti a poligono, che racchiudono poco meno del semicerchio vero, circa 2290 metri quadrati, ancora molto più del rettangolo. Servono però 23 giunti angolati su misura, che la colonia deve fabbricare. Ginevra Salimbeni stima il costo di ogni giunto in 4 crediti, contro 1 credito per un giunto diritto, e il rettangolo ne richiede soltanto due angolati, agli spigoli.

Il costo dei pannelli è una funzione a gradini della lunghezza da recintare, perché si comprano moduli interi da 5 metri: per 112 metri servono comunque 23 pannelli, come per 115. I 120 metri del magazzino coincidono con 24 moduli esatti, e in entrambi i progetti nessun pannello va tagliato.

## Una riva poco diritta {#riva}

Il modello tratta la riva come una retta. Ruggero misura la linea dell'acqua lungo i 70 metri del recinto e trova che si discosta dalla retta al massimo di un metro e mezzo, verso terra o verso il lago. Benedetta chiede alla classe di stimare l'effetto sull'area. La striscia compresa fra la riva vera e la retta ha larghezza al più 1,5 metri e lunghezza 70, quindi la sua area è al più $1{,}5\cdot70=105$ metri quadrati. L'area vera del recinto sta fra $1750-105$ e $1750+105$ metri quadrati, cioè entro il 6% del valore calcolato.

Tobia osserva che l'incertezza non cambia la scelta, perché resta molto più piccola della differenza fra il rettangolo e il semicerchio. Una stima con un margine, ricavata da una misura semplice, basta a decidere se il modello è abbastanza preciso per il suo scopo.

## La decisione {#decisione}

Il consiglio confronta le due proposte. Il rettangolo di 25 per 70 metri racchiude 1750 metri quadrati, rispetta i vincoli, usa pannelli e giunti già disponibili e si monta in un giorno. Il poligono semicircolare racchiude circa il 30% in più, e richiede tre settimane per fabbricare i giunti. Ruggero spiega che l'area in più conta poco, perché tutte le cupole emerse stanno già dentro il rettangolo, mentre la fretta conta molto, perché i pascolatori tornano ogni notte. Il consiglio sceglie il rettangolo subito, e rinvia il semicerchio all'anno successivo, se le cupole sommerse dovessero emergere.

## Che cosa resta {#bilancio}

Un problema di ottimizzazione con un vincolo diventa una funzione di una sola variabile, con un dominio geometrico. Completando il quadrato si trovano il valore massimo e il punto in cui si raggiunge, se il punto sta nel dominio; quando i vincoli lo escludono, la monotonia sull'intervallo ammesso porta il massimo in un estremo. Una stima con un margine dice se le imprecisioni del modello contano per la decisione. La figura migliore in assoluto può costare più di quella migliore fra le costruibili, e la scelta finale pesa l'area, il costo e il tempo. Il giorno dopo la riunione, i pannelli del rettangolo sono già piantati lungo la riva.

## Domande di controllo {#controllo}

::: esercizio Senza la riva [avanzato]
Con gli stessi 120 metri, quale rettangolo chiuso su quattro lati racchiude l'area massima? Confrontala con quella del recinto appoggiato alla riva senza vincoli.
>>> soluzione
Con lati $x$ e $60-x$, $A(x)=900-(x-30)^2$: il quadrato di lato 30 racchiude 900 metri quadrati, metà dei 1800 del recinto appoggiato alla riva.
:::

::: esercizio Un vincolo più stretto [avanzato]
Se le cupole emerse occupassero 90 metri di riva, quale sarebbe il nuovo dominio, e quale area massima?
>>> soluzione
$120-2x\ge90$ dà $x\le15$, in conflitto con $x\ge20$: il dominio è vuoto, e nessun rettangolo con 120 metri soddisfa entrambi i vincoli. Servono altri pannelli, oppure un margine verso terra più piccolo.
:::

::: esercizio Il costo dei giunti [avanzato]
Con i prezzi di Ginevra, quanto costano i giunti dei due progetti, contando 25 giunti per 24 pannelli in fila aperta?
>>> soluzione
Rettangolo: 2 giunti angolati a 4 crediti e 23 diritti a 1, cioè 31 crediti. Poligono: 23 angolati a 4 e 2 diritti alle estremità, cioè 94 crediti, circa il triplo.
:::
