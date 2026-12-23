---
id: m13
titolo: Le celle di carico del ponte
sottotitolo: Le letture di due celle di carico sotto gli appoggi del vecchio ponte del nastro trasportatore, in una miniera abbandonata, mentre un carrello di prova lo attraversa, lette per ricavare il peso del ponte e quello del carrello e per scoprire una deriva causata dal sole
tipo: dati
livello: applica
minuti: 40
luogo: sito:miniera-abbandonata
concetti: reazioni vincolari; travi e mensole; condizioni di equilibrio del corpo rigido; scelta del polo; baricentro; momento di una forza
fonti: Libro della galassia, capitolo «Momenti, leve ed equilibrio», paragrafo «Le condizioni di equilibrio del corpo rigido»; le misure sono di fantasia, costruite per l'esercizio
c-mc: 3790/g
c-mb: 4600/g
c-ws: 8.40*1000/g
---
## Il ponte del nastro {#ponte}

La miniera abbandonata a nord di {{colonia}} fu chiusa quando la vena si esaurì, ma il suo ponte del nastro trasportatore, una trave d'acciaio lunga otto metri che scavalca un fosso, potrebbe servire alla nuova cava di basalto. Prima di riutilizzarlo, Marta Kovač vuole verificarne le condizioni. Fa installare sotto i due appoggi, A e B, due celle di carico, sensori che misurano la forza verticale che ciascun appoggio riceve, e fa spingere lungo il ponte un carrello di prova, carico di sacchi di sabbia, con una massa dichiarata di circa 500 kg. Le letture sono registrate ogni volta che il carrello si ferma su una delle tacche segnate ogni metro. Kofi Asante riceve la tabella da analizzare.

## La tabella {#tabella}

| posizione del carrello da A (m) | cella A (kN) | cella B (kN) | somma (kN) |
|---:|---:|---:|---:|
| 0 | 6,10 | 2,30 | 8,40 |
| 1 | 5,64 | 2,77 | 8,41 |
| 2 | 5,17 | 3,24 | 8,41 |
| 3 | 4,68 | 3,72 | 8,40 |
| 4 | 4,21 | 4,20 | 8,41 |
| 5 | 3,73 | 4,67 | 8,40 |
| 6 | 3,35 | 5,41 | 8,76 |
| 7 | 2,87 | 5,88 | 8,75 |
| 8 | 2,39 | 6,36 | 8,75 |

## Come funziona una cella di carico {#cella}

Una cella di carico è un blocco di acciaio o di alluminio sagomato in modo da deformarsi di poco, in modo elastico e prevedibile, sotto la forza da misurare. Sulla sua superficie sono incollati estensimetri, sottili griglie di filo metallico la cui resistenza elettrica cambia quando vengono allungate o accorciate insieme al metallo. Quattro estensimetri collegati in un circuito a ponte trasformano la deformazione, di pochi millesimi di millimetro, in una piccola tensione elettrica proporzionale alla forza. La cella misura dunque una forza, e la sua taratura va fatta con masse campione sul posto, perché le stesse masse pesano diversamente su pianeti diversi. Il metallo della cella e la resistenza degli estensimetri cambiano un poco con la temperatura; i costruttori compensano l'effetto, ma la compensazione vale entro un intervallo di temperature, e il fosso al sole lo supera.

## Il controllo della somma {#somma}

La prima cosa che Kofi controlla è la somma delle due letture. Per l'equilibrio verticale, le due reazioni devono sostenere insieme il peso del ponte e quello del carrello, qualunque sia la posizione del carrello. La somma dovrebbe dunque essere costante. Nelle prime sei righe lo è, entro un centesimo di kilonewton, a 8,40 kN. Nelle ultime tre è più alta di circa 0,35 kN, il quattro per cento, e resta costante anche lei. Qualcosa è cambiato fra la sesta e la settima misura.

Kofi controlla l'orario delle registrazioni: le prime sei letture sono state prese al mattino, le ultime tre dopo una pausa di un'ora, con il sole ormai alto sul fosso. Le celle di carico misurano la deformazione di un elemento metallico, e la loro lettura dipende un poco dalla temperatura. Al sole, con l'aria già sopra gli ottanta gradi, le celle si sono scaldate e la loro lettura è derivata. La cella B, sul lato esposto a est, mostra una deriva maggiore della cella A.

