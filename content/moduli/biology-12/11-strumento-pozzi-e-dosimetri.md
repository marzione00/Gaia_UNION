---
id: m11
titolo: Pozzi, dosimetri e camere di esposizione
sottotitolo: Come si produce una scala di dosi senza sorgenti
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: rottura del doppio filamento; tasso di mutazione; dimero di timina; mutazione
fonti: Procedura del programma, schede 6-11; A. M. Shaw, Astrochemistry, §9.2; Libro della galassia, capitolo «Mutazioni e soglia d'errore», sezione Strumenti
c-gr: g/9.81
c-albp: 100*albedo
---

L'avamposto all'imbocco del campo di pozzi contiene l'attrezzatura di esposizione, e il modulo la descrive seguendo il percorso di una coltura.

## La geometria {#geometria}

| Elemento | Dimensione |
|---|---|
| diametro dei pozzi | 60 cm |
| profondità, da 0 a 8 m | dieci valori |
| camere per pozzo | 4, sovrapposte |
| colture per camera | 10 |
| colture esposte per ciclo | 400 |

La terza riga permette di ottenere quaranta regimi di dose invece di dieci, perché le camere entro un pozzo si trovano a quote leggermente diverse.

La regolite del pianeta ha densità di 1,6 grammi per centimetro cubo, quindi un metro corrisponde a centosessanta grammi per centimetro quadrato di schermatura, valore confrontabile con quello dell'atmosfera terrestre, pari a mille e trenta.

| Schermatura | Spessore equivalente |
|---|---|
| atmosfera terrestre | 1 030 g/cm² |
| atmosfera marziana | 16 g/cm² |
| 1 m di regolite locale | 160 g/cm² |
| 50 cm di regolite locale | 80 g/cm² |

La seconda e la quarta riga spiegano perché mezzo metro di regolite schermi più dell'intera atmosfera marziana.

## I dosimetri {#dosimetri}

Ogni camera contiene tre dosimetri di tipo diverso, perché nessuno dei tre copre l'intero intervallo.

| Tipo | Intervallo utile | Che cosa misura |
|---|---|---|
| a termoluminescenza | da 10 µGy a 10 Gy | dose assorbita totale |
| a tracce nucleari | da 1 a 10⁶ particelle per cm² | particelle pesanti |
| a film radiocromico | da 1 mGy a 100 Gy | dose e sua distribuzione |

La seconda riga è l'unica che distingue le particelle pesanti dei raggi cosmici, importanti perché producono rotture del doppio filamento in gruppi invece che isolate.

| Tipo di radiazione | Rotture del doppio filamento per gray | Distribuzione |
|---|---|---|
| raggi gamma | 0,035 | isolate |
| protoni | 0,04 | isolate |
| particelle pesanti | 0,055 | in gruppi lungo la traccia |

La terza riga ha una conseguenza biologica: due rotture vicine sullo stesso cromosoma sono molto più difficili da riparare di due rotture lontane, quindi a parità di dose le particelle pesanti uccidono di più.

| Sorgente | Frazione della dose in superficie |
|---|---|
| protoni del vento stellare | 34 % |
| particelle pesanti dei raggi cosmici | 19 % |
| secondari prodotti nella regolite | 41 % |
| raggi gamma e ultravioletto | 6 % |

La terza riga è la quota che complica le misure, perché i secondari si producono nei primi decimetri e alterano l'andamento della dose con la profondità. A venti centimetri essa cala meno di quanto la sola attenuazione prevederebbe.

## Le camere {#camere}

| Componente della camera | Funzione |
|---|---|
| contenitore in alluminio da 2 mm | protezione meccanica |
| finestra in polimero sottile | lascia passare le particelle |
| supporto per dieci provette | contiene le colture |
| termometro a registrazione | verifica la stabilità termica |
| tappo a tenuta | mantiene l'umidità delle colture |

La seconda riga è un compromesso: un contenitore più spesso proteggerebbe meglio dal vuoto e schermerebbe parte della radiazione che l'esperimento vuole misurare.

| Spessore della finestra | Frazione di particelle trasmesse | Perdite per evaporazione |
|---|---|---|
| 0,05 mm | 99,8 % | 12 % all'anno |
| 0,2 mm | 99,1 % | 3 % |
| 1,0 mm | 95 % | 0,4 % |
| 2,0 mm | 89 % | trascurabili |

Il programma usa la seconda riga, accettando una perdita del tre per cento all'anno e una trasmissione del novantanove.

Abebe Tesfaye annota nel quaderno delle sostituzioni che il campo di pozzi costa quanto una sola sorgente da laboratorio e fornisce uno spettro che nessuna sorgente riproduce, cioè la miscela reale di protoni, particelle pesanti e secondari che un organismo incontrerebbe su una superficie priva d'aria.

