---
id: m02
titolo: La perdita di variabilità e la fissazione
sottotitolo: Eterozigosi che decade, alleli che si fissano, tempi attesi
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: eterozigosi; perdita di eterozigosi; fissazione; tempo di fissazione; probabilità di fissazione; popolazione efficace; mutazione neutra
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §21.5; M. Kimura, T. Ohta, Genetics 61, 763 (1969); Libro della galassia, capitolo «Deriva genetica», sezioni La perdita di variabilità e La fissazione
c-gr: g/9.81
---

La base avanzata all'imbocco del condotto ospita l'incubatore principale, e la parete porta la tavola che Zofia Krawiec aggiorna a ogni ciclo di conteggio.

## L'eterozigosi {#eterozigosi}

L'eterozigosi misura la probabilità che due copie prese a caso siano di alleli diversi, e vale $2pq$ per due alleli.

La deriva la riduce a ogni generazione, perché ogni copia ha probabilità $1/2N$ di provenire dalla stessa copia parentale di un'altra.

::: legge Decadimento dell'eterozigosi
$$H_{t+1} = \left(1 - \frac{1}{2N}\right) H_t, \qquad H_t = H_0\left(1-\frac{1}{2N}\right)^t \simeq H_0\,\mathrm e^{-t/2N}$$
L'eterozigosi decade in modo esponenziale, con tempo caratteristico pari a due volte la dimensione efficace.
:::

| Dimensione | Perdita per generazione | Generazioni per dimezzare H |
|---|---|---|
| 10 | 5,0 % | 14 |
| 50 | 1,0 % | 69 |
| 100 | 0,5 % | 139 |
| 1 000 | 0,05 % | 1 386 |
| 10 000 | 0,005 % | 13 863 |

La terza colonna vale $1{,}39$ volte la dimensione, quindi raddoppiare la popolazione raddoppia il tempo in cui la variabilità si conserva.

| Generazioni, N = 50 | Eterozigosi residua, partendo da 0,5 |
|---|---|
| 0 | 0,500 |
| 25 | 0,389 |
| 50 | 0,303 |
| 100 | 0,183 |
| 200 | 0,067 |
| 400 | 0,0090 |

L'ultima riga mostra una popolazione praticamente omogenea dopo quattrocento generazioni, cioè poche settimane per un ceppo microbico.

## L'equilibrio con la mutazione {#equilibrio}

La deriva distrugge variabilità e la mutazione ne produce, quindi esiste un equilibrio.

::: legge Eterozigosi all'equilibrio
$$H \simeq \frac{4N\mu}{1+4N\mu}$$
dove $\mu$ è il tasso di mutazione per sito per generazione.
:::

| 4Nμ | H all'equilibrio |
|---|---|
| 0,01 | 0,0099 |
| 0,1 | 0,091 |
| 1 | 0,500 |
| 10 | 0,909 |
| 100 | 0,990 |

La riga centrale segna la transizione: quando il prodotto vale uno, metà delle coppie di copie è di alleli diversi.

| Popolazione | μ | 4Nμ | H attesa |
|---|---|---|---|
| linee sperimentali, N = 50 | 10⁻⁹ | 2,0×10⁻⁷ | 2,0×10⁻⁷ |
| colture di laboratorio, N = 10⁶ | 10⁻⁹ | 4,0×10⁻³ | 4,0×10⁻³ |
| riciclo dell'aria, N = 10⁹ | 10⁻⁹ | 4,0 | 0,80 |
| popolazione umana, N = 10⁴ | 1,2×10⁻⁸ | 4,8×10⁻⁴ | 4,8×10⁻⁴ |

La terza riga descrive l'unica popolazione della colonia in cui la mutazione mantiene variabilità, e la quarta un valore confrontabile con quello osservato nelle popolazioni umane.

## La fissazione {#fissazione}

Un allele che raggiunge la frequenza uno è fissato, e la popolazione diventa omogenea in quel sito.

| Grandezza | Valore per un allele neutro |
|---|---|
| probabilità di fissazione | pari alla frequenza iniziale |
| probabilità per una mutazione nuova | 1/2N |
| tempo medio di fissazione, partendo da p | −4N[p ln p + (1−p)ln(1−p)] |
| tempo medio per una mutazione nuova che si fissa | circa 4N |

La quarta riga sorprende: una mutazione nuova che per caso si fissa impiega in media quattro volte la dimensione della popolazione, quindi il processo è lento anche quando riesce.

| Frequenza iniziale | Tempo medio di fissazione, N = 50 |
|---|---|
| 0,10 | 65 generazioni |
| 0,25 | 112 |
| 0,50 | 139 |
| 0,75 | 112 |
| 0,90 | 65 |

