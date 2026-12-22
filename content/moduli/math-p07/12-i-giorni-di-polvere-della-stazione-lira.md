---
id: m12
titolo: I giorni di polvere della stazione Lira
sottotitolo: Trecento giorni di registrazioni di una stazione meteorologica automatica, usati per stimare la matrice di transizione di una catena di Markov; i conteggi delle coppie di giorni, l'incertezza delle frequenze, la distribuzione stazionaria stimata, le lunghezze delle serie confrontate con la legge geometrica e un controllo sulla memoria del cielo
tipo: dati
livello: applica
minuti: 40
luogo: sito:stazione
concetti: catene di Markov e distribuzione stazionaria; varianza e indipendenza; legge dei grandi numeri; modelli di campionamento e simulazione
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi», paragrafi «Dipendere soltanto dallo stato presente» e «Una disuguaglianza che controlla le frequenze»; le registrazioni e i conteggi sono di fantasia
---
## Una stazione visitata una volta al mese {#stazione}

La stazione meteorologica Lira lavora da sola, in una pianura aperta lontana dai moduli della colonia {{colonia}}. Registra una temperatura media al suolo di {{Tc|0}} gradi e una pressione di {{pBar|3}} bar; l'effetto serra della sottile atmosfera, ricca di anidride carbonica, alza la temperatura di circa sei gradi rispetto a quella di equilibrio radiativo. Una volta al mese Teodosio Cremonesi, tecnico della colonia, ne scarica i dati e pulisce i sensori dalla polvere. Fra le misure c'è un indice di trasparenza del cielo, da cui Teodosio classifica ogni giorno come limpido o polveroso.

Nelle serre di Isca Ercolino Sgambati usa un modello del cielo in cui il giorno successivo dipende soltanto da quello presente: dopo un giorno limpido il successivo è limpido con probabilità 0,8, dopo un giorno polveroso con probabilità 0,3. Speranza Cavalcanti propone alla classe di controllare quel modello con trecento giorni di registrazioni della stazione.

## Contare le coppie di giorni {#coppie}

In trecento giorni consecutivi ci sono 299 coppie formate da un giorno e dal successivo. Zelinda Rocchetti le conta e le divide in quattro tipi:

| oggi | domani limpido | domani polveroso | totale |
|---|---|---|---|
| limpido | 146 | 36 | 182 |
| polveroso | 37 | 80 | 117 |

Le coppie in cui il cielo cambia sono 36 in un verso e 37 nell'altro. Speranza fa notare che il fatto è inevitabile. In una sequenza di due soli stati, ogni passaggio da limpido a polveroso è seguito, prima o poi, da un passaggio inverso, e i due conteggi differiscono al massimo di uno.

La stima naturale di ogni probabilità di transizione è la frazione corrispondente nella sua riga. Dopo un giorno limpido il successivo è limpido in $146/182\approx0{,}802$ dei casi; dopo un giorno polveroso è limpido in $37/117\approx0{,}316$ dei casi. I valori del modello di Ercolino sono 0,8 e 0,3.

## Quanto pesa il caso {#incertezza}

Zelinda chiede se la differenza fra 0,316 e 0,3 sia significativa. Speranza tratta i giorni che seguono un giorno polveroso come 117 prove, ciascuna con esito limpido con probabilità $p$. Se $p=0{,}3$, la frequenza ha deviazione standard $\sqrt{0{,}3\cdot0{,}7/117}\approx0{,}042$, e lo scarto osservato, 0,016, vale meno di mezza deviazione standard. Per la prima riga la deviazione standard è circa $\sqrt{0{,}8\cdot0{,}2/182}\approx0{,}030$, e lo scarto è minimo.

Speranza avverte che il calcolo tratta le prove come indipendenti. In una catena di Markov, una volta noto il giorno presente, il giorno successivo è indipendente dal passato, e le transizioni che partono da uno stesso stato si comportano come prove ripetute; il numero di tali prove, però, è a sua volta casuale. Per catene come questa il risultato è comunque una buona approssimazione.

## La distribuzione stazionaria stimata {#stazionaria}

Con le stime della tabella, la probabilità di passare da limpido a polveroso è $b\approx0{,}198$, quella di passare da polveroso a limpido è $a\approx0{,}316$. La distribuzione stazionaria di una catena con due stati si ottiene uguagliando i due flussi, $\pi_L\,b=\pi_P\,a$, e dà
$$\pi_L=\frac{a}{a+b}\approx0{,}615.$$
I giorni limpidi osservati nei primi 299 giorni sono 182, una frazione di $0{,}609$, molto vicina. Il modello di Ercolino prevede 0,6.

