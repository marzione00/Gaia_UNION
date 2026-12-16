---
id: m12
titolo: Quanto tampone serve
sottotitolo: Una stima della concentrazione necessaria, e il controllo che la corregge
tipo: stima
livello: applica
minuti: 40
luogo: raro:cratere
concetti: capacità tamponante; preparazione di un tampone; aggiunta di acido forte; diluizione di un tampone; intervallo di tamponamento
fonti: D. D. Van Slyke, On the Measurement of Buffer Values, Journal of Biological Chemistry 52 (1922) 525-570; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Cengage, 2014, capitolo 9; W. Stumm, J. J. Morgan, Aquatic Chemistry, 3ª edizione, Wiley, 1996, capitolo 4; Libro della galassia, capitolo «Soluzioni tampone», sezione «Capacità tamponante»
---

## La domanda {#domanda}

Il laboratorio di {{colonia}} deve preparare il tampone per una vasca di coltura batterica da duecento litri, che il reparto biologico userà per sei settimane.

La vasca richiede pH 7,0, con un margine di due decimi, e i batteri producono acido lattico. La domanda è quale concentrazione di tampone fosfato serva.

## Primo numero: quanto acido arriva {#acido}

La produzione di acido dipende dal metabolismo e dalla densità di popolazione, e il reparto biologico fornisce una stima basata sul consumo di substrato.

Ogni grammo di glucosio consumato produce, nel metabolismo di questi batteri, 0,8 millimoli di acido lattico. La vasca riceve 40 grammi di glucosio al giorno, quindi produce 32 millimoli di acido al giorno, cioè 0,16 millimoli al litro al giorno.

Su sei settimane, cioè quarantadue giorni, l'acido complessivo vale 6,7 millimoli al litro.

## Secondo numero: quanto pH si può spostare {#pH}

Il margine è di due decimi, quindi la deriva ammessa è di 0,2 unità. Il tampone va però preparato al centro dell'intervallo, cioè a pH 7,0, e può derivare verso il basso di 0,2.

Conviene essere prudenti e dimensionare su 0,15 unità, lasciando un margine per gli errori di preparazione e per la deriva dell'elettrodo.

## Terzo numero: la capacità necessaria {#capacita}

La capacità necessaria vale la quantità di acido da assorbire divisa per la variazione di pH ammessa:

$$\beta = \frac{6{,}7\times10^{-3}}{0{,}15} = 0{,}045 \ \text{mol/(L·unità di pH)} .$$

Dalla formula di Van Slyke, la concentrazione totale necessaria vale $\beta/0{,}576$, cioè 0,078 molari, perché a pH 7,0 la coppia fosfato è praticamente al suo pKa di 7,20.

La correzione per la distanza dal pKa, che vale 0,2 unità, riduce la capacità al novantacinque per cento del massimo, quindi la concentrazione sale a 0,082 molari.

## Il controllo che cambia la risposta {#controllo}

Il conto dà 0,082 molari, e il controllo trova due difetti.

Il primo riguarda il calcio. La soluzione di coltura contiene 0,20 millimoli al litro di calcio, e il fosfato a 0,082 molari lo farebbe precipitare, come il modulo sulle serre ha mostrato. A pH 7,0 il trentanove per cento del fosfato si trova nella forma bivalente, cioè 0,031 molari, e il quoziente vale $2{,}0\times10^{-4} \times 0{,}031 = 6{,}3\times10^{-6}$ contro un prodotto di solubilità di $2{,}3\times10^{-7}$, cioè ventisette volte sopra.

Il secondo riguarda il metabolismo. I batteri consumano fosfato per costruire acidi nucleici e membrane, e il reparto biologico stima il consumo in 0,4 millimoli al litro su sei settimane. La cifra è piccola rispetto alla concentrazione del tampone, e va aggiunta.

## La soluzione adottata {#soluzione}

La precipitazione del calcio escludeva il fosfato concentrato, e la soluzione fu di cambiare strategia invece di coppia.

Invece di dimensionare il tampone per sei settimane, il laboratorio lo dimensionò per una settimana e previde una correzione settimanale con base forte, sotto controllo del pH-metro.

Il conto per una settimana dà un acido prodotto di 1,1 millimoli al litro, una capacità necessaria di 0,0073 e una concentrazione di 0,013 molari. A quella concentrazione il quoziente del fosfato con il calcio vale $1{,}0\times10^{-6}$, cioè quattro volte il prodotto di solubilità: la sovrasaturazione resta modesta, la precipitazione è lenta e il controllo settimanale la intercetta.