La tabella è simmetrica, perché la formula contiene entrambi gli alleli in modo simmetrico, e il tempo va inteso come media sulle sole linee che terminano con la fissazione.

## I due esiti {#esiti}

| Esito | Probabilità con p = 0,1 | Tempo medio |
|---|---|---|
| fissazione | 0,10 | 65 generazioni |
| perdita | 0,90 | 51 generazioni |

L'esito più probabile è anche il più rapido, e questo rende difficile osservare le fissazioni, perché la maggior parte delle linee perde l'allele raro prima che accada qualunque altra cosa.

| Linee partite da p = 0,1 | Esito dopo 200 generazioni, N = 50 |
|---|---|
| 100 | 89 perse, 10 fissate, 1 ancora polimorfica |

Il registro delle linee riporta questo risultato come il più istruttivo del programma, perché corrisponde esattamente alla previsione e la classe tende a non credervi prima di eseguirlo.

## Perché l'eterozigosi decade così {#perche}

Il fattore $1-1/2N$ ha un'origine semplice: due copie prese a caso nella generazione successiva hanno probabilità $1/2N$ di provenire dalla stessa copia parentale, e in quel caso sono identiche per forza.

| Evento | Probabilità | Contributo all'eterozigosi |
|---|---|---|
| le due copie discendono dalla stessa parentale | 1/2N | nullo |
| discendono da parentali diverse | 1−1/2N | pari a H della generazione precedente |

La seconda riga fornisce direttamente la formula del decadimento, e il ragionamento non richiede alcun calcolo di varianza.

| Dimensione | Probabilità di coincidenza per generazione | Generazioni attese prima di una coincidenza |
|---|---|---|
| 10 | 0,050 | 20 |
| 50 | 0,010 | 100 |
| 100 | 0,005 | 200 |
| 1 000 | 0,0005 | 2 000 |

La terza colonna vale due volte la dimensione, ed è il tempo caratteristico che compare nell'esponenziale.

## L'eterozigosi misurata nelle colture {#misurata}

Il programma misura l'eterozigosi su sei siti polimorfici del ceppo di riferimento.

| Coltura | H attesa all'equilibrio | H misurata |
|---|---|---|
| riciclo dell'aria | 0,80 | 0,71 |
| laboratorio | 0,0040 | 0,0061 |
| linee parallele, media su 100 | prossima a zero | 0,019 |

La terza riga eccede l'attesa, e la spiegazione sta nel tempo: le linee hanno duemilanovecento generazioni di età, quindi l'eterozigosi residua dovrebbe essere nulla, e il valore misurato proviene da mutazioni comparse dopo la fondazione.

| Sorgente dell'eterozigosi residua | Contributo stimato |
|---|---|
| variabilità della fondazione | sotto lo 0,1 % |
| mutazioni comparse nelle linee | il resto |
| contaminazione fra linee | escluso dai controlli |

La prima riga è trascurabile come atteso, e il registro delle linee annota che la misura fornisce una stima indipendente del tasso di mutazione: dall'eterozigosi residua e dall'età delle linee si ricava un valore di $1{,}6\times10^{-9}$ per sito per generazione, compatibile con quello misurato direttamente.

| Metodo di stima del tasso | Valore |
|---|---|
| conteggio diretto dei mutanti | 1,4×10⁻⁹ |
| eterozigosi residua nelle linee | 1,6×10⁻⁹ |
| divergenza fra le linee | 1,5×10⁻⁹ |

I tre valori concordano entro il quindici per cento, e la loro concordanza è il controllo più forte che il programma possiede sulla propria catena di misura.

## La fissazione nelle linee del programma {#linee}

Il programma segue la fissazione su sei siti polimorfici in cento linee, ed è l'unico esperimento della colonia che produce statistica sufficiente.

| Sito | Frequenza iniziale | Linee fissate dopo 200 generazioni | Attese |
|---|---|---|---|
| A | 0,50 | 39 | 50 |
| B | 0,50 | 44 | 50 |
| C | 0,25 | 21 | 25 |
| D | 0,25 | 28 | 25 |
| E | 0,10 | 10 | 10 |
| F | 0,10 | 7 | 10 |

La terza colonna va confrontata con la quarta, e gli scarti sono compatibili con la fluttuazione attesa, pari alla radice del prodotto fra numero di linee e le due probabilità.

| Frequenza iniziale | Fissazioni attese su 100 | Scarto tipo |
|---|---|---|
| 0,50 | 50 | 5,0 |
| 0,25 | 25 | 4,3 |
| 0,10 | 10 | 3,0 |

Le prime due righe della tavola precedente differiscono dall'atteso di due scarti tipo, quindi restano entro l'intervallo plausibile.

