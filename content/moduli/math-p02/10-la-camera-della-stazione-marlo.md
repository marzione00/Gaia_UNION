---
id: m10
titolo: La camera della stazione Marlo
sottotitolo: La camera del cielo di una stazione meteorologica mescola un poco i colori, e una matrice di due righe e due colonne li separa di nuovo; le colonne misurate con lampade di colore puro, l'inversa calcolata dal determinante, il rumore che cresce quando il determinante è piccolo e la taratura con più lampade che richiede i minimi quadrati
tipo: strumento
livello: applica
minuti: 35
luogo: sito:stazione
concetti: trasformazioni lineari del piano; determinante come fattore di area; vettori e combinazioni lineari; minimi quadrati e proiezione ortogonale; grandezze, unità e scale
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafi «Le colonne indicano dove vanno i vettori», «L'area spiega il determinante» e «Tre misure, due parametri e una proiezione»; la camera e i suoi coefficienti sono di fantasia
---
## Una camera per le aurore {#camera}

La Stazione meteorologica Marlo lavora da sola e i tecnici della colonia {{colonia}} la visitano una volta al mese. Oltre ai sensori di temperatura, pressione e vento, sul tetto c'è una camera che fotografa il cielo ogni notte, per registrare le aurore. Per distinguere i colori la camera ha due canali, uno che dovrebbe rispondere soltanto alla luce rossa e uno soltanto a quella verde. Lamberto Lucchesini, che cura gli strumenti, sa che i filtri sono imperfetti e lasciano passare un poco anche del colore sbagliato, e le immagini delle aurore escono con i colori mescolati. Porta il problema a scuola, insieme ai numeri della taratura.

## Le colonne della matrice {#colonne}

Lamberto ha illuminato la camera, in laboratorio, con due lampade di colore puro e intensità uguale a 1. Con la lampada rossa il canale rosso ha letto 0,9 e quello verde 0,1; con la lampada verde il canale rosso ha letto 0,2 e quello verde 0,8. Romilda Ferracuti fa notare che queste due misure bastano a descrivere la camera per qualunque luce, purché la camera sia lineare: se la luce contiene un'intensità $R$ di rosso e $G$ di verde, le letture sono $R$ volte la prima risposta più $G$ volte la seconda.

In formula, le letture $(r,g)$ e le intensità vere $(R,G)$ sono legate da
$$\begin{pmatrix}r\\g\end{pmatrix}=\begin{pmatrix}0{,}9&0{,}2\\0{,}1&0{,}8\end{pmatrix}\begin{pmatrix}R\\G\end{pmatrix}.$$
Le colonne della matrice sono proprio le risposte alle due lampade pure: la prima colonna dice dove va il vettore $(1,0)$, la luce rossa pura, la seconda dove va $(0,1)$. Fosca Benvenuti chiede in quali unità siano i numeri. Lamberto risponde che le intensità sono misurate in rapporto a quella delle lampade di taratura, e le letture nella scala del sensore: per questo la matrice ha numeri puri.

## Tornare ai colori veri {#inversa}

Una notte la camera legge $r=0{,}30$ e $g=0{,}66$ in un punto di un'aurora. Per ricavare i colori veri bisogna risolvere il sistema, cioè invertire la trasformazione. Il determinante della matrice vale $0{,}9\cdot0{,}8-0{,}2\cdot0{,}1=0{,}70$, diverso da zero, e la matrice è invertibile. Per una matrice con righe $(a,b)$ e $(c,d)$ e determinante $D$ diverso da zero, l'inversa ha righe $(d,-b)$ e $(-c,a)$, tutte divise per $D$. Qui:
$$\begin{pmatrix}R\\G\end{pmatrix}=\frac{1}{0{,}70}\begin{pmatrix}0{,}8&-0{,}2\\-0{,}1&0{,}9\end{pmatrix}\begin{pmatrix}0{,}30\\0{,}66\end{pmatrix}\approx\begin{pmatrix}0{,}154\\0{,}806\end{pmatrix}.$$
L'aurora in quel punto è quasi tutta verde: il canale rosso leggeva 0,30 soprattutto perché il suo filtro lascia passare un quinto della luce verde. Il controllo si fa moltiplicando di nuovo per la matrice: $0{,}9\cdot0{,}154+0{,}2\cdot0{,}806\approx0{,}300$ e $0{,}1\cdot0{,}154+0{,}8\cdot0{,}806\approx0{,}660$.

Il programma della stazione applica la stessa inversa a ogni pixel di ogni immagine. Fosca nota che i coefficienti negativi dell'inversa servono a togliere la parte di colore entrata dal canale sbagliato.

## Il rumore e il determinante {#rumore}

Ogni lettura ha un piccolo errore, circa 0,01 in ciascun canale. Romilda chiede quanto pesi sul risultato. L'inversa moltiplica gli errori per i suoi coefficienti: nel caso peggiore, con errori di segno opposto nei due canali, l'errore sul rosso vale $(0{,}8+0{,}2)\cdot0{,}01/0{,}70\approx0{,}014$, e lo stesso sul verde. L'errore cresce di circa il 40%, un prezzo accettabile.

