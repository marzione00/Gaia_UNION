---
id: m05
titolo: L'occultazione del tramonto
sottotitolo: Lo spettro di trasmissione dell'atmosfera che ci sta sopra
tipo: dati
livello: applica
minuti: 55
luogo: sito:osservatorio
concetti: occultazione; spettro di trasmissione; terminatore; altezza di scala; banda di assorbimento
fonti: registro delle occultazioni di {{colonia}}, tavole della stazione; Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione La spettroscopia di trasmissione
c-gr: g/9.81
c-albp: 100*albedo
c-co2p: 100*co2
---

La stazione delle occultazioni, a seimila metri di quota sul bordo orientale del bacino, conserva le tavole delle misure al tramonto.

## La geometria della misura {#geometria}

Quando {{stella}} scende verso l'orizzonte, la sua luce attraversa percorsi sempre più lunghi nell'atmosfera, e a stella radente il percorso diventa tangente al lembo del pianeta. La geometria coincide con quella di un transito visto da fuori, con la differenza che qui l'osservatore si trova dentro l'atmosfera invece che dalla parte opposta.

| Grandezza | Valore |
|---|---|
| quota della stazione | 6 000 metri |
| pressione alla stazione | 0,47 bar |
| altezza di scala | 5,11 chilometri |
| lunghezza della corda tangente a un'altezza di scala | circa 570 chilometri |
| durata dell'intervallo utile | circa undici minuti |
| numero di spettri raccolti per tramonto | da 90 a 130 |

La quarta riga si ottiene dalla geometria di una corda tangente a una sfera, e vale il doppio della radice del prodotto fra il diametro del pianeta e l'altezza di scala.

## Le bande misurate {#bande}

| Specie | Banda osservata | Profondità relativa a stella radente |
|---|---|---|
| anidride carbonica | 4,3 micrometri | satura |
| anidride carbonica | 2,7 micrometri | 0,72 |
| anidride carbonica | 15 micrometri | satura |
| vapore acqueo | 1,9 micrometri | 0,21 |
| vapore acqueo | 2,7 micrometri | sovrapposta all'anidride carbonica |
| monossido di carbonio | 4,7 micrometri | 0,04 |

Le bande sature non forniscono informazione sull'abbondanza, perché l'assorbimento è completo qualunque sia la quantità oltre una certa soglia, e le bande deboli sono quelle che vincolano le abbondanze.

Il fenomeno della saturazione costituisce una lezione che il programma considera centrale. Una banda satura dice che la specie è presente in quantità superiore a una soglia, e tace sulla quantità effettiva: per misurarla occorre una banda più debole della stessa specie, come quella a 2,7 micrometri per l'anidride carbonica. Lo stesso vale negli spettri degli esopianeti, dove le bande più intense delle molecole abbondanti si saturano e le abbondanze si ricavano dalle bande secondarie.

## Il profilo verticale {#profilo}

La sequenza di spettri raccolti durante un tramonto sonda quote decrescenti, perché il percorso tangente si abbassa mentre la stella scende. Dalla successione si ricava quindi il profilo verticale delle abbondanze, con una risoluzione pari a una frazione dell'altezza di scala.

| Quota sondata | Pressione | Specie misurabili |
|---|---|---|
| 60 chilometri | 0,012 millibar | anidride carbonica dalle bande deboli |
| 40 | 0,61 | anidride carbonica, tracce |
| 20 | 31 | anidride carbonica, vapore acqueo |
| 10 | 219 | tutte, con bande sature |

L'ultima riga indica il limite inferiore della misura: sotto i dieci chilometri l'atmosfera è troppo opaca lungo un percorso tangente, e la luce della stella non arriva.

La coincidenza con il caso astronomico è esatta. Anche lo spettro di trasmissione di un esopianeta sonda soltanto gli strati alti, a pressioni di qualche millibar o meno, perché più in basso l'atmosfera diventa opaca lungo la corda tangente. La superficie, le nubi basse e gli strati profondi restano inaccessibili in entrambi i casi, e il programma usa questa coincidenza per mostrare che il limite deriva dalla geometria invece che dalla qualità dello strumento.

## Il confronto con il transito {#confronto}

| Grandezza | Occultazione locale | Transito di {{pianeta}} visto da fuori |
|---|---|---|
| geometria | corda tangente al lembo | corda tangente al lembo |
| quote sondate | da 10 a 60 chilometri | da 10 a 60 chilometri |
| grandezza misurata | assorbimento lungo il percorso | variazione della profondità del transito |
| segnale per altezza di scala | frazioni dell'unità | 4,4 parti per milione |
| composizione | nota per misura diretta | da ricavare dallo spettro |

La quarta riga quantifica la differenza pratica: qui il segnale è grande perché la sorgente viene osservata attraverso l'atmosfera, lì è minuscolo perché l'anello atmosferico si confronta con l'intero disco stellare.

Kwame Osei-Bonsu riassume il valore della stazione in questi termini: la misura locale fornisce lo spettro che un transito produrrebbe, con un rapporto segnale-rumore migliore di molti ordini di grandezza e con la composizione nota. Serve quindi a verificare la catena di inferenza, dall'assorbimento alle abbondanze, in un caso in cui la risposta è nota, condizione che nessun esopianeta offre.

## Le correzioni da applicare {#correzioni}

