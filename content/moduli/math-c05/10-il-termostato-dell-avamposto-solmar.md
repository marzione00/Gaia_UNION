---
id: m10
titolo: Il termostato dell'Excubitorium Solmar
sottotitolo: Nell'avamposto abbandonato dopo uno sciame di meteoroidi resta un termostato a lamina bimetallica, uno strumento che risolve da solo una disequazione; come funziona, perché usa due soglie invece di una e come le sue regole si scrivono con intervalli e condizioni
tipo: strumento
livello: applica
minuti: 30
luogo: sito:abbandonato
concetti: ordine e verso della disuguaglianza; intervalli, intersezione e unione; sistemi di disequazioni; disequazioni lineari; valore assoluto come distanza
fonti: Matematica di base, dispensa del corso, capitolo «Disequazioni», paragrafi «Dalla condizione alla retta reale» e «Il valore assoluto misura una distanza»; brevetto di Andrew Ure sul regolatore termostatico, Regno Unito, 1830
---
## L'avamposto forato {#solmar}

L'Excubitorium Solmar è stato abbandonato venticinque anni fa. Uno sciame di meteoroidi forò due moduli: l'aria del pianeta, a {{pBar|3}} bar, frena pochissimo anche i corpi piccoli, e la riparazione sarebbe costata più di un avamposto nuovo. Gli strumenti sono ancora al loro posto, coperti dalla polvere del ghiaccio azzurro. Vanni Brancaleoni deve recuperare per {{colonia}} alcuni pezzi del sistema di riscaldamento, e Galeazzo Malaspina lo accompagna.

Nel modulo rimasto integro, accanto al riscaldatore, c'è una scatola grigia con una manopola e una finestrella. Vanni la apre: dentro c'è una lamina metallica arrotolata a spirale, un contatto elettrico e una piccola vite di regolazione. È un termostato meccanico, il dispositivo più semplice che esista per tenere una temperatura entro una fascia. Vanni spiega a Galeazzo che, a modo suo, risolve una disequazione cento volte al giorno.

## La lamina bimetallica {#lamina}

La lamina è fatta di due strisce di metalli diversi, saldate per tutta la lunghezza. Scaldandosi, i due metalli si allungano di quantità diverse, e la lamina, che deve restare unita, si incurva verso il metallo che si dilata meno. Arrotolata a spirale, la lamina ruota quando la temperatura cambia, e la sua estremità si sposta in proporzione alla variazione di temperatura. Un'idea simile fu usata a metà del Settecento dall'orologiaio inglese John Harrison, per compensare l'effetto della temperatura nei suoi orologi marini. Nel 1830 lo scozzese Andrew Ure brevettò un regolatore termostatico, pensato per mantenere costante la temperatura nelle fabbriche tessili.

Nel termostato l'estremità della spirale porta un contatto. Quando la temperatura scende, la spirale ruota in un verso e chiude il contatto: il riscaldatore si accende. Quando la temperatura sale, la spirale ruota nell'altro verso e apre il contatto: il riscaldatore si spegne. La vite di regolazione sposta il punto in cui avviene il contatto, cioè la soglia.

## Una soglia sola non basta {#soglia}

Galeazzo propone la regola più semplice: riscaldatore acceso se $T<18$, spento se $T\ge18$. Vanni gli chiede di immaginare che cosa succede vicino a 18 gradi. Il riscaldatore si accende a 17,99 gradi, la temperatura sale a 18,00, il riscaldatore si spegne, la temperatura scende di un centesimo, il riscaldatore si riaccende. Il contatto si aprirebbe e chiuderebbe decine di volte al minuto, consumandosi in pochi giorni. Il problema nasce dal fatto che i due insiemi, $T<18$ e $T\ge18$, si toccano in un punto senza lasciare spazio fra loro.

La soluzione è usare due soglie. Il riscaldatore si accende quando la temperatura scende sotto 17 gradi, e si spegne quando supera 19. Fra 17 e 19 il termostato conserva lo stato in cui si trova, per cui un riscaldatore acceso resta acceso e uno spento resta spento. La fascia $[17;19]$ si chiama banda di isteresi. Nel termostato meccanico la banda nasce da sola: il contatto contiene un piccolo magnete che lo tiene chiuso finché la spirale non tira abbastanza da staccarlo, e lo tiene aperto finché non si avvicina abbastanza.

## Le regole come disequazioni {#regole}

Vanni chiede a Galeazzo di scrivere le regole del termostato con le disequazioni. Galeazzo distingue tre zone della retta delle temperature:

- per $T<17$ il riscaldatore è acceso, qualunque cosa sia successo prima;
- per $T>19$ il riscaldatore è spento, qualunque cosa sia successo prima;
- per $17\le T\le19$ il riscaldatore conserva lo stato precedente.

Le tre zone sono disgiunte e la loro unione è l'intera retta: ogni temperatura appartiene a una e a una sola zona. La zona centrale si può descrivere come una distanza dal valore di riferimento, $|T-18|\le1$, e le due zone esterne come $|T-18|>1$, divise secondo il segno di $T-18$.