## Le prime sei righe {#rette}

Kofi usa le letture del mattino. Con il polo nell'appoggio A, l'equazione dei momenti dà la reazione dell'appoggio B in funzione della posizione $x$ del carrello:

$$ R_B = \frac{P_\text{ponte}}{2} + \frac{P_\text{carrello}}{L}\, x , $$

dove $L$ è la lunghezza del ponte. La reazione di B è una funzione lineare della posizione, con un'intercetta pari a metà del peso del ponte e una pendenza pari al peso del carrello diviso la lunghezza. I dati la confermano: da $x = 0$ a $x = 5$ la cella B cresce di 2,37 kN, circa 0,47 kN per metro, con passi uguali entro i centesimi.

Dalla pendenza, moltiplicata per 8 m, il peso del carrello vale circa 3,79 kN; diviso per la gravità del pianeta, corrisponde a una massa di circa {{mc|0}} kg, in accordo con la massa dichiarata. Dall'intercetta, 2,30 kN, il peso del ponte vale circa 4,60 kN, cioè una massa di circa {{mb|0}} kg. Kofi verifica il risultato con la cella A, che deve calare con la stessa pendenza e partire da metà del peso del ponte più il peso del carrello: a $x = 0$ dovrebbe leggere 2,30 + 3,79 kN, cioè 6,09 kN, contro i 6,10 misurati.

## Che cosa dice dello stato del ponte {#stato}

La simmetria delle letture con il carrello al centro, 4,21 e 4,20 kN, dice che il baricentro del ponte sta al centro, come per una trave integra e senza carichi nascosti. Se una parte del ponte fosse corrosa e alleggerita, o se detriti si fossero accumulati da un lato, il baricentro sarebbe spostato e le due celle leggerebbero valori diversi anche con il carrello al centro. Il peso totale del ponte, circa {{mb|0}} kg, è vicino a quello indicato nei disegni originali trovati negli uffici della miniera, 610 kg: la corrosione, se c'è, ha tolto pochi chilogrammi.

La verifica dell'equilibrio, però, dice poco sulla resistenza: un ponte può avere il peso giusto e un'anima incrinata. Marta programma, per il passo successivo, una misura della freccia, l'abbassamento del ponte al centro sotto il carrello, che dipende dalla rigidezza dell'acciaio e rivela le cricche meglio di qualsiasi bilancia.

## La correzione delle ultime righe {#correzione}

Per usare anche le ultime tre righe, Kofi le corregge. Se la deriva fosse dovuta soltanto alla temperatura, la si potrebbe stimare per ciascuna cella confrontando le letture previste dalla retta del mattino con quelle misurate. A $x = 6$ la retta prevede 5,15 kN per la cella B e 3,25 kN per la cella A: le letture misurate sono più alte di 0,26 e 0,10 kN. Le stesse differenze, entro un paio di centesimi, si ritrovano a $x = 7$ e a $x = 8$, e la deriva risulta costante. Sottraendola, le tre righe tornano sulla retta. Kofi annota nel quaderno la regola che ne ricava: ogni misura con celle di carico va accompagnata da una lettura a vuoto, senza carrello, all'inizio e alla fine, per scoprire le derive.

## Domande di controllo {#controllo}

::: esercizio La previsione [base]
Con i pesi ricavati, quanto dovrebbe leggere la cella A con il carrello a 2,5 m da A?
>>> soluzione
$R_A = 2{,}30 + 3{,}79 \times (1 - 2{,}5/8) \approx 2{,}30 + 2{,}61 = 4{,}91$ kN.
:::

::: esercizio La massa totale [base]
Quale massa totale corrisponde alla somma delle letture del mattino, 8,40 kN?
>>> soluzione
$8400/g$, circa {{ws|0}} kg: il ponte più il carrello.
:::

::: esercizio Un baricentro spostato [medio]
Se, con il carrello al centro, la cella A leggesse 4,41 kN e la cella B 4,00 kN, dove si troverebbe il baricentro del ponte?
>>> soluzione
Il carrello al centro dà 1,895 kN a ciascuna cella, quindi il ponte da solo darebbe 2,515 kN ad A e 2,105 kN a B. Con il polo in A: $4{,}62\,x_G = 2{,}105 \times 8$, quindi $x_G \approx 3{,}64$ m, circa 36 cm verso A rispetto al centro.
:::
