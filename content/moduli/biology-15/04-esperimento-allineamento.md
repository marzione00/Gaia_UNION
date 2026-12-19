---
id: m04
titolo: Sei sequenze, tre metodi
sottotitolo: Esperimento di ricostruzione su un allineamento breve
tipo: esperimento
livello: applica
minuti: 45
luogo: sito:serre
concetti: allineamento; metodo di distanza; massima parsimonia; distanza evolutiva; sostegno dei rami
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §22.2; Libro della galassia, capitolo «L'albero universale e LUCA», sezione Costruire un albero
c-gr: g/9.81
---

Le serre della colonia ospitano la postazione didattica in cui Clemente Vasarri fa ricostruire alberi senza calcolatore, su sei sequenze di venti basi.

## Materiale e scopo {#materiale}

| Elemento | Quantità |
|---|---|
| schede con le sequenze allineate | 6 |
| griglia per la matrice delle distanze | 1 |
| tabella di conversione da $p$ a $d$ | 1 |
| fogli per gli alberi | 3 |

Lo scopo è ricostruire lo stesso albero tre volte, una per metodo, e confrontare le topologie prima di aprire la busta che contiene l'albero vero.

| Sequenza | Origine dichiarata |
|---|---|
| S1, S2 | tappeto della terrazza bassa |
| S3, S4 | tappeto della terrazza alta |
| S5 | acqua della sorgente |
| S6 | ceppo di riferimento della colonia |

Le sequenze provengono da una simulazione con albero noto, quindi l'esito è verificabile, e le origini dichiarate servono soltanto a rendere il compito meno astratto.

## Procedura {#procedura}

| Passo | Operazione |
|---|---|
| 1 | contare le posizioni diverse per ogni coppia |
| 2 | dividere per 20 e convertire in distanza con la tabella |
| 3 | unire per prime le due sequenze più vicine |
| 4 | ricalcolare le distanze del gruppo come medie |
| 5 | ripetere fino a esaurire le sequenze |
| 6 | contare i cambiamenti richiesti dalle topologie alternative |

I primi cinque passi realizzano il metodo di distanza, il sesto il criterio di parsimonia, e il confronto fra i due risultati è il punto dell'esercizio.

| Coppia | Posizioni diverse su 20 | $p$ | $d$ |
|---|---|---|---|
| S1-S2 | 2 | 0,10 | 0,107 |
| S1-S3 | 7 | 0,35 | 0,475 |
| S3-S4 | 3 | 0,15 | 0,167 |
| S1-S5 | 9 | 0,45 | 0,689 |
| S1-S6 | 11 | 0,55 | 0,993 |

La prima riga dà la coppia più vicina, quindi il primo raggruppamento unisce S1 e S2, e l'ultima mostra che il ceppo di riferimento è il più lontano da tutti.

## Risultati {#risultati}

| Metodo | Topologia ottenuta |
|---|---|
| distanza | ((S1,S2),(S3,S4)),S5),S6 |
| parsimonia | ((S1,S2),(S3,S4)),S5),S6 |
| parsimonia, seconda soluzione | ((S1,S2),S5),(S3,S4)),S6 |

Le prime due righe concordano, la terza richiede un solo cambiamento in più, quindi il criterio di parsimonia lascia in questo caso due alberi quasi equivalenti.

| Topologia | Cambiamenti richiesti |
|---|---|
| quella concordata | 24 |
| seconda soluzione | 25 |
| raggruppamento di S6 con S1 e S2 | 31 |

La differenza di un solo cambiamento fra le prime due righe è il motivo per cui l'esercizio prescrive di ricostruire l'albero più volte: un dato di venti posizioni sostiene la topologia debolmente.

| Confronto con l'albero vero | Esito |
|---|---|
| raggruppamento di S1 con S2 | corretto |
| raggruppamento di S3 con S4 | corretto |
| posizione di S5 | corretta nella prima soluzione |
| posizione di S6 alla radice | corretta |

Tre nodi su quattro risultano corretti in entrambe le soluzioni, e il quarto distingue le due, quindi l'esercizio mostra come la quantità di dati limiti la risoluzione invece del metodo.

## Varianti {#varianti}

| Variante | Modifica | Effetto osservato |
|---|---|---|
| allungare le sequenze a 60 basi | tre schede unite | la seconda soluzione scompare |
| aggiungere una settima sequenza intermedia | una scheda in più | la posizione di S5 si stabilizza |
| omettere la correzione delle distanze | saltare il passo 2 | S6 si avvicina al gruppo S3-S4 |

L'ultima riga riproduce l'attrazione dei rami lunghi: il ramo del ceppo di riferimento, lungo e privo di correzione, viene attratto dal gruppo più divergente fra gli altri.

