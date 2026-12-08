---
id: m10
titolo: Il registratore del relitto Dudu
sottotitolo: Il registratore di volo di una nave precipitata traccia la quota in funzione del tempo; dal principio della carta che scorre sotto un pennino alla lettura di una funzione decrescente, con il tasso di discesa calcolato fra due registrazioni, il suo massimo, l'inversa per trovare un istante e il dominio che finisce con l'impatto
tipo: strumento
livello: applica
minuti: 35
luogo: sito:relitto
concetti: grafico di una funzione; crescita e decrescenza; massimi e minimi; funzione inversa; funzioni definite a tratti; ricostruzione della legge dai dati
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Leggere un grafico», «Massimi e minimi: punti e valori», «Iniettività, suriettività e possibilità di invertire» e «Dati assegnati e ricostruzione della legge»; i dati del registratore sono di fantasia
---
## La nave di soccorso {#relitto}

Il Naufragium Dudu è una nave di soccorso precipitata trent'anni fa durante la discesa verso {{colonia}}, per un guasto ai motori di frenata. L'aria, {{pBar|2}} bar al suolo, ha frenato la caduta, e lo scafo è arrivato a terra spezzato in due ma riconoscibile. Per rimetterlo in orbita bisognerebbe superare la velocità di fuga del pianeta, circa {{vesc|1}} km/s, e nessuno lo ha mai tentato.

Ginevra Salimbeni ha recuperato dal relitto il registratore di volo, una scatola corazzata che memorizza la quota, la velocità e lo stato dei motori. Benedetta Marangoni porta la classe a vedere come lo strumento trasforma un volo in una funzione.

## Una funzione del tempo {#principio}

I primi registratori erano meccanici. Un rotolo di carta scorreva a velocità costante sotto un pennino, e il pennino si spostava di lato seguendo la grandezza misurata, per esempio la pressione dell'aria. La traccia sulla carta era il grafico della grandezza in funzione del tempo: la carta forniva l'asse orizzontale, il pennino l'ordinata. Tobia Ranuzzi nota una conseguenza: un registratore di questo tipo disegna soltanto grafici di funzioni. In ogni istante il pennino occupa una sola posizione, e la traccia supera sempre il test della retta verticale.

Il registratore della nave è elettronico, ma il principio è lo stesso. A intervalli regolari memorizza una coppia, istante e valore, e l'elenco delle coppie è una funzione definita sugli istanti di registrazione. Fra due registrazioni lo strumento non sa nulla, e chi legge i dati deve dichiarare un'ipotesi per i valori intermedi.

## I dati della discesa {#dati}

Ginevra estrae la quota registrata ogni 20 secondi, a partire dall'istante in cui la nave si trovava a 6000 metri:

| $t$ (s) | 0 | 20 | 40 | 60 | 80 | 100 | 120 | 140 |
|---|---|---|---|---|---|---|---|---|
| quota (m) | 6000 | 5200 | 4300 | 3500 | 2900 | 2400 | 1900 | 1400 |

La quota diminuisce a ogni registrazione, e con l'ipotesi che fra due registrazioni la discesa sia uniforme la funzione è strettamente decrescente sull'intervallo registrato. Il dominio è l'intervallo dei tempi registrati, da 0 a 140 secondi; la memoria contiene anche i secondi successivi, fino all'impatto, dove la funzione finisce. L'immagine, nel tratto della tabella, è l'intervallo $[1400;6000]$ metri.

## Il tasso di discesa {#tasso}

Dalla tabella Ginevra ricava una seconda funzione: il tasso di discesa, cioè la quota persa al secondo in ogni intervallo. Fra 0 e 20 secondi la nave scende di 800 metri, 40 metri al secondo; fra 20 e 40 di 900, 45 al secondo; poi 40, 30, 25, 25 e 25. Il tasso è una funzione a gradini del tempo, costante su ogni intervallo, che riassume la pendenza dei segmenti del grafico della quota.

Il massimo del tasso, 45 metri al secondo, cade fra 20 e 40 secondi. Il registro dei motori conferma la lettura: i motori di frenata si spensero all'istante 18, la nave accelerò, e poi l'aria densa la frenò fino a una velocità costante di circa 25 metri al secondo, la velocità limite alla quale la resistenza dell'aria equilibra il peso. Da quel momento la quota scende in modo lineare: negli ultimi tre intervalli il grafico è un segmento con pendenza $-25$.

Benedetta distingue tre oggetti. Il valore massimo del tasso è 45 metri al secondo; il punto di massimo è l'intervallo fra 20 e 40 secondi, dove viene raggiunto; il punto del grafico è la coppia che li unisce. La domanda «quanto veloce» chiede il valore, la domanda «quando» chiede il punto.

## Leggere al contrario {#inversa}

