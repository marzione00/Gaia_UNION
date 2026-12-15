---
id: m11
titolo: Misurare una solubilità di due milligrammi
sottotitolo: Come il conduttimetro del laboratorio dell'avamposto di {{pianeta}} misura la solubilità dei sali più insolubili, il cloruro d'argento e il solfato di bario, dalla piccolissima corrente che i loro ioni trasportano, e perché l'aria del pianeta rende la misura quasi impossibile senza precauzioni
tipo: strumento
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: prodotto di solubilità; solubilità molare; equilibrio di solubilità; ordini di grandezza
fonti: F. Kohlrausch, F. Rose, Die Löslichkeit einiger schwer löslicher Körper im Wasser, beurtheilt aus der elektrischen Leitungsfähigkeit der Lösungen, Zeitschrift für physikalische Chemie 12 (1893) 234-243; D. R. Lide (a cura di), CRC Handbook of Chemistry and Physics, 85ª edizione, CRC Press, 2004, sezione 5, conducibilità ioniche limite; ASTM D1125-14, Standard Test Methods for Electrical Conductivity and Resistivity of Water; Libro della galassia, capitolo «Solubilità ed equilibrio eterogeneo», sezione «Dalla solubilità al prodotto di solubilità»
c-pco2: pBar*co2
---
## A che cosa serve {#scopo}

Nel laboratorio dell'avamposto a ovest di {{colonia}}, Sunniva Bakke vuole controllare il prodotto di solubilità del cloruro d'argento alla temperatura dell'avamposto, perché le tabelle che usa sono tutte a 25 gradi. Il problema è che una soluzione satura di cloruro d'argento contiene meno di due milligrammi di sale per litro: evaporare un litro e pesare il residuo darebbe un risultato pieno d'errori. Sunniva usa invece un metodo inventato alla fine dell'Ottocento da Friedrich Kohlrausch: misurare quanta corrente trasportano gli ioni disciolti.

## Il principio {#principio}

Una soluzione di ioni conduce la corrente, e la sua conducibilità è proporzionale al numero di ioni per unità di volume e alla loro mobilità. Per una soluzione molto diluita, la conducibilità $\kappa$ vale

$$\kappa = \Lambda_0\,c ,$$

dove $c$ è la concentrazione del sale e $\Lambda_0$ la sua conducibilità molare limite, la somma dei contributi dei suoi ioni, misurati una volta per tutte in soluzioni molto diluite. Per il cloruro d'argento, a 25 gradi, lo ione argento contribuisce circa 61,9 e lo ione cloruro circa 76,3 siemens per centimetro quadrato per mole: $\Lambda_0 \approx 138{,}2$. Misurando la conducibilità della soluzione satura, si ottiene la sua concentrazione, cioè la solubilità.

## La misura {#misura}

Sunniva prepara un poco di cloruro d'argento facendo precipitare nitrato d'argento con cloruro di sodio, e lo lava molte volte con acqua ultrapura, per togliere ogni traccia degli ioni in eccesso. Lo mette in una bottiglia con acqua ultrapura e lo agita per un giorno, a temperatura costante, finché la soluzione è satura. Poi ne misura la conducibilità: 1,90 microsiemens per centimetro. L'acqua ultrapura da sola ne dà 0,06, dovuti agli ioni dell'acqua stessa e alle tracce che nessuna purificazione toglie del tutto. La differenza, 1,84 microsiemens per centimetro, è dovuta agli ioni del cloruro d'argento:

$$s = \frac{\kappa - \kappa_{\mathrm{acqua}}}{\Lambda_0} = \frac{1{,}84\cdot10^{-6}}{138{,}2}\ \text{mol/cm}^3 \approx 1{,}33\cdot10^{-5}\ \text{mol/L} ,$$

e il prodotto di solubilità vale $s^2 \approx 1{,}77\cdot10^{-10}$, in accordo con le tabelle. Il fattore mille fra moli per centimetro cubo e moli per litro è la sola trappola del calcolo.

## Il solfato di bario {#bario}

Lo stesso metodo funziona per il solfato di bario, il sale con cui la medica della colonia prepara i mezzi di contrasto per le radiografie. I suoi ioni hanno due cariche ciascuno, e trasportano più corrente: la conducibilità molare limite vale circa 287 siemens per centimetro quadrato per mole. Con una solubilità di circa $1{,}04\cdot10^{-5}$ moli per litro, la soluzione satura conduce circa tre microsiemens per centimetro, più dell'acqua ultrapura e meno di qualunque acqua del rubinetto. Kohlrausch e Rose, nel 1893, misurarono così la solubilità di diversi sali poco solubili, fra cui proprio il solfato di bario e il cloruro d'argento.

## Il nemico dell'aria {#aria}