Vasarri conclude la sessione facendo ricostruire l'albero con la correzione ripristinata, perché l'errore visto e poi rimosso resta in memoria meglio dell'errore soltanto descritto.

## L'allineamento a mano {#amano}

Prima di contare le differenze le sei sequenze vanno allineate, e la postazione fornisce le schede già allineate soltanto nella versione base dell'esercizio.

| Versione dell'esercizio | Schede fornite | Tempo medio |
|---|---|---|
| base | sequenze già allineate | 25 minuti |
| intermedia | sequenze da allineare, stessa lunghezza | 40 minuti |
| avanzata | sequenze con inserzioni e delezioni | 70 minuti |

La terza riga occupa quasi tre volte il tempo della prima, e la differenza misura il peso dell'allineamento rispetto al resto della procedura.

| Difficoltà incontrata nella versione avanzata | Frequenza su 34 sessioni |
|---|---|
| spazio collocato nella colonna sbagliata | 29 |
| due allineamenti equivalenti per punteggio | 21 |
| regione ripetuta allineata a forza | 17 |

La prima riga si corregge da sé quando chi lavora conta le differenze e trova valori incoerenti con la matrice, mentre la seconda richiede una decisione esplicita, che va annotata insieme al risultato.

Nelle sessioni avanzate la topologia finale differisce dall'albero vero in un caso su quattro, contro un caso su dodici nelle versioni con schede già allineate, e il dato è il punto didattico dell'intera postazione.

## Che cosa resta dopo la sessione {#dopo}

Ogni sessione lascia alla postazione la matrice delle distanze compilata a mano e i tre fogli con gli alberi, che vengono confrontati con quelli delle sessioni precedenti.

| Materiale archiviato | Sessioni | Uso successivo |
|---|---|---|
| matrici compilate | 34 | controllo degli errori di conteggio |
| alberi disegnati | 102 | confronto fra topologie |
| note sulle decisioni di allineamento | 21 | discussione nelle sessioni avanzate |

La terza riga esiste soltanto per le versioni avanzate, e il programma la considera la parte più istruttiva dell'archivio, perché registra scelte invece di risultati.

Vasarri conserva anche le matrici con errori di conteggio, ventisei su trentaquattro sessioni, e le usa all'inizio del ciclo successivo: chi ha visto una matrice sbagliata produrre un albero plausibile impara a controllare i conti prima di fidarsi della figura.

## La versione con sequenze simulate {#simulate}

La postazione dispone di dieci serie di sequenze generate da alberi noti, con parametri diversi.

| Serie | Distanza massima nell'albero vero | Topologia ricostruita correttamente |
|---|---|---|
| da 1 a 3 | 0,15 | 34 sessioni su 34 |
| da 4 a 6 | 0,45 | 29 su 34 |
| da 7 a 8 | 0,90 | 18 su 34 |
| da 9 a 10 | 1,60 | 7 su 34 |

L'ultima riga corrisponde a sequenze prossime alla saturazione, e il risultato è quello atteso: con differenze vicine a tre quarti la topologia diventa irrecuperabile da venti posizioni.

| Serie | Effetto della correzione delle distanze |
|---|---|
| da 1 a 3 | nessuno |
| da 4 a 6 | due topologie corrette in più |
| da 7 a 8 | cinque in più |
| da 9 a 10 | due in più |

La quarta riga mostra il limite della correzione: oltre un certo livello di divergenza i dati contengono troppo poca informazione perché il modello possa recuperarla, e la correzione restituisce valori grandi e imprecisi.

## Domande {#esercizi}

::: esercizio Primo raggruppamento [base]
Quale coppia il metodo di distanza unisce per prima, e perché?
>>> soluzione
La coppia S1-S2, perché ha la distanza minore, 0,107 sostituzioni per posizione contro 0,167 della coppia successiva.
:::

::: esercizio Un cambiamento di differenza [medio]
Perché due topologie che differiscono di un solo cambiamento vanno considerate entrambe?
>>> soluzione
Perché con venti posizioni un singolo cambiamento rientra nella variabilità attesa per caso: una posizione diversa in più o in meno basta a invertire l'ordine fra le due soluzioni, quindi i dati distinguono le topologie soltanto in apparenza.
:::

::: esercizio Rami lunghi [avanzato]
Perché omettere la correzione avvicina il ceppo di riferimento al gruppo più divergente?
>>> soluzione
Perché senza correzione le distanze grandi vengono sottostimate più di quelle piccole, e la sottostima è tanto maggiore quanto più la coppia è lontana. I due rami più lunghi dell'albero risultano così artificialmente vicini fra loro, e il metodo di distanza li raggruppa, pur appartenendo a parti diverse dell'albero vero.
:::
