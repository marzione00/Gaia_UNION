---
id: m09
titolo: Da dove viene la formula della capacità
sottotitolo: La derivazione di Van Slyke e il suo massimo
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:cristalli
concetti: capacità tamponante; equazione di Henderson-Hasselbalch; costante di dissociazione acida; coppia coniugata; pKa
fonti: D. D. Van Slyke, On the Measurement of Buffer Values, Journal of Biological Chemistry 52 (1922) 525-570; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Cengage, 2014, capitolo 9; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafo 17-3; Libro della galassia, capitolo «Soluzioni tampone», sezione «Capacità tamponante»
---

## Che cosa si vuole dimostrare {#scopo}

La formula della capacità tamponante,

$$\beta = 2{,}303\,C\,\frac{K_a[\mathrm{H^+}]}{(K_a + [\mathrm{H^+}])^2} ,$$

compare nei manuali senza derivazione, e la derivazione è breve e chiarisce da dove vengono i due fatti che il capitolo usa: il massimo al pKa e il valore $0{,}576\,C$.

## Il punto di partenza {#partenza}

Si consideri una soluzione contenente una coppia coniugata, con concentrazione totale $C = [\mathrm{HA}] + [\mathrm{A^-}]$, a cui si aggiunge una quantità $n$ di base forte per litro.

Il bilancio di carica, trascurando gli ioni dell'acqua in prima approssimazione, dà che gli ioni del catione forte aggiunto devono essere bilanciati dalla base coniugata formata, quindi

$$n = [\mathrm{A^-}] - [\mathrm{A^-}]_0 ,$$

cioè ogni mole di base aggiunta converte una mole di acido in base coniugata.

La frazione della coppia che si trova nella forma basica si ricava dalla costante di dissociazione:

$$[\mathrm{A^-}] = C\,\frac{K_a}{K_a + [\mathrm{H^+}]} .$$

## La derivazione {#derivazione}

La capacità è la derivata di $n$ rispetto al pH:

$$\beta = \frac{\mathrm{d}n}{\mathrm{d\,pH}} = \frac{\mathrm{d}[\mathrm{A^-}]}{\mathrm{d\,pH}} .$$

Conviene passare per la concentrazione di ioni idrogeno. Poiché $\mathrm{pH} = -\log[\mathrm{H^+}]$, si ha

$$\frac{\mathrm{d\,pH}}{\mathrm{d}[\mathrm{H^+}]} = -\frac{1}{2{,}303\,[\mathrm{H^+}]} ,$$

dove il 2,303 è il logaritmo naturale di dieci, che compare ogni volta che si passa dai logaritmi decimali a quelli naturali.

Derivando l'espressione della base coniugata rispetto alla concentrazione di ioni idrogeno:

$$\frac{\mathrm{d}[\mathrm{A^-}]}{\mathrm{d}[\mathrm{H^+}]} = -\frac{C\,K_a}{(K_a + [\mathrm{H^+}])^2} .$$

Moltiplicando per la derivata inversa del pH, i due segni meno si elidono:

$$\beta = \frac{C\,K_a}{(K_a + [\mathrm{H^+}])^2} \times 2{,}303\,[\mathrm{H^+}] = 2{,}303\,C\,\frac{K_a[\mathrm{H^+}]}{(K_a + [\mathrm{H^+}])^2} .$$

## Il massimo {#massimo}

Per trovare dove la capacità è massima si deriva rispetto alla concentrazione di ioni idrogeno e si annulla.

Conviene semplificare la notazione ponendo $h = [\mathrm{H^+}]$ e osservando che la funzione da massimizzare è $h/(K_a+h)^2$, perché il resto è costante.

$$\frac{\mathrm{d}}{\mathrm{d}h}\frac{h}{(K_a+h)^2} = \frac{(K_a+h)^2 - h\cdot 2(K_a+h)}{(K_a+h)^4} = \frac{K_a - h}{(K_a+h)^3} .$$

La derivata si annulla per $h = K_a$, cioè per pH uguale al pKa, ed è positiva prima e negativa dopo, quindi quello è un massimo.

Sostituendo $h = K_a$ nella formula:

$$\beta_{\max} = 2{,}303\,C\,\frac{K_a^2}{(2K_a)^2} = \frac{2{,}303\,C}{4} = 0{,}5758\,C .$$

Il valore spiega la regola pratica: la capacità massima vale poco meno di sei decimi della concentrazione totale della coppia.

## La forma con il rapporto {#rapporto}

La formula si riscrive in modo che mostra meglio la dipendenza dal rapporto fra le due specie.

Ponendo $r = [\mathrm{A^-}]/[\mathrm{HA}] = K_a/h$, con qualche passaggio si ottiene

$$\beta = 2{,}303\,C\,\frac{r}{(1+r)^2} ,$$

che ha il massimo per $r = 1$ e vale un quarto del coefficiente, come prima.

La forma mostra che la capacità dipende soltanto dal rapporto, cioè dalla distanza dal pKa, mentre il valore assoluto del pH resta fuori. Un tampone acetato a pH 4,74 e un tampone borato a pH 9,24 hanno la stessa capacità a parità di concentrazione totale, pur lavorando cinque unità di pH più in là.

