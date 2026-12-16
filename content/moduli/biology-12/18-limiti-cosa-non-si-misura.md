---
id: m18
titolo: Che cosa un tasso non dice
sottotitolo: Sei limiti del metodo, in ordine di gravità
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: tasso di mutazione; mutazione; distribuzione di Poisson; soglia d'errore; mutazione vantaggiosa
fonti: Relazione del programma, sesta stagione; M. Lynch, Trends in Genetics 26, 345 (2010); Libro della galassia, capitolo «Mutazioni e soglia d'errore», sezione Limiti del metodo
c-gr: g/9.81
---

L'inselberg a nord della trincea è un rilievo isolato rimasto in piedi mentre la pianura attorno si abbassava, e Ivana Prelec lo usa come immagine di un dato che resta mentre il suo contesto scompare.

Il modulo elenca i limiti del metodo nell'ordine in cui il programma li considera gravi.

## Primo limite: il marcatore vede poco {#marcatore}

Un tasso misurato con un marcatore rileva soltanto le mutazioni che lo inattivano.

| Tipo di mutazione | Rilevata dal marcatore |
|---|---|
| nonsenso | sì |
| spostamento della cornice | sì |
| di senso alterato in posizione critica | sì |
| di senso alterato altrove | no |
| sinonima | no |
| in regioni esterne al gene | no |

La correzione richiede di sequenziare i mutanti e stimare quale frazione di tutte le mutazioni possibili sia inattivante, operazione che introduce un'incertezza propria.

| Grandezza | Valore | Incertezza |
|---|---|---|
| frazione inattivante stimata | 28 % | ±6 punti |
| tasso corretto | 2,5×10⁻¹¹ | ±0,6×10⁻¹¹ |

L'incertezza del venti per cento sul tasso assoluto rende confrontabili i rapporti fra misure e inaffidabile il valore in sé.

## Secondo limite: lo stato della coltura {#stato}

Un tasso misurato su colture dormienti e uno misurato su colture in crescita rispondono a domande diverse.

| Stato | Che cosa si misura |
|---|---|
| dormiente | accumulo di danno senza riparazione completa |
| in crescita lenta | bilancio fra danno, riparazione e replicazione |
| in crescita rapida | errori di replicazione, danno trascurabile |

Le tre righe producono valori diversi per lo stesso ceppo, e la relazione di stagione richiede che ogni dato riporti lo stato.

## Terzo limite: la dose non è uniforme {#uniforme}

La dose misurata da un dosimetro è una media su un volume, mentre il danno dipende dalla distribuzione microscopica dell'energia.

| Tipo di radiazione | Energia depositata per micrometro | Effetto per unità di dose |
|---|---|---|
| raggi gamma | bassa | riferimento |
| protoni | bassa | simile |
| particelle pesanti | alta | 1,5-3 volte maggiore |

La terza riga significa che due esposizioni con la stessa dose possono produrre effetti molto diversi, e il programma lo corregge usando i dosimetri a tracce per stimare la composizione.

## Quarto limite: la frazione vantaggiosa non si misura {#vantaggiose}

Il metodo del marcatore conta le mutazioni che inattivano un gene, cioè per costruzione quelle dannose.

| Categoria | Misurabile con il metodo attuale |
|---|---|
| letali | no, le cellule non crescono |
| dannose nel marcatore | sì |
| neutre | no |
| vantaggiose | no |

Le mutazioni vantaggiose si misurano soltanto con esperimenti di evoluzione di lunga durata, come quello della miniera, che richiedono anni.

## Quinto limite: una sola specie {#specie}

Tutte le misure del programma usano un batterio di controllo e i suoi derivati.

| Grandezza | Varia fra specie di |
|---|---|
| tasso spontaneo | otto ordini di grandezza |
| dose di raddoppio | due ordini |
| resa di rotture per gray | meno di un fattore due |

La terza riga è la sola grandezza quasi universale, perché dipende dalla fisica dell'interazione invece che dalla biologia, e il programma la usa come ponte per estendere i risultati ad altri organismi.

## Sesto limite: il tempo {#tempo}

Un'esposizione di trenta giorni misura l'effetto di una dose accumulata in trenta giorni, e un organismo reale sarebbe esposto per secoli.

| Durata | Dose in superficie | Realizzabile nei pozzi |
|---|---|---|
| 30 giorni | 12,6 mGy | sì |
| 1 anno locale | 143 mGy | sì |
| 10 anni locali | 1,43 Gy | con difficoltà |
| 100 anni locali | 14,3 Gy | no |

