---
id: m12
titolo: I registri della radio di Neis
sottotitolo: Dati recuperati dal ricevitore radio della sonda Neis, posata sulla piana con un'antenna fissa che per mesi ha ascoltato il cielo, per ricavare dagli istanti dei massimi del fruscio della Galassia il giorno siderale e la lunghezza dell'anno del pianeta, e dalle intensità misurate a frequenze diverse la prova che l'emissione non è termica e che a frequenze molto basse il gas della Galassia la assorbe
tipo: dati
livello: applica
minuti: 35
luogo: sito:sonda
concetti: ricevitori radio; oscillazioni LC; risonanza e fattore di qualità
fonti: Libro della galassia, capitolo «Induzione, circuiti oscillanti e radio», paragrafi «Ricevitori per la radioastronomia» e «Ascoltare Giove»; i dati della sonda sono di fantasia, con andamenti simili a quelli misurati dai satelliti terrestri a bassa frequenza
---
## La sonda nella piana {#sonda}

La sonda Neis fu una delle prime macchine mandate su {{pianeta}}, molto prima della colonia. Atterrò su una piana di regolite, aprì un'antenna a dipolo lunga una decina di metri e per mesi ascoltò il cielo con un ricevitore che si sintonizzava a turno su cinque frequenze, fino a quando le batterie cedettero al freddo. Oggi la sonda è un guscio coperto di polvere a sud di {{colonia}}, ma la memoria del ricevitore è intatta. Tiziana Moretto ne ha estratto i registri e li porta a Matilde Rovelli, accanto ai resti della sonda, con due domande: quanto dura il giorno del pianeta rispetto alle stelle, e che tipo di emissione arriva dalla Galassia.

## I massimi della Galassia {#massimi}

L'antenna era fissa, e la rotazione del pianeta la faceva puntare ogni giorno verso le stesse regioni del cielo. Quando la regione centrale della Galassia passava sopra l'antenna, il fruscio raggiungeva il massimo. La tabella riporta gli istanti di otto massimi consecutivi a 5 megahertz, misurati con l'orologio della sonda in ore dall'inizio della serie.

| Massimo | Istante (ore) |
|---|---|
| 0 | 6,10 |
| 1 | 23,26 |
| 2 | 40,39 |
| 3 | 57,55 |
| 4 | 74,68 |
| 5 | 91,85 |
| 6 | 108,98 |
| 7 | 126,14 |

Matilde calcola gli intervalli fra un massimo e il successivo: 17,16, 17,13, 17,16, 17,13, 17,17, 17,13, 17,16 ore. Oscillano di qualche centesimo, perché ogni massimo è letto su una curva larga. Per ridurre l'errore conviene dividere l'intervallo totale per il numero di giorni: $(126{,}14 - 6{,}10)/7 = 17{,}149$ ore. È il **giorno siderale** del pianeta, il tempo che il pianeta impiega a ruotare una volta rispetto alle stelle.

## Il giorno della stella {#giorno}

I registri contengono anche il ricevitore puntato verso la stella, che segnava il proprio massimo quando la stella era più alta nel cielo della sonda. Quei massimi si ripetono ogni 17,22 ore: è il giorno solare, quello che la colonia usa per i suoi turni. La differenza fra i due giorni, circa 0,07 ore, poco più di quattro minuti, è la stessa che Karl Jansky notò sulla Terra fra le 24 ore del Sole e le 23 ore e 56 minuti del fruscio della Galassia. Il motivo è il moto del pianeta lungo l'orbita: in un giorno il pianeta avanza di un piccolo arco attorno alla stella, e per riportare la stella allo stesso punto del cielo deve ruotare un poco più di un giro completo.

## La lunghezza dell'anno {#anno}

Tiziana propone a Matilde di ricavare dai due giorni la lunghezza dell'anno. Per un pianeta che ruota nello stesso verso in cui percorre l'orbita, i tre periodi sono legati da

$$\frac{1}{T_{\rm sid}} = \frac{1}{T_{\rm sol}} + \frac{1}{T_{\rm anno}}.$$

Matilde ricava

$$\frac{1}{T_{\rm anno}} = \frac{1}{17{,}149} - \frac{1}{17{,}22} \approx 0{,}058312 - 0{,}058072 = 0{,}000240\ \text{h}^{-1},$$

cioè circa 4160 ore, 173 giorni terrestri. Il valore misurato con il moto della stella fra le costellazioni è di 171,9 giorni. Matilde è un po' delusa, ma Tiziana le fa notare quanto sia delicato il calcolo: si sottraggono due numeri quasi uguali, e un errore di un millesimo di ora sul giorno siderale cambia l'anno di quasi due giorni e mezzo. Ottenere l'anno con l'errore di un paio di giorni da otto massimi di un fruscio radio è un buon risultato.

## Perché i massimi sono larghi {#larghi}

