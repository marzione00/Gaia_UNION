---
id: m01
titolo: Dove e quando
sottotitolo: Un'origine, un verso e un orologio sulla strada diritta di {{colonia}}, e la prima legge del moto che si può scrivere
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: posizione e origine sulla retta; legge oraria e traiettoria; spostamento e distanza percorsa sulla retta; velocità media; moto rettilineo uniforme; grafico posizione-tempo e pendenza; unità di velocità e conversioni; moti uniformi del suono e della luce
fonti: Libro della galassia, capitolo «Moto rettilineo uniforme», paragrafi «Sistema di riferimento, posizione e traiettoria», «Velocità: quanto rapidamente cambia la posizione» e «Moto rettilineo uniforme»; G. Galilei, Discorsi e dimostrazioni matematiche intorno a due nuove scienze (1638), giornata terza; la scena nella colonia è di fantasia
c-vm: (84-12)/60
c-vk: vm*3.6
c-tl: 1200/6
c-cs: sqrt(1.34*8.314*T/0.04025)
c-dg: cs*5
---
## La strada diritta {#strada}

La colonia {{colonia}} ha una sola strada diritta: un corridoio coperto lungo poco più di trecento metri che collega le cupole abitate all'hangar dei rover, protetto dal vento gelido da pannelli trasparenti. Sul pavimento qualcuno ha dipinto, ogni dieci metri, una tacca bianca con un numero: 0 davanti alla porta delle cupole, 10, 20, 30, fino a 310 davanti all'hangar. Le tacche servivano ai muratori; oggi servono alla scuola. Noah Brandt, quattordici anni, ci passa ogni giorno con la sua telecamera, e una mattina decide di filmare l'addetta alle consegne che spinge il carrello dalle cupole all'hangar.

Il filmato contiene tutto ciò che serve per descrivere un moto su una retta: dove si trova il carrello, e quando. Questo capitolo mostra come trasformare queste due informazioni in numeri, in una tabella, in un grafico e in una legge.

## Una posizione è un numero con un segno {#posizione}

Per dire dove si trova un oggetto su una retta servono tre scelte. La prima è un'origine, il punto a cui si assegna la posizione zero: sulla strada diritta è la porta delle cupole. La seconda è un verso positivo: le tacche crescono verso l'hangar, e quel verso è positivo. La terza è un'unità di lunghezza, il metro. Fatte le tre scelte, la posizione di un oggetto è un numero $x$, positivo dalla parte dell'hangar e negativo dalla parte opposta. Un operaio che lavora nel magazzino dietro la porta delle cupole, cinque metri all'indietro, ha posizione $x = -5$ m.

