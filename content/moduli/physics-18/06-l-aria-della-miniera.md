---
id: m06
titolo: L'aria della miniera
sottotitolo: Stima nella galleria pressurizzata di una miniera, dove l'ingegnera del supporto vitale conta le moli d'aria, l'ossigeno consumato dai minatori, l'anidride carbonica che si accumula e il gas che fugge dalle giunture, e scopre quale dei limiti arriva per primo
tipo: stima
livello: applica
minuti: 35
luogo: sito:miniera
concetti: equazione del gas ideale; mole e numero di Avogadro; pressioni parziali; leggi dei gas
fonti: Libro della galassia, capitolo «Gas ideali», paragrafo «Teoria cinetica dei gas»
c-n: round(100000*1800/(8.314*288)/1000)*1000
c-no2: round(0.21*100000*1800/(8.314*288)/100)*100
c-ma: 100000*1800/(8.314*288)*0.029/1000
c-d18: round(3/21*0.21*100000*1800/(8.314*288)/100)*100
c-g18: 3/21*0.21*100000*1800/(8.314*288)/400
c-c5: round(0.005*100000*1800/(8.314*288)/10)*10
c-gc: 0.005*100000*1800/(8.314*288)/340
c-lk: round(0.2/100*100000*1800/(8.314*288)/10)*10
c-hpa: pPa/100
c-lkg: 0.2/100*100000*1800/(8.314*288)*0.029
c-F: (100000-pPa)*2/1000
c-Ft: (100000-pPa)*2/g/1000
c-F7: (70000-pPa)*2/1000
---
## La galleria sigillata {#galleria}

La Miniera Neten scava una vena di minerali metallici sotto la costa, a qualche chilometro da {{colonia}}. Il tratto in cui lavorano i minatori è una galleria rivestita e sigillata, lunga duecento metri, con una sezione di circa tre metri per tre; alle due estremità, camere stagne la separano dal resto della miniera, che resta alla pressione dell'aria del pianeta. Nella galleria i minatori lavorano senza tuta, nell'aria dei moduli.

Defne Kaya deve preparare il piano di sicurezza per un turno di dieci minatori, e lo fa come fa sempre: contando le moli. Il metodo è una stima, con numeri arrotondati e ipotesi dichiarate, e il suo scopo è capire quale limite arriva per primo.

## Quanta aria c'è {#aria}

Il volume della galleria è di circa $200 \times 3 \times 3 = 1800$ metri cubi. L'aria è a 100 kPa, e nella roccia la temperatura si mantiene intorno ai 15 °C, cioè 288 K. Con l'equazione del gas ideale,

$$n = \frac{pV}{RT} = \frac{100\,000 \times 1800}{8{,}314 \times 288} \approx {{n|0}}\ \text{moli}.$$

Sono circa {{ma|1}} tonnellate d'aria. Di queste moli, circa il 21 per cento è ossigeno: circa {{no2|0}} moli, con una pressione parziale di 21 kPa.

## L'ossigeno {#ossigeno}

Una persona a riposo consuma ogni giorno poco meno di un chilogrammo d'ossigeno, circa 26 moli; chi fa un lavoro fisico pesante ne consuma di più. Per i minatori la colonia usa una cifra prudente di 40 moli al giorno ciascuno, e per dieci minatori fa 400 moli al giorno.

Quanto ossigeno si può consumare prima che l'aria diventi pericolosa? Il regolamento della colonia fissa un minimo di 18 kPa per la pressione parziale dell'ossigeno, contro i 21 iniziali. Si possono consumare tre ventunesimi dell'ossigeno presente, circa {{d18|0}} moli. Al ritmo di 400 moli al giorno, il limite si raggiunge in circa {{g18|1}} giorni.

Cinque giorni e mezzo sembrano un margine comodo, ma Defne sa che il problema principale è un altro.

## L'anidride carbonica {#co2}

Ogni molecola d'ossigeno consumata dal corpo umano produce poco meno di una molecola d'anidride carbonica: il rapporto, che i fisiologi chiamano quoziente respiratorio, vale circa 0,85 per una dieta mista. Dieci minatori producono quindi circa 340 moli d'anidride carbonica al giorno.

Nell'aria dei moduli, l'anidride carbonica dev'essere tenuta molto bassa. Il regolamento fissa un limite di 0,5 kPa di pressione parziale, mezzo per cento della pressione totale; sopra quel valore, con un'esposizione prolungata, possono comparire mal di testa e difficoltà di concentrazione. Mezzo per cento della galleria sono circa {{c5|0}} moli. Al ritmo di 340 moli al giorno, il limite si raggiunge in circa {{gc|1}} giorni.

L'anidride carbonica arriva al limite cinque volte prima dell'ossigeno. È la ragione per cui ogni ambiente chiuso della colonia ha un depuratore che assorbe l'anidride carbonica, e per cui Defne controlla i depuratori prima delle bombole d'ossigeno. La stima mostra un principio generale dei sistemi di supporto vitale: in un volume chiuso, a soffocare per primo è l'accumulo del gas espirato, molto prima della mancanza di quello inspirato.

