---
id: m14
titolo: Quando il gas smette di essere ideale
sottotitolo: Limiti del modello, discussi davanti a una bombola d'anidride carbonica liquida abbandonata nel campo della prima spedizione, con le isoterme di Thomas Andrews, l'equazione di van der Waals, il punto critico, il brinamento dell'aria del pianeta e la lunghezza d'onda termica che segna il confine fra gas classico e gas quantistico
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:spedizione
concetti: gas reali; limite classico; equazione del gas ideale; equipartizione dell'energia; distribuzione di Maxwell-Boltzmann
fonti: Libro della galassia, capitolo «Gas ideali», paragrafo «Teoria cinetica dei gas»; T. Andrews, «On the continuity of the gaseous and liquid states of matter», Philosophical Transactions of the Royal Society 159 (1869); J. D. van der Waals, «Over de continuïteit van den gas- en vloeistoftoestand», tesi di dottorato, Leida 1873
c-rid: 57.3e5*0.044/(8.314*293)
c-Z: abs(4.27e-5-0.364/(8.314*T))*pPa/(8.314*T)*1e4
c-tfr: 1/(1/194.7+ln(101.3/(pPa/1000))*8.314/25200)
c-tfc: 1/(1/194.7+ln(101.3/(pPa/1000))*8.314/25200)-273.15
c-lth: 6.626e-34/sqrt(2*pi*(0.044/6.022e23)*1.381e-23*T)*1e12
c-sp: (pPa/(1.381e-23*T))^(-1/3)*1e9
c-rat: round(sp*1e-9/(lth*1e-12)/10)*10
c-cub: (lth*1e-12/(sp*1e-9))^3*1e9
c-lhe: 6.626e-34/sqrt(2*pi*(0.004/6.022e23)*1.381e-23*4)*1e9
---
## La bombola che sciaguatta {#bombola}

Il Campo della prima spedizione è un gruppo di moduli smontati e di casse vuote su una spianata vicino alla costa, lasciato da chi arrivò sul pianeta prima della colonia. Fra le casse, Oluwaseun Adeyemi trova una bombola d'acciaio con la scritta «CO₂», e la porta nel laboratorio dei moduli. Il manometro segna circa 57 bar, e scuotendo la bombola si sente un liquido che sciaguatta all'interno.

Defne Kaya gli spiega che dentro c'è anidride carbonica liquida. A 20 °C, compressa sopra circa 57 bar, l'anidride carbonica diventa liquida, e nella bombola il liquido convive con il suo vapore. Oluwaseun prova a usare l'equazione del gas ideale per il vapore: a 57,3 bar e 293 K, la densità dovrebbe essere di circa {{rid|0}} kg/m³. Le tabelle danno per il vapore saturo, a quella temperatura, circa 194 kg/m³, quasi il doppio, e per il liquido circa 773. L'equazione che ha funzionato così bene nell'aria del pianeta, qui, sbaglia di un fattore due e non prevede affatto il liquido.

## Le isoterme di Andrews {#andrews}

Il primo a studiare con cura questo comportamento fu il chimico irlandese Thomas Andrews, che nel 1869 pubblicò le isoterme dell'anidride carbonica: le curve della pressione in funzione del volume a temperatura costante. A temperature alte le curve somigliavano alle iperboli della legge di Boyle. Sotto una certa temperatura, invece, comprimendo il gas si arrivava a un punto in cui cominciava a formarsi il liquido, e la pressione restava costante finché tutto il gas non si era liquefatto; poi saliva bruscamente, perché il liquido si comprime pochissimo.

Andrews trovò che il tratto orizzontale si accorciava al crescere della temperatura e spariva intorno ai 31 °C. Sopra quella temperatura, la temperatura critica, nessuna compressione separa più un liquido da un gas: la sostanza passa con continuità da uno stato rarefatto a uno denso. Per l'anidride carbonica il punto critico è a 31,0 °C e 73,8 bar. Andrews intitolò il suo lavoro alla continuità fra lo stato gassoso e quello liquido, e la parola continuità ritornò quattro anni dopo nel titolo di una tesi olandese.

## L'equazione di van der Waals {#vdw}

Nel 1873 Johannes Diderik van der Waals discusse a Leida una tesi di dottorato in cui proponeva una correzione all'equazione dei gas, che gli valse il premio Nobel nel 1910. Le correzioni sono due, e corrispondono alle due ipotesi del modello delle palline che cadono per prime.

La prima riguarda il volume delle molecole. Le molecole occupano uno spazio, e il volume disponibile al loro moto è il volume del recipiente meno quello delle molecole stesse: $V - nb$, dove $b$ è il volume proprio di una mole di molecole. La seconda riguarda le attrazioni. Le molecole vicine alla parete sono trattenute da quelle interne, e urtano la parete un po' meno forte; la pressione misurata è minore di quella ideale di un termine proporzionale al quadrato della densità, $a\,n^2/V^2$. L'equazione diventa

$$\left(p + \frac{a\,n^2}{V^2}\right)(V - nb) = nRT.$$

Per l'anidride carbonica $a \approx 0{,}364$ Pa·m⁶/mol² e $b \approx 4{,}27 \times 10^{-5}$ m³/mol. L'equazione di van der Waals riproduce qualitativamente le isoterme di Andrews, con un punto critico e una zona in cui il gas e il liquido coesistono. Quantitativamente è imprecisa, e oggi si usano equazioni più elaborate; il suo valore sta nel mostrare quali fisiche mancano al modello ideale.

