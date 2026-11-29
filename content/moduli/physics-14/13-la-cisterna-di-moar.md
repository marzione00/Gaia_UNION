---
id: m13
titolo: La cisterna di Moar
sottotitolo: Studio di un caso nell'avamposto abbandonato sulle colline, dove un acquedotto a gravità dava troppa pressione alle case in basso e troppo poca a quelle in alto, finché un colpo d'ariete spaccò la condotta principale, e confronto fra le soluzioni che oggi si adotterebbero
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: legge di Stevino; vasi comunicanti; pressione assoluta e relativa; equazione di Bernoulli; viscosità; limiti del fluido ideale
fonti: Libro della galassia, capitolo «Fluidi e pressione», paragrafi «La legge di Stevino» e «Fluidi in moto: applicazioni dell'equazione di Bernoulli»; N. E. Žukovskij, sul colpo d'ariete nelle condotte (Mosca, 1898); il caso è di fantasia
c-pb: 1000*g*42/1e5
c-pa: 1000*g*6/1e5
c-pj: 1000*1100*1.5/1e5
c-ps: 1000*g*42/1e5+1000*1100*1.5/1e5
c-tc: 2*800/1100
---
## Il caso {#caso}

L'avamposto Moar sorge su un pendio a monte di {{colonia}}, dove i primi coloni coltivarono le prime terrazze. Era un villaggio di una trentina di case disposte lungo il pendio, su un dislivello di una quarantina di metri, con una cisterna in cima, alimentata da una sorgente, e una condotta di acciaio che scendeva lungo la strada principale distribuendo l'acqua alle case. L'avamposto fu abbandonato quando i coloni scesero a vivere attorno al porto, e le case, chiuse, stanno ancora in piedi. Ma il registro dell'avamposto conserva la storia dei suoi problemi con l'acqua, e Lieke Vermeulen lo usa ogni anno come caso di studio per gli apprendisti dell'acquedotto. Quest'anno porta lì Jonah Petrakis.

## I sintomi {#sintomi}

Il registro elenca tre lamentele che si ripetono per anni. Nelle case più basse i rubinetti perdono, le guarnizioni si consumano in pochi mesi e le docce sono violente. Nelle case più alte, vicino alla cisterna, l'acqua esce a stento, e d'estate, quando tutti innaffiano, si ferma del tutto. E da tutto l'avamposto arrivano segnalazioni di forti colpi nelle tubature, come martellate, quando qualcuno chiude di scatto il rubinetto del cortile. Infine, una mattina d'inverno, la condotta principale si spacca vicino alle case più basse, e l'avamposto resta senz'acqua per una settimana.

## Troppa pressione in basso {#basso}

Il primo sintomo è la legge di Stevino all'opera. Con i rubinetti chiusi, l'acqua nella condotta è ferma, e la pressione relativa a ogni rubinetto vale $\rho g h$, dove $h$ è il dislivello fra il rubinetto e la superficie dell'acqua nella cisterna. Le case più basse stavano circa 42 metri sotto quel livello, e ricevevano una pressione di

$$\rho g h = 1000 \times {{g|2}} \times 42 \approx {{pb|2}}\ \text{bar},$$

più di quanto reggano a lungo le guarnizioni dei rubinetti domestici, progettate per tre bar circa. Il problema era dunque nell'impianto, e la qualità dei rubinetti contava poco: un acquedotto a gravità che serve case distribuite su un dislivello grande dà, per forza, pressioni molto diverse alle diverse quote.

## Troppo poca in alto {#alto}

Le case più alte stavano soltanto sei metri sotto il livello della cisterna, e con i rubinetti chiusi ricevevano circa {{pa|2}} bar, appena sufficienti per un rubinetto e troppo pochi per una doccia. Quando l'acqua scorreva, la situazione peggiorava: la condotta, lunga e di diametro modesto, consumava pressione per attrito, e la pressione disponibile nelle case calava di più quanto più acqua scorreva. D'estate, con tutte le case che innaffiavano, le perdite nella condotta superavano i pochi metri di dislivello disponibili, e in cima l'acqua si fermava. È l'equazione di Bernoulli corretta per la viscosità: lungo un tubo in cui l'acqua scorre, la somma di pressione, energia cinetica e quota diminuisce, e la differenza è energia trasformata in calore.

## I colpi nelle tubature {#ariete}

