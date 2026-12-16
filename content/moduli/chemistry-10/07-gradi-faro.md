---
id: m07
titolo: Quattro volte la pressione
sottotitolo: Il tecnico di un faro di {{pianeta}} calcola che una bombola scaldata dal sole quadruplicherà la sua pressione e la svuota per prudenza; il registro del faro racconta dove stava l'errore, insieme a un secondo sbaglio sulle pressioni lette ai manometri
tipo: errore
livello: base
minuti: 30
luogo: sito:faro
concetti: legge di Charles e temperatura assoluta; equazione di stato dei gas ideali; pressione e sue unità; ordini di grandezza
fonti: W. Thomson, On an absolute thermometric scale founded on Carnot's theory of the motive power of heat, Philosophical Magazine 33 (1848) 313-317; Bureau International des Poids et Mesures, The International System of Units (SI), 9ª edizione, 2019, definizione del kelvin; Libro della galassia, capitolo «Gas e stato aeriforme», riquadri «Le temperature in gradi Celsius» e «Lo pneumatico dopo il viaggio»
---
## L'annotazione {#annotazione}

Il faro sulla punta della costa a ovest di {{colonia}} guida le barche dei pescatori e le squadre che rientrano al tramonto. La sua lanterna di emergenza funziona con una bombola di gas compresso, conservata in una nicchia della torre. Una mattina, il tecnico di turno legge sulla bombola 50 bar a 10 gradi, la temperatura della nicchia all'alba. Il bollettino meteorologico prevede una giornata di sole pieno, e la nicchia, esposta a sud, d'estate arriva a 40 gradi. Il tecnico fa un conto rapido: se la temperatura passa da 10 a 40 gradi, quadruplica, e con essa, a volume costante, la pressione. Duecento bar, ben oltre i 120 per cui la bombola è collaudata. Per prudenza apre la valvola e scarica metà del gas, annotando tutto nel registro.

## Dove sta l'errore {#errore}

Il ragionamento del tecnico è giusto nella forma e sbagliato nei numeri. A volume costante la pressione di un gas è proporzionale alla temperatura, ma alla temperatura assoluta, misurata in kelvin dallo zero assoluto. I gradi Celsius hanno lo zero alla temperatura di fusione del ghiaccio, una scelta comoda per la vita di tutti i giorni ma arbitraria per un gas. Passare da 10 a 40 gradi Celsius significa passare da 283 a 313 kelvin, un aumento di circa l'11 per cento, ben lontano da un fattore quattro.

Il conto corretto è

$$P_2 = P_1\,\frac{T_2}{T_1} = 50 \times \frac{313{,}15}{283{,}15} \approx 55\ \text{bar} ,$$

molto lontano dai 120 bar del collaudo. La bombola non correva alcun pericolo, e il gas scaricato è andato sprecato.

## Perché la scala assoluta {#perche}

Mattias Lund, l'insegnante della colonia, usa l'annotazione per spiegare da dove venga la scala Kelvin. Se si misura il volume di un gas a pressione costante a diverse temperature e si prolunga la retta verso il basso, la retta raggiunge il volume zero a $-273{,}15$ gradi Celsius, per tutti i gas. Nel 1848 William Thomson propose di contare le temperature a partire da quel punto. Con la scala assoluta, le leggi dei gas diventano proporzionalità semplici: raddoppiare la temperatura assoluta raddoppia la pressione a volume costante. Con i gradi Celsius la proporzionalità sparisce, e un gas a zero gradi Celsius, che ha ovviamente una pressione, sembrerebbe non averne nessuna.

## Il secondo errore {#secondo}

Nella stessa pagina del registro, il tecnico aveva annotato anche la pressione degli pneumatici del piccolo veicolo del faro, controllata al mattino: 2,0 bar sul manometro, a 10 gradi. Dopo un giro sulla costa al sole, con gli pneumatici a 40 gradi, aveva previsto 2,0 per 313/283, cioè 2,2 bar. Il conto, stavolta con i kelvin, sembrava giusto; ma il manometro misura la pressione relativa, cioè la differenza fra la pressione dentro lo pneumatico e quella esterna. Nelle leggi dei gas serve la pressione assoluta.

