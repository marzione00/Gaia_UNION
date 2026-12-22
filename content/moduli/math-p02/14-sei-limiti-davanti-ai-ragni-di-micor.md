---
id: m14
titolo: Sei limiti davanti ai ragni di Micor
sottotitolo: Davanti a disegni di canali scavati dai getti di gas di ogni primavera, sei punti in cui gli strumenti lineari si fermano; una soglia che nessuna retta descrive, un dato anomalo che sposta i minimi quadrati, un sistema quasi singolare che amplifica gli errori, una forma a stella che le componenti principali non vedono, decisioni intere e costi fissi, e intervalli troppo prudenti
tipo: limiti
livello: approfondisci
minuti: 35
luogo: raro:ragni
concetti: minimi quadrati e proiezione ortogonale; determinante come fattore di area; componenti principali; programmazione lineare e certificati; aritmetica degli intervalli e scelte robuste; mediana e media come scelte ottime
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafi «L'area spiega il determinante», «Tre misure, due parametri e una proiezione», «Le stesse direzioni in una nuvola di misure», «Una regione costruita con semipiani» e «Misure incerte e calcoli con intervalli»; le misure dei getti sono di fantasia
---
## Disegni sul suolo {#ragni}

Agli Aranei Micor si vedono cinque reti di solchi scuri, fino a 31 m di diametro, che partono ciascuna da un centro come i raggi di una ruota. Ogni primavera il ghiaccio di anidride carbonica che copre il terreno, trasparente come vetro, lascia passare la luce, che scalda il suolo da sotto; il gas che si forma alla base si accumula finché rompe la copertura ed esce con violenza, portando con sé polvere scura e incidendo i solchi. Su Marte, nelle regioni vicine al polo sud, le sonde hanno fotografato disegni molto simili. Brunella Zanardelli, che le studia insieme alle meteoriti, ha portato la classe della colonia {{colonia}} a vederle, e Romilda Ferracuti ne approfitta per una lezione sui limiti degli strumenti lineari.

## Primo limite: una soglia {#soglia}

Brunella ha registrato, per sette giorni di primavera, l'energia della stella arrivata al suolo e il numero di getti osservati. Nei primi quattro giorni, con poca luce, i getti sono stati zero; poi i getti sono comparsi, sempre più numerosi: 0, 0, 0, 0, 3, 6, 9 con energie crescenti da 1 a 7 nelle unità dello strumento. Fosca Benvenuti calcola la retta dei minimi quadrati e trova una pendenza di 1,5 e un'intercetta di circa $-3{,}4$.

La retta prevede circa $-1{,}9$ getti nel primo giorno: un numero negativo di getti, privo di significato. Gli scarti, poi, hanno una forma regolare: positivi agli estremi, negativi al centro. Romilda spiega che scarti con un andamento sistematico indicano un modello sbagliato, oltre che impreciso. Il fenomeno ha una soglia: sotto una certa energia lo strato di ghiaccio resiste, sopra si rompe, e da lì i getti crescono. Una retta non può descrivere una soglia. Servirebbe un modello a due tratti, zero e poi una retta, con la soglia fra le incognite.

## Secondo limite: un dato anomalo {#anomalo}

In uno dei giorni con molta luce lo strumento, coperto per metà dalla polvere di un getto, ha registrato un'energia molto più bassa di quella vera. Fosca prova a ripetere il calcolo con quel dato sbagliato e vede la retta inclinarsi in modo visibile. Il criterio dei quadrati pesa ogni scarto con il suo quadrato: uno scarto dieci volte più grande degli altri conta cento volte di più. Un solo dato anomalo può spostare la retta più di tutti gli altri dati insieme.

Romilda ricorda le meteoriti dell'avamposto e la sede degli attrezzi delle serre: la mediana resiste ai dati estremi perché rende minima la somma delle distanze invece di quella dei loro quadrati. Esistono criteri analoghi per le rette, che rendono minima la somma dei valori assoluti degli scarti, ma il calcolo non si riduce più a una proiezione e a un sistema lineare. La scelta del criterio ha un prezzo in entrambe le direzioni.

## Terzo limite: un sistema quasi singolare {#singolare}

Per localizzare il centro di una ragnatela, Lamberto Lucchesini ha prolungato due canali quasi paralleli, descritti dalle rette $x+y=2$ e $x+1{,}01y=2{,}01$. Il loro punto d'incontro è $(1;1)$. Un errore di un centimetro nella posizione di un canale cambia il secondo termine noto da 2,01 a 2,02, e il punto d'incontro salta a $(0;2)$: più di un metro di spostamento per un centimetro di errore.

Il determinante del sistema vale $1\cdot1{,}01-1\cdot1=0{,}01$. Il parallelogramma costruito sulle colonne è quasi piatto, le due rette quasi parallele, e invertire la matrice significa dividere per 0,01: gli errori dei dati si moltiplicano per circa cento. Romilda sottolinea che il calcolo è esatto e la risposta inutilizzabile. Un sistema quasi singolare si cura con dati migliori, perché più cifre nel calcolo lasciano intatto il problema: servono due canali che si incontrino con un angolo più ampio.

## Quarto limite: una stella {#stella}