Matilde osserva che ogni massimo occupa sul tracciato quasi un'ora, e chiede come si possa leggerne l'istante con un errore di qualche centesimo di ora. Tiziana le spiega che un dipolo corto riceve da una regione larga del cielo, decine di gradi, e che il fruscio cresce e cala lentamente mentre la Galassia attraversa quella regione. L'istante del massimo si trova adattando alla curva una forma regolare, una campana, e prendendone il centro: l'errore sul centro è molto minore della larghezza della campana, se il segnale è forte rispetto al rumore. Per questo il conto sui sette intervalli funziona.

## Il fruscio a cinque frequenze {#spettro}

La seconda tabella riporta, per ciascuna delle cinque frequenze, l'intensità del fruscio al massimo, espressa come temperatura di brillanza: la temperatura che dovrebbe avere un corpo nero per emettere, a quella frequenza, la stessa potenza.

| Frequenza (MHz) | Temperatura di brillanza (K) |
|---|---|
| 30 | $2{,}0\times10^{4}$ |
| 10 | $3{,}0\times10^{5}$ |
| 3 | $4{,}0\times10^{6}$ |
| 1 | $1{,}2\times10^{7}$ |
| 0,3 | $6\times10^{6}$ |

Matilde nota subito che le temperature sono enormi, milioni di kelvin, e crescono scendendo in frequenza. Un gas caldo, che emette per agitazione termica, avrebbe la stessa temperatura di brillanza a tutte le frequenze: la sua temperatura. Qui la temperatura cambia di centinaia di volte da una frequenza all'altra. Fra 30 e 10 megahertz cresce di 15 volte su un fattore 3 in frequenza, e Matilde ricava un andamento $T \propto f^{-2{,}5}$ circa. È la firma della radiazione di sincrotrone, emessa da elettroni velocissimi che spiraleggiano nei campi magnetici della Galassia, la stessa che Grote Reber riconobbe come non termica.

## Il gas che assorbe {#assorbimento}

L'ultima riga rompe la regola: a 0,3 megahertz la temperatura cala invece di crescere. Tiziana spiega che a frequenze così basse il gas ionizzato fra le stelle della Galassia comincia ad assorbire le onde radio, come una nebbia che si infittisce. Il fruscio che arriva a 0,3 megahertz viene soltanto dalle regioni più vicine, e il massimo dello spettro, intorno al megahertz, segna il punto in cui l'emissione e l'assorbimento si bilanciano. Sulla Terra questa parte dello spettro si può misurare soltanto con i satelliti, sopra la ionosfera. La sonda Neis l'ha misurata da terra, appoggiata sulla regolite di un pianeta senz'aria. Tiziana vuole ripetere la misura con le antenne di Palo, molto più sensibili, per tracciare una mappa del gas ionizzato nella regione della Galassia che circonda la stella del pianeta.

## Riassunto {#riassunto}

Gli istanti dei massimi del fruscio della Galassia registrati dalla sonda Neis danno, mediando su sette intervalli, un giorno siderale di 17,149 ore, più corto del giorno solare di 17,22 ore. Dalla relazione $1/T_{\rm sid} = 1/T_{\rm sol} + 1/T_{\rm anno}$ si ricava un anno di circa 173 giorni terrestri, vicino ai 171,9 misurati con l'astronomia, con un errore dovuto alla sottrazione di due numeri quasi uguali. Le temperature di brillanza del fruscio crescono scendendo in frequenza come $f^{-2{,}5}$ circa, segno di radiazione di sincrotrone, e calano sotto il megahertz per l'assorbimento del gas ionizzato della Galassia.

## Domande di controllo {#controllo}

::: esercizio L'anticipo quotidiano [base]
Di quanti minuti anticipa ogni giorno il massimo della Galassia rispetto al massimo della stella, con un giorno siderale di 17,149 h e un giorno solare di 17,22 h?
>>> soluzione
$17{,}22 - 17{,}149 = 0{,}071$ h, circa 4,3 minuti.
:::

::: esercizio L'andamento dello spettro [medio]
Calcola l'esponente $\alpha$ di $T \propto f^{-\alpha}$ fra 10 e 3 MHz con i dati della tabella. È vicino a quello fra 30 e 10 MHz?
>>> soluzione
$\alpha = \ln(4{,}0\times10^{6}/3{,}0\times10^{5})/\ln(10/3) = \ln13{,}3/\ln3{,}33 \approx 2{,}59/1{,}20 \approx 2{,}15$. È un poco più piccolo di 2,47: lo spettro comincia ad appiattirsi, come anticipo dell'assorbimento sotto il megahertz.
:::

::: esercizio La sensibilità dell'anno [avanzato]
Se il giorno siderale fosse 17,148 h invece di 17,149 h, quale anno si otterrebbe? Che cosa insegna il risultato sulla precisione necessaria?
>>> soluzione
$1/17{,}148 - 1/17{,}22 \approx 0{,}0583158 - 0{,}0580720 = 0{,}0002438$ h⁻¹, cioè circa 4102 ore, 171 giorni. Un millesimo di ora di differenza sul giorno siderale cambia l'anno di circa due giorni e mezzo: per ottenere l'anno al giorno bisogna conoscere il giorno siderale al decimillesimo di ora.
:::
