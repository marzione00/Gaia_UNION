---
id: m01
titolo: Il decadimento radioattivo come orologio
sottotitolo: Nuclide padre, nuclide figlio, tempo di dimezzamento e sistema chiuso
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: decadimento radioattivo; tempo di dimezzamento; costante di decadimento; nuclide padre; nuclide figlio; datazione radiometrica; sistema chiuso
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §22.6; G. B. Dalrymple, The Age of the Earth, 1991, capitoli 3-4; Libro della galassia, capitolo «Le prime tracce della vita e il tempo geologico», sezione Il decadimento radioattivo come orologio
c-gr: g/9.81
---

Il laboratorio di {{colonia}} occupa il livello interrato dell'edificio sulla sponda, e il quaderno delle età si apre con la tabella dei sistemi di datazione disponibili sul pianeta.

## Il fenomeno {#fenomeno}

| Grandezza | Definizione |
|---|---|
| nuclide padre | isotopo instabile che decade |
| nuclide figlio | isotopo prodotto dal decadimento |
| costante di decadimento | probabilità di decadimento per unità di tempo |
| tempo di dimezzamento | tempo in cui metà dei nuclei padre decade |
| attività | numero di decadimenti per unità di tempo |

La terza riga definisce una probabilità per singolo nucleo, indipendente dall'età del nucleo stesso, dalla temperatura e dalla pressione: è questa indipendenza a rendere il decadimento un orologio affidabile.

Il numero di nuclei padre segue

$$P(t)=P_0\,\mathrm e^{-\lambda t}$$

con $\lambda$ costante di decadimento, legata al tempo di dimezzamento da $\lambda=\ln 2/t_{1/2}$.

| Tempo trascorso | Frazione di padre residua |
|---|---|
| 0 | 1 |
| un tempo di dimezzamento | 1/2 |
| due tempi di dimezzamento | 1/4 |
| tre | 1/8 |
| dieci | circa 1/1000 |

L'ultima riga fissa il limite pratico di ogni sistema: dopo dieci dimezzamenti il padre residuo scende sotto il millesimo, e la misura diventa dominata dall'incertezza.

## Dalla misura all'età {#eta}

Si misurano le quantità attuali di padre e di figlio. Se all'inizio il figlio era assente e il sistema è rimasto chiuso, vale

$$t=\frac{t_{1/2}}{\ln 2}\,\ln\left(1+\frac DP\right)$$

| Rapporto figlio su padre | Età in tempi di dimezzamento |
|---|---|
| 0,1 | 0,14 |
| 0,5 | 0,58 |
| 1,0 | 1,00 |
| 3,0 | 2,00 |
| 7,0 | 3,00 |

La terza riga è il punto di riferimento: quando le quantità di padre e figlio si eguagliano è trascorso esattamente un tempo di dimezzamento.

| Sistema | Tempo di dimezzamento | Uso sul pianeta |
|---|---|---|
| carbonio-14 | 5 730 anni | croste e tappeti recenti |
| potassio-40 | 1,25 miliardi di anni | colate laviche |
| uranio-235 | 0,704 miliardi di anni | zirconi |
| uranio-238 | 4,47 miliardi di anni | zirconi e meteoriti |
| rubidio-87 | 49,6 miliardi di anni | rocce antiche, con isocrone |

La prima riga copre soltanto i depositi più recenti, perché dopo cinquantamila anni il carbonio-14 residuo è sotto la soglia di misura, e le ultime due coprono l'intera storia del pianeta.

## Le condizioni da verificare {#condizioni}

| Condizione | Che cosa richiede |
|---|---|
| sistema chiuso | nessuna perdita o aggiunta di padre o figlio |
| figlio iniziale noto | assente, oppure misurabile |
| costante di decadimento nota | misurata in laboratorio |
| campione omogeneo | nessuna mescolanza di materiali di età diversa |

La prima riga è la condizione che il quaderno delle età richiama più spesso, perché la sua violazione produce età sbagliate senza alcun segno nei dati di un singolo minerale.

