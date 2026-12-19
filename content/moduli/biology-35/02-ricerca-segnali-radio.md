---
id: m02
titolo: La ricerca di segnali radio
sottotitolo: Banda dell'acqua, rumore e rapporto segnale rumore
tipo: capitolo
livello: applica
minuti: 70
luogo: base
concetti: SETI; segnale a banda stretta; banda dell'acqua; temperatura di sistema; equazione del radiometro; rapporto segnale rumore; interferenza di origine umana; potenza isotropa equivalente
fonti: F. Drake, Project Ozma, Physics Today, 1961; registro dell'osservatorio di {{colonia}}, manuale di osservazione; Libro della galassia, capitolo «Tecnofirme, SETI ed equazione di Drake», sezione La ricerca di segnali radio
c-albp: 100*albedo
c-gr: g/9.81
---

La base principale accanto alla parabola ospita la sala di controllo, e la seconda sessione del ciclo si tiene fra i monitor dell'analisi in tempo reale.

## Perché la radio {#perche}

| Vantaggio della radio | Ragione |
|---|---|
| attraversa polvere e gas | lunghezze d'onda assai maggiori dei grani |
| i fotoni costano poco in energia | molti fotoni per unità di energia spesa |
| la tecnologia è semplice | una civiltà tecnica la sviluppa presto |
| il fondo naturale è basso in certe bande | il rumore cosmico ha un minimo |

L'ultima riga individua la ragione che ha determinato la scelta delle frequenze, e il minimo cui si riferisce merita una descrizione.

Il rumore che un ricevitore raccoglie dal cielo viene da due sorgenti con andamenti opposti in frequenza. Il fondo di sincrotrone della Galassia, prodotto dagli elettroni che spiraleggiano nei campi magnetici, decresce rapidamente con la frequenza; le righe di assorbimento dell'atmosfera, dove un'atmosfera esiste, e il fondo cosmico a microonde crescono con la frequenza. La somma dei due ha un minimo fra uno e dieci gigahertz, e in quell'intervallo cade la banda scelta per le ricerche.

| Frequenza | Contributo galattico | Contributo atmosferico e cosmico |
|---|---|---|
| 100 megahertz | elevatissimo | trascurabile |
| 1 gigahertz | modesto | modesto |
| 1,42 gigahertz | minimo | modesto |
| 10 gigahertz | trascurabile | crescente |
| 100 gigahertz | trascurabile | elevato |

La terza riga corrisponde alla riga dell'idrogeno neutro, e la banda che va da essa alla riga del radicale ossidrile a 1,72 gigahertz porta il nome di banda dell'acqua, perché le due specie compongono la molecola d'acqua.

## La banda dell'acqua {#acqua}

La scelta di quella banda ha una componente fisica e una convenzionale. La componente fisica consiste nel minimo del rumore, che vi cade effettivamente. La componente convenzionale consiste nell'argomento che una civiltà interessata a comunicare sceglierebbe una frequenza riconoscibile, e la riga dell'idrogeno è la più notevole dello spettro radio: l'idrogeno costituisce il tre quarti della materia ordinaria dell'universo e la sua riga a ventuno centimetri è nota a chiunque pratichi la radioastronomia.

| Frequenza notevole | Origine |
|---|---|
| 1 420,406 megahertz | transizione iperfine dell'idrogeno neutro |
| 1 612 megahertz | riga del radicale ossidrile |
| 1 665 e 1 667 megahertz | altre righe dell'ossidrile |
| 1 720 megahertz | quarta riga dell'ossidrile |

L'argomento convenzionale resta un'ipotesi sul comportamento di altri, e il programma lo presenta come tale: le ricerche recenti coprono bande assai più ampie proprio perché quell'ipotesi non si può verificare.

## L'equazione del radiometro {#radiometro}

La sensibilità di un'osservazione radio si calcola con una relazione che lega quattro grandezze. La densità di flusso minima rilevabile vale

$$\sigma=\frac{2kT_{\text{sys}}}{A_{\text{eff}}\sqrt{\Delta\nu\,\tau}}$$

dove $k$ è la costante di Boltzmann, $T_{\text{sys}}$ la temperatura di sistema, $A_{\text{eff}}$ l'area efficace dell'antenna, $\Delta\nu$ la larghezza di banda e $\tau$ il tempo di integrazione.

| Grandezza | Valore per il telescopio di {{colonia}} |
|---|---|
| diametro della parabola | 32 metri |
| efficienza di apertura | 0,6 |
| area efficace | 483 metri quadrati |
| temperatura di sistema | 25 kelvin |
| larghezza di banda dei canali | 1 hertz |
| tempo di integrazione tipico | 300 secondi |

Con questi valori la densità di flusso minima vale 8,3 per dieci alla meno ventiseiesima watt per metro quadrato per hertz, cioè 8,3 jansky, e la soglia di rivelazione a cinque deviazioni standard corrisponde a un flusso di 4,1 per dieci alla meno venticinquesima watt per metro quadrato.

