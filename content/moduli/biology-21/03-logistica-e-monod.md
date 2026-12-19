---
id: m03
titolo: Risorse limitate, capacità portante e nutrimento
sottotitolo: Il modello logistico e l'equazione di Monod applicati ai reattori
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: capacità portante; crescita logistica; punto di flesso; equazione di Monod; tasso massimo di crescita; costante di semisaturazione; rendimento di crescita; oligotrofo
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §46.2; J. Monod, The growth of bacterial cultures, Annual Review of Microbiology, 1949; Libro della galassia, capitolo «Crescita delle popolazioni microbiche», sezione Risorse limitate
c-gr: g/9.81
---

La seconda base del pianoro ospita i reattori sperimentali a volume fisso, dove il programma misura capacità portante e rendimento per ogni refluo trattato.

## Il modello logistico {#logistico}

| Elemento | Espressione |
|---|---|
| equazione differenziale | $\mathrm dN/\mathrm dt=rN(1-N/K)$ |
| soluzione | $N(t)=K/[1+(K/N_0-1)e^{-rt}]$ |
| fattore di limitazione | $1-N/K$, frazione di capacità disponibile |
| tempo del flesso | $t^*=\ln(K/N_0-1)/r$ |

La terza riga descrive il meccanismo del modello: quando la popolazione è piccola il fattore vale quasi uno e la crescita è esponenziale, e quando si avvicina alla capacità portante tende a zero.

| Grandezza nel reattore sperimentale | Valore |
|---|---|
| capacità portante | 1,0×10⁹ cellule per millilitro |
| popolazione iniziale | 1,0×10⁴ |
| tasso intrinseco | 0,35 all'ora |
| tempo del flesso | 32,9 ore |
| popolazione al flesso | 5,0×10⁸ |
| velocità massima di crescita | 8,75×10⁷ cellule per millilitro all'ora |

La quarta riga e la quinta descrivono lo stesso istante, perché il flesso cade sempre a metà della capacità portante, qualunque siano il tasso e la popolazione iniziale.

| Tempo | Popolazione calcolata |
|---|---|
| 10 ore | 3,31×10⁵ |
| 20 | 1,09×10⁷ |
| 30 | 2,66×10⁸ |
| 40 | 9,23×10⁸ |

Le quattro righe mostrano la forma a esse: le prime due quasi esponenziali, la terza in piena curvatura, la quarta vicina alla capacità portante.

## Che cosa fissa la capacità portante {#fissa}

| Fattore | Nel reattore |
|---|---|
| quantità iniziale del nutrimento limitante | dominante |
| rendimento di crescita | moltiplica il nutrimento |
| accumulo di prodotti sfavorevoli | secondario |
| spazio disponibile | trascurabile nei liquidi |

Le prime due righe insieme determinano il valore, perché la biomassa finale vale circa il rendimento moltiplicato per la concentrazione iniziale del nutrimento.

| Refluo | Carbonio organico iniziale | Rendimento | Capacità portante calcolata | Misurata |
|---|---|---|---|---|
| serre | 410 milligrammi per litro | 0,42 | 1,03×10⁹ | 1,0×10⁹ |
| bagni | 290 | 0,39 | 6,8×10⁸ | 7,1×10⁸ |
| miscela | 350 | 0,41 | 8,6×10⁸ | 8,2×10⁸ |

Le tre righe mostrano un accordo entro il cinque per cento fra calcolo e misura, e il registro delle colture lo riporta come la conferma che il nutrimento limitante è il carbonio organico invece dell'azoto o del fosforo.

## L'equazione di Monod {#monod}

| Elemento | Contenuto |
|---|---|
| espressione | $\mu=\mu_{max}S/(K_s+S)$ |
| tasso massimo | valore raggiunto a nutrimento abbondante |
| costante di semisaturazione | concentrazione a cui il tasso è metà del massimo |
| analogia formale | cinetica di Michaelis e Menten |

La quarta riga ha una causa precisa, perché la crescita è spesso limitata dalla velocità con cui un trasportatore di membrana cattura il nutrimento, e quel trasportatore si satura come un enzima.

| Concentrazione del substrato | Tasso calcolato |
|---|---|
| 0,5 milligrammi per litro | 0,058 all'ora |
| 1,0 | 0,102 |
| 3,1 | 0,210 |
| 10 | 0,321 |
| 30 | 0,381 |

La terza riga coincide con la costante di semisaturazione del ceppo dei reattori, pari a 3,1 milligrammi per litro, e il tasso vi vale esattamente metà del massimo di 0,42 all'ora.

## Affinità e tasso massimo {#affinita}

