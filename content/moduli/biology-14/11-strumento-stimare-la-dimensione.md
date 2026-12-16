---
id: m11
titolo: Stimare la dimensione efficace
sottotitolo: Tre metodi, tre assunzioni, tre risultati da confrontare
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: popolazione efficace; varianza della frequenza; eterozigosi; linee parallele; deriva genetica; collo di bottiglia
fonti: Procedura del programma di {{colonia}}, schede 4-8; Libro della galassia, capitolo «Deriva genetica», sezione Strumenti
c-gr: g/9.81
---

L'avamposto all'imbocco della galleria laterale ospita l'attrezzatura di campionamento, e il modulo descrive i tre metodi che il programma usa per stimare la dimensione efficace.

## Primo metodo: la varianza fra linee parallele {#varianza}

| Passaggio | Operazione |
|---|---|
| 1 | si allestiscono molte linee dalla stessa popolazione |
| 2 | si lasciano procedere per un numero noto di generazioni |
| 3 | si misura la frequenza di un allele in ciascuna |
| 4 | si calcola la varianza fra linee |
| 5 | si ricava la dimensione dalla formula della varianza cumulata |

La formula inversa vale

$$N_e = \frac{t\,p_0(1-p_0)}{2\operatorname{Var}(p)}$$

| Grandezza misurata | Valore |
|---|---|
| generazioni trascorse | 25 |
| frequenza iniziale | 0,500 |
| varianza fra le linee | 0,0489 |
| dimensione ricavata | 64 |

Il valore eccede il cinquanta atteso del ventotto per cento, e lo scostamento rientra nell'incertezza del metodo, che con cento linee vale circa il quindici per cento.

| Numero di linee | Incertezza relativa sulla dimensione |
|---|---|
| 20 | 32 % |
| 50 | 20 % |
| 100 | 14 % |
| 400 | 7 % |

## Secondo metodo: il decadimento dell'eterozigosi {#decadimento}

| Passaggio | Operazione |
|---|---|
| 1 | si misura l'eterozigosi media a più tempi |
| 2 | si riporta il suo logaritmo contro il tempo |
| 3 | la pendenza vale meno uno diviso due volte la dimensione |

| Tempo | Eterozigosi media | Logaritmo |
|---|---|---|
| 0 | 0,500 | −0,693 |
| 50 | 0,303 | −1,194 |
| 100 | 0,183 | −1,698 |
| 150 | 0,111 | −2,198 |
| 200 | 0,067 | −2,703 |

La pendenza vale −0,01004 per generazione, quindi la dimensione risulta 49,8.

Il metodo richiede molte generazioni e fornisce la stima più precisa, perché usa l'intera serie invece di un singolo tempo.

## Terzo metodo: il conteggio diretto {#conteggio}

| Passaggio | Operazione |
|---|---|
| 1 | si conta il numero di cellule trasferite |
| 2 | si corregge per la frazione vitale |
| 3 | si corregge per la variazione del numero di discendenti |

| Grandezza | Valore |
|---|---|
| cellule prelevate | 60 |
| frazione vitale | 0,86 |
| cellule vitali | 52 |
| correzione per la varianza dei discendenti | ×0,96 |
| dimensione stimata | 50 |

Il metodo è il più rapido e dipende da un'assunzione forte: che il collo di bottiglia del trasferimento domini completamente il calcolo.

## Il confronto {#confronto}

| Metodo | Stima | Assunzione principale |
|---|---|---|
| varianza fra linee | 64 | le linee sono indipendenti |
| decadimento dell'eterozigosi | 49,8 | il tasso di mutazione è trascurabile |
| conteggio diretto | 50 | il collo di bottiglia domina |

Le tre stime concordano entro il trenta per cento, e la loro concordanza è il controllo che il programma considera essenziale.

| Discordanza osservata | Che cosa indicherebbe |
|---|---|
| varianza molto maggiore delle altre | contaminazione fra linee |
| decadimento molto più lento | mutazione non trascurabile |
| conteggio molto maggiore | collo di bottiglia non dominante |

La prima riga è quella che il programma ha incontrato alla terza stagione, quando quattro linee contaminate avevano gonfiato la varianza del quaranta per cento.

