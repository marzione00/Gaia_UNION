---
id: m05
titolo: Il lavoro del peso e il percorso
sottotitolo: La dimostrazione, passo per passo, che il lavoro del peso dipende soltanto dal dislivello, con le sue conseguenze per l'energia potenziale e un controesempio, ragionata ai piedi dei seracchi
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:seracchi
concetti: forze conservative; energia potenziale gravitazionale; energia potenziale elastica; lavoro di una forza variabile; lavoro delle forze dissipative; lavoro come prodotto scalare
fonti: Libro della galassia, capitolo «Lavoro ed energia», paragrafi [«Il lavoro di una forza»](unit:physics-08#s-3-2) e [«Forze conservative ed energia potenziale»](unit:physics-08#s-3-4); R. P. Feynman, R. B. Leighton, M. Sands, The Feynman Lectures on Physics, volume I, capitolo 14
c-wg: 90*g*35
c-wr: 0.15*120*g*120
c-ws: 0.15*120*g*40
---
## Due vie per la cima {#vie}

I seracchi sono torri di ghiaccio alte decine di metri, isolate dalle crepacciate dove il ghiacciaio si spezza scendendo verso la pianura. Rafael Mendes guida una cordata fino alla sommità di un seracco, 35 metri sopra la base, per installare un riflettore che servirà a misurare con il laser il movimento del ghiacciaio. Le vie sono due: una scala di alluminio quasi verticale, lunga quaranta metri, e una rampa scavata a zigzag lungo il fianco, lunga centoventi metri. Ananya Rao, che sale con la cordata, chiede quale delle due vie richieda più lavoro.

La risposta dipende da quale lavoro si considera. Il modulo dimostra che il lavoro del peso è lo stesso per le due vie, e mostra perché l'attrito, invece, distingue fra i percorsi.

## L'enunciato {#enunciato}

Sia un corpo di massa $m$ che si muove, lungo un percorso qualsiasi, da un punto A a un punto B, in una regione dove il campo di gravità è uniforme, con accelerazione $g$ diretta verso il basso. Il lavoro del peso lungo il percorso vale

$$ W_{A \to B} = m\, g\,(z_A - z_B) , $$

dove $z_A$ e $z_B$ sono le quote dei due punti. Il lavoro dipende soltanto dalle quote degli estremi, qualunque sia la forma del percorso.

## La dimostrazione {#dimostrazione}

*Passo 1.* Si fissa un sistema di assi con l'asse $z$ verticale verso l'alto. Il peso è un vettore costante, $\vec P = (0,\ 0,\ -m g)$, lo stesso in ogni punto del percorso, perché il campo è uniforme.

*Passo 2.* Si divide il percorso in $N$ tratti così brevi da poter essere considerati rettilinei. Il tratto $i$ è uno spostamento $\Delta\vec s_i = (\Delta x_i,\ \Delta y_i,\ \Delta z_i)$.

*Passo 3.* Il lavoro del peso sul tratto $i$ è il prodotto scalare fra il peso e lo spostamento. Con le componenti:

$$ W_i = 0 \cdot \Delta x_i + 0 \cdot \Delta y_i + (-m g)\,\Delta z_i = -m g\,\Delta z_i . $$

Le componenti orizzontali dello spostamento scompaiono, perché il peso non ha componenti orizzontali.

*Passo 4.* Il lavoro totale è la somma dei lavori dei tratti:

$$ W_{A \to B} = -m g \sum_{i=1}^{N} \Delta z_i . $$

La somma delle variazioni di quota lungo il percorso è la variazione totale di quota, $z_B - z_A$, perché ogni quota intermedia compare una volta come fine di un tratto e una volta, con il segno opposto, come inizio del tratto successivo, e si cancella. Resta $W_{A \to B} = -m g\,(z_B - z_A) = m g\,(z_A - z_B)$.

*Passo 5.* Il risultato non dipende dal numero di tratti, e vale quindi anche nel limite di tratti infinitamente brevi, cioè per un percorso curvo qualunque. La dimostrazione è conclusa.

## Le conseguenze {#conseguenze}

La prima conseguenza riguarda i seracchi. Per un alpinista di 90 chilogrammi, attrezzatura compresa, il lavoro del peso dalla base alla cima vale circa −{{wg|0}} J, sulla scala come sulla rampa. Per salire a velocità costante, i muscoli dell'alpinista devono compiere un lavoro uguale e opposto, circa {{wg|0}} J, sull'una e sull'altra via. La fatica, però, è diversa, perché il corpo umano consuma energia anche per muovere le gambe, mantenere l'equilibrio e frenare nelle discese, e la rampa, tre volte più lunga, richiede più passi.

La seconda conseguenza è il percorso chiuso. Se il punto B coincide con A, le due quote sono uguali, e il lavoro del peso è nullo: in un giro completo che torna al punto di partenza, il peso compie tanto lavoro positivo nelle discese quanto negativo nelle salite.

La terza conseguenza è l'energia potenziale. Poiché il lavoro dipende soltanto dalle quote, si può associare a ogni punto una grandezza, $U = m g z$, e scrivere il lavoro del peso come differenza: $W_{A \to B} = U_A - U_B$. Questa possibilità, che il teorema garantisce, è ciò che rende utile l'energia potenziale. Per una forza il cui lavoro dipendesse dal percorso, una funzione del genere non esisterebbe.

## La molla, con lo stesso metodo {#molla}

Lo stesso ragionamento vale per una molla ideale che si allunga e si accorcia lungo una retta. La forza vale $-k x$, e il lavoro su un tratto breve vale $-k x\,\Delta x$, l'area di un rettangolo sottile sotto la retta della forza, con il suo segno. Sommando i tratti da $x_1$ a $x_2$, si ottiene la differenza fra due aree triangolari:

$$ W_{1 \to 2} = \tfrac12 k\, x_1^2 - \tfrac12 k\, x_2^2 . $$

Anche se la molla, fra $x_1$ e $x_2$, si allunga e si accorcia più volte, i tratti percorsi avanti e indietro hanno aree uguali e segni opposti, e si cancellano. Il lavoro dipende soltanto dalle posizioni estreme, e la forza elastica è conservativa.

## Il controesempio dell'attrito {#attrito}

La cordata deve portare in cima anche una slitta con il riflettore e le batterie, 120 chilogrammi, trascinata lungo la rampa, dove il ghiaccio, ruvido, ha un coefficiente di attrito di circa 0,15. Lungo un tratto quasi orizzontale della rampa, l'attrito compie un lavoro pari a meno il coefficiente per la forza normale per la lunghezza del tratto. Sui centoventi metri della rampa, trascurando la piccola inclinazione nel calcolo della forza normale, l'attrito sottrae circa {{wr|0}} J; se la slitta potesse essere tirata lungo una via di soli quaranta metri, l'attrito ne sottrarrebbe circa {{ws|0}}.

Il lavoro dell'attrito cresce con la lunghezza del percorso e ha sempre lo stesso segno, negativo, in andata come in ritorno. Su un percorso chiuso non si annulla. L'attrito è l'esempio più comune di forza non conservativa, e per esso non esiste un'energia potenziale.

## Un controesempio meno ovvio {#vortice}

Esistono forze non conservative che, a differenza dell'attrito, restano le stesse qualunque sia il verso del moto. Si immagini una forza orizzontale che, in ogni punto, è tangente a una circonferenza centrata in un punto fisso, come il vento di un vortice che spinge sempre in senso antiorario. Un corpo che percorre una circonferenza in senso antiorario riceve un lavoro positivo in ogni tratto, e alla fine del giro, tornato al punto di partenza, ha ricevuto un lavoro totale positivo. La forza è non conservativa, eppure in ogni punto ha un valore preciso, indipendente dalla velocità. Il criterio per riconoscere una forza conservativa resta il lavoro sui percorsi chiusi: deve essere nullo per ogni percorso.

## Perché la dimostrazione conta {#perche}

La dimostrazione sembra confermare ciò che l'intuizione suggeriva, e ci si può chiedere a che cosa serva. Serve a sapere esattamente quando il risultato vale. Il passo 1 usa un'ipotesi precisa: il peso è lo stesso vettore in ogni punto del percorso. Vicino alla superficie del pianeta l'ipotesi è ottima, ma per un percorso che sale di centinaia di chilometri il peso diminuisce e cambia direzione, perché punta sempre verso il centro del pianeta. Il risultato, in quel caso, resta vero, ma la dimostrazione va rifatta con l'energia potenziale $-G M m/r$: la forza di gravità di un pianeta è conservativa anche lontano dalla superficie, perché dipende soltanto dalla distanza dal centro e punta sempre verso di esso. Le forze con questa proprietà, dette centrali, sono tutte conservative.

Una dimostrazione, quindi, oltre a confermare, delimita: dice su quali ipotesi poggia una legge, e quali situazioni richiedono un argomento diverso.

## Esercizi {#esercizi}

::: esercizio La discesa per la scala [base]
L'alpinista scende dal seracco per la scala. Quanto vale il lavoro del peso nella discesa? E nell'insieme di salita per la rampa e discesa per la scala?
>>> soluzione
Nella discesa il lavoro del peso è positivo, circa {{wg|0}} J. Nell'insieme di salita e discesa, che forma un percorso chiuso, il lavoro del peso è nullo.
:::

::: esercizio La molla avanti e indietro [medio]
Una molla di costante 500 N/m viene allungata da 0 a 0,2 m, poi accorciata fino a 0,1 m. Quanto vale il lavoro della forza elastica nell'intero spostamento? Verifica che coincide con il calcolo diretto da 0 a 0,1 m.
>>> soluzione
Da 0 a 0,2 m: $-\tfrac12 \times 500 \times 0{,}04 = -10$ J. Da 0,2 a 0,1 m: $+\tfrac12 \times 500 \times (0{,}04 - 0{,}01) = +7{,}5$ J. Totale $-2{,}5$ J, uguale a $-\tfrac12 \times 500 \times 0{,}01$, il lavoro diretto da 0 a 0,1 m.
:::

::: esercizio Il lavoro nel vortice [avanzato]
Una forza di intensità costante 3 N, sempre tangente a una circonferenza di raggio 2 m in senso antiorario, agisce su un corpo che percorre la circonferenza una volta in senso antiorario. Quanto vale il lavoro? E in senso orario?
>>> soluzione
In senso antiorario la forza è sempre parallela allo spostamento: $W = 3 \times 2\pi \times 2 \approx 37{,}7$ J. In senso orario è sempre opposta: $W \approx -37{,}7$ J. In entrambi i casi il lavoro sul percorso chiuso è diverso da zero, e la forza è non conservativa.
:::