## Le perdite {#perdite}

La galleria perde aria dalle giunture del rivestimento. Defne misura il calo di pressione in un giorno, con i depuratori accesi e i minatori fuori: 0,2 kPa al giorno, a temperatura costante. Il numero di moli è proporzionale alla pressione, e un calo di due decimi di kilopascal su cento corrisponde a due millesimi delle moli presenti, circa {{lk|0}} moli al giorno, circa {{lkg|1}} chilogrammi d'aria.

La perdita va rimpiazzata con aria dalle bombole, e la stima dice quanta serve in un anno; dice anche se la perdita è normale o se una giuntura sta cedendo. Defne la registra ogni settimana: un aumento improvviso è il primo segnale di un guasto.

## La porta della camera stagna {#porta}

L'ultima stima riguarda la porta della camera stagna, con un'area di circa due metri quadrati. Quando la camera è vuota, la porta ha da una parte l'aria della galleria e dall'altra l'aria del pianeta, a {{hpa|0}} ettopascal. La differenza di pressione è di circa 96 kPa, e la forza sulla porta vale

$$F = \Delta p\,A \approx {{F|0}}\ \text{kN},$$

pari al peso, su questo pianeta, di circa {{Ft|0}} tonnellate. Nessun minatore potrebbe aprire quella porta, e per questo le porte delle camere stagne si aprono verso la parte a pressione più alta: la differenza di pressione le tiene chiuse, e si possono aprire soltanto dopo aver eguagliato le pressioni.

## E se la pressione fosse più bassa? {#ridotta}

Un collega propone di tenere la galleria a 70 kPa, con una frazione d'ossigeno del 30 per cento: la pressione parziale dell'ossigeno resterebbe di 21 kPa, e il corpo dei minatori non noterebbe quasi la differenza. Defne rifà i conti, e il risultato la sorprende.

I limiti di sicurezza sono espressi in pressioni parziali, e la pressione parziale di un gas in un volume fisso dipende soltanto dal numero di moli di quel gas e dalla temperatura. Per far scendere l'ossigeno da 21 a 18 kPa servono le stesse moli consumate di prima; per portare l'anidride carbonica a 0,5 kPa servono le stesse moli prodotte. La durata dell'aria, a parità di volume, resta identica.

Cambiano altre cose. La forza sulla porta della camera stagna scende a circa {{F7|0}} kN, e le perdite dalle giunture, che crescono con la differenza di pressione, diminuiscono. In cambio, un'aria più ricca d'ossigeno fa bruciare più in fretta i materiali, e il rischio d'incendio cresce. La scelta della pressione di un ambiente chiuso è un compromesso fra queste esigenze, e la colonia l'ha risolto tenendo i moduli vicini alla pressione terrestre.

## Riassunto {#riassunto}

Una stima con l'equazione del gas ideale dice quante moli d'aria contiene un ambiente chiuso, e permette di confrontare il consumo e la produzione dei gas con i limiti di sicurezza. Nella galleria della miniera, per dieci minatori, l'ossigeno basterebbe per qualche giorno, mentre l'anidride carbonica raggiunge il limite in circa un giorno: i depuratori sono indispensabili. Le perdite si misurano dal calo di pressione, che è proporzionale alle moli perse. La differenza di pressione sulla porta di una camera stagna produce forze enormi, e le porte si aprono verso il lato a pressione più alta.

## Domande di controllo {#controllo}

::: esercizio Venti minatori [base]
Se in galleria lavorano venti minatori invece di dieci, in quanto tempo l'anidride carbonica raggiunge il limite, senza depuratori?
>>> soluzione
In metà del tempo, circa mezza giornata: il volume resta lo stesso e la produzione raddoppia.
:::

::: esercizio La galleria più calda [medio]
Se la temperatura della galleria fosse 25 °C invece di 15 °C, alla stessa pressione, le moli d'aria sarebbero di più o di meno? Di quanto?
>>> soluzione
Di meno, perché $n \propto 1/T$: il rapporto vale $288/298 \approx 0{,}97$, circa il 3 per cento in meno.
:::

::: esercizio La porta aperta verso l'esterno [medio]
Perché una porta che si apre verso l'esterno sarebbe pericolosa in una camera stagna?
>>> soluzione
Con l'aria della galleria dentro e il vuoto quasi completo fuori, la differenza di pressione spingerebbe la porta ad aprirsi; un cedimento della serratura la spalancherebbe con violenza. Una porta che si apre verso l'interno viene invece premuta contro la sua guarnizione.
:::

::: esercizio La galleria a 70 kPa [avanzato]
Nella galleria a 70 kPa con il 30 per cento d'ossigeno, quante moli d'ossigeno ci sono all'inizio? Confrontale con quelle della galleria a 100 kPa.
>>> soluzione
Le moli totali sono $70\,000 \times 1800/(8{,}314 \times 288) \approx 52\,600$, e quelle d'ossigeno il 30 per cento, circa 15 800: le stesse della galleria a 100 kPa, perché la pressione parziale dell'ossigeno è la stessa.
:::