| Tipo di organismo | Costante di semisaturazione | Tasso massimo |
|---|---|---|
| ceppo dei reattori | 3,1 milligrammi per litro | 0,42 all'ora |
| ceppo delle vasche delle serre | 1,4 | 0,28 |
| popolazione della galleria | sotto 0,05 | sotto 0,002 |
| oligotrofo di riferimento terrestre | 0,01 | 0,01 |

Le ultime due righe descrivono organismi adattati alla scarsità, con affinità elevata e tasso massimo modesto, e il programma osserva che la galleria seleziona proprio questo tipo.

| Conseguenza del confronto | Contenuto |
|---|---|
| un ceppo veloce domina dove il nutrimento abbonda | sì, nei reattori |
| un ceppo affine domina dove il nutrimento scarseggia | sì, nella galleria |
| i due vincoli non si ottimizzano insieme | risultato ricorrente in letteratura |

L'ultima riga riassume un compromesso generale, e Benedetta Craveri lo richiama per spiegare perché i ceppi dei reattori non si stabiliscono nelle gallerie anche quando vi finiscono con gli scarichi.

## Il flesso come criterio operativo {#flesso}

| Momento della coltura | Velocità di crescita | Scelta del programma |
|---|---|---|
| prima del flesso | crescente | lasciare crescere |
| al flesso | massima | prelevare per l'inoculo successivo |
| dopo il flesso | decrescente | scaricare entro un giorno |

La seconda riga individua il momento in cui una coltura fornisce l'inoculo migliore, perché le cellule sono numerose e ancora in crescita attiva.

| Grandezza | Prelievo al flesso | Prelievo in fase stazionaria |
|---|---|---|
| cellule prelevate per millilitro | 5,0×10⁸ | 9,8×10⁸ |
| latenza del ciclo successivo | 18 minuti | 52 |
| tempo complessivo per raggiungere il flesso | 33,2 ore | 33,8 |

L'ultima riga differisce poco, e il programma preleva comunque al flesso perché il prelievo anticipato libera il reattore per il ciclo seguente con mezza giornata di anticipo.

## I limiti del modello logistico {#limiti}

| Ipotesi | Realtà nei reattori |
|---|---|
| ogni cellula risente subito della densità | l'effetto arriva con ritardo |
| capacità portante costante | dipende dal refluo in arrivo |
| popolazione uniforme | età e stato variano fra le cellule |
| tempo continuo | verificato |

La prima riga produce lo scostamento più visibile, perché la popolazione supera transitoriamente la capacità portante prima di assestarsi, con un massimo del nove per cento nei dati del programma.

| Grandezza | Modello | Misura |
|---|---|---|
| popolazione massima raggiunta | 1,00×10⁹ | 1,09×10⁹ |
| popolazione dopo due giorni terrestri | 1,00×10⁹ | 9,6×10⁸ |
| tempo del flesso | 32,9 ore | 34,1 |

La prima riga mostra il superamento transitorio, e la seconda il successivo assestamento sotto la capacità portante, perché una parte delle cellule prodotte in eccesso muore e i suoi resti alimentano le altre.

## Dal flesso alla conduzione del reattore {#conduzione}

| Modalità di esercizio | Popolazione mantenuta | Trattamento al giorno locale |
|---|---|---|
| discontinua, scarico a capacità portante | fino a 10⁹ | 310 litri |
| discontinua, scarico al flesso | fino a 5×10⁸ | 980 |
| continua, diluizione costante | 4,1×10⁶ | 1 420 |

L'ultima riga descrive la modalità attuale, in cui un flusso costante di refluo in ingresso e di coltura in uscita mantiene la popolazione a un valore fisso, lontano dalla capacità portante.

| Grandezza nella modalità continua | Valore |
|---|---|
| tasso di diluizione | 0,35 all'ora |
| tasso di crescita all'equilibrio | 0,35 all'ora |
| concentrazione del substrato all'equilibrio | 15,6 milligrammi per litro |
| margine prima del dilavamento | tasso massimo di 0,42 all'ora |

L'ultima riga fissa il limite operativo, perché un tasso di diluizione superiore al tasso massimo di crescita svuota il reattore delle cellule prima che possano riprodursi.

## Il rendimento di crescita {#rendimento}

| Definizione | Contenuto |
|---|---|
| grandezza | biomassa prodotta per unità di nutrimento consumato |
| unità | grammi di cellule per grammo di substrato |
| valore nei reattori | da 0,39 a 0,42 |
| destino del resto del substrato | ossidato per ricavare energia |

L'ultima riga spiega perché il rendimento resta ben sotto l'unità: una parte del carbonio consumato diventa struttura cellulare e il resto viene ossidato per alimentare la sintesi.

| Condizione | Rendimento misurato |
|---|---|
| crescita rapida, substrato abbondante | 0,42 |
| crescita lenta, substrato scarso | 0,24 |
| crescita a temperatura subottimale | 0,31 |

