---
id: m03
titolo: Leggere il tempo in un grafico
sottotitolo: Le leggi integrate di ordine zero, primo e secondo, il tempo di dimezzamento che non dipende dalla quantità, i tre grafici che riconoscono l'ordine da una serie di misure e i meccanismi in più passaggi con il loro stadio lento, nell'osservatorio di {{pianeta}}
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: sito:osservatorio
concetti: reazioni di ordine zero; reazioni del primo ordine; tempo di dimezzamento; reazioni del secondo ordine; riconoscere l'ordine dai grafici; passaggi elementari e meccanismo; legge cinetica; costante di velocità
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 17B; K. J. Laidler, Chemical Kinetics, 3ª edizione, Harper and Row, 1987, capitoli 3 e 8; J. E. House, Principles of Chemical Kinetics, 2ª edizione, Academic Press, 2007, capitoli 2 e 4; Libro della galassia, capitolo «Velocità di reazione», sezioni «Reazioni del primo ordine», «Reazioni del secondo ordine», «Passaggi elementari e meccanismo» e «Riconoscere l'ordine dai dati»
---
## La sala dei grafici {#sala}

L'osservatorio di {{pianeta}}, costruito per sfruttare il cielo nero e stabile di un pianeta senz'aria, ha una sala con una parete di schermi dove si disegnano le curve, e Anjali Raghunathan la usa anche per la cinetica. «Una serie di misure», dice alla classe di Rasmus Thorvald, «è muta finché non la si mette nel grafico giusto. Oggi impariamo quali sono i grafici giusti.»

## Dalla velocità alla concentrazione {#integrare}

La legge cinetica dà la velocità in funzione delle concentrazioni, cioè dice come cambia la pendenza. Per sapere dove sarà la concentrazione fra un'ora bisogna integrare quella relazione, e il risultato dipende dall'ordine.

**Ordine zero.** Con $v = k$ la concentrazione cala in modo lineare nel tempo:

$$[\mathrm{A}] = [\mathrm{A}]_0 - k\,t .$$

Il grafico di $[\mathrm{A}]$ contro il tempo è una retta di pendenza $-k$, e la reazione finisce di colpo quando il reagente si esaurisce.

**Primo ordine.** Con $v = k[\mathrm{A}]$ la concentrazione decade in modo esponenziale:

$$[\mathrm{A}] = [\mathrm{A}]_0\,e^{-kt} , \qquad \ln[\mathrm{A}] = \ln[\mathrm{A}]_0 - k\,t .$$

Il grafico del logaritmo naturale della concentrazione contro il tempo è una retta di pendenza $-k$.

**Secondo ordine.** Con $v = k[\mathrm{A}]^2$ si ottiene

$$\frac{1}{[\mathrm{A}]} = \frac{1}{[\mathrm{A}]_0} + k\,t ,$$

e il grafico del reciproco della concentrazione contro il tempo è una retta di pendenza $+k$.

## I tre grafici {#grafici}

Da qui discende il metodo che il laboratorio usa ogni giorno. Presa una serie di misure di concentrazione nel tempo, si disegnano tre grafici: la concentrazione, il suo logaritmo e il suo reciproco, tutti contro il tempo. Quello che risulta una retta dà l'ordine, e la pendenza dà la costante.

| Grafico che risulta retto | Ordine | Pendenza |
|---|---|---|
| $[\mathrm{A}]$ contro $t$ | zero | $-k$ |
| $\ln[\mathrm{A}]$ contro $t$ | primo | $-k$ |
| $1/[\mathrm{A}]$ contro $t$ | secondo | $+k$ |

Anjali avverte di due insidie. La prima è che su un intervallo breve tutte e tre le curve sembrano rette, e per distinguerle serve seguire la reazione per almeno due o tre dimezzamenti. La seconda è che un ordine frazionario non dà nessuna delle tre rette, e in quel caso la determinazione va fatta con le velocità iniziali.

## Il tempo di dimezzamento {#dimezzamento}

Il tempo di dimezzamento è il tempo in cui la concentrazione si riduce a metà. Per il primo ordine, ponendo $[\mathrm{A}] = [\mathrm{A}]_0/2$ nella legge integrata si ottiene

$$t_{1/2} = \frac{\ln 2}{k} \approx \frac{0{,}693}{k} ,$$

che non dipende dalla concentrazione iniziale. È la proprietà che rende le reazioni del primo ordine riconoscibili a occhio: una sostanza che dimezza in dieci minuti dimezzerà di nuovo nei dieci minuti successivi, qualunque fosse la quantità di partenza.

