---
id: m02
titolo: L'equazione dei gas
sottotitolo: Capitolo di campo alla stazione meteorologica, dove un sacchetto chiuso portato fuori dalla camera stagna si gonfia fino a scoppiare e un pallone sonda sale nell'aria sottile, sulle leggi di Boyle, di Charles e di Gay-Lussac, sulla mole e sul numero di Avogadro, sull'equazione del gas ideale e sulle pressioni parziali di una miscela
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:stazione
concetti: leggi dei gas; equazione del gas ideale; mole e numero di Avogadro; pressioni parziali; distribuzione barometrica; scale termometriche
fonti: Libro della galassia, capitolo «Gas ideali», paragrafi «Temperatura e principio zero» e «Teoria cinetica dei gas»; A. Avogadro, «Essai d'une manière de déterminer les masses relatives des molécules élémentaires des corps», Journal de physique 73 (1811); J. Dalton, sulle miscele di gas, Memoirs of the Literary and Philosophical Society of Manchester 5 (1802)
c-fx: 100000/pPa*T/293
c-ni: 100000/(8.314*293)
c-no: pPa/(8.314*T)
c-mo: pPa/(8.314*T)*(co2*0.044+(1-co2)*0.028)*1000
c-mm: (co2*0.044+(1-co2)*0.028)*1000
c-nl: 100000*0.001/(1.381e-23*293)/1e22
c-pc: co2*pPa/1000
c-H: 8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000
c-p10: pPa/100*exp(-10/(8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000))
c-rn: 100000/(8.314*293)/(pPa/(8.314*T))
c-rd: 100000*0.029/(8.314*293)/(pPa/(8.314*T)*(co2*0.044+(1-co2)*0.028))
c-pr: round(co2*pPa/(420e-6*101325)/10)*10
c-vb: 2*pPa/(pPa*exp(-10/(8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000)))
---
## Il sacchetto che scoppiò {#sacchetto}

La stazione meteorologica di {{colonia}} è un modulo sigillato su una cresta di roccia sopra la banchisa, con un'antenna, un anemometro e una piccola rampa da cui Mateo Iturriaga lancia i palloni sonda. Oluwaseun Adeyemi vi arriva una mattina con un esperimento in mente. Prende un sacchetto di plastica, lo gonfia per un quarto nell'aria del modulo, lo chiude con un nodo stretto e lo porta con sé nella camera stagna. Quando la camera si svuota, il sacchetto si gonfia, si tende, e prima che la porta esterna si apra scoppia con un colpo secco.

Mateo ride e gli spiega che ogni nuovo arrivato fa lo stesso esperimento, una volta. La spiegazione richiede le leggi dei gas.

## Tre leggi {#leggi}

Lo stato di una certa quantità di gas è descritto da tre grandezze: la pressione $p$, il volume $V$ e la temperatura $T$. Fra il Seicento e l'Ottocento, misurandole a due a due mentre la terza restava costante, i fisici trovarono tre relazioni semplici per i gas rarefatti.

La prima è la legge di Boyle, del 1662: a temperatura costante, il prodotto della pressione per il volume resta costante, $pV = \text{costante}$. Dimezzando la pressione, il volume raddoppia. È la legge del sacchetto di Oluwaseun.

La seconda è la legge di Charles, studiata dal fisico francese Jacques Charles verso il 1787 e pubblicata da Joseph Louis Gay-Lussac nel 1802: a pressione costante, il volume di un gas è proporzionale alla temperatura assoluta, $V \propto T$. Un pallone gonfiato al caldo si sgonfia un poco al freddo.

La terza è la legge di Gay-Lussac, o di Amontons: a volume costante, la pressione è proporzionale alla temperatura assoluta, $p \propto T$. È la legge del termometro a gas.

Le tre leggi si riassumono in una sola: per una quantità fissa di gas, il rapporto $pV/T$ resta costante.

## Il sacchetto, rifatto con i numeri {#conto}

Oluwaseun rifà il conto. Nel modulo l'aria è a circa 100 kPa e 293 K; fuori, a {{pBar|3}} bar e {{T|0}} K. Se il sacchetto, chiuso, contiene sempre la stessa aria, il rapporto $pV/T$ resta lo stesso, e il volume finale vale

$$V_2 = V_1\,\frac{p_1}{p_2}\,\frac{T_2}{T_1} \approx {{fx|0}}\,V_1.$$