Una misura di occultazione richiede quattro correzioni prima di fornire un'abbondanza, e il registro le elenca in ordine di entità. La prima riguarda l'estinzione da parte delle polveri sospese, che varia con la stagione e che si misura confrontando l'attenuazione in bande prive di righe molecolari. La seconda riguarda la rifrazione, che devia il percorso e sposta la quota effettivamente sondata rispetto a quella calcolata per un raggio rettilineo: a dieci chilometri la correzione raggiunge i seicento metri. La terza riguarda la curvatura del profilo di temperatura lungo il percorso, perché la corda tangente attraversa regioni a temperature diverse. La quarta riguarda l'emissione propria dell'atmosfera, che a quindici micrometri si somma alla luce trasmessa.

| Correzione | Entità tipica | Come si misura |
|---|---|---|
| estinzione da polveri | fino al 12 per cento | bande prive di righe |
| rifrazione | 600 metri di quota a 10 chilometri | deformazione del disco stellare |
| gradiente di temperatura lungo la corda | qualche per cento sulle abbondanze | profili da pallone sonda |
| emissione propria dell'atmosfera | rilevante oltre 10 micrometri | misure a stella tramontata |

L'ultima riga si misura in modo elegante, osservando la stessa direzione subito dopo il tramonto, quando la stella è scomparsa e resta soltanto l'emissione atmosferica.

Le stesse quattro correzioni, in forma diversa, si applicano agli spettri degli esopianeti. L'estinzione da polveri corrisponde alle foschie, la rifrazione limita gli strati sondabili, il gradiente di temperatura lungo il terminatore produce abbondanze mediate, e l'emissione propria del pianeta contribuisce agli spettri nell'infrarosso medio. La differenza riguarda la possibilità di misurarle: qui ciascuna si determina con un esperimento dedicato, lì vanno modellate.

| Correzione | Nel caso locale | Nel caso esoplanetario |
|---|---|---|
| estinzione | misurata | modellata come foschia |
| rifrazione | misurata dalla deformazione del disco | calcolata dal profilo assunto |
| gradiente di temperatura | misurato con palloni | assunto da modelli climatici |
| emissione propria | misurata dopo il tramonto | inclusa nel modello |

La seconda colonna elenca misure, la terza elenca modelli, e Kwame Osei-Bonsu considera questa differenza il contributo principale che la stazione offre al programma.

## Che cosa la serie di quattro stagioni mostra {#serie}

Le centoventi serie raccolte permettono un confronto fra stagioni che una singola misura non offre, e il registro ne riporta tre risultati. Il primo riguarda la variabilità dell'abbondanza di vapore acqueo negli strati alti, che cambia di un fattore tre fra la stagione più umida e la più secca, mentre l'anidride carbonica resta costante entro il due per cento. La differenza dipende dalla condensazione, perché il vapore acqueo condensa alle temperature degli strati alti e l'anidride carbonica no.

| Specie | Variazione fra le stagioni | Causa |
|---|---|---|
| anidride carbonica | entro il 2 per cento | nessuna condensazione alle quote sondate |
| vapore acqueo | fattore 3 | condensazione variabile con la temperatura |
| monossido di carbonio | entro il 15 per cento | prodotto fotochimico, segue l'irraggiamento |

La terza riga ha un interesse particolare, perché la variazione segue l'irraggiamento stagionale e fornisce quindi una verifica del meccanismo fotochimico proposto.

Il secondo risultato riguarda le polveri sospese, la cui estinzione varia dal due al dodici per cento secondo la stagione, con massimo nel periodo dei venti. La variazione obbliga a misurare l'estinzione per ogni serie invece di usare un valore medio, e il registro documenta il caso di una campagna in cui l'uso di un valore medio aveva prodotto abbondanze sbagliate del sette per cento.

Il terzo risultato riguarda la stabilità dello strumento, che nelle prime due stagioni derivava di qualche parte per mille nel corso di un tramonto e dopo la revisione dei criostati resta entro una parte su diecimila. Il miglioramento ha reso misurabili tre bande deboli che prima restavano sotto il rumore, e Ilario Bevilacqua lo cita come esempio del fatto che la stabilità conta quanto la sensibilità.

## Domande {#esercizi}

::: esercizio La corda tangente [base]
Perché la luce attraversa centinaia di chilometri di atmosfera a stella radente?
>>> soluzione
Perché il percorso è tangente a una sfera di oltre ottomila chilometri di raggio: la corda che resta entro un'altezza di scala dalla superficie misura circa cinquecentosettanta chilometri.
:::

::: esercizio Le bande sature [medio]
Perché una banda satura non fornisce l'abbondanza della specie?
>>> soluzione
Perché l'assorbimento è già completo, quindi aggiungere molecole lascia la misura invariata, e l'abbondanza si ricava da una banda più debole della stessa specie, come quella a 2,7 micrometri per l'anidride carbonica.
:::

::: esercizio Perché il limite è geometrico [avanzato]
Perché né l'occultazione né il transito sondano gli strati bassi?
>>> soluzione
Perché l'opacità lungo un percorso tangente cresce in modo esponenziale verso il basso, con due contributi concordi: la densità del gas aumenta esponenzialmente con scala pari all'altezza di scala, e la lunghezza del percorso dentro gli strati densi cresce anch'essa. A dieci chilometri di quota, con una pressione di duecentodiciannove millibar, il percorso tangente contiene già tanto gas da fermare la luce a tutte le lunghezze d'onda utili, e sotto quella quota nessuna radiazione arriva. Il limite dipende quindi dalla geometria del percorso e dalla struttura dell'atmosfera, invece che dalla sensibilità dello strumento, e nessun miglioramento strumentale lo sposta: per gli strati bassi servono l'emissione termica oppure misure dall'interno.
:::

## Fonti {#fonti}

Registro delle occultazioni di {{colonia}}, tavole della stazione. Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione La spettroscopia di trasmissione.