Mahmoud Chalabi annota nel registro delle linee che nessuno dei tre metodi è affidabile da solo, e che il valore del protocollo sta interamente nel loro confronto: una stima singola non ha modo di segnalare che l'assunzione su cui poggia è violata.

## Quando i tre metodi discordano {#discordanza}

Il registro delle linee di {{colonia}} conserva i casi di discordanza osservati in sei stagioni, con la causa accertata.

| Stagione | Discordanza | Causa |
|---|---|---|
| 1 | varianza tripla delle altre stime | linee non indipendenti, allestite in sequenza |
| 3 | varianza maggiore del 40 % | contaminazione di quattro linee |
| 4 | decadimento più lento del 25 % | errore nel conteggio dei siti |
| 6 | varianza maggiore del 28 % | fluttuazione statistica |

La prima riga descrive un errore di procedura della prima stagione: le linee erano state allestite prelevando in successione dalla stessa coltura, quindi condividevano parte della propria storia e non erano indipendenti.

| Procedura di allestimento | Indipendenza |
|---|---|
| prelievi successivi dalla stessa coltura | parziale |
| prelievi simultanei dopo mescolamento | buona |
| colture separate dalla stessa origine | completa |

Il programma usa la seconda riga, perché la terza richiederebbe di allestire cento colture intermedie.

| Grandezza | Valore |
|---|---|
| tempo di allestimento, prelievi successivi | 2 h |
| con mescolamento preliminare | 2 h 30 |
| con colture separate | 14 h |

La terza riga è stata esclusa per il costo, e il registro annota che la differenza fra la seconda e la terza procedura è stata verificata una volta sola, nella quinta stagione, confrontando venti linee allestite nei due modi: le stime di dimensione efficace differivano del sei per cento, entro l'incertezza.

## Il materiale di consumo {#consumo}

Il programma ha un costo in materiale che il registro delle linee riporta per stagione.

| Voce | Quantità per stagione |
|---|---|
| terreno di coltura | 420 L |
| piastre | 1 860 |
| punte per pipetta | 12 400 |
| reagenti per la lettura dei siti | 3 600 reazioni |
| pellicola per la sigillatura | 180 m |

La terza riga è cresciuta di dodici volte dopo la modifica della procedura, e la colonia la produce internamente con il laboratorio di stampa.

| Voce | Prodotta nella colonia | Importata |
|---|---|---|
| terreno | sì, da substrati locali | no |
| piastre | sì, lavate e risterilizzate | no |
| punte | sì, stampate | no |
| reagenti | no | sì |
| pellicola | no | sì |

Le due righe finali descrivono la dipendenza del programma dai rifornimenti, e il registro annota che la scorta di reagenti basta per due stagioni.

| Scenario di rifornimento | Conseguenza sul programma |
|---|---|
| rifornimento regolare | sei siti, cento linee |
| nessun rifornimento per due stagioni | tre siti, cento linee |
| nessun rifornimento per quattro stagioni | programma sospeso |

La seconda riga è il piano di contingenza adottato dalla sesta stagione, e dimezza la precisione delle stime conservando l'esperimento.

## Domande {#esercizi}

::: esercizio La formula inversa [base]
Con 25 generazioni, frequenza iniziale 0,5 e varianza 0,0489, quale dimensione efficace?
>>> soluzione
$N_e = 25 \times 0{,}25/(2 \times 0{,}0489) = 6{,}25/0{,}0978 = 64$.
:::

::: esercizio La pendenza [medio]
Dai logaritmi dell'eterozigosi, come si ricava la dimensione?
>>> soluzione
La pendenza della retta vale meno uno diviso due volte la dimensione, quindi la dimensione si ottiene dividendo uno per due volte il valore assoluto della pendenza: con −0,01004 si ottiene 49,8.
:::

::: esercizio Perché tre metodi [avanzato]
Perché il programma usa tre metodi invece del più preciso?
>>> soluzione
Perché ciascuno poggia su un'assunzione diversa, e una stima singola non ha modo di segnalare che la propria assunzione è violata. Il metodo della varianza assume linee indipendenti, e una contaminazione la gonfia; quello del decadimento assume mutazione trascurabile, e un tasso alto lo rallenta; il conteggio diretto assume che il collo di bottiglia domini, e una struttura spaziale aggiuntiva lo invalida.
:::