| Violazione del sistema chiuso | Effetto sull'età |
|---|---|
| perdita di figlio | età apparente troppo giovane |
| perdita di padre | età apparente troppo antica |
| aggiunta di figlio dall'esterno | età apparente troppo antica |

La prima riga descrive il caso più comune nelle rocce riscaldate: il figlio, spesso un gas o un elemento mobile, sfugge, e l'orologio si riazzera in parte.

## Il caso dell'argon {#argon}

| Caratteristica del sistema potassio-argon | Conseguenza |
|---|---|
| il figlio è un gas nobile | sfugge sopra una temperatura di chiusura |
| temperatura di chiusura dei feldspati | 150-350 gradi |
| temperatura media di {{pianeta}} | {{Tc|1}} gradi |
| argon atmosferico | contamina i campioni, va corretto |

La terza riga è la ragione per cui il sistema funziona qui: la temperatura superficiale resta sotto la soglia di chiusura di tutti i minerali usati, quindi l'orologio non si riazzera per il solo calore ambientale.

| Correzione per l'argon atmosferico | Metodo |
|---|---|
| misura dell'argon-36, presente solo per contaminazione | sì |
| sottrazione proporzionale dell'argon-40 associato | sì |
| rapporto atmosferico di riferimento | misurato localmente |

La terza riga distingue il lavoro su questo pianeta da quello terrestre: il rapporto fra gli isotopi dell'argon nell'atmosfera di {{pianeta}} differisce da quello terrestre, e il programma ha dovuto misurarlo prima di poter correggere alcunché.

## Le età del pianeta {#eta2}

| Materiale datato | Sistema | Età |
|---|---|---|
| colata della pianura orientale | potassio-argon | 14 milioni di anni |
| colata della scarpata nord | potassio-argon | 740 milioni di anni |
| zircone dell'affioramento alto | uranio-piombo | 3,42 miliardi di anni |
| meteorite del campo sud | uranio-piombo | 4,55 miliardi di anni |
| crosta carbonatica della riva | carbonio-14 | 9 400 anni |

La quarta riga fornisce l'età del sistema planetario, perché le meteoriti si sono formate con esso e non hanno subito riscaldamenti successivi, e le altre righe si collocano tutte entro quel limite.

Haraldsen annota nel quaderno che la colonna delle età ha senso soltanto accanto a quella dei materiali: datare una colata significa datare il momento in cui si è raffreddata, datare uno zircone il momento in cui è cristallizzato, e nessuno dei due coincide con l'età della roccia che oggi li contiene.

## Perché la probabilità non cambia {#probabilita}

Il decadimento di un nucleo dipende da processi interni al nucleo stesso, a energie milioni di volte superiori a quelle dei legami chimici.

| Grandezza | Energia tipica |
|---|---|
| legame chimico | pochi elettronvolt |
| agitazione termica a {{Tc|1}} gradi | circa 0,03 elettronvolt |
| transizione nucleare | milioni di elettronvolt |

La terza riga eccede la seconda di otto ordini di grandezza, quindi nessuna condizione raggiungibile sulla superficie di un pianeta modifica in misura apprezzabile la velocità del decadimento.

| Condizione | Effetto misurato sulla costante di decadimento |
|---|---|
| temperatura fino a mille gradi | nessuno misurabile |
| pressione fino a migliaia di atmosfere | nessuno misurabile |
| stato chimico dell'elemento | variazioni sotto l'uno per cento in pochi casi particolari |
| ionizzazione completa in acceleratore | variazioni grandi, condizione irrealizzabile in natura |

La terza riga raccoglie le sole eccezioni note, che riguardano decadimenti per cattura elettronica e restano trascurabili per i sistemi usati in geocronologia.

| Conseguenza per la datazione | Contenuto |
|---|---|
| l'orologio parte alla chiusura del sistema | cristallizzazione o raffreddamento |
| il ritmo resta costante per tutta la storia | nessuna correzione ambientale |
| l'età misurata è un intervallo di tempo | fra la chiusura e oggi |