La quarta riga descrive la condizione che interessa l'astrobiologia e che nessun esperimento può riprodurre in tempo utile, e la relazione di stagione annota che l'unica via resta l'estrapolazione lineare, giustificata dall'assenza di soglia e di saturazione nell'intervallo misurato.

## La graduatoria {#graduatoria}

| Limite | Gravità | Perché |
|---|---|---|
| frazione vantaggiosa non misurata | massima | riguarda metà della questione |
| il tempo | alta | nessun esperimento la supera |
| il marcatore vede poco | alta | corretta, con incertezza del 20 % |
| una sola specie | media | mitigata dalla resa universale |
| lo stato della coltura | bassa | risolta riportando lo stato |
| la dose non uniforme | bassa | corretta dai dosimetri a tracce |

Le ultime due righe sono classificate basse perché il programma le ha risolte con procedure, mentre le prime tre restano aperte.

Il quaderno delle sostituzioni annota che la prima riga era assente dalla graduatoria delle prime tre stagioni, e vi è entrata quando l'esperimento della miniera ha mostrato quanto l'adattamento dipenda dalle mutazioni vantaggiose.

## Come il programma convive con i limiti {#convivere}

Per ciascuno dei sei limiti la relazione indica la procedura adottata, distinguendo fra correzione e dichiarazione.

| Limite | Procedura adottata | Tipo |
|---|---|---|
| il marcatore vede poco | correzione per la frazione inattivante | correzione |
| lo stato della coltura | riportato accanto a ogni dato | dichiarazione |
| la dose non uniforme | composizione misurata con dosimetri a tracce | correzione |
| frazione vantaggiosa | esperimenti di lunga durata separati | misura alternativa |
| una sola specie | resa per gray come ponte | correzione parziale |
| il tempo | estrapolazione lineare dichiarata | dichiarazione |

La terza colonna è quella che il quaderno delle sostituzioni considera decisiva: un limite corretto cambia i numeri, uno dichiarato cambia soltanto il modo di leggerli.

| Tipo di procedura | Effetto sul dato pubblicato |
|---|---|
| correzione | il valore cambia, l'incertezza cresce |
| dichiarazione | il valore resta, il suo significato si restringe |
| misura alternativa | si aggiunge un dato diverso |

La seconda riga descrive la scelta più frequente, e il quaderno la difende con un argomento di metodo: correggere un dato per un effetto non misurato significa sostituire un'incertezza nota con una ignota.

| Esempio | Correzione possibile | Scelta del programma |
|---|---|---|
| estrapolazione a secoli | moltiplicare per un fattore di riparazione | dichiarare l'assunzione |
| una sola specie | applicare un fattore di conversione fra specie | usare la resa per gray |
| stato della coltura | normalizzare a uno stato di riferimento | riportare lo stato |

Nelle tre righe la colonna centrale descrive ciò che la letteratura fa spesso, e la terza ciò che il programma preferisce.

La differenza riguarda la destinazione invece del rigore. Una correzione serve a chi deve usare un numero, una dichiarazione a chi deve confrontarlo con il proprio, e il programma lavora per il secondo tipo di lettore.

## Domande {#esercizi}

::: esercizio Il valore assoluto [base]
Perché il tasso assoluto è meno affidabile dei rapporti fra misure?
>>> soluzione
Perché il valore assoluto dipende dalla stima della frazione di mutazioni inattivanti, incerta del venti per cento, mentre nei rapporti fra misure eseguite con lo stesso marcatore quella stima si semplifica.
:::

::: esercizio La resa universale [medio]
Perché la resa di rotture per gray varia poco fra le specie?
>>> soluzione
Perché dipende dall'interazione fisica fra radiazione e DNA, cioè dalla quantità di energia depositata per unità di massa e dalla struttura della molecola, uguale in tutti gli organismi. Le differenze biologiche riguardano la riparazione invece della produzione del danno.
:::

::: esercizio L'estrapolazione nel tempo [avanzato]
Perché l'assenza di soglia e di saturazione giustifica l'estrapolazione a secoli di esposizione?
>>> soluzione
Perché una relazione lineare senza soglia implica che l'effetto dipenda soltanto dalla dose totale, invece che dalla sua distribuzione nel tempo. Se esistesse una soglia, una dose accumulata lentamente resterebbe sempre sotto di essa e non produrrebbe effetto, mentre la stessa dose concentrata lo produrrebbe.
:::
