---
id: m12
titolo: Idrogeno o metano
sottotitolo: Una stima con le entalpie di legame dell'energia liberata dai due propellenti delle navette di {{pianeta}}, per chilogrammo e per metro cubo, e di quanto conta l'ossigeno prodotto in loco
tipo: stima
livello: applica
minuti: 40
luogo: raro:cratere
concetti: entalpie di legame ed entalpie di reazione; legami multipli e ordine di legame; ordini di grandezza; energia di dissociazione ed energia di punto zero
fonti: G. P. Sutton, O. Biblarz, Rocket Propulsion Elements, 9ª edizione, Wiley, 2017, capitoli 3 e 5; K. Schmidt-Rohr, Why combustions are always exothermic, yielding about 418 kJ per mole of O2, Journal of Chemical Education 92 (2015) 2094-2099; M. W. Chase Jr., NIST-JANAF Thermochemical Tables, 4ª edizione, Journal of Physical and Chemical Reference Data, Monograph 9, 1998; L3Harris, scheda tecnica del motore RL10, 2024; Libro della galassia, capitolo «Legame covalente ed energia di legame», sezione «Energie di legame e reazioni»
---
## La scelta {#scelta}

Vicino al deposito dei propellenti di {{colonia}} si apre un cratere giovane, largo qualche decina di metri, scavato da un impatto recente in una regolite ancora chiara. Lautaro Salgado, l'ingegnere che gestisce il deposito, ci passa accanto ogni mattina, e il cratere gli ricorda quanta energia può liberarsi in un istante quando qualcosa va storto. Ora deve proporre al consiglio il propellente delle nuove navette: idrogeno liquido o metano liquido, entrambi da bruciare con l'ossigeno dell'impianto. Prima di consultare le tabelle dei motori, Lautaro fa una stima con le entalpie di legame, per capire da dove vengono le differenze.

## L'idrogeno {#idrogeno}

La reazione è $\mathrm{H_2} + \tfrac12\,\mathrm{O_2} \rightarrow \mathrm{H_2O}$. Si rompono un legame fra idrogeni, 436 kilojoule per mole, e mezzo doppio legame fra ossigeni, 249; si formano due legami fra ossigeno e idrogeno, 463 ciascuno. Il bilancio vale

$$\Delta H \approx (436 + 249) - 2 \times 463 = -241 \ \text{kJ/mol},$$

molto vicino al valore misurato per l'acqua gassosa, $-241{,}8$. Una mole di reagenti pesa circa 18 grammi, quindi la miscela stechiometrica libera circa 13,4 megajoule per chilogrammo.

## Il metano {#metano}

La reazione è $\mathrm{CH_4} + 2\,\mathrm{O_2} \rightarrow \mathrm{CO_2} + 2\,\mathrm{H_2O}$. Si rompono quattro legami fra carbonio e idrogeno, 413 ciascuno, e due doppi legami fra ossigeni, 498 ciascuno: in tutto 2648 kilojoule. Si formano i due doppi legami dell'anidride carbonica, 799 ciascuno, e quattro legami fra ossigeno e idrogeno: in tutto 3450. Il bilancio vale circa $-802$ kilojoule per mole, quasi esattamente il valore misurato. Una mole di reagenti pesa circa 80 grammi, e la miscela libera circa 10,0 megajoule per chilogrammo.

La differenza fra i due propellenti viene in gran parte dalla massa: l'idrogeno porta legami da rompere con atomi leggerissimi, mentre il carbonio del metano aggiunge dodici unità di massa per ogni molecola. Per chilogrammo di miscela vince l'idrogeno, di circa un terzo.

## Da dove viene l'energia {#origine}

Lautaro fa notare un dettaglio che rende la stima istruttiva. In entrambe le combustioni il legame che si rompe con più facilità, in proporzione, è quello della molecola di ossigeno: un doppio legame che vale 498 kilojoule, cioè 249 per ogni coppia di elettroni condivisa, mentre il doppio legame fra carbonio e ossigeno dell'anidride carbonica ne vale 799 e un legame semplice fra ossigeno e idrogeno 463. La molecola di ossigeno è insolitamente debole per un legame doppio, e i prodotti che contengono ossigeno legato all'idrogeno o al carbonio sono molto più stabili. È questa differenza che rende esotermiche quasi tutte le combustioni con l'ossigeno, e che fa liberare ai combustibili organici un'energia quasi uguale per ogni mole di ossigeno consumata. Klaus Schmidt-Rohr, analizzando nel 2015 più di cinquecento composti, ha trovato un valore medio di circa 418 kilojoule per mole di ossigeno, con l'acqua liquida fra i prodotti; per il metano, con l'acqua gassosa, il conto della stima dà circa 401. Gli orbitali molecolari, discussi nel terzo capitolo, spiegano perché il legame dell'ossigeno è così debole: due dei suoi elettroni occupano orbitali di antilegame.