## Dalla soglia alla distanza {#distanza}

La distanza a cui un trasmettitore resta rilevabile si ricava uguagliando il flusso che produce alla soglia. Un trasmettitore con potenza isotropa equivalente $P$ a distanza $d$ produce un flusso pari a $P$ diviso per la superficie della sfera di raggio $d$, quindi

$$d=\sqrt{\frac{P}{4\pi S_{\min}}}.$$

| Potenza isotropa equivalente | Distanza di rilevabilità |
|---|---|
| 20 gigawatt, radar di sorveglianza | 6,6 anni luce |
| 20 terawatt, messaggio di Arecibo | 200 anni luce |
| 1 000 terawatt, faro dedicato | 1 400 anni luce |
| 100 000 terawatt | 14 000 anni luce |

L'ultima riga corrisponde a un faro che impieghi una potenza paragonabile a cinquemila volte il consumo energetico terrestre, e la sua portata coprirebbe buona parte della Galassia.

## Il problema delle interferenze {#interferenze}

| Sorgente di interferenza | Carattere |
|---|---|
| trasmettitori della colonia | continui, frequenze note |
| strumenti dell'osservatorio stesso | armoniche degli oscillatori locali |
| comunicazioni con i velivoli in arrivo | intermittenti, intensissime |
| scariche elettrostatiche nella regolite sollevata | impulsive, imprevedibili |

La prima riga descrive il problema che la posizione dell'osservatorio mira a ridurre: la parabola si trova dietro un rilievo rispetto alla colonia, con una schermatura misurata di settanta decibel sulle frequenze di lavoro.

Il criterio che distingue un'interferenza da un segnale celeste è il moto. Una sorgente celeste resta ferma rispetto alle stelle, quindi attraversa il fascio dell'antenna seguendo la rotazione del pianeta, mentre un'interferenza terrestre resta presente qualunque sia il puntamento. Il metodo di verifica consiste perciò nel puntare alternativamente la sorgente e una posizione vicina: un segnale che compaia soltanto nella prima posizione è candidato, uno presente in entrambe è interferenza.

| Prova | Che cosa stabilisce |
|---|---|
| alternanza fra due puntamenti | il segnale viene dalla direzione dichiarata |
| osservazione da un secondo strumento | il segnale non è locale a un ricevitore |
| deriva in frequenza attesa | il moto relativo produce uno spostamento calcolabile |
| ripetizione in una notte successiva | il segnale persiste |

La terza riga descrive una verifica potente. Un trasmettitore su un pianeta in rotazione e in orbita si muove rispetto al ricevitore, e il suo segnale mostra uno spostamento di frequenza che cambia nel tempo in modo calcolabile: la presenza di quella deriva costituisce un argomento forte a favore di un'origine lontana, e la sua assenza indica un'origine locale.

## Che cosa si cerca nei dati {#dati}

L'analisi di un'osservazione non consiste nel guardare un grafico, perché il volume dei dati lo rende impossibile. Una sessione di cinque minuti sulla banda dell'acqua produce trecento milioni di canali da un hertz, ciascuno con una serie temporale, e la ricerca di segnali procede per criteri applicati automaticamente.

| Criterio | Che cosa seleziona |
|---|---|
| eccesso di potenza sopra la soglia | canali con un segnale |
| larghezza di banda inferiore a dieci hertz | sorgenti più strette di qualunque fenomeno naturale |
| deriva in frequenza fra limiti plausibili | compatibilità con un moto planetario |
| assenza nelle posizioni di confronto | provenienza dalla direzione puntata |
| assenza nel catalogo delle interferenze note | esclusione delle sorgenti locali |

La quinta riga rimuove la maggior parte delle candidate, perché l'osservatorio mantiene un catalogo di oltre quattromila frequenze occupate da sorgenti locali note.

| Stadio dell'analisi | Candidate rimanenti in una stagione |
|---|---|
| canali sopra la soglia | 2 400 000 |
| dopo il criterio di larghezza | 180 000 |
| dopo il criterio di deriva | 9 400 |
| dopo il confronto fra puntamenti | 340 |
| dopo il catalogo delle interferenze | 12 |
| dopo la verifica con una seconda osservazione | 0 |

L'ultima riga descrive l'esito di tutte le stagioni finora, e Nadia Barsukova la considera la risposta alla domanda che i nuovi arrivati pongono sempre: le candidate compaiono in abbondanza e nessuna supera la verifica.

## La verifica di una candidata {#verifica}

La procedura di verifica è fissata prima dell'osservazione e non viene modificata dopo, precauzione che il programma considera necessaria. Una candidata interessante produce un'attesa, e l'attesa induce a cercare ragioni per mantenerla invece di scartarla: scrivere la procedura prima impedisce quella deriva.

