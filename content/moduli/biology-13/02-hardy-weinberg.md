---
id: m02
titolo: Frequenze alleliche e l'equilibrio
sottotitolo: Dall'individuo alla popolazione, con l'equilibrio di Hardy-Weinberg
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: frequenza allelica; equilibrio di Hardy-Weinberg; genotipo; fenotipo; omozigote; eterozigote; deriva genetica; popolazione efficace
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §21.1-21.2; Registro delle generazioni di {{colonia}}, stagioni 3-8; Libro della galassia, capitolo «Ereditarietà e selezione naturale», sezione Frequenze alleliche
c-gr: g/9.81
---

La base avanzata accanto al secondo modulo di serre ospita l'archivio dei conteggi, e la parete porta la tavola che Mirka Jelínková usa per passare dai genotipi alle frequenze.

## Dal conteggio alla frequenza {#frequenze}

Una popolazione di individui diploidi porta due copie di ciascun gene, quindi una popolazione di $N$ individui contiene $2N$ copie.

| Genotipo | Individui contati | Copie di A | Copie di a |
|---|---|---|---|
| AA | 180 | 360 | 0 |
| Aa | 420 | 420 | 420 |
| aa | 400 | 0 | 800 |
| totale | 1 000 | 780 | 1 220 |

Le frequenze alleliche sono i rapporti fra queste copie e il totale di duemila.

$$p = \frac{780}{2\,000} = 0{,}39, \qquad q = \frac{1\,220}{2\,000} = 0{,}61$$

La somma vale uno per costruzione, perché ogni copia è di un tipo oppure dell'altro.

| Grandezza | Formula | Valore |
|---|---|---|
| frequenza di A | (2·AA + Aa)/2N | 0,39 |
| frequenza di a | (2·aa + Aa)/2N | 0,61 |
| frequenza del genotipo AA | AA/N | 0,18 |
| frequenza del genotipo Aa | Aa/N | 0,42 |
| frequenza del genotipo aa | aa/N | 0,40 |

Le ultime tre righe sono frequenze genotipiche, diverse dalle alleliche, e confonderle è l'errore più comune.

## L'equilibrio {#equilibrio}

Se gli individui si accoppiano a caso e nessun altro processo interviene, le frequenze genotipiche della generazione successiva si ottengono dal prodotto delle frequenze alleliche.

::: legge Equilibrio di Hardy-Weinberg
$$AA: p^2, \qquad Aa: 2pq, \qquad aa: q^2$$
Le frequenze alleliche restano invariate di generazione in generazione, e quelle genotipiche raggiungono questi valori dopo una sola generazione di accoppiamento casuale.
:::

| Genotipo | Atteso all'equilibrio | Osservato |
|---|---|---|
| AA | 0,152 | 0,180 |
| Aa | 0,476 | 0,420 |
| aa | 0,372 | 0,400 |

Lo scostamento mostra un eccesso di omozigoti e un difetto di eterozigoti rispetto all'atteso, e il test del chi quadro dà 13,8 con un grado di libertà, quindi incompatibile con l'equilibrio.

| Causa possibile dello scostamento | Verificabile |
|---|---|
| autoimpollinazione | sì, è nota per i piselli |
| selezione contro gli eterozigoti | difficilmente |
| struttura della popolazione | sì, confrontando le serre |
| errore di classificazione | sì, con il doppio conteggio |

La prima riga è la spiegazione corretta in questo caso: i piselli si autoimpollinano, quindi l'accoppiamento è tutt'altro che casuale e l'eterozigosi si dimezza a ogni generazione.

| Generazione di autoimpollinazione | Frequenza degli eterozigoti |
|---|---|
| 0 | 0,500 |
| 1 | 0,250 |
| 2 | 0,125 |
| 3 | 0,0625 |
| 7 | 0,0039 |

L'ultima riga spiega perché sette generazioni di autoimpollinazione producano linee praticamente pure, e il registro delle generazioni la riporta come giustificazione del protocollo di produzione delle linee.

## Le condizioni dell'equilibrio {#condizioni}

| Condizione | Che cosa succede se manca |
|---|---|
| accoppiamento casuale | le frequenze genotipiche si scostano, le alleliche no |
| assenza di selezione | le frequenze alleliche cambiano |
| assenza di mutazione | le frequenze alleliche cambiano lentamente |
| assenza di migrazione | le frequenze alleliche si mescolano con quelle esterne |
| popolazione infinita | le frequenze alleliche fluttuano per deriva |

