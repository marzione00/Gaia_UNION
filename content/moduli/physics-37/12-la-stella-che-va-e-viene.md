---
id: m12
titolo: La stella che va e viene
sottotitolo: Dati di uno spettrometro rimasto acceso su una sonda caduta, che per un anno intero misurò la riga rossa dell'idrogeno di una stella lontana, per riconoscere nell'oscillazione della riga il moto del pianeta attorno alla sua stella e ricavarne la velocità orbitale, il raggio dell'orbita e la massa della stella
tipo: dati
livello: applica
minuti: 35
luogo: sito:sonda
concetti: serie spettrali e formula di Rydberg; righe delle stelle e temperatura
fonti: Libro della galassia, capitolo «Onde di materia, atomi e righe spettrali», paragrafi «Le serie spettrali» e «Le righe delle stelle»; i dati della sonda sono di fantasia, calcolati con i parametri dell'orbita del pianeta
c-vo: 2*pi*a*1.496e11/(year*86400)/1000
c-dl: 656.46*vo/299792.458
c-am: vo*year*86400/(2*pi)/1e6
c-ms: (vo*1000)^2*(a*1.496e11)/6.674e-11/1.989e30
c-t1: year/8
c-t2: year/4
c-t3: 3*year/8
c-t4: year/2
c-t5: 5*year/8
c-t6: 3*year/4
c-t7: 7*year/8
c-l0: 656.46*(1+12/299792.458)
c-l1: 656.46*(1+(12+vo*0.70711)/299792.458)
c-l2: 656.46*(1+(12+vo)/299792.458)
c-l3: 656.46*(1+(12+vo*0.70711)/299792.458)
c-l5: 656.46*(1+(12-vo*0.70711)/299792.458)
c-l6: 656.46*(1+(12-vo)/299792.458)
c-vs: vo*1000*MRel*3.003e-6/ms
c-yr: year/365.25
---
## Lo spettrometro della sonda {#sonda}

La sonda Isdu fu posata dalla prima spedizione su un altopiano roccioso a sud di {{colonia}}, per studiare il cielo da un luogo senza luci. Il suo spettrometro, chiuso in una camera sotto vuoto e puntato da uno specchio orientabile, osservava ogni notte una stella lontana e brillante, una stella bianca di tipo A, scelta perché la sua riga rossa dell'idrogeno, H alfa, è intensa e netta. Le misure andarono avanti per più di un anno del pianeta, finché una tempesta rovesciò lo specchio. Lavinia Corbetta ha recuperato l'archivio e lo ha dato a Tobia Merlini con una domanda: perché la riga di una stella lontanissima si sposta avanti e indietro?

## I dati {#dati}

La tabella riporta, per otto date distribuite lungo l'anno del pianeta, la lunghezza d'onda misurata del centro della riga H alfa, nel vuoto. In laboratorio, da una sorgente ferma, la stessa riga cade a 656,460 nanometri.

| Giorno dell'anno | Lunghezza d'onda (nm) |
|---|---|
| 0 | {{l0|3}} |
| {{t1|0}} | {{l1|3}} |
| {{t2|0}} | {{l2|3}} |
| {{t3|0}} | {{l3|3}} |
| {{t4|0}} | {{l0|3}} |
| {{t5|0}} | {{l5|3}} |
| {{t6|0}} | {{l6|3}} |
| {{t7|0}} | {{l5|3}} |

Tobia nota subito due cose. Le misure sono in media un po' più lunghe di 656,460 nanometri, e oscillano: crescono fino a un massimo a un quarto d'anno, tornano al valore di partenza a metà anno, scendono a un minimo a tre quarti d'anno e risalgono. Il ciclo dura esattamente un anno del pianeta.

## Due moti {#moti}

Lavinia lo guida a separare due moti. La riga si sposta per l'effetto Doppler: per velocità piccole rispetto a quella della luce, lo spostamento relativo $\Delta\lambda/\lambda$ è uguale alla velocità di allontanamento divisa per $c$. La media delle misure, circa {{l0|3}} nanometri, è più lunga del valore di laboratorio di circa 0,026 nanometri: la stella lontana si allontana dal sistema del pianeta a circa 12 chilometri al secondo. Questa parte è costante.

L'oscillazione, invece, segue l'anno del pianeta, un ritmo che la stella lontana ignora del tutto. Viene dal pianeta stesso, che corre attorno alla sua stella. Quando il pianeta, nella sua orbita, si allontana dalla direzione della stella lontana, la riga si sposta verso il rosso; mezzo anno dopo, quando le corre incontro, verso il blu. L'ampiezza dell'oscillazione misura quindi la velocità orbitale del pianeta, a patto che la stella lontana stia vicino al piano dell'orbita, come quella scelta dalla sonda.

## La velocità del pianeta {#velocita}