Il terzo sintomo era il più pericoloso. Quando un rubinetto si chiude di scatto, la colonna d'acqua che scorreva nella condotta deve fermarsi in un istante. L'acqua, quasi incomprimibile, ha una grande inerzia, e fermarla in un tempo brevissimo richiede una forza enorme: la pressione vicino al rubinetto sale bruscamente, e un'onda di sovrapressione risale la condotta alla velocità del suono nell'acqua del tubo, qualche centinaio di metri o più di un chilometro al secondo, a seconda dell'elasticità delle pareti. È il colpo d'ariete, il martello che si sente nelle tubature.

L'ingegnere russo Nikolaj Žukovskij, studiando gli acquedotti di Mosca alla fine dell'Ottocento, ricavò una formula semplice per la sovrapressione massima: il prodotto della densità dell'acqua, della velocità dell'onda e della variazione di velocità dell'acqua, $\Delta p = \rho\, a\, \Delta v$. Per una condotta di acciaio come quella di Moar, con un'onda a circa 1100 metri al secondo e l'acqua che scorreva a 1,5 metri al secondo, la sovrapressione vale circa

$$\Delta p = 1000 \times 1100 \times 1{,}5 \approx {{pj|1}}\ \text{bar}.$$

Sommata alla pressione statica delle case più basse, porta la condotta a circa {{ps|1}} bar. La formula vale quando la chiusura è più rapida del tempo che l'onda impiega ad andare fino alla cisterna e a tornare, circa {{tc|1}} secondi per gli 800 metri della condotta; una chiusura più lenta lascia all'onda riflessa il tempo di attenuare la sovrapressione.

Il giorno della rottura, una notte di gelo aveva indebolito il tubo in un punto dove l'acqua ristagnava; la mattina, la valvola del lavatoio comune fu chiusa di colpo, e il colpo d'ariete fece il resto.

## Le soluzioni {#soluzioni}

Jonah e Lieke ripensano l'acquedotto di Moar come lo si progetterebbe oggi.

**Zone di pressione.** La rete viene divisa in due zone, alta e bassa. Le case basse sono alimentate attraverso una valvola riduttrice di pressione, che dissipa una parte del dislivello e consegna alla rete bassa una pressione regolata, per esempio di tre bar.

**Una pompa per le case alte.** Le case più vicine alla cisterna ricevono troppo poco dislivello; una piccola pompa di rilancio, o una seconda cisterna più in alto, restituisce loro la pressione mancante.

**Tubi più larghi in testa.** Il primo tratto della condotta, che porta l'acqua di tutto l'avamposto, viene allargato: a parità di portata l'acqua corre più piano, e le perdite per attrito, che in un tubo turbolento crescono quasi con il quadrato della velocità, si riducono di molto.

**Chiusure lente e ammortizzatori.** Le valvole dei punti di grande consumo vengono sostituite con valvole a chiusura lenta, e lungo la condotta si installano piccoli serbatoi con un cuscino d'aria, che assorbono le sovrapressioni comprimendosi.

Lieke conclude con una considerazione che le sembra la lezione più importante del caso: nessuno dei problemi di Moar era sconosciuto ai tempi della sua costruzione, e tutti erano prevedibili con la legge di Stevino, l'equazione di Bernoulli e la formula di Žukovskij. L'avamposto fu costruito in fretta, senza un progetto della rete, e la fisica presentò il conto anno dopo anno.

## Domande di controllo {#controllo}

::: esercizio La valvola riduttrice [base]
Una valvola riduttrice abbassa la pressione della rete bassa di Moar da {{pb|1}} a 3 bar. A quale dislivello equivalente corrisponde la riduzione?
>>> soluzione
La riduzione è di circa {{pb|1}} − 3 bar, che divisi per $\rho g \approx 0{,}087$ bar al metro corrispondono a circa 8 metri di dislivello.
:::

::: esercizio La chiusura lenta [medio]
Perché chiudere una valvola in dieci secondi, invece che in un decimo di secondo, riduce molto il colpo d'ariete nella condotta di Moar?
>>> soluzione
Perché dieci secondi sono molto più del tempo di andata e ritorno dell'onda, circa {{tc|1}} s: durante la chiusura l'onda ha il tempo di raggiungere la cisterna, riflettersi e tornare più volte, e la sovrapressione si riduce in proporzione al rapporto fra quel tempo e il tempo di chiusura.
:::