## Il contributo dell'acqua {#acqua}

La derivazione ha trascurato gli ioni dell'acqua, e la trascuratezza è lecita nella regione centrale del pH e cade agli estremi.

La formula completa comprende due termini aggiuntivi:

$$\beta = 2{,}303\left(\frac{C\,K_a h}{(K_a+h)^2} + h + \frac{K_w}{h}\right) .$$

Il termine $h$ conta a pH acido, dove gli ioni idrogeno liberi sono abbondanti e assorbono base da soli; il termine $K_w/h$ conta a pH basico, per la ragione simmetrica.

A pH 2 il termine completo $2{,}303\,h$ vale 0,023 moli al litro per unità di pH, cioè più di quanto dia un tampone 0,010 molari al proprio pKa. Un acido forte diluito, a pH basso, è esso stesso un tampone. La stessa cosa vale per una base forte diluita a pH alto, e questo è il motivo per cui le curve di titolazione hanno tratti piatti anche alle estremità.

Pietro Sandri fa notare che la conseguenza pratica è una sola: per tamponare sotto pH 2 o sopra pH 12 basta un acido o una base forte, e nessuna coppia coniugata serve.

## La capacità di una miscela di coppie {#miscela}

La derivazione si estende alle soluzioni che contengono più coppie, e il risultato è semplice e utile.

Poiché la capacità è una derivata, e la derivata di una somma è la somma delle derivate, la capacità di una miscela è la somma delle capacità delle singole coppie:

$$\beta_{\text{tot}} = 2{,}303\left(\sum_i \frac{C_i K_i h}{(K_i + h)^2} + h + \frac{K_w}{h}\right) .$$

La formula spiega il funzionamento del tampone universale descritto nel capitolo sulla preparazione: sommando coppie con pKa distribuiti si ottiene una capacità quasi uniforme su un intervallo ampio.

La formula spiega anche un fatto che il modulo sui dati del circuito mostra: la capacità misurata su un'acqua reale è la somma dei contributi di tutte le coppie presenti, comprese quelle che nessuno ha messo di proposito. Attribuirla interamente al tampone aggiunto sovrastima quel tampone.

Il caso del punto D del circuito, a pH 9,4, è l'esempio. La capacità misurata vale 0,0009, e il calcolo mostra che il contributo della prima coppia del carbonato vale 0,00001 e quello della seconda 0,00082: la capacità osservata viene quasi interamente dalla coppia che a quel pH sta entrando in funzione, invece che da quella che ci si aspetterebbe.

## Una verifica numerica {#verifica}

La formula si verifica sui dati dell'esperienza del modulo sull'esperimento, e il confronto è l'esercizio che Linnea assegna.

Il tampone acetato 0,100 molari, al suo pKa, ha una capacità calcolata di $0{,}576 \times 0{,}100 = 0{,}0576$ moli al litro per unità di pH.

La misura sperimentale, ricavata dall'aggiunta di 1,00 millimole in cinquanta millilitri con una variazione di pH di 0,37 unità, dà 0,054.

Lo scarto del sette per cento ha due cause, che gli studenti devono distinguere. La prima è che la misura è una media su un tratto finito, dove la capacità media è minore del massimo. La seconda è la forza ionica, che nel tampone 0,100 molari vale 0,050 molari e riduce leggermente il valore effettivo.

Il contributo delle due cause si separa ripetendo la misura con aggiunte dieci volte più piccole: lo scarto residuo è allora quello dovuto alla forza ionica. La classe di quest'anno ha trovato 0,0565 con aggiunte da 0,10 millimoli, cioè uno scarto residuo del due per cento.

## Domande {#esercizi}

::: esercizio Il 2,303 [base]
Da dove viene il fattore 2,303 nella formula?
>>> soluzione
Dal passaggio fra logaritmi decimali e naturali: la derivata del pH rispetto alla concentrazione di ioni idrogeno contiene $1/(\ln 10 \cdot [\mathrm{H^+}])$, e $\ln 10 = 2{,}303$.
:::

::: esercizio Il massimo [medio]
Mostra che la capacità è massima quando le due specie sono equimolari.
>>> soluzione
Derivando $h/(K_a+h)^2$ si ottiene $(K_a-h)/(K_a+h)^3$, che si annulla per $h = K_a$. A quella concentrazione il rapporto fra base coniugata e acido vale uno, cioè le due specie sono equimolari.
:::

::: esercizio La stessa capacità a pH diversi [medio]
Perché un tampone acetato a pH 4,74 e uno borato a pH 9,24 hanno la stessa capacità, a parità di concentrazione?
>>> soluzione
Perché la capacità dipende dal rapporto fra le due specie, cioè dalla distanza dal pKa, invece che dal pH in sé. Entrambi lavorano al proprio pKa, quindi entrambi al massimo.
:::

::: esercizio L'acido forte come tampone [avanzato]
Perché un acido forte diluito a pH 2 ha una capacità tamponante apprezzabile?
>>> soluzione
Perché il termine $2{,}303\,h$ della formula completa vale 0,023 moli al litro per unità di pH a pH 2. Gli ioni idrogeno liberi, abbondanti a quel pH, assorbono la base aggiunta senza bisogno di una coppia coniugata.
:::