La prima riga contiene una distinzione importante: l'accoppiamento non casuale altera le proporzioni dei genotipi e lascia invariate le frequenze alleliche, mentre le altre quattro condizioni agiscono sulle frequenze alleliche stesse.

L'equilibrio serve quindi come riferimento: uno scostamento indica che almeno una condizione è violata, e stabilire quale richiede altre misure.

## La deriva {#deriva}

In una popolazione finita le frequenze fluttuano per effetto del campionamento casuale dei gameti.

| Dimensione della popolazione | Scarto tipo della frequenza dopo una generazione, con p = 0,5 |
|---|---|
| 10 | 0,112 |
| 100 | 0,035 |
| 1 000 | 0,011 |
| 10 000 | 0,0035 |

Lo scarto tipo vale la radice quadrata di $pq/2N$, quindi diminuisce come l'inverso della radice della dimensione.

| Grandezza | Formula | Significato |
|---|---|---|
| scarto per generazione | radice di pq/2N | ampiezza della fluttuazione |
| tempo di fissazione | circa 4N generazioni | durata della deriva |
| perdita di eterozigosi | 1/2N per generazione | ritmo dell'impoverimento |

La terza riga ha un significato pratico per le serre: una linea mantenuta con pochi individui perde variabilità a un ritmo che dipende soltanto dal loro numero.

| Individui per linea | Perdita di eterozigosi per generazione | Dopo 7 generazioni |
|---|---|---|
| 5 | 10 % | 52 % |
| 20 | 2,5 % | 16 % |
| 100 | 0,5 % | 3,4 % |
| 500 | 0,1 % | 0,7 % |

Il registro delle generazioni fissa a cento il numero minimo di individui per linea conservata, valore che limita la perdita al tre e mezzo per cento in sette generazioni.

Mirka Jelínková annota che la scelta è un compromesso con lo spazio disponibile nelle serre, pari a quattrocento metri quadrati, e che conservare dodici linee da cento individui ne occupa un terzo.

## A che cosa serve un equilibrio che non si osserva {#serve}

Nelle serre di {{colonia}} nessuna popolazione soddisfa le cinque condizioni, e l'equilibrio resta comunque lo strumento più usato del programma.

| Uso dell'equilibrio | Che cosa fornisce |
|---|---|
| riferimento per i conteggi | il valore atteso in assenza di processi |
| stima della frequenza allelica da un fenotipo recessivo | la radice quadrata della sua frequenza |
| verifica della classificazione | uno scostamento enorme segnala un errore di conteggio |
| calcolo del numero di portatori | il doppio prodotto delle frequenze |

La seconda riga è l'uso più frequente: un carattere recessivo si riconosce dal fenotipo, quindi la frequenza degli omozigoti recessivi è misurabile, e la radice quadrata dà la frequenza allelica.

| Frequenza del fenotipo recessivo | Frequenza allelica q | Portatori eterozigoti |
|---|---|---|
| 0,01 | 0,10 | 18 % |
| 0,04 | 0,20 | 32 % |
| 0,09 | 0,30 | 42 % |
| 0,25 | 0,50 | 50 % |

La terza colonna sorprende chi la incontra per la prima volta: con un fenotipo recessivo raro, quasi tutte le copie dell'allele si trovano negli eterozigoti invece che negli omozigoti.

| Frequenza del recessivo | Copie dell'allele negli omozigoti | Copie negli eterozigoti |
|---|---|---|
| 0,01 | 10 % | 90 % |
| 0,09 | 30 % | 70 % |
| 0,25 | 50 % | 50 % |

La prima riga è la ragione per cui selezionare contro un carattere recessivo è lentissimo: eliminando tutti gli individui che lo mostrano si rimuove un decimo delle copie dell'allele, e il resto resta nascosto negli eterozigoti.

## La popolazione efficace {#efficace}

La dimensione che conta per la deriva non è il numero di individui, bensì la dimensione efficace, che tiene conto di come essi contribuiscono alla generazione successiva.

| Situazione | Effetto sulla dimensione efficace |
|---|---|
| contributo riproduttivo diseguale | la riduce |
| rapporto fra i sessi sbilanciato | la riduce |
| dimensione variabile nel tempo | la porta vicino al minimo |
| autoimpollinazione | la dimezza |

La terza riga ha la conseguenza più forte: la dimensione efficace di una popolazione che varia è vicina alla media armonica delle dimensioni, dominata dai valori piccoli.