## La taratura {#taratura}

I dosimetri richiedono una taratura periodica, e la colonia non dispone di una sorgente di riferimento certificata.

| Metodo di taratura | Precisione ottenibile | Disponibile qui |
|---|---|---|
| sorgente certificata | 2 % | no |
| confronto con un dosimetro di riferimento importato | 5 % | sì, uno ogni tre stagioni |
| confronto incrociato fra dosimetri | 8 % | sì |
| calcolo dalla composizione della radiazione | 20 % | sì |

La seconda riga è la migliore disponibile e arriva raramente, quindi il programma lavora con la terza e verifica con la seconda quando possibile.

| Stagione | Scarto fra dosimetri incrociati e riferimento importato |
|---|---|
| seconda | +11 % |
| terza | non misurato |
| quarta | +4 % |
| quinta | non misurato |
| sesta | −3 % |

La prima riga segnalò un errore sistematico, corretto sostituendo il lotto di dosimetri a termoluminescenza, e le due successive mostrano che la correzione ha funzionato.

| Fonte di errore nella dose | Contributo |
|---|---|
| taratura dei dosimetri | ±8 % |
| posizione esatta nella camera | ±3 % |
| variazione temporale del flusso | ±12 % |
| conversione in dose assorbita nel campione | ±5 % |

La terza riga domina ed è irriducibile, perché il flusso di raggi cosmici varia con l'attività della stella su scale di anni: il programma la gestisce registrando la dose in continuo invece di assumerla costante.

La somma in quadratura dei quattro contributi vale il sedici per cento, e la relazione di stagione riporta questo valore accanto a ogni dose misurata.

## Il recupero delle colture {#recupero}

Il percorso di una coltura si chiude con il recupero, e questa fase è quella in cui il programma perde più campioni.

| Causa di perdita | Frequenza |
|---|---|
| congelamento durante la risalita | 4 % |
| rottura della provetta | 2 % |
| evaporazione per difetto di tenuta | 3 % |
| camera irreperibile dopo cedimento della parete | 1 % |

La prima riga dipende dal gradiente termico: la superficie all'alba sta a dodici gradi sotto zero, mentre i pozzi profondi restano attorno a meno tre, quindi una provetta risale attraversando nove gradi di differenza.

| Fase del recupero | Temperatura attraversata |
|---|---|
| fondo del pozzo | −3 °C |
| metà risalita | −6 °C |
| superficie all'alba | −12 °C |
| trasporto in contenitore isolato | −4 °C |

La quarta riga è il rimedio adottato: un contenitore isolato con riscaldamento passivo mantiene le provette sopra i cinque gradi sotto zero durante la traversata di trentacinque minuti.

| Procedura | Perdite per congelamento |
|---|---|
| trasporto diretto, prime tre stagioni | 11 % |
| contenitore isolato, dalla quarta | 4 % |
| contenitore isolato con massa termica, proposta | 1 % attesa |

La terza riga richiede di trasportare due chilogrammi di massa termica aggiuntiva per campagna, e la relazione di stagione la raccomanda perché il peso è trascurabile rispetto al valore dei campioni.

Abebe Tesfaye annota nel quaderno che le perdite durante il recupero superano quelle durante l'esposizione, e che questo è il tipico esito di un esperimento progettato con cura per la fase lunga e con approssimazione per quella breve.

## Domande {#esercizi}

::: esercizio La schermatura equivalente [base]
Con una regolite di densità 1,6 g/cm³, quanta schermatura offre un metro?
>>> soluzione
$1{,}6 \times 100 = 160$ grammi per centimetro quadrato, cioè dieci volte l'atmosfera marziana.
:::

::: esercizio Le particelle pesanti [medio]
Perché a parità di dose le particelle pesanti sono più dannose?
>>> soluzione
Perché producono le rotture in gruppi lungo la traccia invece che isolate, e due rotture vicine sullo stesso cromosoma sono molto più difficili da riparare, perché manca uno stampo integro nelle vicinanze.
:::

::: esercizio Il compromesso della finestra [avanzato]
Perché il programma sceglie una finestra da 0,2 mm invece di una più sottile o più spessa?
>>> soluzione
Perché deve bilanciare due requisiti opposti. Una finestra sottile trasmette quasi tutte le particelle, quindi il campione riceve lo spettro reale, e lascia evaporare l'acqua delle colture: con cinque centesimi di millimetro la perdita arriva al dodici per cento all'anno, abbastanza da concentrare i soluti e alterare le condizioni di crescita.
:::