Per gli altri ordini la cosa cambia. Al secondo ordine $t_{1/2} = 1/(k[\mathrm{A}]_0)$, e quindi una soluzione più concentrata dimezza più in fretta; all'ordine zero $t_{1/2} = [\mathrm{A}]_0/(2k)$, e una soluzione più concentrata impiega più tempo. Il modo in cui il tempo di dimezzamento dipende dalla concentrazione iniziale è quindi un secondo metodo per riconoscere l'ordine.

## Un esempio dal reattore {#esempio}

Anjali porta i dati di una reazione del primo ordine misurata sul banco, con una costante di $1{,}5 \times 10^{-3}$ al secondo.

| Tempo (s) | $[\mathrm{A}]$ (mol L⁻¹) | $\ln[\mathrm{A}]$ |
|---|---|---|
| 0 | 0,500 | −0,693 |
| 600 | 0,203 | −1,594 |
| 1200 | 0,083 | −2,492 |
| 1800 | 0,034 | −3,381 |
| 2400 | 0,014 | −4,269 |

La colonna dei logaritmi cala di circa 0,90 ogni dieci minuti, cioè in modo regolare: è la retta che conferma il primo ordine. La pendenza, $-0{,}90/600 = -1{,}5 \times 10^{-3}$ al secondo, restituisce la costante. Il tempo di dimezzamento vale $0{,}693/1{,}5 \times 10^{-3} \approx 460$ secondi, poco meno di otto minuti, e la tabella lo conferma: fra 0,500 e 0,203 c'è poco più di un dimezzamento, e fra 0,203 e 0,083 ce n'è un altro.

## I meccanismi {#meccanismi}

Resta la domanda che il capitolo precedente ha lasciato aperta: perché gli ordini differiscono dai coefficienti. La risposta sta nel fatto che quasi nessuna reazione avviene in un solo urto.

Un **passaggio elementare** è una trasformazione che avviene davvero in un singolo evento: una molecola che si rompe, due molecole che si urtano, raramente tre. Per un passaggio elementare, e soltanto per quello, gli ordini coincidono con i coefficienti, perché la legge cinetica descrive direttamente la frequenza degli urti.

Un **meccanismo** è la sequenza di passaggi elementari che porta dai reagenti ai prodotti. Sommati, i passaggi devono dare l'equazione complessiva, e le specie che compaiono e scompaiono nel mezzo sono gli intermedi.

Quando un passaggio è molto più lento degli altri, è lui a dettare il ritmo, come il tratto più stretto di un corridoio detta il flusso di una fila: si chiama stadio determinante della velocità. La legge cinetica complessiva riflette allora quel passaggio e le specie che vi arrivano.

## Un meccanismo in due passaggi {#due}

Anjali propone l'esempio classico. La reazione complessiva è

$$\mathrm{2\,NO_2 + F_2 \longrightarrow 2\,NO_2F} ,$$

e la legge cinetica misurata è $v = k[\mathrm{NO_2}][\mathrm{F_2}]$, con ordine uno rispetto al biossido d'azoto invece di due. Il meccanismo proposto ha due passaggi:

$$\mathrm{NO_2 + F_2 \longrightarrow NO_2F + F} \qquad\text{(lento)}$$

$$\mathrm{NO_2 + F \longrightarrow NO_2F} \qquad\text{(veloce)}$$

Il primo passaggio, lento, è bimolecolare e dà la legge cinetica osservata; il secondo consuma l'atomo di fluoro appena formato. La somma dei due restituisce l'equazione complessiva, e l'atomo di fluoro, che compare e scompare, è l'intermedio.

Gli studenti notano il criterio che rende accettabile un meccanismo: deve sommare all'equazione giusta, deve prevedere la legge cinetica osservata e deve essere fatto di passaggi plausibili. Nessuna di queste tre condizioni dimostra che il meccanismo sia vero, e per questo i meccanismi restano modelli, sostituibili da altri migliori.

## Perché il primo ordine è così frequente {#frequente}

Rasmus chiede perché, fra tutti gli ordini possibili, il primo compaia tanto spesso: nella decomposizione di molte sostanze, nella trasformazione dei farmaci nel corpo, nel decadimento radioattivo, nella scomparsa di un inquinante in un lago.

Anjali risponde che la causa è sempre la stessa. Il primo ordine descrive ogni processo in cui ciascuna particella ha, in ogni istante, la stessa probabilità di trasformarsi, indipendentemente dalle altre. Se in un secondo una molecola su mille si decompone, allora da un milione di molecole se ne decomporranno mille, da mezzo milione cinquecento: la velocità risulta proporzionale al numero presente, che è la definizione del primo ordine.

