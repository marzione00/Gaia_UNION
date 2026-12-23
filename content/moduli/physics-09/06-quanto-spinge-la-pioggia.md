---
id: m06
titolo: Quanto spinge la pioggia
sottotitolo: Una stima di Fermi della forza della pioggia di una tempesta sul tetto delle serre, letta come flusso di quantità di moto e confrontata con il peso dell'acqua ferma e con la spinta del vento
tipo: stima
livello: applica
minuti: 30
luogo: sito:serre
concetti: quantità di moto; impulso di una forza; teorema dell'impulso; forza media in un urto; sistemi a massa variabile
fonti: Libro della galassia, capitolo «Quantità di moto e urti», paragrafo «Quantità di moto e impulso»; R. Gunn, G. D. Kinzer, The Terminal Velocity of Fall for Water Droplets in Stagnant Air, Journal of Meteorology 6 (1949); registro della stazione meteorologica di {{colonia}}
c-rho: pPa*0.0348/(8.314*T)
c-vt: sqrt(8*1000*g*0.001/(3*pPa*0.0348/(8.314*T)*0.5))
c-mf: 60/3600
c-pr: 60/3600*sqrt(8*1000*g*0.001/(3*pPa*0.0348/(8.314*T)*0.5))
c-fr: 60/3600*sqrt(8*1000*g*0.001/(3*pPa*0.0348/(8.314*T)*0.5))*600
c-pw: 0.02*1000*g
c-fw: 0.02*1000*g*600/1000
c-pv: 0.5*pPa*0.0348/(8.314*T)*25^2
c-fv: 0.5*pPa*0.0348/(8.314*T)*25^2*1*600/1000
c-rt: 0.02*1000*g/(60/3600*sqrt(8*1000*g*0.001/(3*pPa*0.0348/(8.314*T)*0.5)))
---
## La domanda dei coltivatori {#domanda}

Le serre di {{colonia}} hanno tetti di lastre trasparenti, leggere, sostenute da archi di legno coltivato. Durante l'ultima tempesta una pioggia fittissima ha martellato i tetti per ore con un rumore assordante, e i coltivatori hanno chiesto a Teodora Lungu se le lastre reggeranno alla prossima. Teodora prova a rispondere con una stima: quanto spinge la pioggia sul tetto di una serra di seicento metri quadrati?

## La pioggia come flusso di quantità di moto {#flusso}

Ogni goccia che colpisce il tetto arriva con una quantità di moto verso il basso e, dopo l'urto, scivola via lungo le lastre con una velocità verticale quasi nulla. Il tetto le toglie quindi tutta la quantità di moto verticale, e per il teorema dell'impulso esercita su di essa una forza verso l'alto; per il terzo principio, la goccia spinge il tetto verso il basso. Una sola goccia dà un colpo minuscolo, ma i colpi sono tantissimi, e la loro somma, in media, è una forza costante.

La forza media si stima come un sistema che riceve massa: la forza è uguale alla quantità di moto che arriva ogni secondo. Se ogni secondo arriva sul tetto una massa d'acqua $\dot m$ alla velocità $v$, la forza vale $\dot m\, v$.

## Le ipotesi {#ipotesi}

Il registro della stazione meteorologica riporta, nell'ora più intensa della tempesta, una pioggia di sessanta millimetri. Sessanta millimetri d'acqua su un metro quadrato pesano sessanta chilogrammi: in un secondo, su ogni metro quadrato, arrivano circa {{mf|4}} kg d'acqua.

Le gocce più grandi di una pioggia così intensa hanno un diametro di due millimetri o più, e cadono alla loro velocità limite. Nell'aria del pianeta, densa circa il doppio di quella terrestre, circa {{rho|2}} chilogrammi al metro cubo, e con una gravità più forte, una goccia di due millimetri cade a circa {{vt|1}} m/s, contro i circa 6,5 metri al secondo misurati sulla Terra da Gunn e Kinzer. Teodora usa questo valore per tutte le gocce.

## La forza della pioggia {#forza}

La pressione della pioggia, la forza per metro quadrato, vale il flusso di massa per la velocità, circa {{pr|3}} pascal. Sui seicento metri quadrati del tetto, la forza totale è di circa {{fr|0}} N, il peso di un secchio d'acqua distribuito su seicento metri quadrati. Il rumore assordante della tempesta, quindi, corrisponde a una spinta minuscola: l'orecchio sente i singoli colpi delle gocce, il tetto ne sente la media.

## Il peso dell'acqua ferma {#acqua}

