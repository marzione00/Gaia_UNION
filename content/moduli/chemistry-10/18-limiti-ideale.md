---
id: m18
titolo: Fin dove regge il gas ideale
sottotitolo: Sotto un arco di roccia vicino a {{colonia}}, Mattias Lund e Darko Vuković mettono alla prova l'equazione di stato e quella di van der Waals con l'azoto, l'elio e l'anidride carbonica dell'aria di {{pianeta}}, e cercano i confini di ciascun modello
tipo: limiti
livello: approfondisci
minuti: 50
luogo: raro:arco
concetti: equazione di stato dei gas ideali; gas reali e fattore di compressibilità; equazione di van der Waals; temperatura critica e liquefazione; modello cinetico e temperatura; ordini di grandezza
fonti: P. Atkins, J. de Paula, J. Keeler, Atkins' Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 1C; J. H. Dymond, K. N. Marsh, R. C. Wilhoit, K. C. Wong, Virial Coefficients of Pure Gases, Landolt-Börnstein IV/21A, Springer, 2002; R. Span, W. Wagner, A new equation of state for carbon dioxide, Journal of Physical and Chemical Reference Data 25 (1996) 1509-1596; Libro della galassia, capitolo «Gas e stato aeriforme», sezione «I gas reali»
---
## Un arco e un modello {#arco}

A nord di {{colonia}}, il vento ha scavato in una cresta di arenaria un arco di roccia alto come una casa di più piani. Mattias Lund vi porta la classe per una lezione insolita, insieme a Darko Vuković. Un arco di pietra regge finché la sua forma segue la linea delle spinte, spiega Mattias; se il carico cambia troppo, la stessa forma non basta più. Con i modelli dei gas accade qualcosa di simile: ciascuno regge entro certe condizioni, e la lezione consiste nel trovarle.

## Le ipotesi del gas ideale {#ipotesi}

L'equazione $PV = nRT$ nasce da due ipotesi del modello cinetico: le molecole sono punti senza volume, e fra un urto e l'altro non si attirano né si respingono. Entrambe sono false, ma diventano buone approssimazioni quando le molecole sono lontane fra loro rispetto alle loro dimensioni e si muovono così in fretta che le attrazioni contano poco. All'aria di {{pianeta}}, a sedici bar, una mole di gas occupa circa 1,5 litri, e la distanza media fra due molecole è di circa 1,4 nanometri, meno di quattro volte il loro diametro. Sulla Terra, a un bar, la stessa distanza è di circa 3,4 nanometri. Le molecole dell'aria di {{pianeta}} sono quindi abbastanza vicine perché le loro attrazioni si facciano sentire.

## Il fattore di compressibilità {#z}

Per misurare quanto un gas si discosta dal modello ideale si usa il fattore di compressibilità, $Z = PV/nRT$. Darko porta i valori misurati in laboratorio per tre gas a sedici bar e 19 gradi:

| Gas | $Z$ misurato | $Z$ di van der Waals |
|---|---|---|
| Elio | 1,008 | 1,015 |
| Azoto | 0,997 | 0,989 |
| Anidride carbonica | 0,92 | 0,925 |

Per l'elio e l'azoto l'equazione ideale sbaglia di meno di un per cento: per la maggior parte dei calcoli della colonia, le camere stagne, i palloni sonda, le bombole d'aria, è più che sufficiente. Per l'anidride carbonica lo scarto è di circa l'otto per cento, e diventa importante quando servono numeri precisi, per esempio nel bilancio dei gas di una serra.

## Che cosa fa l'equazione di van der Waals {#vdw}

Nel 1873 van der Waals corresse l'equazione ideale con due costanti:

$$\left(P + \frac{a n^2}{V^2}\right)(V - nb) = nRT .$$

La costante $b$ tiene conto del volume proprio delle molecole, che riduce lo spazio in cui si muovono; la costante $a$ tiene conto delle attrazioni, che riducono la forza degli urti contro le pareti. L'elio, con molecole piccole e quasi senza attrazioni, ha un $a$ minuscolo, e il volume proprio prevale: $Z$ supera 1. L'anidride carbonica, con molecole grandi e polarizzabili, ha un $a$ grande, e le attrazioni prevalgono: $Z$ scende sotto 1.

