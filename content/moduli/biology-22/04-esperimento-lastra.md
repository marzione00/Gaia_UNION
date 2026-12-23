---
id: m04
titolo: La temperatura di equilibrio di una lastra
sottotitolo: Misurare il bilancio radiativo con una piastra e un termometro
tipo: esperimento
livello: base
minuti: 50
luogo: sito:serre
concetti: flusso stellare; albedo; temperatura di equilibrio; legge di Stefan e Boltzmann; bilancio radiativo; emissività
fonti: quaderno della zona di {{colonia}}, esercitazioni scolastiche; J. F. Kasting, D. P. Whitmire, R. T. Reynolds, Habitable zones around main sequence stars, Icarus, 1993; Libro della galassia, capitolo «La zona abitabile», sezione Un'esperienza
c-gr: g/9.81
---

Le serre pressurizzate ospitano il laboratorio didattico, dove Perpetua Vannacci fa misurare la temperatura di equilibrio di una lastra prima di scrivere la legge di Stefan e Boltzmann.

## Che cosa si misura {#misura}

| Grandezza | Metodo |
|---|---|
| flusso incidente | radiometro accanto alla lastra |
| temperatura della lastra all'equilibrio | termocoppia incollata al retro |
| albedo della superficie | rapporto fra riflesso e incidente |
| temperatura calcolata | dalla formula, per il confronto |

La quarta riga è lo scopo dell'esperienza: la lastra fornisce un caso in cui tutte le grandezze della formula si misurano separatamente.

| Materiale | Quantità |
|---|---|
| lastre di alluminio da 10 per 10 centimetri | quattro, con finiture diverse |
| lampada a flusso noto | una, 1 000 watt al metro quadrato |
| termocoppie | quattro |
| radiometro | uno |
| supporto isolante | uno, per ridurre la conduzione |
| camera a vuoto delle serre | una, per escludere la convezione |

L'ultima riga è l'accorgimento che rende l'esperienza quantitativa, perché in aria la lastra perderebbe calore per convezione e la temperatura di equilibrio sarebbe più bassa del valore radiativo.

## Il protocollo {#protocollo}

| Passo | Operazione | Durata |
|---|---|---|
| 1 | misurare l'albedo di ciascuna finitura | 15 minuti |
| 2 | montare le lastre sul supporto isolante nella camera | 10 |
| 3 | portare la camera sotto vuoto | 20 |
| 4 | esporre alla luce e attendere l'equilibrio | 25 |
| 5 | registrare la temperatura finale di ciascuna lastra | 5 |
| 6 | confrontare con la formula | 15 |

Il quarto passo richiede pazienza, perché la lastra raggiunge l'equilibrio in modo asintotico e una lettura anticipata sottostima la temperatura finale.

| Precauzione | Motivo |
|---|---|
| supporto isolante | la conduzione sottrae calore |
| vuoto nella camera | la convezione sottrae calore |
| lastra sottile | raggiunge l'equilibrio più in fretta |
| retro della lastra schermato | altrimenti irraggia verso la parete calda |

L'ultima riga è la precauzione che le classi dimenticano più spesso, e la sua omissione sposta la temperatura di equilibrio di una decina di gradi.

## I risultati {#risultati}

| Finitura | Albedo | Emissività | Temperatura misurata |
|---|---|---|---|
| alluminio lucido | 0,86 | 0,05 | 191 gradi |
| alluminio ossidato | 0,60 | 0,45 | 78 |
| vernice bianca | 0,78 | 0,91 | meno 19 |
| vernice nera | 0,06 | 0,96 | 87 |

La prima riga sorprende sempre le classi, perché la lastra che riflette di più è anche la più calda, e la terza colonna contiene la spiegazione.

| Finitura | Calcolo con emissività unitaria | Calcolo con l'emissività misurata | Misura |
|---|---|---|---|
| alluminio lucido | meno 50 gradi | 198 | 191 |
| alluminio ossidato | 17 | 81 | 78 |
| vernice bianca | meno 24 | meno 18 | meno 19 |
| vernice nera | 86 | 89 | 87 |

La seconda colonna sbaglia di duecentoquarantotto gradi sulla prima riga e di sei sulla terza, mentre la terza colonna concorda con la misura entro sette gradi in tutti i casi: il flusso della lampada vale 1 000 watt al metro quadrato e la lastra emette da una sola faccia.

| Grandezza | Espressione usata |
|---|---|
| calcolo con emissività unitaria | $T=[(1-A)F/\sigma]^{1/4}$ |
| calcolo con emissività misurata | $T=[(1-A)F/(\varepsilon\sigma)]^{1/4}$ |
| rapporto fra i due | $\varepsilon^{-1/4}$ |

L'ultima riga spiega l'entità degli scarti: con emissività 0,05 il fattore vale 2,11 in kelvin, con 0,91 vale 1,02.