Le tre scelte sono arbitrarie, e vanno dichiarate. Con l'origine all'hangar e il verso positivo verso le cupole, lo stesso carrello avrebbe altre posizioni. Le leggi fisiche restano le stesse; cambiano soltanto i numeri. Il libro della galassia discute queste scelte nel paragrafo [Sistema di riferimento, posizione e traiettoria](unit:physics-03#s-1-3).

Anche il tempo ha bisogno di un'origine. Noah fa partire il cronometro della telecamera quando il carrello passa davanti alla tacca 0, ma potrebbe scegliere l'istante in cui l'addetta esce dalla porta, o mezzogiorno. L'istante zero è un'altra convenzione. Con le due convenzioni insieme, ogni fotogramma del filmato diventa una coppia di numeri $(t,\ x)$.

## Un carrello lungo un metro e mezzo {#punto}

Il carrello è lungo circa un metro e mezzo, e in ogni fotogramma occupa più di una tacca. Quale punto del carrello ha la posizione $x$? Noah sceglie lo spigolo anteriore della ruota destra, che si riconosce bene in tutte le immagini, e decide di seguire soltanto quel punto. È la scelta che la fisica chiama modello del punto materiale: un oggetto esteso viene rappresentato da un solo punto, e il suo moto da quello del punto. Il modello funziona quando tutte le parti dell'oggetto si muovono allo stesso modo, come accade per un carrello che avanza senza ruotare, e quando le dimensioni dell'oggetto sono piccole rispetto alle distanze che interessano.

Leggere la posizione dal filmato comporta anche un'incertezza. Le tacche distano dieci metri, e la posizione fra due tacche si stima a occhio, con l'aiuto delle giunture delle lastre del pavimento, larghe un metro. Noah stima di leggere ogni posizione entro mezzo metro. Ogni numero della tabella che segue porta con sé questa incertezza, anche se, per semplicità, la tabella non la ripete.

## La tabella e la legge oraria {#tabella}

Dal filmato Noah ricava, ogni dieci secondi, la posizione del carrello:

| $t$ (s) | 0 | 10 | 20 | 30 | 40 | 50 | 60 |
|---|---|---|---|---|---|---|---|
| $x$ (m) | 12 | 24 | 36 | 48 | 60 | 72 | 84 |

La tabella è una legge oraria scritta per punti: associa a ogni istante una posizione. All'istante zero il carrello era già alla posizione 12 m, perché l'addetta aveva cominciato a spingere prima che Noah accendesse la telecamera. La traiettoria è la retta della strada; la legge oraria dice in più come il carrello la percorre nel tempo. Traiettoria e legge oraria sono due informazioni distinte: due carrelli possono percorrere la stessa traiettoria con leggi orarie diversissime.

## Spostamento, distanza, velocità media {#velocita}

Lo spostamento fra due istanti è la differenza fra le posizioni, $\Delta x = x_2 - x_1$, con il suo segno: positivo se l'oggetto si è mosso verso le tacche crescenti, negativo se si è mosso all'indietro. Fra $t = 0$ e $t = 60$ s lo spostamento del carrello vale $84 - 12 = 72$ m. Se il carrello fosse arrivato all'hangar e poi tornato indietro, lo spostamento avrebbe potuto essere piccolo o nullo anche dopo un lungo percorso: la distanza percorsa, sempre positiva, conta invece tutti i metri fatti, in avanti e all'indietro.

La velocità media in un intervallo è il rapporto fra lo spostamento e la durata dell'intervallo:

$$ v_m = \frac{\Delta x}{\Delta t} = \frac{x_2 - x_1}{t_2 - t_1} . $$

Per il carrello vale $72/60 = {{vm|1}}$ m/s. In chilometri all'ora si moltiplica per 3,6, perché un metro al secondo corrisponde a 3600 metri in un'ora, cioè a 3,6 km: circa {{vk|1}} km/h, il passo di una persona che cammina con un carico. La velocità media ha un segno, come lo spostamento: un carrello che torna verso le cupole ha velocità media negativa.

## Il moto rettilineo uniforme {#uniforme}

Noah nota una regolarità nella tabella: in ogni intervallo di dieci secondi il carrello avanza di dodici metri. Calcola la velocità media fra due istanti qualsiasi della tabella, per esempio fra 10 e 40 secondi, o fra 20 e 30, e ottiene sempre 1,2 m/s. Un moto in cui la velocità media è la stessa in ogni intervallo si chiama moto rettilineo uniforme.

La definizione richiede una cura che Galileo mise in evidenza nei Discorsi del 1638. Un moto è uniforme se gli spazi percorsi in tempi uguali sono uguali, per qualsiasi scelta di tempi uguali. La precisazione serve: un oggetto potrebbe percorrere dodici metri in ogni intervallo di dieci secondi, contati dall'inizio, e muoversi a scatti dentro ciascun intervallo, veloce nei primi cinque secondi e fermo negli altri cinque. Con intervalli di dieci secondi sembrerebbe uniforme; con intervalli di cinque si scoprirebbe che non lo è. Per affermare che un moto è uniforme bisogna sapere, o almeno supporre, che la regolarità vale anche su intervalli più piccoli di quelli misurati.

Se la velocità $v$ è costante, la posizione cresce di $v\,\Delta t$ in ogni intervallo $\Delta t$, e la legge oraria si scrive

$$ x(t) = x_0 + v\,t , $$

dove $x_0$ è la posizione all'istante zero. Per il carrello di Noah, $x(t) = 12 + 1{,}2\,t$, con $x$ in metri e $t$ in secondi. La formula riassume la tabella e la estende: dice dove sarà il carrello fra 80 secondi, se continua allo stesso modo, e quando arriverà alla tacca 310.

## Il grafico posizione-tempo {#grafico}

Riportando i punti della tabella su un piano, con il tempo sull'asse orizzontale e la posizione su quello verticale, si ottiene il grafico posizione-tempo. Per un moto uniforme i punti stanno su una retta. La pendenza della retta, cioè il rapporto fra la variazione verticale e quella orizzontale fra due suoi punti, è proprio la velocità: $\Delta x/\Delta t$. Il punto in cui la retta incontra l'asse verticale è la posizione iniziale $x_0$.

Il grafico si legge a colpo d'occhio. Una retta più ripida indica un moto più veloce; una retta orizzontale un oggetto fermo; una retta che scende un moto all'indietro, con velocità negativa. Due rette che si incrociano indicano due oggetti che si trovano nello stesso punto nello stesso istante: un incontro, o un sorpasso. Il secondo capitolo del pianeta userà proprio questi incroci per costruire gli orari del trenino della miniera.

Conviene ricordare che il grafico non è la traiettoria. Il carrello si muove lungo una retta orizzontale, la strada; la retta inclinata del grafico vive in un piano astratto, con il tempo su un asse. Un oggetto fermo ha come grafico una retta orizzontale lunga quanto il tempo di osservazione, eppure non si muove affatto.

## Dalla strada al pianeta {#pianeta}

Il trenino della miniera percorre un rettilineo di 1200 metri a una velocità costante di 6 m/s, imposta dal regolamento: lo attraversa in ${{tl|0}}$ secondi, poco più di tre minuti. Il moto uniforme è un'idealizzazione, perché all'inizio e alla fine il treno accelera e frena, ma per la maggior parte del rettilineo la descrive molto bene.

Due moti uniformi molto più veloci servono alla colonia ogni giorno. La luce nel vuoto si muove a 299 792 458 metri al secondo, un valore esatto per definizione del metro; nell'atmosfera sottile di {{pianeta}} rallenta in modo trascurabile. Il suono, invece, è molto più lento. Nell'aria del pianeta, fredda e ricca di anidride carbonica, viaggia a circa {{cs|0}} metri al secondo, meno che nell'aria della Terra al livello del mare, dove supera i 340. Quando un geyser della valle erutta, la colonna di vapore si vede quasi subito, e il boato arriva qualche secondo dopo. Un ritardo di cinque secondi corrisponde a una distanza di circa {{dg|0}} metri. Un modulo successivo trasforma questa osservazione in una misura.

## Che cosa portare con sé {#portare}

Per descrivere un moto su una retta servono un'origine, un verso, un'unità e un orologio. La legge oraria associa a ogni istante una posizione, e si rappresenta con una tabella, una formula o un grafico. Lo spostamento ha un segno, la distanza percorsa no. La velocità media è il rapporto fra spostamento e durata; se è la stessa in ogni intervallo, anche piccolo, il moto è uniforme, la legge oraria è $x = x_0 + vt$ e il grafico posizione-tempo è una retta con pendenza uguale alla velocità.

## Domande di controllo {#controllo}

::: esercizio Quando arriva all'hangar [base]
Con la legge oraria $x(t) = 12 + 1{,}2\,t$, quando arriva il carrello alla tacca 310? Dove si trovava 5 s prima che Noah accendesse la telecamera?
>>> soluzione
$310 = 12 + 1{,}2\,t$ dà $t = 298/1{,}2 \approx 248$ s. A $t = -5$ s la posizione era $12 - 6 = 6$ m: il tempo negativo indica un istante precedente l'origine scelta.
:::

::: esercizio Andata e ritorno [base]
Un operaio va dalla tacca 50 alla tacca 250 in 160 s e torna alla tacca 150 in altri 80 s. Calcola spostamento, distanza percorsa e velocità media sull'intero intervallo.
>>> soluzione
Lo spostamento vale $150 - 50 = 100$ m, la distanza percorsa $200 + 100 = 300$ m. La velocità media vale $100/240 \approx 0{,}42$ m/s, mentre la velocità scalare media vale $300/240 = 1{,}25$ m/s.
:::