Fosca vuole riassumere la forma di una ragnatela con le componenti principali. Prende punti lungo cinque canali di uguale lunghezza, che partono dal centro ogni 72°, e calcola la matrice $X^{T}X$. Trova due autovalori uguali: nessuna direzione è privilegiata, e ogni retta per il centro spiega esattamente la metà della dispersione. Le componenti principali dicono che la nuvola non ha una direzione di allungamento.

Eppure la forma è evidentissima: una stella a cinque punte. Romilda spiega che le componenti principali guardano soltanto le somme dei prodotti delle coordinate, cioè la forma dell'ellisse che approssima la nuvola; per cinque raggi uguali e regolarmente spaziati quell'ellisse è un cerchio. Una struttura non lineare, come una stella, un anello o una spirale, può restare invisibile agli strumenti lineari. Servono altri strumenti, per esempio le distanze dal centro e gli angoli.

## Quinto limite: interi e costi fissi {#interi}

Agenore Mancinelli, che usa la programmazione lineare per i turni della miniera, porta due difficoltà. Le uscite dei rover sono numeri interi, e l'ottimo di un problema lineare può avere coordinate frazionarie che, arrotondate, violano un vincolo; cercare il miglior punto intero è un problema diverso e in generale molto più difficile. Inoltre, accendere la fresa costa una quantità fissa, indipendente da quanto ghiaccio si estrae: il costo vale zero se la fresa resta spenta e salta a un valore positivo appena si accende. Un costo così non è lineare, e la regione delle scelte convenienti perde la convessità. Romilda conferma che i metodi lineari possono ancora servire, ma come parti di procedure più complesse.

## Sesto limite: intervalli troppo prudenti {#intervalli}

Lamberto ha sommato dieci misure di spessore del ghiaccio, ciascuna con un errore al più di 1 cm. L'aritmetica degli intervalli dà per la somma un errore al più di 10 cm, e il risultato è certo. Ma perché l'errore arrivi davvero a 10 cm, tutte e dieci le misure dovrebbero sbagliare nella stessa direzione e al massimo, una coincidenza rara se gli errori sono indipendenti. Con ipotesi probabilistiche sugli errori, l'errore tipico della somma crescerebbe come la radice di dieci, circa 3 cm.

Romilda precisa che gli intervalli garantiscono senza attribuire probabilità, e la garanzia ha un costo in prudenza. Quando si deve proteggere una decisione, come il cantiere sotto i seracchi, il caso peggiore è il criterio giusto; quando si vuole una stima realistica di molti errori indipendenti, serve la statistica, con ipotesi dichiarate sulla loro distribuzione.

## Che cosa resta {#bilancio}

Una retta non descrive una soglia, e gli scarti sistematici lo rivelano. I minimi quadrati sono sensibili ai dati anomali. Un sistema con determinante vicino a zero amplifica gli errori, e va migliorato con dati diversi. Le componenti principali vedono soltanto la parte lineare della forma di una nuvola. La programmazione lineare non tratta da sola le decisioni intere e i costi fissi. Gli intervalli garantiscono il caso peggiore, a volte con troppa prudenza. In ogni caso il limite si riconosce guardando i numeri: gli scarti, il determinante, gli autovalori uguali, l'ampiezza degli intervalli.

## Domande di controllo {#controllo}

::: esercizio Gli scarti della retta [avanzato]
Per i dati dei getti, con energie da 1 a 7 e getti 0, 0, 0, 0, 3, 6, 9, verifica che la retta $y=-\tfrac{24}{7}+1{,}5x$ dà scarti con somma zero e con l'andamento descritto.
>>> soluzione
Previsioni circa $-1{,}93$, $-0{,}43$, $1{,}07$, $2{,}57$, $4{,}07$, $5{,}57$, $7{,}07$. Scarti circa $1{,}93$, $0{,}43$, $-1{,}07$, $-2{,}57$, $-1{,}07$, $0{,}43$, $1{,}93$: somma zero, positivi agli estremi e negativi al centro.
:::

::: esercizio Il sistema quasi singolare [avanzato]
Risolvi $x+y=2$, $x+1{,}01y=b$ per $b=2{,}01$ e per $b=2{,}02$, e calcola di quanto si sposta la soluzione per ogni centesimo di variazione di $b$.
>>> soluzione
Sottraendo: $0{,}01y=b-2$, quindi $y=100\,(b-2)$ e $x=2-y$. Per $b=2{,}01$: $(1;1)$. Per $b=2{,}02$: $(0;2)$. Ogni centesimo sposta $y$ di 1 e $x$ di $-1$.
:::

::: esercizio Tre raggi uguali [avanzato]
Tre punti a distanza 1 dal centro, nelle direzioni 0°, 120° e 240°, sono $(1;0)$, $(-\tfrac12;\tfrac{\sqrt3}2)$ e $(-\tfrac12;-\tfrac{\sqrt3}2)$. Calcola $X^{T}X$ e spiega perché le componenti principali non indicano una direzione.
>>> soluzione
$\sum x^2=1+\tfrac14+\tfrac14=\tfrac32$, $\sum y^2=\tfrac34+\tfrac34=\tfrac32$, $\sum xy=0-\tfrac{\sqrt3}4+\tfrac{\sqrt3}4=0$. La matrice è $\tfrac32$ volte l'identità: ogni direzione è un autovettore con lo stesso autovalore.
:::