Il veicolo del faro, però, lavora all'aperto, dove la pressione esterna è di circa {{pBar|1}} bar. La pressione assoluta nello pneumatico, al mattino, era quindi circa {{pBar|1}} più 2,0 bar. Scaldandosi di trenta gradi, cresce dell'11 per cento: circa due bar in più, che il manometro legge come una pressione relativa di quasi quattro bar, il doppio di quella del mattino. L'errore, qui, andava nel verso opposto al primo: il tecnico aveva sottovalutato l'aumento, e su questo pianeta, dove la pressione esterna è altissima, la sottovalutazione è grande.

## Un controllo di buon senso {#buon-senso}

Mattias chiede alla classe come il tecnico avrebbe potuto accorgersi dell'errore senza fare conti. La risposta arriva da un'esperienza comune: se un pomeriggio di sole quadruplicasse la pressione delle bombole, ogni estate esploderebbero bombole in tutta la colonia, e gli pneumatici dei veicoli scoppierebbero a ogni viaggio. Nessuno lo ha mai visto succedere. Un risultato che contraddice un'esperienza quotidiana è il segnale più semplice di un errore. Un secondo controllo viene dai casi limite: con la proporzionalità in gradi Celsius, un gas raffreddato da 10 a zero gradi avrebbe pressione nulla, e uno portato sotto zero una pressione negativa, che non ha senso fisico. Basta pensare per un istante a questi casi per capire che la scala giusta deve avere lo zero altrove, dove la pressione si annullerebbe davvero.

## La correzione nel registro {#correzione}

Sotto le due annotazioni, la responsabile del faro ha scritto due regole in stampatello. Nelle leggi dei gas la temperatura va sempre in kelvin: si aggiunge 273,15 ai gradi Celsius prima di fare qualunque rapporto. E la pressione va sempre assoluta: si somma la pressione esterna alla lettura del manometro, se il manometro misura la pressione relativa. Su {{pianeta}}, dove la pressione esterna è sedici volte quella terrestre, la seconda regola conta più che altrove.

## Lo stesso errore altrove {#altrove}

L'errore dei gradi Celsius ricompare in molti modi. Chi dice che una giornata a 30 gradi è il doppio più calda di una a 15 commette lo stesso sbaglio: la temperatura assoluta cresce soltanto del cinque per cento. Chi calcola il gonfiamento di un pallone sonda senza convertire le temperature in kelvin trova volumi assurdi, a volte negativi sopra la quota in cui l'aria scende sotto zero gradi. E chi prepara una miscela di gas in una bombola calda e la usa in una galleria fredda deve correggere la pressione con il rapporto delle temperature assolute, anziché con la loro differenza. In tutti questi casi il controllo è lo stesso: convertire prima, calcolare poi. Su {{pianeta}}, dove le temperature dell'aria sono vicine a quelle terrestri, l'errore non ha nulla di esotico, e proprio per questo è facile da commettere.

## Domande {#esercizi}

::: esercizio La bombola di notte [base]
La stessa bombola, a 55 bar e 40 gradi nel pomeriggio, si raffredda di notte a 5 gradi. Che pressione legge il tecnico all'alba?
>>> soluzione
$P = 55 \times 278{,}15/313{,}15 \approx 48{,}9$ bar.
:::

::: esercizio Quando la temperatura raddoppia [base]
A quale temperatura in gradi Celsius bisogna portare un gas che si trova a 10 gradi perché la sua pressione, a volume costante, raddoppi?
>>> soluzione
La temperatura assoluta deve raddoppiare, da 283,15 a 566,3 kelvin, cioè circa 293 gradi Celsius.
:::