Nell'aria del pianeta le correzioni di van der Waals sono minuscole. Il fattore di compressibilità, il rapporto fra $pV$ e $nRT$, differisce da uno di circa {{Z|0}} parti su diecimila. L'aria del pianeta è un gas ideale eccellente perché è rarefatta: le molecole sono lontane, il loro volume proprio è trascurabile e le attrazioni contano poco.

## Il brinamento {#brina}

C'è però un caso in cui l'aria del pianeta smette di essere ideale nel modo più netto. Alla pressione di {{pBar|3}} bar, l'anidride carbonica passa direttamente dal gas al solido a circa {{tfr|0}} K, cioè {{tfc|0}} °C. È la temperatura che il suolo raggiunge nelle notti polari, quando sulla calotta si forma la brina che il modulo sui dati del faro ha pesato. Avvicinandosi a quella temperatura le attrazioni fra le molecole diventano importanti, e il gas si condensa. Il modello ideale, che ignora le attrazioni, è incapace di descrivere il brinamento.

## Il limite classico {#classico}

La teoria cinetica tratta le molecole come palline classiche, con posizioni e velocità ben definite. La meccanica quantistica associa invece a ogni particella un'onda, con una lunghezza d'onda tanto maggiore quanto più la particella è leggera e lenta. In un gas a temperatura $T$, la lunghezza d'onda tipica, detta lunghezza d'onda termica, vale

$$\lambda_\text{th} = \frac{h}{\sqrt{2\pi m k_BT}}.$$

Il modello classico funziona quando questa lunghezza è molto minore della distanza media fra le molecole. Nell'aria del pianeta, per l'anidride carbonica, la lunghezza d'onda termica è di circa {{lth|0}} picometri, mentre la distanza media fra le molecole è di circa {{sp|1}} nanometri, circa {{rat|0}} volte di più. Il criterio preciso confronta il cubo dei due numeri, cioè il volume di un'onda con il volume a disposizione di ogni molecola: il rapporto vale circa {{cub|0}} miliardesimi. Le molecole si comportano come palline in modo eccellente.

Il confine si raggiunge con particelle leggere a temperature bassissime. Per l'elio a 4 K la lunghezza d'onda termica sale a circa {{lhe|2}} nanometri, paragonabile alla distanza fra gli atomi dell'elio liquido. In quelle condizioni l'elio mostra comportamenti che nessuna pallina classica potrebbe avere, come la superfluidità sotto i 2,17 K. Per gli elettroni di un metallo, ancora più leggeri, il limite classico fallisce già a temperatura ambiente.

## I modi che si spengono {#modi}

Lo stesso confine spiega il fallimento dell'equipartizione. Le vibrazioni di una molecola possono assorbire energia soltanto a gradini, di ampiezza $h\nu$. Se l'energia termica $k_BT$ è molto minore del gradino, gli urti quasi mai riescono a eccitare la vibrazione, e il modo resta spento. Per la vibrazione di piegamento dell'anidride carbonica il gradino corrisponde a una temperatura di circa 960 K; a temperatura ambiente il modo è eccitato soltanto in parte, e nel freddo del pianeta ancora meno. Per le vibrazioni dell'azoto, con un gradino di oltre 3000 K, il modo resta spento quasi del tutto, e il calore specifico dell'azoto resta vicino a $\tfrac{5}{2}R$.

## Riassunto {#riassunto}

L'equazione del gas ideale fallisce quando il gas è denso o vicino alla condensazione: nella bombola d'anidride carbonica a 57 bar sbaglia di un fattore due e ignora il liquido. Andrews misurò nel 1869 le isoterme dell'anidride carbonica e trovò il punto critico; van der Waals nel 1873 corresse l'equazione per il volume proprio delle molecole e per le loro attrazioni. Nell'aria rarefatta del pianeta le correzioni sono minuscole, finché il freddo polare non fa brinare il gas. Il modello classico vale quando la lunghezza d'onda termica è molto minore della distanza fra le molecole; fallisce per l'elio a pochi kelvin e per gli elettroni dei metalli, e i gradini quantistici spengono le vibrazioni molecolari al freddo.

## Domande di controllo {#controllo}

::: esercizio Sopra il punto critico [base]
Una bombola d'anidride carbonica viene scaldata a 40 °C. Si sente ancora il liquido sciaguattare?
>>> soluzione
No. A 40 °C l'anidride carbonica è sopra la temperatura critica di 31 °C, e il liquido e il gas diventano indistinguibili: la bombola contiene un fluido omogeneo.
:::

::: esercizio Il segno delle correzioni [medio]
A bassa densità, quale delle due correzioni di van der Waals prevale nell'anidride carbonica a {{T|0}} K, quella del volume proprio o quella delle attrazioni? Usa il confronto fra $b$ e $a/(RT)$.
>>> soluzione
$a/(RT) = 0{,}364/(8{,}314 \times {{T|0}}) \approx 1{,}9 \times 10^{-4}$ m³/mol, più di quattro volte $b$. Prevalgono le attrazioni, e il gas è un po' più comprimibile di un gas ideale.
:::

::: esercizio La lunghezza d'onda dell'idrogeno [avanzato]
Di quanto cambia la lunghezza d'onda termica passando dall'anidride carbonica all'idrogeno molecolare, alla stessa temperatura?
>>> soluzione
È inversamente proporzionale alla radice della massa: il rapporto vale $\sqrt{44/2} \approx 4{,}7$. L'idrogeno ha una lunghezza d'onda termica quasi cinque volte maggiore, ma nell'aria del pianeta resta comunque molto minore della distanza fra le molecole.
:::