Il massimo e il minimo distano circa {{l2|3}} meno {{l6|3}} nanometri, e la semiampiezza vale circa {{dl|3}} nanometri. Divisa per 656,46 e moltiplicata per la velocità della luce, dà una velocità orbitale di circa {{vo|1}} chilometri al secondo. Sulla Terra lo stesso fenomeno sposta le righe delle stelle di circa 30 chilometri al secondo nel corso dell'anno, e gli astronomi lo correggono in ogni misura di velocità stellare.

## L'orbita e la stella {#orbita}

Da qui si arriva lontano. In un'orbita circolare il pianeta percorre in un anno una circonferenza di raggio $r$, e la velocità vale $2\pi r/P$. Con un anno di {{year|1}} giorni terrestri, il raggio dell'orbita risulta di circa {{am|0}} milioni di chilometri. La stella deve fornire la forza centripeta: $GM/r^2=v^2/r$, cioè $M=v^2r/G$. Con i numeri della sonda la massa della stella risulta circa {{ms|2}} volte quella del Sole, un valore tipico per una stella bianco-gialla di tipo F.

Tobia osserva con meraviglia che la massa della propria stella è scritta nella luce di un'altra stella, a distanze enormi. Lavinia aggiunge che la misura funziona all'inverso con i pianeti di altre stelle: il moto di un pianeta fa oscillare la sua stella attorno al centro di massa comune, e gli spettrografi più stabili, sulla Terra, misurano oscillazioni di meno di un metro al secondo nelle righe stellari, abbastanza per scoprire pianeti di poche masse terrestri.

## Le cautele {#cautele}

Lavinia indica a Tobia tre cautele. La prima: la sonda misurava nel vuoto, e il valore di riferimento è quello nel vuoto; confrontare con il valore nell'aria, 656,28 nanometri, produrrebbe un errore di decine di chilometri al secondo, come insegna un caso dell'avamposto di Cari. La seconda: la rotazione del pianeta aggiunge un'oscillazione di qualche centinaio di metri al secondo nel corso di ogni giorno, che si toglie misurando sempre alla stessa ora. La terza: un'orbita leggermente ellittica deformerebbe la sinusoide, e i dati della sonda sono troppo pochi per misurarla.

## La risposta della stella {#risposta}

Tobia chiede se anche il pianeta faccia muovere la sua stella. Lavinia risponde che sì: stella e pianeta girano attorno al centro di massa comune, e la velocità della stella sta a quella del pianeta come la massa del pianeta sta a quella della stella. Con una massa di {{MRel|2}} masse terrestri e una stella di {{ms|2}} masse solari, la stella di {{colonia}} oscilla di circa {{vs|2}} metri al secondo, qualche centimetro al secondo, con un periodo di {{yr|1}} anni terrestri. Un astronomo di un altro sistema che volesse scoprire il pianeta da quelle righe dovrebbe misurare spostamenti di qualche decimiliardesimo della lunghezza d'onda.

Sulla Terra questa misura, fatta nel verso opposto, ha rivelato centinaia di pianeti. Nel 1995 Michel Mayor e Didier Queloz trovarono il primo attorno a una stella simile al Sole, 51 Pegasi b, da un'oscillazione di circa 59 metri al secondo che si ripeteva ogni quattro giorni e un quarto. Giove fa oscillare il Sole di circa 12 metri al secondo in dodici anni, la Terra di circa nove centimetri al secondo in un anno. Lo spettrografo ESPRESSO, al Very Large Telescope, è stato costruito per arrivare a una precisione di una decina di centimetri al secondo, vicina a quella necessaria per un pianeta come quello di {{colonia}}.

## Domande di controllo {#controllo}

::: esercizio La velocità della stella lontana [base]
La media delle misure supera il valore di laboratorio di 0,026 nm. A quale velocità di allontanamento corrisponde?
>>> soluzione
$v=c\,\Delta\lambda/\lambda=3{,}00\times10^5\times0{,}026/656{,}46\approx12$ km/s.
:::

::: esercizio La velocità del pianeta [medio]
La semiampiezza dell'oscillazione vale {{dl|3}} nm. Quale velocità orbitale ne risulta?
>>> soluzione
$v=3{,}00\times10^5\times{{dl|3}}/656{,}46\approx{{vo|1}}$ km/s.
:::

::: esercizio La massa della stella [avanzato]
Con la velocità orbitale dell'esercizio precedente e un anno di {{year|1}} giorni, si calcolino il raggio dell'orbita e la massa della stella, con $G=6{,}67\times10^{-11}$ N·m²/kg² e una massa solare di $1{,}99\times10^{30}$ kg.
>>> soluzione
$r=vP/(2\pi)\approx{{am|0}}$ milioni di km; $M=v^2r/G$, circa {{ms|2}} masse solari.
:::