## Dall'energia alla velocità {#velocita}

Se tutta l'energia chimica si trasformasse in energia cinetica dei gas di scarico, la loro velocità varrebbe $v = \sqrt{2E}$, con $E$ l'energia per chilogrammo: circa 5,2 chilometri al secondo per l'idrogeno, 4,5 per il metano. I motori reali restano sotto questi limiti, perché una parte dei prodotti resta dissociata alle temperature della camera, una parte dell'energia resta come calore nei gas espulsi e l'ugello non espande i gas all'infinito. Il motore a idrogeno più diffuso negli stadi superiori raggiunge un impulso specifico di circa 465 secondi nel vuoto, cioè una velocità efficace di circa 4,6 chilometri al secondo; i migliori motori a metano arrivano a circa 380 secondi, cioè 3,7. il rapporto fra le velocità reali, circa 1,22, è un poco più grande di quello stimato, circa 1,16, perché anche i gas di scarico dell'idrogeno sono più leggeri e si espandono meglio.

## Per metro cubo {#volume}

Il quadro cambia quando si guarda al volume dei serbatoi. L'idrogeno liquido ha una densità di appena 71 chilogrammi per metro cubo, il metano liquido di circa 423, l'ossigeno liquido di 1141. Una miscela stechiometrica di idrogeno e ossigeno liquidi ha una densità media di circa 430 chilogrammi per metro cubo e contiene circa 5,7 gigajoule per metro cubo; quella di metano e ossigeno, con una densità media di circa 850, ne contiene circa 8,5. I serbatoi dell'idrogeno sono dunque molto più grandi e pesanti a parità di energia, e l'idrogeno, che bolle a 20 kelvin, richiede un isolamento molto migliore del metano, che bolle a 112.

## Il conto della colonia {#colonia}

Su {{pianeta}} l'ossigeno è prodotto in loco, mentre idrogeno e metano vanno in parte importati: l'impianto produce un po' di idrogeno dalle tracce di acqua della regolite, ma nessuna fonte locale di carbonio. Conta quindi la frazione della massa di propellente da importare. I motori lavorano lontano dal rapporto stechiometrico, e per proteggere le pareti della camera bruciano un eccesso di combustibile, con circa 5,9 chilogrammi di ossigeno per chilogrammo di idrogeno e circa 3,6 per chilogrammo di metano. La frazione importata è quindi circa un settimo per l'idrogeno e poco più di un quinto per il metano. Su questo punto l'idrogeno vince una seconda volta.

## La raccomandazione {#raccomandazione}

Lautaro raccomanda l'idrogeno per le navette che fanno la spola con l'orbita, dove contano la massa e l'energia per chilogrammo, e il metano per i mezzi di superficie, dove i serbatoi compatti e la conservazione più semplice contano di più. La stima con le entalpie di legame, precisa entro pochi punti percentuali in questi due casi, basta a spiegare l'origine delle differenze; i dettagli dei motori ne decidono il valore esatto.

## Domande {#esercizi}

::: esercizio La combustione del monossido [base]
Stima con le entalpie di legame l'energia liberata dalla reazione $\mathrm{CO} + \tfrac12\,\mathrm{O_2} \rightarrow \mathrm{CO_2}$, sapendo che il triplo legame del monossido di carbonio vale 1072 kilojoule per mole.
>>> soluzione
Si rompono 1072 e 249 kilojoule, in tutto 1321; si formano due doppi legami da 799, cioè 1598. Il bilancio vale circa $-277$ kilojoule per mole; il valore misurato è $-283$.
:::

::: esercizio Il serbatoio [medio]
Una navetta deve imbarcare 4000 megajoule di energia chimica. Quale volume di miscela stechiometrica serve con l'idrogeno e quale con il metano, secondo i valori per metro cubo del modulo?
>>> soluzione
Con l'idrogeno $4000/5700 \approx 0{,}70$ metri cubi; con il metano $4000/8500 \approx 0{,}47$ metri cubi, circa un terzo in meno.
:::
