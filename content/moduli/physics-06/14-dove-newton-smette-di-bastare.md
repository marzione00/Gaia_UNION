---
id: m14
titolo: Dove Newton smette di bastare
sottotitolo: Velocità vicine a quella della luce, oggetti grandi come un atomo, riferimenti che ruotano e forze che viaggiano, letti nei registri di navigazione di una vecchia sonda
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:sonda
concetti: limiti del modello newtoniano; sistemi di riferimento inerziali; terzo principio e coppie di interazione; secondo principio della dinamica; massa inerziale
fonti: Libro della galassia, capitolo «Forze e leggi di Newton», paragrafo «Fin dove vale il modello newtoniano»; U. Le Verrier, Théorie du mouvement de Mercure, Annales de l'Observatoire de Paris (1859); A. Einstein, Erklärung der Perihelbewegung des Merkur aus der allgemeinen Relativitätstheorie, Sitzungsberichte der Preußischen Akademie der Wissenschaften (1915); N. Ashby, Relativity in the Global Positioning System, Living Reviews in Relativity (2003); R. P. Feynman, R. B. Leighton, M. Sands, The Feynman Lectures on Physics, volume II, capitolo 27
c-gam1: 1/sqrt(1-0.1^2)
c-gam5: 1/sqrt(1-0.5^2)
c-gam9: 1/sqrt(1-0.9^2)
c-gsonda: (1/sqrt(1-(50000/2.99792458e8)^2)-1)
c-lel: 6.626e-34/(9.109e-31*1e6)*1e9
c-lrov: 6.626e-34/(900*1)
c-ms: a^3/(year/365.25)^2
c-prec: 6*pi*1.32712e20*(a^3/(year/365.25)^2)/(2.99792458e8^2*a*1.495979e11)*(36525/year)*206264.8
---
## Il registro della sonda {#sonda}

Sull'altopiano orientale, a mezza giornata di cammino dalla colonia, giace una sonda automatica arrivata decenni prima dei coloni, quando il sistema era ancora soltanto un punto rosso nei cataloghi. La squadra della colonia ne ha recuperato la memoria di bordo, e Yusuf Demir l'ha fatta leggere ai ragazzi dell'officina per un motivo preciso. Il programma di navigazione della sonda calcolava la traiettoria con le leggi di Newton, ed era abbastanza preciso da posarla a pochi chilometri dal punto previsto; in quattro punti, però, il programma aggiungeva correzioni che le leggi di Newton non prevedono. Quei quattro punti segnano i confini del modello newtoniano.

## Primo confine: le velocità molto alte {#velocita}

Il secondo principio, nella forma $\vec F = m\,\vec a$, implica che una forza costante, applicata abbastanza a lungo, porti un corpo a velocità arbitrariamente grandi. La relatività ristretta, formulata da Einstein nel 1905, afferma invece che nessun corpo dotato di massa raggiunge la velocità della luce, $c \approx 3{,}00 \times 10^8$ m/s. Il secondo principio resta valido in una forma più generale, come legame fra la forza e la variazione della quantità di moto, purché la quantità di moto sia scritta come $\vec p = \gamma\, m\, \vec v$, con il fattore

$$ \gamma = \frac{1}{\sqrt{1 - v^2/c^2}} . $$

Il fattore $\gamma$ misura quanto la meccanica di Newton si allontana da quella relativistica. A un decimo della velocità della luce vale circa {{gam1|4}}, una correzione di mezzo punto percentuale; a metà della velocità della luce vale circa {{gam5|3}}; a nove decimi supera 2, con circa {{gam9|2}}. Alla velocità di crociera della sonda, circa 50 km/s, $\gamma$ differisce da 1 per circa {{gsonda}}: una quantità così piccola che il programma di navigazione poteva ignorarla nella dinamica.

Nel calcolo del tempo, invece, lo stesso programma doveva tenerne conto. Gli orologi di bordo di una sonda veloce, e lontana dalla stella, scorrono a un ritmo diverso da quelli della base che la segue, per effetto combinato della velocità e della gravità. Il caso terrestre più noto è quello dei satelliti GPS: secondo l'analisi di Neil Ashby, i loro orologi, rispetto a quelli a terra, guadagnano circa 38 microsecondi al giorno, e senza correzione l'errore sulla posizione crescerebbe di una decina di chilometri al giorno.

## Secondo confine: le dimensioni molto piccole {#piccolo}

Le leggi di Newton descrivono corpi che hanno, in ogni istante, una posizione e una velocità definite, e seguono una traiettoria. Alla scala degli atomi questa descrizione cessa di funzionare. La meccanica quantistica associa a ogni particella una lunghezza d'onda, la lunghezza d'onda di de Broglie, pari alla costante di Planck divisa per la quantità di moto: quando la lunghezza d'onda è confrontabile con le dimensioni della regione in cui la particella si muove, il concetto di traiettoria perde significato.

Un elettrone che si muove a un milione di metri al secondo ha una lunghezza d'onda di circa {{lel|2}} nanometri, paragonabile alle dimensioni di un atomo: dentro un atomo, l'elettrone si comporta come un'onda, e la meccanica di Newton dà risultati sbagliati anche nell'ordine di grandezza. Il rover della colonia, 900 chilogrammi a un metro al secondo, ha una lunghezza d'onda di circa {{lrov}} metri, miliardi di miliardi di volte più piccola di un nucleo atomico: per il rover la meccanica quantistica e quella di Newton coincidono, e usare la seconda è del tutto legittimo. I circuiti della sonda, invece, funzionavano grazie a fenomeni quantistici, e nessun calcolo newtoniano avrebbe potuto progettarli.