La misura ha un nemico invisibile: l'anidride carbonica dell'aria. Sciolta nell'acqua, forma acido carbonico, che libera ioni idrogeno e bicarbonato, e questi conducono la corrente. Sulla Terra, un'acqua ultrapura lasciata all'aria arriva in poche ore a circa un microsiemens per centimetro, quanto metà del segnale del cloruro d'argento. Su {{pianeta}}, dove l'anidride carbonica ha una pressione parziale di circa {{pco2|3}} bar, più di cento volte quella terrestre, un'acqua in equilibrio con l'aria esterna arriverebbe a circa quindici microsiemens per centimetro: otto volte il segnale da misurare. Per questo Sunniva prepara tutte le soluzioni in una cappa riempita d'azoto, usa bottiglie chiuse e una cella di misura a tenuta, e controlla l'acqua ultrapura subito prima di ogni misura.

## Le altre cautele {#cautele}

La conducibilità cambia di circa il due per cento per ogni grado, perché gli ioni si muovono più in fretta nell'acqua calda: la cella dello strumento ha un termometro, e la temperatura va registrata con ogni lettura. Il sale deve essere puro e lavato, perché anche un milligrammo per litro di un sale solubile rimasto nel precipitato produrrebbe un segnale paragonabile a quello cercato. E il metodo vale soltanto per i sali poco solubili: per quelli più solubili, la conducibilità non è più proporzionale alla concentrazione, perché gli ioni si ostacolano a vicenda.

## Altri modi di misurare {#altri}

La conducibilità funziona bene per i sali che liberano soltanto i propri ioni in un'acqua molto pura. Per altri casi il laboratorio usa strumenti diversi. Il fluoruro si misura con un elettrodo che ha come membrana un cristallo di fluoruro di lantanio: il potenziale dell'elettrodo dipende dal logaritmo della concentrazione dello ione fluoruro, e lo strumento la legge anche in un'acqua che contiene molti altri ioni. I metalli si misurano con uno spettrometro a plasma, fino a frazioni di microgrammo per litro. Ciascun metodo ha il suo campo: la conducibilità per le soluzioni sature di sali puri, l'elettrodo per uno ione specifico, lo spettrometro per le tracce di molti elementi insieme.

## Che cosa misurava Kohlrausch {#kohlrausch}

Friedrich Kohlrausch dedicò gran parte della sua carriera alla conducibilità delle soluzioni. Negli anni Settanta dell'Ottocento scoprì che, nelle soluzioni molto diluite, ogni ione contribuisce alla conducibilità in modo indipendente dagli altri: il contributo dello ione cloruro è lo stesso nel cloruro di sodio, nel cloruro di potassio e nel cloruro d'argento. È la legge che permette di calcolare la conducibilità molare limite di un sale che non si può sciogliere abbastanza per misurarla direttamente, sommando i contributi dei suoi ioni ricavati da sali solubili. Senza quella legge, il metodo di Sunniva non avrebbe un numero con cui dividere.

## Domande {#esercizi}

::: esercizio La solubilità dal segnale [medio]
Una soluzione satura di bromuro d'argento, con $\Lambda_0 \approx 140$ siemens per centimetro quadrato per mole, ha una conducibilità di 0,162 microsiemens per centimetro, mentre l'acqua ultrapura ne ha 0,060. Calcola la solubilità e il prodotto di solubilità.
>>> soluzione
$s = 0{,}102\cdot10^{-6}/140 \times 1000 \approx 7{,}3\cdot10^{-7}$ moli per litro; $K_{\mathrm{sp}} = s^2 \approx 5{,}3\cdot10^{-13}$.
:::

::: esercizio Il segnale del solfato di bario [medio]
Quale conducibilità ha una soluzione satura di solfato di bario, con $s = 1{,}04\cdot10^{-5}$ moli per litro e $\Lambda_0 = 287$, prima di sommare quella dell'acqua?
>>> soluzione
$\kappa = 287 \times 1{,}04\cdot10^{-5}/1000 \approx 2{,}98\cdot10^{-6}$ siemens per centimetro, circa tre microsiemens.
:::

::: esercizio L'acqua contaminata [medio]
Se l'acqua ultrapura, esposta per errore all'aria del laboratorio, arrivasse a 1,0 microsiemens per centimetro, di quanto per cento si sbaglierebbe la solubilità del cloruro d'argento usando il vecchio valore dell'acqua, 0,06?
>>> soluzione
Il segnale attribuito al sale sarebbe $1{,}90 - 0{,}06 = 1{,}84$ invece di $1{,}90 - 1{,}00 = 0{,}90$: la solubilità sarebbe sovrastimata di circa il cento per cento, cioè raddoppiata.
:::