Lamberto racconta che la stazione Dulo ha una camera più economica, con filtri meno selettivi: la sua matrice ha righe $(0{,}6;\,0{,}4)$ e $(0{,}4;\,0{,}6)$. Il determinante vale $0{,}36-0{,}16=0{,}20$, e l'inversa ha coefficienti divisi per 0,20. Con lo stesso errore di 0,01 nelle letture, l'errore sui colori ricostruiti arriva a $(0{,}6+0{,}4)\cdot0{,}01/0{,}20=0{,}05$, cinque volte la lettura.

Romilda spiega il fenomeno con la geometria. Il determinante è l'area del parallelogramma costruito sulle due colonne, cioè sulle risposte ai due colori puri. Quando le due risposte si somigliano, le colonne sono quasi parallele e il parallelogramma è schiacciato: la camera distingue a fatica il rosso dal verde, e invertire la trasformazione significa amplificare piccole differenze, rumore compreso. Con filtri identici, le colonne sarebbero uguali, il determinante zero, e i due colori impossibili da separare.

## Tre canali {#tre}

La camera della colonia, più moderna, ha tre canali: rosso, verde e blu. La sua matrice ha tre righe e tre colonne, e ogni colonna è la risposta a una lampada di colore puro. Il determinante di una matrice tre per tre ha un significato analogo: il suo valore assoluto è il volume del parallelepipedo costruito sulle tre colonne. Se due colori puri danno risposte quasi uguali, oppure se una risposta è quasi una combinazione delle altre due, il parallelepipedo si schiaccia e il volume si avvicina a zero. Lamberto racconta che proprio questo succede con i filtri economici: il canale blu risponde anche al verde, e i colori ricostruiti vicino al confine fra verde e blu sono i più rumorosi.

## Taratura con più lampade {#taratura}

Due lampade bastano a determinare la matrice, ma ciascuna misura ha il suo errore. Per una taratura più affidabile Lamberto usa cinque lampade, con miscele di rosso e verde note, e registra le letture di ciascun canale. Per il canale rosso le incognite sono due, i coefficienti $m_{11}$ e $m_{12}$, e le equazioni cinque, una per lampada: un sistema con più equazioni che incognite, che con misure reali non ha una soluzione esatta.

Fosca riconosce la situazione delle meteoriti dell'avamposto. Si sceglie la coppia di coefficienti che rende minima la somma dei quadrati degli scarti fra letture misurate e previste, e la soluzione si trova imponendo che il vettore degli scarti sia perpendicolare alle colonne delle intensità delle lampade. Lo stesso si fa per il canale verde. Lamberto ripete la taratura ogni anno, perché i filtri invecchiano al freddo e la matrice cambia lentamente.

## Che cosa resta {#bilancio}

Uno strumento lineare con più ingressi e più uscite si descrive con una matrice, le cui colonne sono le risposte agli ingressi puri. Per ricostruire gli ingressi dalle uscite si inverte la matrice, possibile quando il determinante è diverso da zero. Un determinante piccolo indica colonne quasi parallele e amplifica gli errori di misura, in proporzione al suo inverso. Una taratura con più misure che incognite si risolve con i minimi quadrati. Le immagini della stazione Marlo, corrette dalla matrice inversa, mostrano aurore quasi tutte verdi, con bordi superiori rossi.

## Domande di controllo {#controllo}

::: esercizio Un'altra lettura [medio]
Con la matrice della stazione Marlo, quali intensità vere corrispondono alle letture $r=0{,}50$ e $g=0{,}20$?
>>> soluzione
$R=(0{,}8\cdot0{,}50-0{,}2\cdot0{,}20)/0{,}70=0{,}36/0{,}70\approx0{,}514$, $G=(-0{,}1\cdot0{,}50+0{,}9\cdot0{,}20)/0{,}70=0{,}13/0{,}70\approx0{,}186$.
:::

::: esercizio Il determinante della camera economica [medio]
Per la camera della stazione Dulo, calcola l'inversa e verifica che, moltiplicata per la matrice, dà la matrice identità.
>>> soluzione
L'inversa ha righe $(3;-2)$ e $(-2;3)$, cioè $(0{,}6;-0{,}4)$ e $(-0{,}4;0{,}6)$ divise per 0,20. Il prodotto con la matrice dà $0{,}6\cdot3+0{,}4\cdot(-2)=1$ e $0{,}6\cdot(-2)+0{,}4\cdot3=0$ nella prima riga, e così via.
:::

::: esercizio Filtri identici [medio]
Se i due canali avessero entrambi risposta $(0{,}5;0{,}5)$ a ogni colore puro, quale sarebbe il determinante? Che cosa si potrebbe ricavare dalle letture?
>>> soluzione
Il determinante sarebbe $0{,}25-0{,}25=0$. Le due letture sarebbero uguali, $0{,}5\,(R+G)$, e si potrebbe ricavare soltanto la somma $R+G$, mai i due colori separati.
:::