La novità rispetto a una disequazione comune è che, nella zona centrale, la risposta dipende dalla storia. Se si disegna lo stato del riscaldatore in funzione della temperatura, si ottiene un anello: salendo, il riscaldatore resta acceso fino a 19 e poi si spegne; scendendo, resta spento fino a 17 e poi si accende. I due tratti orizzontali dell'anello coprono la banda di isteresi, uno per ciascuno stato.

## Quanto spesso scatta {#cicli}

La larghezza della banda decide quanto spesso il termostato scatta. Vanni stima che il modulo, con il riscaldatore spento, perda circa mezzo grado ogni dieci minuti, e che con il riscaldatore acceso guadagni circa un grado ogni dieci minuti. Con una banda larga 2 gradi, la temperatura impiega circa 40 minuti a scendere da 19 a 17 e circa 20 minuti a risalire: un ciclo ogni ora circa, ventiquattro accensioni al giorno. Galeazzo calcola che con una banda di 0,5 gradi i tempi si ridurrebbero a un quarto, e le accensioni salirebbero a circa novantasei al giorno.

Il progettista sceglie la banda risolvendo due disequazioni in senso opposto. La banda deve essere abbastanza stretta perché la temperatura resti nel comfort, per esempio con una larghezza al più di 3 gradi; e abbastanza larga perché il contatto non scatti troppo spesso, per esempio al più cinquanta volte al giorno, il che con i ritmi del modulo richiede una larghezza di almeno un grado circa. La banda ammessa è l'intersezione dei due vincoli, fra circa 1 e 3 gradi. Il termostato di Solmar era regolato a 2.

Galeazzo chiede se una banda più larga faccia anche risparmiare energia. Vanni risponde che il consumo medio dipende soprattutto dalla temperatura media del modulo, che resta circa al centro della banda, e poco dalla larghezza: una banda più larga riduce il numero delle accensioni e lascia quasi invariata l'energia complessiva, che resta legata alla differenza fra la temperatura media interna e quella esterna. Il vantaggio è la durata del contatto e del riscaldatore, che soffrono gli avvii frequenti.

## Termostati senza lamina {#elettronici}

I termostati dei moduli moderni di {{colonia}} funzionano senza lamine e senza contatti, perché un sensore elettronico misura la temperatura e un piccolo programma confronta il valore con le soglie. La logica è la stessa, con due vantaggi. Le soglie si possono cambiare con un comando, per esempio abbassandole di notte, e la banda di isteresi si può scegliere con precisione. Il programma è, letteralmente, una sequenza di disequazioni: se la temperatura è minore della soglia bassa, accendi; se è maggiore della soglia alta, spegni; altrimenti, lascia lo stato com'è. Galeazzo riconosce nel programma le tre zone disegnate sulla retta.

## Che cosa resta {#bilancio}

Un termostato è una disequazione costruita in metallo: la lamina misura la temperatura, il contatto confronta la misura con una soglia, il riscaldatore esegue la decisione. Una soglia sola produce scatti continui; due soglie creano una banda di isteresi in cui lo stato dipende dalla storia. Le regole si scrivono con tre zone disgiunte della retta, e la larghezza della banda si sceglie come intersezione di due vincoli opposti. Vanni porta via il termostato, che dopo venticinque anni scatta ancora quando lo scalda con la mano.

## Domande di controllo {#controllo}

::: esercizio Le tre zone [medio]
Un termostato accende il riscaldatore sotto 20 gradi e lo spegne sopra 23. Scrivi le tre zone con le disequazioni e la zona centrale con un valore assoluto.
>>> soluzione
Acceso per $T<20$, spento per $T>23$, stato precedente conservato per $20\le T\le23$. La zona centrale ha centro 21,5 e semiampiezza 1,5: $|T-21{,}5|\le1{,}5$.
:::

::: esercizio La banda e i cicli [medio]
Con i ritmi del modulo di Solmar, quanti cicli al giorno produce una banda larga 3 gradi?
>>> soluzione
La discesa di 3 gradi richiede circa 60 minuti, la salita circa 30: un ciclo ogni 90 minuti, cioè circa 16 cicli al giorno. Raddoppiare o triplicare la banda riduce i cicli in proporzione inversa.
:::

::: esercizio L'intersezione dei vincoli [medio]
Se il comfort richiedesse una banda al più di 0,8 gradi e il contatto sopportasse al più cinquanta scatti al giorno, il progetto sarebbe possibile con i ritmi del modulo? Spiega con l'intersezione dei due vincoli.
>>> soluzione
Il contatto richiede una banda di almeno un grado circa, il comfort al più 0,8: le due condizioni non hanno valori in comune, e l'intersezione è vuota. Bisognerebbe cambiare qualcosa nell'impianto, per esempio un contatto più robusto o un riscaldatore più lento.
:::