## Che cosa l'esperienza insegna {#insegna}

| Osservazione | Conclusione |
|---|---|
| lastre identiche a temperature diverse | la temperatura di equilibrio dipende da albedo ed emissività |
| nessuna dipendenza dalle dimensioni | il raggio si semplifica nella formula |
| la lastra che riflette di più è la più calda | l'emissività infrarossa conta quanto l'albedo |
| equilibrio raggiunto in modo asintotico | la misura richiede attesa |

La terza riga introduce la distinzione fra albedo nel visibile ed emissività nell'infrarosso, che il modulo sull'effetto serra riprende per l'atmosfera.

| Grandezza | Nel visibile | Nell'infrarosso |
|---|---|---|
| alluminio lucido | riflette | riflette |
| alluminio ossidato | riflette in parte | emette in parte |
| vernice bianca | riflette | emette |
| vernice nera | assorbe | emette |

La seconda riga descrive il materiale usato nei radiatori termici, perché riflettere la luce ed emettere nell'infrarosso è esattamente la combinazione che raffredda.

## Le varianti {#varianti}

| Variante | Modifica | Esito |
|---|---|---|
| lastra in aria invece che sotto vuoto | convezione attiva | temperatura inferiore di 41 gradi |
| lastra appoggiata invece che su supporto isolante | conduzione verso il banco | inferiore di 58 gradi |
| lastra doppia di spessore | massa termica doppia | stessa temperatura, tempo doppio |
| retro non schermato | scambio con la parete | superiore di 9 gradi |

La terza riga è il controllo che separa la temperatura di equilibrio dal tempo per raggiungerla: la prima dipende dal bilancio radiativo, il secondo dalla massa termica.

| Spessore della lastra | Tempo per arrivare al novanta per cento dell'equilibrio |
|---|---|
| 0,5 millimetri | 6 minuti |
| 1,0 | 12 |
| 2,0 | 24 |
| 4,0 | 49 |

Le quattro righe mostrano una proporzionalità diretta con lo spessore, perché la massa termica cresce con il volume mentre l'area che irraggia resta la stessa.

## Dalla lastra al pianeta {#pianeta}

| Elemento | Lastra | Pianeta |
|---|---|---|
| area che intercetta | una faccia | sezione geometrica |
| area che emette | una faccia, con retro isolato | superficie sferica |
| rapporto | 1 | 4 |
| atmosfera | nessuna | sottile, emissività 0,070 |
| risultato | temperatura di equilibrio della faccia | temperatura di equilibrio del pianeta |

La terza riga è la sola differenza strutturale fra i due casi, e spiega perché una lastra nera a 1 000 watt al metro quadrato sia più calda di {{pianeta}} a 3 057.

| Grandezza | Lastra nera | {{pianeta}} |
|---|---|---|
| flusso | 1 000 watt al metro quadrato | 3 057 |
| frazione assorbita | 0,94 | 0,760 |
| rapporto geometrico | 1 | 4 |
| temperatura di equilibrio | 89 gradi | 45 |

L'ultima riga mostra una differenza di quarantaquattro gradi a favore della lastra nonostante un flusso tre volte minore, e Vannacci chiede alle classi di individuare quale riga della tabella lo spieghi.

## Domande {#esercizi}

::: esercizio La lastra più calda [base]
Quale finitura ha raggiunto la temperatura maggiore?
>>> soluzione
L'alluminio lucido, a 191 gradi: assorbe solo il quattordici per cento del flusso, e con emissività 0,05 riesce a smaltirne ancora meno.
:::

::: esercizio Il vuoto nella camera [medio]
Perché l'esperienza richiede il vuoto?
>>> soluzione
Perché la formula descrive un equilibrio puramente radiativo: in aria la lastra perderebbe calore anche per convezione, e la temperatura di equilibrio misurata sarebbe inferiore a quella calcolata di una quantità che dipende dalla pressione invece che dall'albedo.
:::

::: esercizio Albedo ed emissività [avanzato]
Perché il calcolo con emissività unitaria sbaglia di duecentoquarantotto gradi sull'alluminio lucido e di sei sulla vernice bianca?
>>> soluzione
Perché il rapporto fra i due calcoli vale $\varepsilon^{-1/4}$, cioè la radice quarta dell'inverso dell'emissività. Per l'alluminio lucido, con emissività 0,05, il fattore vale 2,11 in temperatura assoluta: la lastra deve raggiungere 471 kelvin invece di 223 per smaltire la stessa energia. Per la vernice bianca, con emissività 0,91, il fattore vale 1,02 e lo scarto resta di sei gradi. La formula semplice basta quindi per i materiali che emettono quasi come corpi neri, e fallisce per i metalli lucidi, che riflettono anche nell'infrarosso.
:::