Un sacchetto gonfio per un quarto dovrebbe diventare più di cinque volte più grande del suo volume pieno: la plastica cede molto prima. Il freddo esterno riduce un poco l'espansione, ma la differenza di pressione domina. È la ragione per cui nella colonia ogni contenitore che passa per la camera stagna è rigido o aperto, e per cui le tute dei coloni sono recipienti a pressione, costruiti per reggere la differenza fra il gas che contengono e l'aria sottile di fuori.

## La mole e il numero di Avogadro {#mole}

Le tre leggi riguardano una quantità fissa di gas. Per confrontare quantità diverse serve un'ultima idea, che il fisico piemontese Amedeo Avogadro propose nel 1811: volumi uguali di gas diversi, alla stessa temperatura e pressione, contengono lo stesso numero di molecole. Un litro di anidride carbonica e un litro d'azoto, nelle stesse condizioni, hanno lo stesso numero di molecole, anche se il primo pesa più del secondo.

Per contare le molecole i chimici usano la [mole](unit:physics-18#s-6-6), una quantità che contiene un numero fisso di particelle, il numero di Avogadro, $N_A = 6{,}022 \times 10^{23}$. Dal 2019, nel Sistema internazionale, questo numero è fissato esattamente per definizione. Una mole di una sostanza ha una massa in grammi uguale alla sua massa molecolare: 44 grammi per l'anidride carbonica, 28 per l'azoto, 32 per l'ossigeno. L'aria del pianeta, quasi tutta anidride carbonica, ha una massa molare di circa {{mm|1}} grammi per mole; quella dei moduli, simile all'aria terrestre, circa 29.

## L'equazione del gas ideale {#equazione}

Le leggi dei gas e l'ipotesi di Avogadro si riuniscono in un'unica equazione, l'[equazione del gas ideale](unit:physics-18#s-6-6):

$$pV = nRT,$$

dove $n$ è il numero di moli e $R = 8{,}314$ J/(mol·K) è la costante dei gas, uguale per tutti i gas. L'equazione si può scrivere anche contando le molecole, $pV = Nk_BT$, con la costante di Boltzmann $k_B = R/N_A = 1{,}381 \times 10^{-23}$ J/K.

L'equazione permette di calcolare quanto gas c'è in un volume. Nell'aria dei moduli, a 100 kPa e 293 K, un metro cubo contiene circa {{ni|1}} moli; un litro, circa {{nl|2}} × 10²² molecole. Fuori, nell'aria del pianeta, un metro cubo contiene appena {{no|2}} moli, circa {{mo|0}} grammi di gas: la pressione bassa domina sul freddo. L'aria esterna contiene circa {{rn|0}} volte meno molecole per metro cubo di quella dei moduli; in massa la differenza scende a circa {{rd|0}} volte, perché ogni molecola di anidride carbonica pesa più di una molecola media d'aria terrestre.

Il gas descritto dall'equazione si chiama ideale: è fatto di molecole puntiformi che non si attraggono e si urtano soltanto in modo elastico. I gas reali si comportano così quando sono rarefatti e lontani dalla condensazione. L'aria del pianeta, rarefatta e lontana dalla temperatura a cui l'anidride carbonica brina, lo è in modo eccellente.

## Le pressioni parziali {#parziali}

In una miscela di gas ideali, ogni gas si comporta come se occupasse da solo tutto il volume. La pressione che eserciterebbe da solo si chiama pressione parziale, e la pressione totale è la somma delle pressioni parziali: è la legge che il chimico inglese John Dalton enunciò all'inizio dell'Ottocento. La pressione parziale di un gas è uguale alla pressione totale moltiplicata per la frazione delle sue molecole sul totale.

Nei moduli della colonia, l'ossigeno è circa un quinto delle molecole, e la sua pressione parziale è di circa 21 kPa, come al livello del mare sulla Terra. Quanto ossigeno entra nel sangue dei coloni dipende da questa pressione parziale; la percentuale, da sola, dice poco. Fuori, l'anidride carbonica ha una pressione parziale di circa {{pc|2}} kPa, quasi tutta la pressione dell'aria del pianeta: circa {{pr|0}} volte più di quella che ha nell'aria terrestre, dove è una piccola frazione di una pressione molto più alta.

## Il pallone sonda {#pallone}

Mateo lancia ogni giorno un pallone sonda, un involucro di lattice gonfiato con elio che porta in quota un piccolo pacchetto di strumenti. Il pallone sale perché è più leggero dell'aria che sposta, e salendo incontra un'aria sempre più rarefatta. Per un'atmosfera a temperatura costante la pressione cala in modo esponenziale con la quota, con un'altezza di scala $H = RT/(Mg)$ che sul pianeta vale circa {{H|1}} km. A dieci chilometri di quota la pressione è scesa a circa {{p10|1}} ettopascal.

Il pallone si dilata mentre sale: l'elio all'interno, a pressione quasi uguale a quella esterna, aumenta di volume man mano che la pressione esterna cala, secondo la legge di Boyle corretta per la temperatura. Un pallone lanciato con due metri cubi d'elio, a dieci chilometri ne occupa circa {{vb|0}}, se la temperatura resta la stessa. Il lattice si allunga finché può, poi cede, e il pacchetto di strumenti ridiscende con un piccolo paracadute. La quota a cui il pallone scoppia dipende da quanto il lattice si può allungare, ed è uno dei dati che Mateo annota a ogni lancio.

## Gay-Lussac in pallone {#gaylussac}

Fra i primi a portare strumenti scientifici in quota con un pallone ci fu lo stesso Gay-Lussac. Nell'agosto del 1804, insieme al fisico Jean-Baptiste Biot, salì con un aerostato a idrogeno per misurare il campo magnetico terrestre in quota; il mese dopo ripeté il volo da solo e superò i settemila metri. Portava con sé termometri, barometri e flaconi vuoti, che aprì in quota e richiuse per riportare a terra campioni d'aria. Le analisi mostrarono che la composizione dell'aria, a settemila metri, era la stessa del suolo, mentre la pressione e la temperatura erano molto più basse.

Il risultato conferma un'idea che il capitolo usa di continuo: la composizione di un'atmosfera ben rimescolata è uguale a tutte le quote, e salendo cala soltanto la quantità di gas per metro cubo. Le pressioni parziali calano tutte nella stessa proporzione. È la ragione per cui in alta montagna, sulla Terra, si respira a fatica: la frazione d'ossigeno resta un quinto, ma la pressione parziale scende con la pressione totale.

I palloni di Mateo sono gli eredi di quel volo. Al posto dei flaconi portano sensori elettronici e una radio, e al posto del pilota un pacchetto di poche centinaia di grammi; la fisica che li fa salire e li fa scoppiare è la stessa.

## Riassunto {#riassunto}

Lo stato di un gas è descritto da pressione, volume e temperatura. Per un gas rarefatto, a temperatura costante il prodotto pressione per volume è costante (Boyle), a pressione costante il volume è proporzionale alla temperatura assoluta (Charles) e a volume costante lo è la pressione (Gay-Lussac). Volumi uguali di gas nelle stesse condizioni contengono lo stesso numero di molecole (Avogadro), e una mole contiene $6{,}022 \times 10^{23}$ particelle. L'equazione del gas ideale, $pV = nRT$, riunisce tutte queste leggi. In una miscela la pressione totale è la somma delle pressioni parziali (Dalton). Nell'aria sottile del pianeta i gas chiusi si dilatano molto, e i palloni sonda crescono salendo fino a scoppiare.

## Domande di controllo {#controllo}

::: esercizio La bottiglia nella camera stagna [base]
Una bottiglia di plastica rigida, chiusa nel modulo a 100 kPa, viene portata fuori. Perché resta intera, mentre il sacchetto scoppia?
>>> soluzione
La bottiglia rigida mantiene quasi lo stesso volume: la pressione interna resta quasi 100 kPa, e le pareti reggono la differenza di pressione. Il sacchetto, flessibile, si espande finché la plastica si strappa.
:::

::: esercizio Quante moli nel modulo [base]
Un modulo abitativo ha un volume di 300 m³, con l'aria a 100 kPa e 20 °C. Quante moli d'aria contiene?
>>> soluzione
$n = pV/(RT) = 100\,000 \times 300/(8{,}314 \times 293) \approx 12\,300$ moli.
:::

::: esercizio La legge di Charles [medio]
Un pallone gonfiato nel modulo a 20 °C viene portato in un magazzino non riscaldato a −30 °C, alla stessa pressione. Di quanto si riduce il suo volume?
>>> soluzione
Il volume è proporzionale alla temperatura assoluta: $V_2/V_1 = 243/293 \approx 0{,}83$, una riduzione del 17 per cento.
:::

::: esercizio La pressione parziale dell'ossigeno [medio]
Un colono respira in una tuta con ossigeno puro a 30 kPa. La pressione parziale dell'ossigeno è maggiore o minore di quella che respira nei moduli?
>>> soluzione
Maggiore: 30 kPa contro circa 21 kPa nei moduli. Per questo le tute possono lavorare a una pressione molto più bassa di quella dei moduli, purché il gas sia ossigeno.
:::
