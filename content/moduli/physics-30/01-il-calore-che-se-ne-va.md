---
id: m01
titolo: Il calore che se ne va
sottotitolo: Capitolo di campo nella sala tecnica del borgo, dove l'ingegnera che cura il bilancio termico delle cupole mostra su uno schermo il calore che esce dalle pareti di notte, per capire come l'energia attraversa il vuoto sotto forma di radiazione, perché ogni corpo irraggia secondo la quarta potenza della sua temperatura, che cosa significano emissività e corpo nero e come si costruisce una cupola che non disperde il suo calore verso il cielo
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: irraggiamento ed emissività; corpo nero; legge di Stefan-Boltzmann
fonti: Libro della galassia, capitolo «Radiazione termica e luce delle stelle», paragrafi «Prima di cominciare», «Il calore che attraversa il vuoto», «Il corpo nero» ed «Errori frequenti»
c-hpa: pPa/100
c-pg: 5.67e-8*T^4
---
## La mappa del calore {#mappa}

Nella sala tecnica del borgo di {{colonia}}, Elin Gustafsson mostra a Samuele Vianello lo schermo collegato alle termocamere montate sulle torri. È notte, e fuori la temperatura del ghiaccio è scesa sotto i sessanta gradi sotto zero. Sullo schermo le cupole appaiono come macchie colorate: le pareti spesse e isolate sono quasi del colore del ghiaccio, mentre le finestre, i portelli e le giunture brillano di un giallo vivo. Samuele chiede che cosa vedano le termocamere, visto che fuori è buio. Elin risponde che vedono il calore che se ne va, sotto forma di luce invisibile, e che il suo lavoro consiste nel fare in modo che ne vada via il meno possibile.

## Tre strade per il calore {#strade}

Il calore passa da un corpo caldo a uno più freddo per tre strade. Nella conduzione passa da molecola a molecola attraverso un materiale, come lungo un cucchiaio immerso in una tazza calda. Nella convezione viaggia con un fluido che si muove, come l'aria calda che sale sopra un termosifone. Nell'irraggiamento viaggia sotto forma di onde elettromagnetiche, che si propagano senza bisogno di un mezzo e attraversano il vuoto. È per irraggiamento che l'energia della stella arriva al pianeta, attraverso centinaia di milioni di chilometri di spazio vuoto.

Sul pianeta l'irraggiamento conta più che sulla Terra. L'atmosfera ha una pressione di circa {{hpa|0}} ettopascal, una quarantina di volte meno di quella terrestre, e un'aria così rarefatta porta via poco calore per convezione. Una parete esterna, una tuta, una piastra metallica lasciata all'aperto perdono calore soprattutto irraggiando verso il cielo e verso il ghiaccio.

## La quarta potenza {#potenza}

Ogni corpo che si trovi a una temperatura assoluta $T$ emette radiazione, per il solo fatto di essere caldo. La potenza emessa da una superficie di area $A$ vale

$$P = \varepsilon\sigma A T^4,$$

dove $\sigma = 5{,}67 \times 10^{-8}$ watt per metro quadrato e per kelvin alla quarta è la costante di Stefan-Boltzmann, e $\varepsilon$, l'emissività, è un numero fra zero e uno che dice quanto bene la superficie irraggia. La temperatura va sempre espressa in kelvin: zero gradi Celsius sono 273 kelvin, e una parete a venti gradi è a 293 kelvin.

La dipendenza dalla quarta potenza è fortissima. Raddoppiando la temperatura assoluta, la potenza diventa sedici volte maggiore. Una parete a 293 kelvin con emissività vicina a uno emette circa 420 watt per metro quadrato; il ghiaccio del pianeta, alla temperatura media di circa 226 kelvin, ne emette circa {{pg|0}}; il filamento di una lampada a incandescenza, a 2800 kelvin, circa ottomila volte più della parete. Anche i corpi freddi irraggiano: un blocco di ghiaccio a zero gradi Celsius emette circa trecento watt per metro quadrato, sotto forma di radiazione infrarossa che l'occhio non vede.