La tabella mostra che l'equazione di van der Waals coglie il verso dello scarto per tutti e tre i gas, mentre ne sbaglia a volte l'entità. Per l'azoto prevede uno scarto quasi quattro volte più grande di quello misurato. La ragione è che le costanti $a$ e $b$ si ricavano dal punto critico del gas, a $-147$ gradi per l'azoto, e descrivono bene il gas vicino a quelle condizioni; a temperatura ambiente, molto lontano dal punto critico, l'azoto si comporta quasi come un gas ideale, e l'equazione esagera le attrazioni.

## L'anidride carbonica vicino al punto critico {#critico}

L'anidride carbonica, a 19 gradi, si trova poco sotto la sua temperatura critica, 31 gradi. Comprimendola a temperatura costante, a circa 56 bar comincia a liquefarsi. Lì il modello ideale fallisce del tutto: prevede un gas che si comprime sempre, mentre in realtà il volume crolla di colpo, a pressione costante, fino al volume del liquido. L'equazione di van der Waals, invece, prevede la liquefazione, e con le costanti dell'anidride carbonica dà una temperatura critica di 31 gradi e una pressione critica di 74 bar, vicine ai valori misurati. Ma sbaglia altrove: prevede al punto critico un fattore di compressibilità di 0,375, mentre il valore misurato è 0,274, e dà densità del liquido sbagliate di decine di per cento. Per i calcoli precisi, come quelli delle bombole del laboratorio, Darko usa equazioni di stato con decine di parametri, ricavate da migliaia di misure.

## I limiti del modello cinetico {#cinetico}

Anche il modello cinetico ha i suoi confini. Tratta le molecole come palline rigide, mentre le molecole vere ruotano e vibrano, e assorbono una parte dell'energia: per questo scaldare una mole d'azoto a volume costante richiede circa 5/3 dell'energia necessaria per una mole di elio. Tratta gli urti come istantanei, e a sedici bar le molecole passano una frazione non trascurabile del tempo vicino ad altre molecole. E prevede che a temperature bassissime le molecole si fermino, mentre la meccanica quantistica assegna loro un moto residuo che le leggi classiche ignorano. Per l'aria di {{pianeta}} a 19 gradi, nessuno di questi effetti cambia i risultati delle leggi dei gas più di qualche per cento.

## La regola che Darko insegna {#regola}

Darko riassume i confini in una regola pratica. L'equazione ideale va bene, a meno dell'un per cento, per i gas lontani dalla liquefazione, come l'azoto, l'elio, l'argon e l'ossigeno a temperatura ambiente, fino a qualche decina di bar. Serve una correzione per i gas vicini alla loro temperatura critica, come l'anidride carbonica a temperatura ambiente, già a pochi bar. E serve un'equazione di stato accurata, invece di quella di van der Waals, quando si lavora vicino al punto critico o con i liquidi. La forma dell'arco, conclude Mattias guardando la roccia, regge perché qualcuno ha capito dove passano le spinte; un modello regge se si sa dove passano i suoi confini.

## Domande {#esercizi}

::: esercizio L'errore sulle moli [medio]
Una bombola da 10 litri contiene anidride carbonica a 16 bar e 19 gradi. Di quanto per cento sbaglia l'equazione ideale sul numero di moli, se il fattore di compressibilità vale 0,92?
>>> soluzione
Il numero vero è $n = PV/(ZRT)$: quello ideale è più piccolo di un fattore 0,92, cioè di circa l'8 per cento.
:::

::: esercizio La temperatura di Boyle [avanzato]
Nel modello di van der Waals, il fattore di compressibilità resta vicino a 1 a bassa pressione quando $T = a/(Rb)$. Calcola questa temperatura per l'azoto, con $a = 1{,}370$ litri al quadrato per bar per mole al quadrato, $b = 0{,}0387$ litri per mole e $R = 0{,}08314$ litri per bar per mole per kelvin, e confrontala con il valore misurato, circa 327 kelvin.
>>> soluzione
$T = 1{,}370/(0{,}08314 \times 0{,}0387) \approx 426$ kelvin, circa cento kelvin più del valore misurato: il modello esagera le attrazioni dell'azoto.
:::