La terza riga contiene la precisazione che il quaderno delle età richiede in ogni deposito: una datazione misura il tempo trascorso da un evento fisico definito, e dire quale sia quell'evento è parte del risultato.

## Che cosa si data davvero {#davvero}

| Materiale | Evento datato |
|---|---|
| colata lavica | raffreddamento sotto la temperatura di chiusura |
| zircone in una roccia sedimentaria | cristallizzazione nel magma di origine |
| crosta carbonatica | precipitazione del carbonato |
| resto organico | morte dell'organismo |
| roccia metamorfica | ultimo riscaldamento sopra la chiusura |

La seconda riga porta la distinzione che Haraldsen richiama a ogni campionamento: uno zircone trovato in un'arenaria data il magma da cui è nato, che può precedere di miliardi di anni la deposizione dell'arenaria.

| Relazione fra i due eventi | Conseguenza |
|---|---|
| età del minerale maggiore dell'età del deposito | sempre |
| età del minerale uguale all'età del deposito | soltanto per minerali cresciuti in posto |
| età del deposito ricavabile dal minerale | come limite superiore |

La terza riga descrive l'uso corretto: lo zircone più giovane di un'arenaria fissa il limite oltre il quale la deposizione non può essere avvenuta, e nulla di più.

Mbeki annota che questa distinzione è l'origine di metà degli errori di datazione corretti dal programma nelle prime due stagioni, e il quaderno delle età riserva una colonna all'evento datato accanto a quella del numero.

## Le incertezze dichiarate {#incertezze}

Ogni età nel quaderno porta un'incertezza, e il programma ne distingue tre componenti.

| Componente | Origine | Entità tipica |
|---|---|---|
| incertezza di misura | spettrometro e preparazione | 0,5-2 per cento |
| incertezza sulla costante di decadimento | esperimenti di laboratorio | 0,1-1 per cento |
| incertezza sul figlio iniziale | ipotesi sulla composizione di partenza | variabile, anche oltre il 10 per cento |

La terza riga domina per le rocce antiche datate con un solo minerale, ed è proprio la componente che il metodo dell'isocrona elimina misurando il figlio iniziale invece di assumerlo.

| Età depositata | Incertezza dichiarata |
|---|---|
| colata della pianura orientale | 14,0 ± 0,3 milioni di anni |
| colata della scarpata nord | 740 ± 12 milioni di anni |
| zircone dell'affioramento alto | 3,42 ± 0,02 miliardi di anni |
| meteorite del campo sud | 4,55 ± 0,01 miliardi di anni |

L'ultima riga porta l'incertezza relativa più bassa dell'elenco, pari a due parti su mille, perché le meteoriti contengono poco piombo iniziale e offrono quindi il caso più favorevole per il sistema uranio-piombo. Il quaderno riporta accanto a ciascuna età il numero di minerali misurati, perché un'incertezza piccola ricavata da un solo cristallo descrive la precisione dello strumento invece dell'affidabilità dell'età.

## Domande {#esercizi}

::: esercizio Un dimezzamento [base]
Che cosa indica un rapporto fra figlio e padre pari a uno?
>>> soluzione
Che è trascorso esattamente un tempo di dimezzamento, perché metà dei nuclei padre iniziali è decaduta e ha prodotto altrettanti nuclei figlio.
:::

::: esercizio Perdita di figlio [medio]
Perché la perdita di nuclide figlio produce un'età troppo giovane?
>>> soluzione
Perché l'età si ricava dal rapporto fra figlio e padre: se parte del figlio è uscita dal sistema, il rapporto misurato è inferiore a quello accumulato, e la formula restituisce un tempo minore di quello reale.
:::

::: esercizio Il limite dei dieci dimezzamenti [avanzato]
Perché ogni sistema diventa inutilizzabile dopo circa dieci tempi di dimezzamento?
>>> soluzione
Perché il padre residuo scende a un millesimo del valore iniziale. La misura di una quantità così piccola porta un'incertezza relativa grande, che si trasmette amplificata all'età attraverso il logaritmo, e piccoli errori di misura o tracce di contaminazione producono differenze di età enormi.
:::