| Passo della verifica | Esito che scarta la candidata |
|---|---|
| nuova osservazione sulla stessa direzione | il segnale non ricompare |
| osservazione con la schiera di dipoli | il segnale compare anche fuori banda |
| confronto con il registro delle attività della colonia | coincidenza con un'operazione nota |
| analisi della forma del segnale | struttura tipica di un oscillatore locale |
| richiesta di conferma a un secondo osservatorio | nessuna conferma |

Il quinto passo costituisce la difficoltà pratica dell'intera impresa, perché l'osservatorio più vicino capace di una verifica indipendente si trova a settimane di comunicazione.

La questione della conferma indipendente ha una soluzione parziale adottata nella terza stagione. La schiera di dipoli e la parabola osservano da posizioni distanti tre chilometri e usano catene di ricezione del tutto separate, quindi una coincidenza fra i due strumenti esclude le interferenze proprie di ciascuno. La verifica resta interna allo stesso sito, e per un segnale che superasse tutti i passi precedenti il programma prevede di sospendere l'annuncio fino alla conferma dall'esterno.

## Il guadagno di un'antenna {#guadagno}

La potenza isotropa equivalente, grandezza che compare in ogni conto sulla portata, è il prodotto fra la potenza del trasmettitore e il guadagno dell'antenna. Il guadagno misura quante volte l'antenna concentra la radiazione rispetto a una sorgente che irradi ugualmente in tutte le direzioni, e per una parabola vale

$$G=\frac{4\pi A_{\text{eff}}}{\lambda^2}.$$

| Antenna | Frequenza | Guadagno | In decibel |
|---|---|---|---|
| parabola da 32 metri, area efficace 483 metri quadrati | 2,38 gigahertz | 382 000 | 55,8 |
| parabola da 305 metri, area efficace 51 150 metri quadrati | 2,38 | 40 450 000 | 76,1 |
| dipolo singolo | qualunque | 1,6 | 2,1 |

La seconda riga corrisponde allo strumento con cui fu trasmesso il messaggio di Arecibo nel 1974, e il prodotto del suo guadagno per i 450 kilowatt del trasmettitore dà i venti terawatt di potenza isotropa equivalente citati in ogni testo sull'argomento.

La formula mostra che il guadagno cresce con l'area e cala con il quadrato della lunghezza d'onda, quindi la stessa antenna concentra molto di più alle frequenze alte. Un'antenna che a 1,42 gigahertz abbia un guadagno di 136 000 ne ha uno di 690 000 a 3,2 gigahertz, cioè cinque volte maggiore, e questa è la ragione per cui le trasmissioni dirette usano frequenze elevate mentre le ricerche a largo campo preferiscono quelle basse.

| Frequenza | Guadagno della parabola da 32 metri | Larghezza del fascio |
|---|---|---|
| 1,2 gigahertz | 97 000 | 0,46 gradi |
| 1,42 | 136 000 | 0,39 |
| 2,4 | 388 000 | 0,23 |
| 3,2 | 691 000 | 0,17 |

Le quattro righe mostrano che guadagno e larghezza del fascio sono due modi di descrivere la stessa proprietà: concentrare la potenza in una direzione significa osservare una porzione minore di cielo.

## Domande {#esercizi}

::: esercizio La banda dell'acqua [base]
Perché la banda fra 1,42 e 1,72 gigahertz porta quel nome?
>>> soluzione
Perché è delimitata dalla riga dell'idrogeno neutro e da quella del radicale ossidrile, le due specie che compongono la molecola d'acqua.
:::

::: esercizio Il minimo del rumore [medio]
Perché il rumore del cielo ha un minimo fra uno e dieci gigahertz?
>>> soluzione
Perché somma due contributi con andamenti opposti: il fondo di sincrotrone galattico decresce con la frequenza, mentre il fondo cosmico a microonde e l'assorbimento atmosferico crescono. La somma ha quindi un minimo nell'intervallo intermedio.
:::

::: esercizio La verifica per deriva [avanzato]
Perché la deriva in frequenza distingue un segnale lontano da un'interferenza locale?
>>> soluzione
Perché un trasmettitore posto su un pianeta in rotazione e in orbita si muove rispetto al ricevitore con un'accelerazione che cambia nel tempo, e il suo segnale mostra di conseguenza uno spostamento di frequenza variabile, calcolabile dai parametri orbitali ipotizzati. Un'interferenza prodotta dalla colonia o dagli strumenti resta invece ferma rispetto al ricevitore, quindi la sua frequenza non deriva. La verifica è potente perché la deriva attesa dipende dalla geometria invece che dall'intenzione del trasmettitore, e nessuna sorgente locale la riproduce per caso; i programmi di ricerca cercano perciò segnali con deriva fra limiti compatibili con moti planetari plausibili, scartando quelli a frequenza rigorosamente costante.
:::

## Fonti {#fonti}

F. Drake, Project Ozma, Physics Today, 1961. Registro dell'osservatorio di {{colonia}}, manuale di osservazione. Libro della galassia, capitolo «Tecnofirme, SETI ed equazione di Drake», sezione La ricerca di segnali radio.