| Generazioni con dimensioni | Media aritmetica | Media armonica |
|---|---|---|
| 1 000, 1 000, 1 000 | 1 000 | 1 000 |
| 1 000, 1 000, 10 | 670 | 29 |
| 1 000, 100, 1 000 | 700 | 250 |

La seconda riga descrive il caso che il programma ha incontrato alla quarta stagione, quando un guasto all'impianto di irrigazione ridusse una linea a dodici piante: la dimensione efficace della linea crollò, e la variabilità perduta non è tornata nelle generazioni successive.

| Linea | Individui prima del guasto | Dopo | Alleli rari perduti |
|---|---|---|---|
| orzo A | 240 | 12 | 48 % |
| orzo B | 240 | 180 | sotto l'1 % |
| piselli C | 310 | 9 | 58 % |

La quarta colonna riporta la frazione di alleli con frequenza del tre per cento che il collo di bottiglia ha eliminato, calcolata come probabilità che nessuna delle copie campionate li contenga. L'eterozigosi media è calata molto meno, di appena il quattro per cento, e il confronto fra le due misure è istruttivo: un collo di bottiglia breve intacca poco la variabilità media e cancella gran parte degli alleli rari, cioè proprio quelli che un programma di selezione cerca.

Il registro delle generazioni annota che da quel momento ogni linea viene conservata in due serre separate.

Il registro aggiunge una nota sul costo di quella decisione: duplicare le linee conservate ha occupato ottanta metri quadrati aggiuntivi di serra, cioè un quinto dello spazio totale, sottratti alla produzione alimentare. La colonia ha accettato la riduzione perché una linea perduta richiede tre stagioni per essere ricostruita, mentre un raccolto mancato se ne ripara in una.

Una conseguenza organizzativa chiude il modulo. Il programma registra per ogni linea la dimensione efficace stimata invece del numero di piante, perché le due grandezze divergono quando la riproduzione è diseguale, e una linea con duecento piante di cui venti producono la maggior parte dei semi si comporta come una linea molto più piccola.

La stima della dimensione efficace usa il conteggio dei semi raccolti per pianta, operazione che il programma esegue comunque per la contabilità del raccolto, quindi non costa lavoro aggiuntivo.

## Perché le linee delle serre non sono popolazioni {#linee}

Le linee del programma di {{colonia}} violano quasi tutte le condizioni dell'equilibrio, e il registro delle generazioni elenca quali.

| Condizione | Stato nelle linee |
|---|---|
| accoppiamento casuale | violata, si autoimpollinano |
| assenza di selezione | violata, la selezione è lo scopo |
| assenza di migrazione | rispettata, le linee sono isolate |
| assenza di mutazione | approssimativamente rispettata |
| popolazione infinita | violata, da 100 a 480 individui |

Le tre violazioni rendono l'equilibrio inapplicabile come descrizione, e lo lasciano utile come riferimento.

| Grandezza | Nelle linee | In una popolazione naturale |
|---|---|---|
| eterozigosi attesa | prossima a zero | 2pq |
| effetto della deriva | forte | debole se la popolazione è grande |
| direzione del cambiamento | imposta dal programma | fissata da selezione e deriva |

La prima riga è la differenza più importante: una linea autoimpollinante tende all'omozigosi completa, quindi i genotipi eterozigoti scompaiono e con essi ogni possibilità di vantaggio dell'eterozigote.

Il programma conserva per questo un insieme di linee incrociate a ogni generazione, dove l'eterozigosi si mantiene e dove gli effetti descritti dai capitoli successivi sono osservabili.

## Domande {#esercizi}

::: esercizio Le frequenze alleliche [base]
Da 180 AA, 420 Aa e 400 aa, calcolare p e q.
>>> soluzione
$p = (360+420)/2\,000 = 0{,}39$ e $q = (800+420)/2\,000 = 0{,}61$.
:::

::: esercizio L'autoimpollinazione [medio]
Perché sette generazioni di autoimpollinazione producono linee quasi pure?
>>> soluzione
Perché l'eterozigosi si dimezza a ogni generazione: da 0,5 iniziale scende a 0,0039 dopo sette, quindi meno di quattro individui su mille restano eterozigoti.
:::

::: esercizio La dimensione minima [avanzato]
Perché il programma fissa a cento individui il minimo per linea conservata?
>>> soluzione
Perché l'eterozigosi si perde a un ritmo di uno su due volte la dimensione per generazione, cioè mezzo per cento con cento individui. In sette generazioni la perdita complessiva raggiunge il tre e mezzo per cento, valore accettabile per una linea destinata a essere reincrociata.
:::