## Dare e ricevere {#scambio}

Samuele osserva che anche lui, allora, dovrebbe emettere molta energia: la sua pelle è a una trentina di gradi, circa 305 kelvin, e la legge dà circa cinquecento watt per metro quadrato. Con quasi due metri quadrati di pelle, sono quasi mille watt, dieci volte più di quanto il suo corpo produca a riposo. Elin gli spiega perché la sua temperatura resta stabile. Anche le pareti della stanza irraggiano, e la sua pelle assorbe la loro radiazione. Se l'ambiente è a temperatura $T_a$, la potenza assorbita vale $\varepsilon\sigma A T_a^4$, con la stessa emissività, e la potenza netta che il corpo perde è

$$P_{\text{netta}} = \varepsilon\sigma A\,(T^4 - T_a^4).$$

In una stanza a venti gradi la differenza fra le quarte potenze è piccola, e la perdita netta della pelle scende a un centinaio di watt. Un corpo che si trova alla stessa temperatura dell'ambiente emette e assorbe la stessa potenza, e la sua temperatura resta costante. Nel 1860 il fisico tedesco Gustav Kirchhoff stabilì che un buon emettitore è anche un buon assorbitore: l'emissività di una superficie a una certa lunghezza d'onda è uguale alla sua capacità di assorbire la radiazione di quella stessa lunghezza d'onda.

## Il corpo nero {#corponero}

Una superficie con emissività uguale a uno assorbe tutta la radiazione che la colpisce, a ogni lunghezza d'onda, e irraggia quanto più è possibile a una data temperatura. I fisici la chiamano corpo nero. La migliore realizzazione pratica è una cavità con un piccolo foro: la luce che entra rimbalza molte volte sulle pareti interne e viene quasi tutta assorbita prima di riuscire a uscire, e il foro appare nero, più nero di qualunque vernice. Se le pareti della cavità vengono scaldate, dal foro esce la radiazione in equilibrio con le pareti, la radiazione di corpo nero, il cui spettro dipende soltanto dalla temperatura e resta lo stesso qualunque sia il materiale.

Molti oggetti di tutti i giorni sono quasi corpi neri nell'infrarosso, anche se non lo sembrano alla luce visibile. La pelle umana ha un'emissività di circa 0,98, qualunque sia il suo colore: il colore che vediamo riguarda la luce visibile riflessa, mentre la radiazione termica di un corpo a trecento kelvin sta tutta nell'infrarosso. Il ghiaccio, la neve, l'acqua, la vernice bianca e quella nera hanno emissività fra 0,9 e 0,99 nell'infrarosso termico. Sono invece cattivi emettitori i metalli lucidi: l'alluminio lucidato ha un'emissività di pochi centesimi, e per questo irraggia pochissimo anche quando è caldo.

## Come si veste una cupola {#cupola}

Il lavoro di Elin consiste nell'usare queste regole. La superficie esterna delle cupole è rivestita da strati di pellicola metallizzata separati da veli sottili, le stesse coperte isolanti che avvolgono i satelliti. Ogni strato lucido ha un'emissività bassissima e irraggia poco verso lo strato successivo, e il calore che attraversa la coperta per irraggiamento si riduce di decine di volte. Le finestre sono doppie, con un rivestimento trasparente alla luce visibile e riflettente nell'infrarosso, che rimanda all'interno la radiazione termica delle stanze. Sullo schermo delle termocamere le pareti rivestite appaiono fredde, perché la loro superficie esterna emette poco; le giunture e i portelli, dove la coperta si interrompe, appaiono calde.

Il problema opposto riguarda le macchine. I compressori, gli impianti elettrici e gli impianti di riciclo producono calore che va smaltito, e in un'aria così sottile i ventilatori servono a poco. Per questo il borgo ha radiatori: grandi pannelli verniciati di nero opaco, con emissività vicina a uno, rivolti verso il cielo. Un radiatore a venti gradi che guarda un cielo freddo disperde circa quattrocento watt per ogni metro quadrato, e il borgo ne ha centinaia.

