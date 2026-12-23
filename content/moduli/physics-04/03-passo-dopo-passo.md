---
id: m03
titolo: Passo dopo passo
sottotitolo: Un pacco di strumenti lasciato cadere da un pallone sonda, un'accelerazione che diminuisce e il metodo numerico per ricostruire un moto quando le formule non bastano
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:stazione
concetti: integrazione passo per passo; resistenza dell'aria e velocità limite; accelerazione istantanea; caduta libera e accelerazione di gravità; moto uniformemente accelerato; grafico velocità-tempo e area del trapezio
fonti: Libro della galassia, capitolo «Moto uniformemente accelerato», paragrafi «Accelerazione variabile: ricostruire il moto passo dopo passo» e «Integrali: accumulare contributi continui»; L. Euler, Institutionum calculi integralis (1768), per il metodo che porta il suo nome; le prove della stazione sono di fantasia
c-kk: g/144
---
## Un pacco che scende {#pacco}

La stazione meteorologica della colonia lancia ogni mattina un pallone sonda che sale per alcuni chilometri e misura temperatura, pressione e vento. Una volta al mese il pallone porta anche un pacco di strumenti più pesante, che a una certa quota si stacca e scende appeso a un piccolo paracadute, per essere recuperato e riutilizzato. I tecnici della stazione vogliono sapere quanto rapidamente il pacco raggiunge la sua velocità di discesa definitiva, e quanta quota perde nel frattempo, per decidere a che altezza farlo sganciare.

Il problema ha una difficoltà nuova. Appena sganciato, il pacco è fermo e cade con l'accelerazione di gravità, {{g|2}} m/s². Man mano che accelera, l'aria lo frena sempre di più, e l'accelerazione diminuisce. Dopo qualche secondo il pacco scende a velocità quasi costante, la velocità limite, a cui la resistenza dell'aria equilibra il peso. L'accelerazione cambia durante il moto, e le leggi del moto uniformemente accelerato smettono di valere. Questo capitolo mostra come si ricostruisce il moto in questi casi.

## Un modello per l'accelerazione {#modello}

Per un oggetto che si muove nell'aria a qualche metro al secondo, la resistenza dell'aria cresce all'incirca con il quadrato della velocità. L'accelerazione del pacco, presa positiva verso il basso, si può allora scrivere

$$ a = g - k\,v^2 , $$

dove $k$ è una costante che dipende dalla forma del pacco e del paracadute, dalla loro massa e dalla densità dell'aria. Quando la velocità è nulla, l'accelerazione vale $g$; quando $k v^2$ diventa uguale a $g$, l'accelerazione si annulla, e la velocità resta costante. La velocità limite vale quindi $v_L = \sqrt{g/k}$.

Le prove della stazione mostrano che il pacco scende a 12 m/s quando ha raggiunto la velocità limite. Il modello richiede allora $k = g/v_L^2 \approx {{kk|4}}$ al metro. Sulla durata della fase di accelerazione le prove tacciono, e per conoscerla bisogna seguirne l'evoluzione nel tempo.

## Il metodo di Euler {#euler}

L'idea, che porta il nome del matematico svizzero Leonhard Euler, è dividere il tempo in passi brevi, di durata $\Delta t$, e trattare ogni passo come se l'accelerazione fosse costante. All'inizio di ogni passo si calcola l'accelerazione con il modello, a partire dalla velocità di quell'istante; poi si aggiornano velocità e posizione:

$$ v_{n+1} = v_n + a_n\,\Delta t, \qquad x_{n+1} = x_n + v_n\,\Delta t . $$

Il passo successivo riparte dai nuovi valori. È una ricetta che si ripete identica, adatta a un calcolatore, a un foglio di calcolo o, con un po' di pazienza, a una calcolatrice tascabile.

Con un passo di mezzo secondo, partendo da $v_0 = 0$, le prime righe del calcolo sono queste:

| $t$ (s) | 0,0 | 0,5 | 1,0 | 1,5 | 2,0 | 2,5 | 3,0 |
|---|---|---|---|---|---|---|---|
| $v$ (m/s) | 0,00 | 4,01 | 7,57 | 9,99 | 11,22 | 11,72 | 11,91 |
| $a$ (m/s²) | 8,02 | 7,13 | 4,83 | 2,47 | 1,01 | 0,36 | 0,12 |

La velocità cresce in fretta all'inizio e poi sempre più lentamente, avvicinandosi a 12 m/s; l'accelerazione cala da {{g|2}} m/s² quasi a zero in tre secondi. Il grafico velocità-tempo è una curva che parte con pendenza $g$ e si appiattisce verso la retta orizzontale della velocità limite.

## Quanto è preciso il metodo {#precisione}

Il metodo di Euler commette un errore a ogni passo, perché tratta come costante un'accelerazione che in realtà diminuisce durante il passo. Usando l'accelerazione dell'inizio del passo, che è la più grande, sovrastima l'aumento di velocità. L'errore si vede confrontando passi diversi. Per questo modello esiste anche una soluzione esatta, con le funzioni iperboliche, che permette il confronto:

| Istante | Euler con 0,5 s | Euler con 0,1 s | Euler con 0,01 s | Soluzione esatta |
|---|---|---|---|---|
| 1 s | 7,57 m/s | 7,12 m/s | 7,02 m/s | 7,01 m/s |
| 2 s | 11,22 m/s | 10,59 m/s | 10,47 m/s | 10,45 m/s |
| 3 s | 11,91 m/s | 11,65 m/s | 11,58 m/s | 11,57 m/s |

