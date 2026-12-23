---
id: m11
titolo: Il banco della selezione in vitro
sottotitolo: Colonne, amplificazione e sequenziamento in un ciclo da dodici ore
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: evoluzione in provetta; aptamero; ligasi di classe I; precisione di copiatura
fonti: C. Tuerk, L. Gold, Science 249, 505 (1990); A. D. Ellington, J. W. Szostak, Nature 346, 818 (1990); D. C. Harris, Quantitative Chemical Analysis, 10ª ed., cap. 26
c-gr: g/9.81
---

L'avamposto analitico di {{colonia}} ospita il banco della selezione in vitro, un insieme di strumenti ordinari disposti in sequenza invece che un apparecchio singolo.

Il modulo lo descrive seguendo un ciclo completo.

## Che cosa serve {#serve}

| Strumento | Funzione nel ciclo |
|---|---|
| sintetizzatore di oligonucleotidi | produce la libreria iniziale di DNA |
| termociclatore | amplifica il DNA selezionato |
| trascrittasi in vitro | converte il DNA in RNA |
| colonna di affinità | separa le molecole che legano il bersaglio |
| centrifuga | lava e concentra |
| elettroforesi su gel | controlla lunghezze e purezza |
| sequenziatore | legge le sequenze selezionate |

Nessuno di questi strumenti è costruito per la selezione, e il banco è l'insieme che li coordina.

## La libreria iniziale {#libreria}

La libreria è una miscela di molecole con una regione centrale casuale, fiancheggiata da due regioni fisse che servono all'amplificazione.

| Parametro | Valore usato dal laboratorio |
|---|---|
| lunghezza della regione casuale | 60 nucleotidi |
| lunghezza delle regioni fisse | 20 nucleotidi ciascuna |
| sequenze possibili nella regione casuale | 4⁶⁰ = 1,3×10³⁶ |
| molecole nella libreria | 3×10¹⁴ |
| frazione dello spazio campionata | 2×10⁻²² |

L'ultima riga è il numero che sorprende chi incontra la tecnica per la prima volta: la libreria contiene una frazione trascurabile delle sequenze possibili, e nonostante questo la selezione funziona.

La spiegazione, sviluppata nel modulo sulla stima, è che le molecole con una data funzione sono relativamente frequenti nello spazio: non serve trovare la sequenza migliore, basta trovarne una che funzioni.

## Il ciclo {#ciclo}

| Passaggio | Durata | Che cosa succede |
|---|---|---|
| incubazione con il bersaglio | 60 min | le molecole che legano si attaccano alla colonna |
| lavaggio | 40 min | le molecole che non legano vengono eliminate |
| eluizione | 20 min | le molecole legate vengono staccate |
| trascrizione inversa | 60 min | l'RNA viene convertito in DNA |
| amplificazione | 90 min | il DNA viene moltiplicato con qualche errore |
| trascrizione | 120 min | il DNA torna RNA per il ciclo successivo |
| controlli e purificazione | 330 min | gel ed eventuale correzione |

La somma vale circa dodici ore, e un esperimento di venti cicli richiede quindi dieci giorni di lavoro continuo.

La severità del lavaggio è il parametro che decide l'esito: lavaggi blandi conservano molte molecole mediocri, lavaggi severi rischiano di perdere tutto.

| Ciclo | Severità del lavaggio | Molecole recuperate |
|---|---|---|
| 1-5 | bassa | 10⁻³ della libreria |
| 6-10 | media | 10⁻² delle molecole in ingresso |
| 11-15 | alta | 10⁻¹ |
| 16-20 | molto alta | 0,3 |

L'andamento crescente dell'ultima colonna è il segnale che la selezione funziona: le molecole sopravvissute legano sempre meglio, quindi resistono a lavaggi sempre più severi.

## L'errore introdotto di proposito {#errore}

L'amplificazione introduce errori, e il laboratorio ne controlla il tasso.

| Condizione dell'amplificazione | Errori per nucleotide per ciclo |
|---|---|
| polimerasi ad alta fedeltà | 10⁻⁶ |
| polimerasi standard | 10⁻⁴ |
| polimerasi standard con manganese | 10⁻³ |
| condizioni sbilanciate nei nucleotidi | 10⁻² |

Un tasso troppo basso impedisce la comparsa di varianti nuove, uno troppo alto distrugge le sequenze già selezionate.

Il laboratorio usa la seconda riga nei primi cicli e la terza negli ultimi, quando serve esplorare attorno a una sequenza già buona.