## Il conto di una notte {#conto}

Elin mostra a Samuele un conto che fa ogni inverno. La superficie esterna di una cupola grande misura circa trecento metri quadrati. Se fosse verniciata di bianco, con emissività 0,9, a venti gradi sotto zero, cioè 253 kelvin, e guardasse un cielo che le rimanda la radiazione di un corpo a 150 kelvin, perderebbe per irraggiamento circa 180 watt per metro quadrato, in tutto più di cinquanta chilowatt. Con la pellicola metallizzata, di emissività 0,05, la stessa superficie ne perde una decina per metro quadrato, circa tre chilowatt. La differenza vale l'energia che la centrale del borgo dovrebbe produrre in più ogni notte d'inverno, ed è la ragione per cui le cupole brillano come specchi.

## Il cielo freddo {#cielo}

Samuele chiede quanto sia freddo il cielo. Elin spiega che il cielo notturno del pianeta irraggia poco verso il suolo: l'atmosfera sottile emette un poco di radiazione infrarossa, soprattutto nelle bande dell'anidride carbonica, e oltre l'atmosfera c'è lo spazio, la cui radiazione corrisponde a pochi kelvin. Un oggetto che guarda il cielo riceve molto meno di quanto emette, e di notte si raffredda sotto la temperatura dell'aria che lo circonda. Sulla Terra succede lo stesso nelle notti limpide, quando l'erba si copre di brina anche se l'aria resta di qualche grado sopra lo zero, mentre le nuvole, che irraggiano verso il basso come una coperta tiepida, evitano la brina.

## Riassunto {#riassunto}

Il calore viaggia per conduzione, convezione e irraggiamento; l'irraggiamento attraversa il vuoto, e su un pianeta con un'atmosfera sottile domina le perdite delle superfici esterne. Una superficie di area $A$ a temperatura assoluta $T$ emette $\varepsilon\sigma AT^4$, con $\sigma = 5{,}67 \times 10^{-8}$ W/(m²K⁴), e assorbe $\varepsilon\sigma AT_a^4$ dall'ambiente; la perdita netta è proporzionale a $T^4 - T_a^4$. Per Kirchhoff un buon emettitore è un buon assorbitore. Un corpo nero ha emissività uno, e il suo spettro dipende soltanto dalla temperatura; nell'infrarosso la pelle, il ghiaccio e le vernici sono quasi corpi neri, i metalli lucidi no. Le cupole usano coperte di strati lucidi per trattenere il calore e radiatori neri per smaltirlo, e di notte ogni oggetto che guarda il cielo si raffredda sotto la temperatura dell'aria.

## Domande di controllo {#controllo}

::: esercizio Il doppio della temperatura [base]
Di quanto cresce la potenza emessa da una superficie se la sua temperatura passa da 250 K a 500 K?
>>> soluzione
Cresce di $2^4 = 16$ volte.
:::

::: esercizio Il radiatore [medio]
Un radiatore nero di 2,0 m², con emissività 0,95, sta a 20 °C e guarda un cielo che gli rimanda la radiazione di un corpo nero a 150 K. Quanta potenza netta disperde?
>>> soluzione
$P = 0{,}95 \times 5{,}67 \times 10^{-8} \times 2{,}0 \times (293^4 - 150^4) \approx 1{,}08 \times 10^{-7} \times (7{,}37 \times 10^{9} - 5{,}1 \times 10^{8}) \approx 740$ W.
:::

::: esercizio La piastra lucida [avanzato]
Una piastra di alluminio lucido, con emissività 0,05, e una piastra verniciata di nero, con emissività 0,95, sono entrambe a 300 K. Di quante volte la seconda irraggia più della prima, e quale delle due conviene per una coperta isolante?
>>> soluzione
Il rapporto delle potenze è il rapporto delle emissività, $0{,}95/0{,}05 = 19$. Per una coperta isolante conviene l'alluminio lucido, che irraggia diciannove volte meno.
:::