La vasca è stata gestita così per le sei settimane, con sei correzioni da 220 millilitri di idrossido 1,0 molari ciascuna, e il pH ha oscillato fra 6,88 e 7,04.

## La lezione {#lezione}

Il registro riporta l'episodio come esempio di stima corretta che portava a una soluzione impraticabile.

Il conto della capacità era giusto, e il vincolo stava altrove: la concentrazione che la capacità richiedeva superava quella che la chimica della soluzione tollerava.

La via d'uscita consiste nel ridurre la quantità di acido da assorbire, cioè nell'accorciare l'intervallo fra le correzioni, invece che nell'aumentare la capacità. Hanne Vestergaard lo enuncia così nel quaderno: quando la capacità richiesta è troppa, si divide il problema nel tempo.

La soluzione ha un costo in attenzione invece che in materiale, e il registro osserva che questo è il genere di costo che le stime trascurano, perché non compare in nessuna formula.

## La tabella che il laboratorio usa {#tabella}

Dopo l'episodio della vasca, il registro ha acquisito una tabella che riassume il dimensionamento per i casi ricorrenti, così che il conto non vada rifatto ogni volta.

| Applicazione | Carico giornaliero | Intervallo fra i controlli | Deriva ammessa | Concentrazione |
|---|---|---|---|---|
| vasca di coltura batterica | 0,16 mmol/L | 7 giorni | 0,15 | 0,014 M |
| serre idroponiche | 3,0 mmol/L | 1 giorno | 0,20 | 0,031 M |
| circuito principale | 0,8 mmol/L | 7 giorni | 0,40 | 0,056 M |
| vasca di germinazione | 2,0 mmol/L | 3 giorni | 0,15 | 0,069 M |
| bagno analitico | 0,02 mmol/L | 30 giorni | 0,05 | 0,022 M |

La colonna della concentrazione è calcolata con la formula del modulo, corretta per la distanza dal pKa della coppia effettivamente usata in ciascuna applicazione.

La tabella mostra una cosa che il conto singolo nasconde: applicazioni con carichi molto diversi finiscono con concentrazioni simili, perché l'intervallo fra i controlli e la deriva ammessa compensano. Il bagno analitico riceve centocinquanta volte meno acido delle serre e richiede una concentrazione che è i due terzi della loro, perché viene controllato una volta al mese con una tolleranza di cinque centesimi.

Hanne Vestergaard fa notare che questo spiega perché le concentrazioni di tampone fra 0,02 e 0,05 molari compaiano in tanti protocolli. Sono i valori che risultano da combinazioni ordinarie di carico, intervallo e tolleranza, e chi li copia senza rifare il conto ci prende spesso e sbaglia nei casi estremi.

## Domande {#esercizi}

::: esercizio La capacità necessaria [base]
Con 6,7 millimoli al litro di acido da assorbire e 0,15 unità di deriva ammessa, quale capacità serve?
>>> soluzione
$\beta = 6{,}7\times10^{-3}/0{,}15 = 0{,}045$ moli al litro per unità di pH, che a pH vicino al pKa richiede una concentrazione totale di circa 0,078 molari.
:::

::: esercizio Il margine prudenziale [medio]
Perché si dimensiona su 0,15 unità invece che sui 0,2 ammessi?
>>> soluzione
Per lasciare margine agli errori di preparazione del tampone e alla deriva dell'elettrodo del pH-metro, che insieme valgono qualche centesimo di unità.
:::

::: esercizio Dividere nel tempo [avanzato]
Perché dimensionare il tampone per una settimana invece che per sei risolve il problema del calcio?
>>> soluzione
Perché riduce di sei volte l'acido da assorbire, quindi la capacità necessaria e con essa la concentrazione di fosfato. A 0,013 molari il quoziente con il calcio vale quattro volte il prodotto di solubilità invece di ventisette, e la precipitazione è abbastanza lenta da essere intercettata dal controllo settimanale.
:::

::: esercizio Il costo nascosto [medio]
Quale costo comporta la soluzione adottata, e perché le stime lo trascurano?
>>> soluzione
Il costo in attenzione, cioè sei controlli e sei correzioni invece di una preparazione sola. Le stime lo trascurano perché non compare in nessuna formula e non si misura in materiale o in energia.
:::