La commissione d'inchiesta chiese a suo tempo a quale istante la nave fosse passata a 3000 metri, la quota alla quale avrebbe dovuto aprire i paracadute di emergenza. La funzione della quota è strettamente decrescente, quindi invertibile, e la domanda chiede proprio l'inversa. Il valore 3000 sta fra 3500 e 2900, nell'intervallo fra 60 e 80 secondi, dove la nave scendeva di 30 metri al secondo. Risolvendo $3500-30\,(t-60)=3000$ si ottiene $t-60\approx16{,}7$, cioè $t\approx76{,}7$ secondi. Il registro dei comandi mostra che il segnale dei paracadute partì all'istante 77, e che i paracadute non si aprirono.

## Che cosa sfugge fra due registrazioni {#campionamento}

Tobia chiede che cosa succeda fra una registrazione e l'altra. Ginevra risponde che lo strumento ignora quei secondi: se una raffica di vento avesse spinto la nave verso l'alto per cinque secondi, fra due registrazioni distanti venti secondi, la tabella non ne conserverebbe traccia, e l'ipotesi di una discesa uniforme fra i punti nasconderebbe l'evento. Una funzione ricostruita da registrazioni discrete è affidabile soltanto per variazioni più lente dell'intervallo di registrazione.

Per questo i registratori moderni memorizzano le grandezze che cambiano in fretta più volte al secondo, e quelle lente a intervalli più lunghi. La tabella di Ginevra è un estratto: la memoria del relitto contiene la quota quattro volte al secondo. Benedetta osserva che anche così la funzione resta definita su un insieme finito di istanti, e che ogni valore intermedio è una stima.

## Il dominio finisce con l'impatto {#impatto}

Dopo l'ultima riga della tabella, 1400 metri a 140 secondi, la memoria contiene altre registrazioni. Se la nave ha mantenuto la velocità limite di 25 metri al secondo, il tempo residuo è $1400/25=56$ secondi, e l'impatto cade intorno all'istante 196. La memoria del registratore conferma: l'ultima registrazione è all'istante 196, a quota 0. La formula lineare dell'ultimo tratto, $q(t)=1400-25\,(t-140)$, darebbe quote negative oltre quell'istante, ma il dominio della funzione finisce lì: la nave è al suolo.

Tobia stima la velocità all'impatto, 25 metri al secondo, cioè 90 chilometri all'ora. Ginevra aggiunge che senza l'aria densa del pianeta la nave sarebbe arrivata molto più veloce, e del relitto resterebbe poco da riconoscere.

## Che cosa resta {#bilancio}

Un registratore traccia una grandezza in funzione del tempo, e per costruzione produce il grafico di una funzione. Dai dati si ricava un'altra funzione, il tasso di variazione fra due registrazioni, e il suo massimo dice quando la grandezza cambiava più in fretta; il valore massimo e il punto in cui si raggiunge sono informazioni diverse. Una funzione strettamente monotona si legge al contrario con l'inversa, nel tratto giusto. Fra due registrazioni la funzione è una stima, affidabile soltanto per variazioni lente. Il dominio di una funzione fisica finisce dove finisce il fenomeno, anche se la formula continuerebbe. Il registratore, ripulito, è oggi esposto nella sala centrale, accanto alla tabella della discesa.

## Domande di controllo {#controllo}

::: esercizio Un istante dalla quota [medio]
A quale istante la nave passò a 5000 metri?
>>> soluzione
5000 sta fra 5200 e 4300, nell'intervallo fra 20 e 40 secondi, con un tasso di 45 metri al secondo: $5200-45\,(t-20)=5000$ dà $t\approx24{,}4$ secondi.
:::

::: esercizio La quota a metà intervallo [medio]
Con l'ipotesi di discesa uniforme fra due registrazioni, quale quota aveva la nave all'istante 90?
>>> soluzione
L'istante 90 sta fra 80 e 100, dove la quota scende di 25 metri al secondo: $2900-25\cdot10=2650$ metri.
:::

::: esercizio La velocità media [medio]
Qual è la velocità media di discesa fra l'istante 0 e l'impatto all'istante 196? Perché è maggiore della velocità limite?
>>> soluzione
$6000/196\approx30{,}6$ metri al secondo. È maggiore di 25 perché nei primi 80 secondi la nave scendeva più in fretta della velocità limite, fino a 45 metri al secondo.
:::

::: esercizio Registrazioni più fitte [medio]
Con quattro registrazioni al secondo, quante coppie istante e quota contiene la memoria fra l'istante 0 e l'impatto all'istante 196? Che cosa resta comunque una stima?
>>> soluzione
$196\cdot4=784$ intervalli, cioè 785 coppie contando quella iniziale. I valori fra due registrazioni, a un quarto di secondo l'una dall'altra, restano stime.
:::