Con passi di mezzo secondo l'errore arriva a quasi otto decimi di metro al secondo; con passi di un decimo di secondo scende sotto i due decimi; con passi di un centesimo è di uno o due centesimi. L'errore si riduce in proporzione al passo: dividendo il passo per cinque, si divide per circa cinque anche l'errore. È la firma di un metodo che i matematici chiamano del primo ordine.

Esistono metodi più accurati a parità di passo. Il più semplice fra i miglioramenti usa, per ogni passo, la media fra l'accelerazione all'inizio e una stima dell'accelerazione alla fine, come la regola del trapezio usa la media delle velocità agli estremi per calcolare uno spostamento. Con lo stesso passo l'errore si riduce di molto, e cala con il quadrato del passo. I programmi che calcolano le traiettorie dei veicoli spaziali usano metodi ancora più raffinati, ma l'idea di base resta quella di Euler: spezzare il tempo e trattare ogni frammento come un moto semplice.

## La quota persa {#quota}

La posizione si ricostruisce con la stessa ricetta, sommando gli spostamenti $v_n\,\Delta t$ di ogni passo: è un'area sotto il grafico velocità-tempo calcolata con tanti rettangoli. Con passi di un centesimo di secondo il calcolo dice che in quattro secondi il pacco scende di circa 35,6 metri, e che da quel momento procede quasi a velocità costante, a poco meno di 12 m/s. Se il pacco cadesse senza paracadute e senza aria, nello stesso tempo scenderebbe di $\tfrac12 g t^2$, cioè di circa 64 metri, con una velocità di 32 m/s.

Per i tecnici la risposta è utile: il pacco raggiunge la velocità limite entro una quarantina di metri dallo sgancio, e il resto della discesa si calcola come un moto uniforme. Da una quota di 2000 metri arriva al suolo in poco meno di tre minuti, e il vento, che soffia a qualche metro al secondo, lo sposta orizzontalmente di qualche centinaio di metri.

## La stessa ricetta per un rover {#rover}

La ricetta non è legata alla resistenza dell'aria. Bruno Ferraz la usa per un problema del tutto diverso: un rover da trasporto che parte su una pista in salita, con un motore che dà un'accelerazione tanto minore quanto più il rover va veloce. Le prove sulla pista suggeriscono il modello $a = a_0\,(1 - v/v_\text{max})$, con un'accelerazione iniziale $a_0 = 2{,}0$ m/s² e una velocità massima $v_\text{max} = 10$ m/s. Con un passo di un secondo, il calcolo dà una velocità di 2,0 m/s dopo il primo secondo; l'accelerazione scende allora a $2{,}0 \times 0{,}8 = 1{,}6$ m/s², e dopo il secondo secondo la velocità vale 3,6 m/s; poi l'accelerazione vale 1,28 m/s², e dopo tre secondi la velocità è di circa 4,9 m/s.

Ogni secondo il rover guadagna una frazione costante, il venti per cento, della velocità che gli manca per arrivare al massimo. È un comportamento diverso da quello del pacco, in cui la resistenza cresce con il quadrato della velocità, e lo si riconosce subito dalla tabella: i guadagni di velocità diminuiscono in progressione geometrica, 2,0; 1,6; 1,28. Il metodo numerico, applicato a modelli diversi, rende visibili le loro differenze senza bisogno di risolvere un'equazione per ciascuno. Bruno usa la tabella per stimare la lunghezza della corsia di accelerazione che serve ai rover carichi prima di immettersi nella pista principale.

## Quando serve il metodo numerico {#quando}

Il moto uniformemente accelerato ha tre leggi chiuse, che danno posizione e velocità in qualunque istante con una formula. Per quasi tutti i moti reali, in cui l'accelerazione dipende dalla velocità, dalla posizione o dal tempo, formule chiuse non ce ne sono, oppure sono complicate e poco istruttive. Il metodo passo per passo funziona sempre, a patto di avere un modello per l'accelerazione e di scegliere un passo abbastanza breve. Il prezzo è la mancanza di una legge generale, perché il metodo dà una tabella di numeri per un caso specifico, che va ricalcolata se cambiano le condizioni.

Il modo per fidarsi di un calcolo numerico è il controllo che la stazione ha fatto: ripetere il calcolo con un passo più piccolo e verificare che il risultato cambi poco. Quando dimezzare il passo modifica il risultato meno dell'incertezza che interessa, il calcolo è abbastanza preciso. Il libro della galassia sviluppa questo approccio nel paragrafo sull'[accelerazione variabile](unit:physics-04#s-1-14).

## Domande di controllo {#controllo}

::: esercizio Due passi a mano [medio]
Con il modello $a = g - k v^2$, $g = {{g|2}}$ m/s² e $k = {{kk|4}}$ m⁻¹, calcola con il metodo di Euler e un passo di 0,5 s la velocità a 0,5 s e a 1,0 s, partendo da ferma.
>>> soluzione
A $t = 0$: $a = {{g|2}}$ m/s², quindi $v(0{,}5) \approx 0 + {{g|2}} \times 0{,}5 \approx 4{,}01$ m/s. Poi $a \approx {{g|2}} - {{kk|4}} \times 4{,}01^2 \approx 7{,}13$ m/s², e $v(1{,}0) \approx 4{,}01 + 7{,}13 \times 0{,}5 \approx 7{,}57$ m/s.
:::

::: esercizio Un paracadute più grande [avanzato]
Con un paracadute più grande la velocità limite scende a 8 m/s. Quanto vale il nuovo $k$? Il pacco raggiunge la velocità limite più presto o più tardi, a parità di frazione della velocità limite?
>>> soluzione
$k = g/64 \approx 0{,}125$ m⁻¹. Il tempo caratteristico per avvicinarsi alla velocità limite vale circa $v_L/g$, e diminuisce con $v_L$: il pacco ci arriva più presto, in circa due terzi del tempo di prima.
:::