## Terzo confine: i riferimenti accelerati {#riferimenti}

Le leggi di Newton valgono nei sistemi di riferimento inerziali, quelli in cui un corpo libero da forze si muove di moto rettilineo uniforme. Un riferimento solidale con il suolo di {{pianeta}} è inerziale soltanto per approssimazione, perché il pianeta ruota su sé stesso e orbita attorno alla stella. In un riferimento che ruota, i corpi sembrano soggetti a forze che nessun altro corpo esercita, la forza centrifuga e la forza di Coriolis, e per queste forze il terzo principio resta privo di una reazione.

Per la maggior parte dei problemi dell'officina, l'effetto è trascurabile. All'equatore di {{pianeta}}, con un periodo di rotazione vicino a un giorno di circa {{dayH|1}} ore, l'accelerazione centrifuga vale pochi millesimi di quella di gravità. Per la sonda, che percorreva milioni di chilometri, il programma di navigazione lavorava in un riferimento centrato sulla stella e orientato sulle stelle lontane, l'approssimazione migliore disponibile di un riferimento inerziale.

## Quarto confine: la gravità forte e le orbite che ruotano {#gravita}

La legge di gravitazione di Newton prevede che un pianeta isolato attorno a una stella percorra un'ellisse fissa, che ritorna sempre uguale a sé stessa. Le perturbazioni degli altri pianeti fanno ruotare lentamente l'ellisse, e il punto di minima distanza dalla stella, il periastro, che per i pianeti del Sole si chiama perielio, avanza a ogni giro. Nel 1859 Urbain Le Verrier mostrò che il perielio di Mercurio avanza più di quanto le perturbazioni degli altri pianeti spieghino. L'eccesso, nella stima moderna, vale circa 43 secondi d'arco per secolo. Nel novembre 1915 Einstein calcolò l'avanzamento previsto dalla relatività generale, la sua nuova teoria della gravità, e trovò esattamente quell'eccesso.

La correzione relativistica cresce quando l'orbita è stretta e la stella è massiccia. {{pianeta}} orbita a circa {{a|3}} unità astronomiche da una stella di tipo {{stella}}, con una massa di circa {{ms|2}} masse solari, e compie un giro in circa {{year|1}} giorni. Per un'orbita quasi circolare, la formula della relatività generale prevede un avanzamento del periastro di circa {{prec|0}} secondi d'arco per secolo, parecchie volte quello di Mercurio. Il programma della sonda lo includeva nelle effemeridi del pianeta.

## Una crepa nel terzo principio {#terzo}

Un ultimo limite riguarda il terzo principio, ed è il più sottile. Il principio afferma che le forze di una coppia sono uguali e opposte in ogni istante. Se due corpi lontani interagiscono attraverso un campo, l'informazione sullo spostamento di uno dei due raggiunge l'altro alla velocità della luce, con un ritardo. Fra due cariche elettriche in moto, le forze magnetiche risultano in generale diverse in intensità o in direzione, e il terzo principio, nella sua forma newtoniana, fallisce. Come spiegano le lezioni di Feynman, la conservazione della quantità di moto sopravvive, a patto di attribuire una quantità di moto anche al campo elettromagnetico. Il terzo principio è il riflesso, per le interazioni istantanee e a contatto, di una legge più generale.

## Che cosa resta {#resta}

I quattro confini racchiudono un territorio vastissimo: tutti i corpi più grandi di una molecola, più lenti di qualche percento della velocità della luce, in campi gravitazionali deboli. In quel territorio vivono le macchine dell'officina, i corpi delle persone, i rover, le gru, i ponti e quasi tutta l'ingegneria. Le teorie successive includono quella di Newton come caso limite, e la riproducono con precisione dove essa funziona.

::: esercizio Il fattore della sonda [medio]
Con una velocità di 50 km/s, calcola $v/c$ e spiega perché $\gamma - 1$ vale circa $\tfrac12 (v/c)^2$ quando la velocità è piccola rispetto a quella della luce.
>>> soluzione
$v/c \approx 1{,}67 \times 10^{-4}$. Per $x$ piccolo, $1/\sqrt{1-x} \approx 1 + x/2$; con $x = v^2/c^2$ si ottiene $\gamma - 1 \approx \tfrac12 (v/c)^2 \approx 1{,}4 \times 10^{-8}$.
:::

::: esercizio Mercurio con la stessa formula [avanzato]
L'avanzamento relativistico del perielio, per un'orbita quasi circolare, vale $6\pi G M/(c^2 a)$ radianti per giro. Con $GM = 1{,}327 \times 10^{20}$ m³/s² per il Sole, $a = 5{,}79 \times 10^{10}$ m e un periodo di 88,0 giorni, stima l'avanzamento di Mercurio in secondi d'arco per secolo.
>>> soluzione
Per giro: $6\pi \times 1{,}327 \times 10^{20} / (8{,}99 \times 10^{16} \times 5{,}79 \times 10^{10}) \approx 4{,}81 \times 10^{-7}$ rad. In un secolo i giri sono circa 415, e il totale è circa $2{,}0 \times 10^{-4}$ rad, cioè circa 41 secondi d'arco. L'eccentricità dell'orbita di Mercurio, trascurata qui, porta il valore a circa 43.
:::
