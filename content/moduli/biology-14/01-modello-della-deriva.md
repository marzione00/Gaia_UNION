---
id: m01
titolo: Il caso in una popolazione finita
sottotitolo: Varianza della frequenza, linee parallele e fissazione
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: deriva genetica; popolazione efficace; varianza della frequenza; fissazione; perdita di un allele; linee parallele; urna di Wright e Fisher
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §21.5; M. Kimura, Nature 217, 624 (1968); Libro della galassia, capitolo «Deriva genetica», sezione Il caso in una popolazione finita
c-gr: g/9.81
---

Il laboratorio di {{colonia}} occupa due nicchie scavate nella parete del condotto, e il registro delle linee si apre con la descrizione del modello che il programma usa per tutto.

## Il campionamento dei gameti {#campionamento}

Una popolazione di $N$ individui diploidi trasmette $2N$ copie alla generazione successiva, scelte a caso fra quelle disponibili.

Se la frequenza di un allele vale $p$, il numero di copie nella generazione successiva segue una distribuzione binomiale con $2N$ prove e probabilità $p$.

::: legge Varianza della frequenza per deriva
$$\operatorname{Var}(p') = \frac{p(1-p)}{2N}, \qquad \sigma_p = \sqrt{\frac{p(1-p)}{2N}}$$
La frequenza attesa resta $p$, e la sua dispersione cresce al diminuire della dimensione.
:::

| Dimensione | σ con p = 0,5 | σ con p = 0,1 |
|---|---|---|
| 10 | 0,112 | 0,067 |
| 50 | 0,050 | 0,030 |
| 100 | 0,035 | 0,021 |
| 1 000 | 0,011 | 0,0067 |
| 10 000 | 0,0035 | 0,0021 |

La prima riga descrive una popolazione in cui una frequenza di metà può spostarsi di undici punti percentuali in una sola generazione, in un verso o nell'altro.

Il valore atteso resta invariato, quindi la deriva è priva di direzione e sposta le frequenze senza preferire alcun allele.

## Che cosa accade su molte generazioni {#generazioni}

Il programma mantiene cento linee parallele di un ceppo microbico, ciascuna di cinquanta individui efficaci, tutte partite da una frequenza di metà.

| Generazione | Linee con p fra 0,4 e 0,6 | Linee fissate | Linee perse |
|---|---|---|---|
| 0 | 100 | 0 | 0 |
| 10 | 61 | 0 | 0 |
| 25 | 38 | 2 | 1 |
| 50 | 21 | 9 | 8 |
| 100 | 9 | 22 | 21 |
| 200 | 3 | 39 | 38 |

Le colonne tre e quattro crescono in modo simmetrico, perché nessuno dei due alleli è favorito, e la prima si svuota.

L'esito finale è prevedibile: ogni linea finisce con l'allele fissato oppure perduto, e la probabilità di ciascun esito vale la frequenza iniziale.

| Frequenza iniziale | Probabilità di fissazione | Probabilità di perdita |
|---|---|---|
| 0,10 | 0,10 | 0,90 |
| 0,25 | 0,25 | 0,75 |
| 0,50 | 0,50 | 0,50 |
| 0,90 | 0,90 | 0,10 |

La seconda colonna coincide con la prima, risultato che si dimostra osservando che la frequenza attesa resta costante: se alla fine vale zero oppure uno, la probabilità di finire a uno deve essere pari al valore iniziale.

## Perché la deriva è inevitabile {#inevitabile}

| Requisito della deriva | Presente in ogni popolazione |
|---|---|
| dimensione finita | sì |
| trasmissione casuale dei gameti | sì |
| variazione nel numero di discendenti | sì |

Le tre righe sono sempre soddisfatte, quindi la deriva agisce in qualunque popolazione, e la sua importanza dipende soltanto dalla dimensione.

| Dimensione efficace | Spostamento tipico per generazione | Generazioni per uno spostamento di 0,1 |
|---|---|---|
| 10 | 0,112 | 1 |
| 100 | 0,035 | 8 |
| 1 000 | 0,011 | 80 |
| 10 000 | 0,0035 | 800 |

La terza colonna cresce in proporzione alla dimensione, quindi in una popolazione grande la deriva è lenta invece che assente.

## La situazione della colonia {#colonia}

| Coltura | Individui efficaci | Generazioni in sei anni locali |
|---|---|---|
| ceppo di riciclo dell'aria | 10⁹ | 4 400 |
| colture di laboratorio | 10⁶ | 3 100 |
| linee sperimentali parallele | 50 | 2 900 |
| varietà vegetali | 60-200 | 14 |

La prima riga descrive una popolazione in cui la deriva è trascurabile, la terza una in cui domina, e il confronto fra le due è l'oggetto dell'intero programma.

| Coltura | Spostamento per generazione | In 100 generazioni |
|---|---|---|
| riciclo dell'aria | 1,1×10⁻⁵ | 1,1×10⁻⁴ |
| laboratorio | 3,5×10⁻⁴ | 3,5×10⁻³ |
| linee parallele | 0,050 | 0,50 |

La terza riga mostra che una linea da cinquanta individui perde ogni memoria della frequenza iniziale in un centinaio di generazioni, cioè in poche settimane di coltura.

Mahmoud Chalabi annota nel registro delle linee che la colonia ha due popolazioni microbiche di dimensione opposta e identica origine, quindi fornisce un confronto che nessun laboratorio progetterebbe perché richiederebbe di sprecare materiale.

## Perché la dispersione cresce come la radice del tempo {#radice}

La deriva accumula spostamenti indipendenti, quindi le varianze si sommano mentre le dispersioni crescono come la radice quadrata del numero di generazioni.

| Generazioni | Dispersione cumulata, N = 50 |
|---|---|
| 1 | 0,050 |
| 4 | 0,100 |
| 25 | 0,250 |
| 100 | 0,500 |

L'ultima riga indica un valore privo di significato come dispersione, perché una frequenza resta fra zero e uno: la formula vale finché lo spostamento è piccolo, e oltre quel punto la distribuzione si appiattisce fra gli estremi invece di allargarsi.

| Generazioni, N = 50 | Forma della distribuzione delle 100 linee |
|---|---|
| 10 | campana stretta attorno a 0,5 |
| 25 | campana larga |
| 50 | quasi piatta, con due picchi agli estremi |
| 100 | due picchi dominanti, poche linee intermedie |
| 200 | quasi soltanto gli estremi |

La terza riga descrive il momento in cui la distribuzione cambia forma, e corrisponde a circa $N$ generazioni.

| Grandezza | Valore in generazioni |
|---|---|
| tempo in cui la distribuzione diventa piatta | circa N |
| tempo medio di fissazione partendo da 0,5 | circa 2,8 N |
| tempo in cui metà delle linee è fissata o persa | circa 1,4 N |

La seconda riga è un risultato che il modulo sulla dimostrazione ricava, e vale soltanto per le linee che finiscono per fissazione invece che per perdita.

Eila Rantanen annota nel registro delle linee che la dispersione calcolata con la formula va confrontata con l'intervallo disponibile prima di essere usata, e che l'errore più frequente nelle relazioni consiste nell'applicarla oltre il punto in cui la distribuzione ha già raggiunto gli estremi.

## L'urna di Wright e Fisher {#urna}

Il modello si rappresenta con un'urna, e il programma lo usa come definizione operativa.

**La procedura.** Un'urna contiene $2N$ biglie, di due colori nelle proporzioni date. Si estrae una biglia, si registra il colore, si rimette nell'urna e si ripete $2N$ volte. I colori registrati formano la generazione successiva, che riempie una nuova urna.

| Elemento dell'urna | Grandezza biologica |
|---|---|
| biglia | copia di un gene |
| colore | allele |
| numero di biglie | due volte la dimensione |
| estrazione con reimmissione | riproduzione con numero illimitato di gameti |
| nuova urna | generazione successiva |

La quarta riga contiene l'ipotesi centrale: ogni individuo produce molti più gameti di quanti ne verranno usati, quindi l'estrazione non impoverisce il serbatoio.

| Variante del modello | Differenza rispetto all'urna semplice |
|---|---|
| sessi separati | la dimensione efficace dipende dal sesso meno numeroso |
| generazioni sovrapposte | il campionamento avviene in continuo |
| numero di discendenti variabile | la varianza cresce oltre quella binomiale |
| autoimpollinazione | la dimensione efficace si dimezza |

La terza riga è quella che distingue le popolazioni reali dal modello: quando alcuni individui lasciano molti più discendenti di altri, la varianza della frequenza supera quella binomiale, e la dimensione efficace risulta minore di quella censita.

| Distribuzione del numero di discendenti | Rapporto fra dimensione efficace e censita |
|---|---|
| tutti uguali | 2 |
| come nel modello, varianza pari alla media | 1 |
| varianza doppia della media | 0,67 |
| varianza quadrupla | 0,40 |

La prima riga sorprende: se tutti gli individui lasciassero esattamente lo stesso numero di discendenti, la dimensione efficace risulterebbe doppia di quella reale, perché mancherebbe una fonte di casualità.

Ansovino Ferraguti usa l'urna con le classi perché si costruisce in dieci minuti con biglie colorate, e il modulo sull'esperimento ne descrive la versione usata in aula.

Il registro delle linee annota che l'urna fornisce anche il criterio con cui il programma sceglie la dimensione delle linee sperimentali: cinquanta individui efficaci rendono la deriva visibile in poche decine di generazioni e lasciano abbastanza materiale per il conteggio delle colonie, mentre dieci la renderebbero troppo rapida per seguirla e cinquecento troppo lenta per osservarla in una stagione.

Un'ultima avvertenza chiude il modulo. La dimensione che compare in tutte le formule è quella efficace, che per le colture microbiche della colonia va stimata invece di contata: il numero di cellule in un millilitro supera il miliardo, mentre il numero di cellule che contribuiscono effettivamente alla generazione successiva dipende dalla procedura di trasferimento, e il modulo sullo strumento descrive come il programma lo misura.

## Che cosa la deriva non fa {#nonfa}

| Affermazione | Stato |
|---|---|
| sposta le frequenze | vero |
| le sposta in una direzione preferita | falso |
| riduce la variabilità di una popolazione | vero, in media sulle linee |
| riduce la variabilità di una singola linea in modo monotono | falso, può risalire |
| produce adattamento | falso |

La quarta riga merita attenzione: in una singola linea la frequenza può tornare verso metà dopo essersene allontanata, e soltanto la media sull'insieme delle linee mostra un andamento regolare.

| Linea del programma | p alla generazione 25 | Alla 50 | Alla 100 |
|---|---|---|---|
| 14 | 0,62 | 0,48 | 0,71 |
| 27 | 0,34 | 0,22 | 0,09 |
| 51 | 0,58 | 0,76 | 1,00 |
| 83 | 0,44 | 0,51 | 0,38 |

Le quattro righe mostrano percorsi diversi partendo dalla stessa frequenza, e il registro delle linee le riporta come esempio di ciò che una singola traiettoria non dimostra.

## Domande {#esercizi}

::: esercizio Lo spostamento tipico [base]
In una popolazione di 50 individui con p = 0,5, quale spostamento tipico per generazione?
>>> soluzione
$\sigma = \sqrt{0{,}25/100} = 0{,}050$, cioè cinque punti percentuali.
:::

::: esercizio La probabilità di fissazione [medio]
Perché la probabilità di fissazione coincide con la frequenza iniziale?
>>> soluzione
Perché la deriva lascia invariato il valore atteso della frequenza, che resta pari a quello iniziale in ogni generazione. Poiché alla fine la frequenza vale zero oppure uno, il valore atteso finale è la probabilità di fissazione, che deve quindi coincidere con la frequenza di partenza.
:::

::: esercizio Le linee simmetriche [avanzato]
Perché le linee fissate e quelle perse sono in numero quasi uguale?
>>> soluzione
Perché le cento linee sono partite da una frequenza di metà e nessun allele è favorito, quindi ciascuna linea ha la stessa probabilità di terminare in uno dei due stati. Le piccole differenze osservate, nove contro otto alla cinquantesima generazione e trentanove contro trentotto alla duecentesima, sono fluttuazioni compatibili con il numero di linee: con quaranta esiti per parte, uno scarto di uno è ben entro l'incertezza statistica.
:::