Il conto cambia se l'acqua non scivola via. Se le grondaie si intasano e sul tetto ristagna uno strato d'acqua di due centimetri, il suo peso preme sulle lastre con circa {{pw|0}} pascal, e sull'intero tetto con circa {{fw|0}} kilonewton. Lo strato d'acqua ferma pesa circa {{rt|0}} volte più della spinta della pioggia che lo ha portato. Su {{pianeta}}, con la sua gravità più forte di quella terrestre, ogni centimetro d'acqua ferma pesa un quinto in più che sulla Terra.

## La spinta del vento {#vento}

La tempesta porta anche il vento, e il vento è anch'esso un flusso di quantità di moto: l'aria che investe una parete e viene deviata le cede la sua quantità di moto, e la parete riceve una forza. La pressione che ne risulta vale, all'incirca, la metà della densità dell'aria per il quadrato della velocità. Con raffiche di venticinque metri al secondo, frequenti nelle tempeste dello stretto, la pressione è di circa {{pv|0}} pascal, e su una parete di seicento metri quadrati la forza arriverebbe a circa {{fv|0}} kilonewton. Sul tetto, investito di traverso, il vento produce soprattutto una forza di sollevamento, che tende a strappare le lastre verso l'alto.

## La risposta {#risposta}

La stima ordina le tre forze. La spinta della pioggia è trascurabile; il peso dell'acqua ferma è importante, ma si evita tenendo pulite le grondaie; la spinta del vento è la forza da cui le lastre vanno protette. Teodora consiglia di controllare gli ancoraggi delle lastre agli archi, che devono reggere il sollevamento del vento, e di pulire le grondaie prima di ogni stagione delle tempeste. Ai coltivatori spiega che il rumore della pioggia è un cattivo indicatore della sua forza: un tetto può rimbombare sotto una pioggia innocua e restare silenzioso sotto un vento capace di strapparlo.

## Le incertezze {#incertezze}

Ogni ipotesi della stima può sbagliare di un fattore due: la velocità delle gocce, perché una pioggia contiene gocce di tutte le dimensioni; l'intensità della pioggia, perché sessanta millimetri in un'ora sono un valore medio e le raffiche ne portano di più; la pressione del vento, che dipende dalla forma del tetto. La conclusione principale, che la spinta della pioggia è trascurabile, resta valida anche con errori così grandi, perché la pioggia spinge migliaia di volte meno delle altre due forze. L'ordine fra il peso dell'acqua ferma e la spinta del vento, invece, dipende dallo spessore dell'acqua e dalla forza delle raffiche, e va valutato caso per caso.

## Il colpo della singola goccia {#goccia}

Un ultimo conto spiega il rumore. Una goccia di due millimetri ha una massa di circa quattro milligrammi, e arriva sul tetto a circa cinque metri al secondo. Si ferma, schiacciandosi sulla lastra, nel tempo che impiega a percorrere il proprio diametro, circa quattro decimillesimi di secondo. La forza media del suo urto vale quindi circa cinque centesimi di newton: un colpo minuscolo, ma concentrato in un'area di pochi millimetri quadrati e in un tempo brevissimo, che fa vibrare la lastra come la bacchetta fa vibrare un tamburo. Migliaia di colpi al secondo su ogni metro quadrato producono il frastuono della tempesta. La loro somma, mediata sul tempo, è la piccola pressione calcolata nel modulo: il teorema dell'impulso lega il colpo istantaneo e la spinta media con la stessa legge.

## Esercizi {#esercizi}

::: esercizio La grandine [medio]
Una grandinata scarica 30 mm d'acqua equivalente in un'ora, con chicchi che arrivano a 20 m/s e rimbalzano verso l'alto a 5 m/s. Stima la pressione media sul tetto. Perché la grandine è comunque pericolosa per le lastre?
>>> soluzione
Flusso di massa: circa 0,0083 kg/m² al secondo. La variazione di velocità di ogni chicco vale 25 m/s, e la pressione circa $0{,}0083 \times 25 \approx 0{,}21$ Pa: ancora piccola. Il pericolo viene dai singoli urti, brevissimi e concentrati su un punto, che producono forze di picco molto grandi su un'area minuscola.
:::

::: esercizio La pioggia sulla Terra [base]
Con la stessa pioggia di 60 mm in un'ora e gocce che cadono a 6,5 m/s, quale pressione eserciterebbe la pioggia sulla Terra?
>>> soluzione
$60/3600 \times 6{,}5 \approx 0{,}11$ Pa, poco più che sul pianeta.
:::