La seconda riga mostra la caduta del rendimento nella scarsità, perché una frazione crescente dell'energia serve al mantenimento della cellula invece che alla produzione di nuova biomassa.

| Conseguenza per la galleria | Contenuto |
|---|---|
| rendimento atteso | molto basso |
| frazione dell'energia spesa per il mantenimento | prevalente |
| biomassa prodotta per unità di nutrimento | minima |

L'ultima riga anticipa il risultato che il modulo sulla vita al rallentatore quantifica, dove il tempo di raddoppio si misura in anni invece che in ore.

## Capacità portante e protezione planetaria {#protezione}

| Domanda normativa | Grandezza richiesta |
|---|---|
| un organismo introdotto può replicarsi fuori dai contenitori | tasso di crescita positivo |
| la popolazione può aumentare nel tempo | capacità portante superiore alla popolazione attuale |
| la crescita è sostenuta o transitoria | rifornimento del nutrimento limitante |

La terza riga è la più difficile da accertare, perché richiede di stabilire se l'alterazione delle rocce rifornisca il nutrimento con continuità invece di avere ceduto una riserva finita.

| Ambiente di {{pianeta}} | Acqua liquida | Nutrimento | Giudizio provvisorio |
|---|---|---|---|
| superficie | assente | presente nella polvere | nessuna replicazione possibile |
| gallerie allagate | presente | scarso, di origine minerale | replicazione lentissima, da accertare |
| contenitori del programma | presente | abbondante | replicazione certa, confinata |

La seconda riga è la sola che richieda un'indagine, e il programma la conduce da sei anni locali con campionamenti ripetuti alle stesse profondità.

| Campionamento della galleria | Profondità | Cellule per millilitro |
|---|---|---|
| primo anno locale | 240 metri | 2,4×10⁵ |
| terzo | 240 | 2,6×10⁵ |
| sesto | 240 | 2,8×10⁵ |

Le tre righe mostrano un aumento del diciassette per cento in sei anni locali, pari a 3 587 giorni terrestri, e il programma ne ricava un tempo di raddoppio dell'ordine di sedicimila giorni terrestri, con un'incertezza che comprende anche l'assenza di crescita.

## La scelta fra i due modelli {#scelta}

| Situazione | Modello adeguato |
|---|---|
| ciclo discontinuo seguito dall'inoculo al plateau | logistico |
| coltura continua a diluizione costante | Monod |
| misura del tasso a concentrazioni note | Monod |
| previsione della biomassa finale | logistico, con la capacità portante dal rendimento |
| ambiente naturale con nutrimento in flusso | nessuno dei due senza adattamento |

L'ultima riga descrive la galleria di {{pianeta}}, dove il nutrimento proviene dall'alterazione delle rocce e nessuno dei due formalismi è stato verificato.

| Grandezza | Fornita dal logistico | Fornita da Monod |
|---|---|---|
| capacità portante | sì | no |
| tempo del flesso | sì | no |
| dipendenza dalla concentrazione | no | sì |
| concentrazione all'equilibrio in coltura continua | no | sì |

Le quattro righe mostrano che i due modelli rispondono a domande disgiunte, e il programma li usa insieme invece di sceglierne uno.

## Domande {#esercizi}

::: esercizio Il flesso [base]
A quale popolazione cade il flesso della curva logistica?
>>> soluzione
A metà della capacità portante, cioè a $K/2$: nel reattore sperimentale 5,0×10⁸ cellule per millilitro, raggiunte dopo 32,9 ore.
:::

::: esercizio Capacità portante e nutrimento [medio]
Come si prevede la capacità portante di un refluo?
>>> soluzione
Moltiplicando la concentrazione iniziale del nutrimento limitante per il rendimento di crescita: con 410 milligrammi di carbonio organico per litro e un rendimento di 0,42 il calcolo dà 1,03×10⁹ cellule per millilitro, in accordo con il valore misurato entro il cinque per cento.
:::

::: esercizio Affinità e velocità [avanzato]
Perché i ceppi dei reattori non si stabiliscono nelle gallerie?
>>> soluzione
Perché i due ambienti premiano proprietà incompatibili. Nei reattori il nutrimento abbonda e vince il ceppo con il tasso massimo maggiore, pari a 0,42 all'ora. Nelle gallerie la concentrazione resta sotto 0,05 milligrammi per litro, dove il tasso dipende quasi linearmente dal rapporto fra tasso massimo e costante di semisaturazione: lì il ceppo dei reattori cresce molto più lentamente della popolazione residente, che ha affinità almeno sessanta volte superiore. Un organismo ottimizzato per l'abbondanza resta in svantaggio nella scarsità, e viceversa.
:::