Il criterio è quello della soglia d'errore: con sequenze di cento nucleotidi, un tasso di $10^{-3}$ dà una frazione di copie esatte del novanta per cento, ancora sicura.

## Il sequenziamento {#sequenziamento}

Alla fine dell'esperimento si leggono le sequenze dominanti.

| Risultato tipico dopo 20 cicli | Valore |
|---|---|
| sequenze diverse lette | 2 400 |
| famiglie distinte | 6-12 |
| frequenza della famiglia dominante | 40-70 % |
| nucleotidi conservati nella famiglia dominante | 30-45 su 60 |
| nucleotidi variabili senza effetto | il resto |

La quarta riga è l'informazione più utile: i nucleotidi conservati in tutte le varianti attive indicano quali posizioni contano per la funzione, quindi la struttura del sito attivo.

Il laboratorio ha applicato questa analisi a tre aptameri selezionati localmente, e in tutti e tre i casi i nucleotidi conservati formano due forcine adiacenti.

Il registro delle copie annota che questa regolarità, trovata in modo indipendente in tre selezioni, è il risultato strutturale più interessante del programma.

## I controlli e gli artefatti {#controlli}

Una selezione produce sempre un risultato, e stabilire che il risultato sia quello cercato richiede controlli.

| Artefatto | Come si manifesta | Controllo |
|---|---|---|
| molecole che legano la matrice | arricchimento rapido e funzione assente | selezione negativa sulla colonna vuota |
| contaminazione da selezioni precedenti | sequenze note che riappaiono | sequenziamento e confronto con l'archivio |
| amplificazione preferenziale | sequenze corte che dominano | controllo delle lunghezze su gel |
| prodotti dell'amplificazione senza stampo | bande inattese | amplificazione di un campione senza RNA |
| perdita della libreria | nessun prodotto dopo pochi cicli | conteggio delle molecole a ogni ciclo |

La prima riga è l'artefatto più frequente, perché la colonna di affinità presenta sia il bersaglio sia la matrice che lo sostiene, e una molecola che lega la matrice si comporta esattamente come un aptamero riuscito.

Il rimedio è la selezione negativa: prima di ogni ciclo la libreria passa su una colonna priva del bersaglio, e si conserva soltanto ciò che la attraversa.

| Ciclo | Molecole scartate dalla selezione negativa |
|---|---|
| 1 | 2,1 % |
| 5 | 7,4 % |
| 10 | 19 % |
| 15 | 31 % |

L'aumento mostra che senza la selezione negativa le molecole che legano la matrice si accumulerebbero fino a dominare, perché la selezione le premia come premia quelle corrette.

La terza riga della prima tabella descrive un artefatto più insidioso: l'amplificazione favorisce le molecole corte, quindi una libreria perde lunghezza a ogni ciclo anche senza alcuna selezione per la lunghezza.

Il laboratorio misura la distribuzione delle lunghezze dopo ogni amplificazione, e scarta l'esperimento quando la lunghezza mediana cala di più del dieci per cento.

Il registro delle copie riporta che in cinque stagioni tre selezioni sono state annullate per questo motivo, e in un caso l'annullamento è avvenuto dopo diciotto cicli, cioè dopo nove giorni di lavoro.

## Domande {#esercizi}

::: esercizio La frazione campionata [base]
Con 3×10¹⁴ molecole e 1,3×10³⁶ sequenze possibili, quale frazione dello spazio contiene la libreria?
>>> soluzione
$3\times10^{14}/1{,}3\times10^{36} = 2{,}3\times10^{-22}$, cioè una frazione del tutto trascurabile.
:::

::: esercizio La severità del lavaggio [medio]
Perché la frazione recuperata cresce con i cicli nonostante il lavaggio diventi più severo?
>>> soluzione
Perché le molecole sopravvissute ai cicli precedenti legano il bersaglio sempre meglio, quindi resistono a condizioni più dure. Una frazione recuperata crescente è il segnale che la selezione sta arricchendo la popolazione invece di decimarla a caso.
:::

::: esercizio Scegliere il tasso di errore [avanzato]
Come si sceglie il tasso di errore dell'amplificazione, e che cosa succede se è troppo alto o troppo basso?
>>> soluzione
Si sceglie confrontando due esigenze opposte. Un tasso basso conserva le sequenze già selezionate e impedisce la comparsa di varianti nuove, quindi la selezione arriva presto a un massimo locale e vi resta. Un tasso alto esplora largamente e distrugge le sequenze buone, perché la frazione di copie esatte, pari alla precisione elevata alla lunghezza, crolla.
:::