Teodosio fa notare un dettaglio pratico: le lampade di riserva delle serre si accendono nei giorni polverosi, e la frazione di quei giorni, intorno al 39 per cento, decide quanta energia di riserva serve in un mese.

## Le serie di polvere {#serie}

Se il modello è corretto, una serie di giorni polverosi termina ogni giorno con probabilità $0{,}3$, e la sua lunghezza segue la legge geometrica $P(k)=0{,}3\cdot0{,}7^{k-1}$, con media $10/3$ giorni. Le serie polverose nei trecento giorni sono 37, tante quante le transizioni da polveroso a limpido, e la loro lunghezza media è $117/37\approx3{,}2$ giorni. Le serie limpide concluse sono 36, più una interrotta dalla fine delle registrazioni; il rapporto $182/36\approx5{,}1$ giorni ne stima la lunghezza media, contro i 5 del modello.

Zelinda confronta la distribuzione delle lunghezze delle serie polverose con quella attesa su 37 serie:

| lunghezza | 1 | 2 | 3 | 4 | 5 | 6 o più |
|---|---|---|---|---|---|---|
| osservate | 11 | 8 | 6 | 4 | 3 | 5 |
| attese | 11,1 | 7,8 | 5,4 | 3,8 | 2,7 | 6,2 |

Le differenze sono piccole rispetto alle oscillazioni attese per conteggi di questa grandezza, dell'ordine della radice dei conteggi stessi. Le cinque serie lunghe coprono insieme 41 giorni, una media di circa 8 giorni ciascuna, vicina agli $8{,}3$ giorni che la legge geometrica prevede per le serie di almeno sei giorni.

## La memoria del cielo {#memoria}

L'ipotesi di Markov afferma che, noto il giorno presente, il giorno precedente non aggiunge nulla. Speranza propone un controllo diretto: confrontare i giorni che seguono due giorni limpidi con quelli che seguono un giorno polveroso e poi uno limpido. Nei dati la coppia limpido e limpido è seguita da un altro giorno 145 volte, e quel giorno è limpido 116 volte, una frazione di 0,80. La coppia polveroso e limpido è seguita da un altro giorno 37 volte, e quel giorno è limpido 30 volte, una frazione di 0,81. Il passato remoto sembra irrilevante, come richiede il modello.

Teodosio solleva un'obiezione più seria. Un anno del pianeta dura 1296 giorni, e trecento giorni coprono meno di un quarto dell'anno. Le probabilità di transizione potrebbero cambiare con le stagioni, e una catena con probabilità costanti descrive bene soltanto un periodo in cui il clima resta simile. La classe decide di ripetere l'analisi con i dati della stagione successiva.

## Che cosa resta {#bilancio}

Le registrazioni della stazione confermano il modello delle serre entro l'incertezza attesa. Il metodo è generale: si contano le coppie di stati consecutivi, si dividono per i totali delle righe, si confrontano gli scarti con le deviazioni standard, si ricava la distribuzione stazionaria dall'equilibrio dei flussi e si controllano le conseguenze del modello, come la legge geometrica delle serie e l'assenza di memoria oltre il giorno presente. L'ultimo controllo, quello delle stagioni, ricorda che un modello stimato vale nel periodo in cui sono stati raccolti i dati.

## Domande di controllo {#controllo}

::: esercizio Una riga della matrice [base]
In un'altra stagione si contano 150 giorni limpidi seguiti da un altro giorno, e 105 di questi sono seguiti da un giorno limpido. Quale probabilità di transizione si stima? Con quale deviazione standard approssimativa?
>>> soluzione
$105/150=0{,}7$, con deviazione standard circa $\sqrt{0{,}7\cdot0{,}3/150}\approx0{,}037$.
:::

::: esercizio La stazionaria di un'altra stagione [base]
Se la probabilità di passare da limpido a polveroso è 0,3 e quella inversa è 0,2, quale frazione di giorni limpidi ci si attende a lungo andare?
>>> soluzione
$\pi_L=0{,}2/(0{,}2+0{,}3)=0{,}4$.
:::

::: esercizio Serie lunghe [medio]
Con la probabilità di continuazione 0,7, qual è la probabilità che una serie polverosa duri almeno sei giorni? Quante serie di questo tipo ci si attende su 37?
>>> soluzione
La serie dura almeno sei giorni se continua per cinque volte dopo il primo giorno: $0{,}7^5\approx0{,}168$. Su 37 serie se ne attendono circa 6,2.
:::