Ne segue anche la proprietà del dimezzamento costante, perché il tempo che serve per dimezzare una popolazione in cui ogni individuo ha un rischio costante non dipende da quanti siano. Gli studenti riconoscono la stessa matematica del decadimento radioattivo e dello scarico di un condensatore, e Anjali conferma: la legge del primo ordine è la stessa funzione esponenziale, applicata a sistemi diversi.

## Quando due reagenti si consumano insieme {#due-reagenti}

Le formule integrate scritte sopra valgono per una sola specie. Nelle reazioni con due reagenti, la via più usata in laboratorio è il metodo dell'isolamento: si mette uno dei due in grande eccesso, così che la sua concentrazione resti quasi costante durante la prova, e la legge cinetica si riduce a quella di un solo reagente.

La costante che si misura in quelle condizioni si chiama costante di pseudo primo ordine, e contiene la concentrazione del reagente in eccesso: con $v = k[\mathrm{A}][\mathrm{B}]$ e B in eccesso si osserva $v = k'[\mathrm{A}]$ con $k' = k[\mathrm{B}]$. Ripetendo la prova con tre valori di B e riportando $k'$ contro $[\mathrm{B}]$ si ottiene una retta la cui pendenza è la vera costante $k$.

Anjali segnala l'uso pratico sul banco della stazione: il metodo dell'isolamento trasforma ogni reazione complicata in una serie di reazioni del primo ordine, dove i grafici funzionano e il tempo di dimezzamento ha un senso.

## I catalizzatori nei meccanismi {#catalizzatori}

Il meccanismo spiega anche che cosa fa un catalizzatore. Una sostanza che partecipa a un passaggio e viene restituita in un altro apre un cammino alternativo, con uno stadio lento più facile. La reazione complessiva resta la stessa, con la stessa entalpia e lo stesso punto d'arrivo, e cambia soltanto la strada.

Dagny Solheim, che cerca da due anni un catalizzatore per il reattore lento, riassume il suo lavoro proprio così: non sta cercando una reazione nuova, sta cercando un corridoio più largo per quella che già avviene.

## Un controllo sui dati del reattore lento {#lento}

Prima di chiudere, la classe applica il metodo ai dati del reattore lento, che Dagny ha portato su una chiavetta: undici punti presi uno al giorno. Il grafico della concentrazione contro il tempo è quasi una retta, e quello del logaritmo si incurva: la reazione è di ordine zero rispetto al reagente, com'era prevedibile per un sistema catalizzato su una superficie satura.

La pendenza dà una costante di $1{,}9 \times 10^{-2}$ moli per litro al giorno, e da lì si legge il destino del reattore: finché il catalizzatore resta saturo, il tempo di ciclo dipende soltanto dalla quantità da trasformare, e raddoppiare la carica raddoppia i giorni. Un catalizzatore con il doppio dei siti attivi dimezzerebbe il tempo, e un reagente più concentrato lo lascerebbe uguale.

Rasmus fa notare quanto sia utile un grafico ben scelto: undici punti, tre disegni e una pendenza hanno detto, in un pomeriggio, che cosa conviene cambiare in un impianto che funziona da anni.

## Che cosa serve ricordare {#ricordare}

Le leggi integrate dicono dove sarà la concentrazione a un tempo dato, e sono diverse per ogni ordine. I tre grafici riconoscono l'ordine da una serie di misure. Il tempo di dimezzamento del primo ordine è costante, mentre per gli altri ordini dipende dalla concentrazione iniziale. Gli ordini osservati riflettono lo stadio lento del meccanismo, e coincidono con i coefficienti soltanto nei passaggi elementari.

## Domande {#esercizi}

::: esercizio Il dimezzamento [avanzato]
Una reazione del primo ordine ha costante $2{,}3 \times 10^{-4}$ al secondo. Quanto vale il tempo di dimezzamento? Dopo quanto tempo resta un ottavo del reagente?
>>> soluzione
$t_{1/2} = 0{,}693/2{,}3 \times 10^{-4} \approx 3010$ secondi, cioè cinquanta minuti. Un ottavo corrisponde a tre dimezzamenti, circa 9000 secondi, due ore e mezzo.
:::

::: esercizio L'ordine dal grafico [avanzato]
In una serie di misure il reciproco della concentrazione cresce in modo lineare con il tempo, con pendenza 0,040 litri per mole al secondo. Qual è l'ordine, e quanto tempo serve perché una soluzione 0,20 molare si dimezzi?
>>> soluzione
L'ordine è due, con $k = 0{,}040$ litri per mole al secondo; $t_{1/2} = 1/(k[\mathrm{A}]_0) = 1/(0{,}040 \times 0{,}20) = 125$ secondi.
:::