| Sito | Linee ancora polimorfiche alla generazione 200 | Attese |
|---|---|---|
| A | 4 | 6 |
| B | 2 | 6 |
| C | 3 | 4 |
| D | 5 | 4 |
| E | 1 | 2 |
| F | 2 | 2 |

Le linee ancora polimorfiche sono poche come previsto, perché duecento generazioni corrispondono a quattro volte la dimensione efficace.

Zofia Krawiec annota nel registro che sei siti su cento linee danno seicento traiettorie indipendenti, cioè la statistica che rende l'esperimento confrontabile con la teoria, e che ottenere lo stesso numero con una popolazione naturale richiederebbe un campionamento impraticabile.

Il registro aggiunge che le quattro linee perdute per contaminazione nella terza stagione sono state escluse dall'analisi invece di essere sostituite, perché una linea reintrodotta avrebbe un'età diversa dalle altre e falserebbe il confronto con la previsione, che dipende dal numero di generazioni trascorse.

## Perché la colonia misura su sei siti {#sei}

| Numero di siti | Traiettorie indipendenti su 100 linee | Incertezza relativa sulla frazione fissata |
|---|---|---|
| 1 | 100 | 10 % |
| 3 | 300 | 5,8 % |
| 6 | 600 | 4,1 % |
| 12 | 1 200 | 2,9 % |
| 24 | 2 400 | 2,0 % |

La terza colonna decresce come la radice del numero di traiettorie, quindi raddoppiare i siti guadagna il trenta per cento di precisione.

| Numero di siti | Ore di conteggio per ciclo |
|---|---|
| 1 | 4 |
| 6 | 22 |
| 12 | 44 |
| 24 | 88 |

Il programma si è fermato a sei perché il tempo di conteggio cresce linearmente mentre la precisione migliora come la radice, e ventidue ore per ciclo sono già un terzo del lavoro settimanale del laboratorio.

Una precisazione chiude il modulo. Le formule di questo capitolo valgono per un sito con due alleli, mentre un sito reale può averne di più: in quel caso l'eterozigosi si calcola come uno meno la somma dei quadrati delle frequenze, e il decadimento per deriva segue la stessa legge. Il programma usa sei siti scelti perché biallelici, scelta che semplifica i conti e restringe il campione.

## Che cosa la colonia perde ogni giorno {#perde}

Il registro delle linee riporta il calcolo che Zofia Krawiec esegue a ogni fine stagione, cioè quanta variabilità le colture di {{colonia}} abbiano perso.

| Coltura | Perdita di eterozigosi per giorno locale | In un anno locale |
|---|---|---|
| linee sperimentali | 1,9 % | 72 % |
| colture di laboratorio | 8,6×10⁻⁵ % | 0,0057 % |
| riciclo dell'aria | 2,2×10⁻⁷ % | 1,5×10⁻⁵ % |

La prima riga è il motivo per cui le linee sperimentali si esauriscono in una stagione, e la terza quello per cui la coltura di riciclo conserva la variabilità portata dalla fondazione.

| Coltura | Tempo per dimezzare l'eterozigosi |
|---|---|
| linee sperimentali | 36 giorni locali |
| colture di laboratorio | 12 000 anni locali |
| riciclo dell'aria | 4,8×10⁶ anni locali |

La terza riga eccede di molto l'età del pianeta come sede della colonia, quindi la coltura di riciclo è, a tutti gli effetti pratici, una popolazione in cui la deriva è assente.

Il registro annota che la colonia dipende dalla coltura di riciclo per l'aria, quindi il suo interesse pratico coincide con il caso meno interessante dal punto di vista della deriva, e che questa coincidenza è stata la ragione per cui il programma ha allestito linee piccole di proposito.

## Domande {#esercizi}

::: esercizio L'eterozigosi residua [base]
Con N = 50 e H₀ = 0,5, quale eterozigosi dopo 50 generazioni?
>>> soluzione
$H = 0{,}5 \times (1-1/100)^{50} = 0{,}5 \times 0{,}605 = 0{,}303$.
:::

::: esercizio L'equilibrio con la mutazione [medio]
Con N = 10⁹ e μ = 10⁻⁹, quale eterozigosi all'equilibrio?
>>> soluzione
$4N\mu = 4$, quindi $H = 4/5 = 0{,}80$.
:::

::: esercizio Il tempo di fissazione [avanzato]
Perché una mutazione nuova che si fissa impiega in media quattro volte la dimensione della popolazione?
>>> soluzione
Perché deve attraversare l'intero intervallo di frequenze partendo da una singola copia, e la deriva la sposta di una quantità proporzionale alla radice di uno su due volte la dimensione per generazione. Il percorso richiede quindi un numero di generazioni proporzionale alla dimensione, e il coefficiente quattro segue dal calcolo del tempo medio condizionato alla fissazione.
:::
