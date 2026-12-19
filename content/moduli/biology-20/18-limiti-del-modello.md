---
id: m18
titolo: I limiti del modello di curva
sottotitolo: Che cosa la curva di risposta alla luce non descrive
tipo: limiti
livello: approfondisci
minuti: 45
luogo: minore:grotta
concetti: curva di risposta alla luce; saturazione luminosa; punto di compensazione; fotoinibizione; rendimento quantico; fase oscura
fonti: H. Lambers et al., Plant Physiological Ecology, 3ª ed., capitolo 2; quaderno della luce di {{colonia}}; Libro della galassia, capitolo «Fotosintesi e luce di altre stelle», sezione Limiti
c-gr: g/9.81
---

La grotta di origine vulcanica sotto il pianoro ospita le colture di controllo al buio, e il confronto con quelle consente di misurare la respirazione che compare nella curva.

## Che cosa il modello contiene {#contiene}

| Elemento | Presente nel modello |
|---|---|
| saturazione progressiva con l'irradianza | sì |
| respirazione come termine costante | sì |
| punto di compensazione come conseguenza | sì |
| fotoinibizione | no |
| dipendenza dalla lunghezza d'onda | no |
| dipendenza dalla temperatura | no |
| dipendenza dall'anidride carbonica | no |
| storia di esposizione della pianta | no |

Le cinque righe negative misurano l'estensione del problema, e il quaderno della luce annota che il modello resta utile perché le grandezze assenti si possono trattare separatamente.

| Forma del modello | Espressione |
|---|---|
| iperbole rettangolare | $A=A_{max}I/(K+I)-R_d$ |
| esponenziale saturante | $A=A_{max}(1-e^{-\alpha I/A_{max}})-R_d$ |
| iperbole non rettangolare | soluzione di un'equazione di secondo grado |

La terza riga descrive la forma più usata in letteratura, perché introduce un parametro di curvatura che la prima non ha, e il programma usa comunque la prima per semplicità di taratura.

## La fotoinibizione assente {#fotoinibizione}

| Previsione del modello | Osservazione |
|---|---|
| assimilazione crescente fino all'asintoto | assimilazione decrescente oltre 2 600 micromoli |
| nessun danno a irradianza elevata | danno cumulativo |
| comportamento indipendente dal tempo di esposizione | dipendente |

La seconda riga è la discrepanza che conta nelle serre, e il quaderno della luce riporta i valori misurati accanto a quelli previsti.

| Irradianza | Assimilazione prevista | Misurata |
|---|---|---|
| 1 000 micromoli | 14,7 | 14,5 |
| 2 000 | 16,2 | 15,9 |
| 2 600 | 16,6 | 15,8 |
| 3 400 | 16,9 | 14,2 |

L'ultima riga differisce del sedici per cento, e la differenza cresce con il tempo di esposizione invece di restare costante, quindi non si corregge con una semplice taratura dei parametri.

## La lunghezza d'onda assente {#lunghezza}

| Luce | Irradianza | Assimilazione misurata |
|---|---|---|
| bianca completa | 1 000 micromoli | 14,5 |
| rossa a 660 nanometri | 1 000 | 15,1 |
| blu a 450 nanometri | 1 000 | 13,6 |
| verde a 550 nanometri | 1 000 | 11,8 |

Le quattro righe condividono lo stesso numero di fotoni e danno risultati diversi del ventotto per cento, mentre il modello prevede lo stesso valore per tutte.

| Spiegazione | Contenuto |
|---|---|
| assorbimento diverso alle diverse lunghezze d'onda | il verde penetra e in parte attraversa la foglia |
| distribuzione fra i due fotosistemi | il rosso eccita preferenzialmente il fotosistema I |
| conseguenza sul modello | serve uno spettro di azione invece di una sola curva |

L'ultima riga indica la correzione necessaria, e il quaderno della luce annota che su {{pianeta}} la questione pesa più che sulla Terra, perché lo spettro di {{stella}} è spostato verso il blu.

## Il tempo assente {#tempo}

| Scala temporale | Fenomeno | Nel modello |
|---|---|---|
| secondi | apertura degli stomi | no |
| minuti | dissipazione termica regolata | no |
| ore | fotoinibizione e recupero | no |
| giorni | acclimatazione dei pigmenti | no |
| settimane | morfologia della foglia | no |

Nessuna delle cinque righe compare nel modello, che descrive uno stato stazionario, e il quaderno della luce annota che una misura eseguita durante un transitorio dà valori privi di significato.

| Grandezza | Valore allo stato stazionario | Primi due minuti dopo l'accensione |
|---|---|---|
| assimilazione a 1 000 micromoli | 14,5 | da 3 a 11 |
| conduttanza stomatica | piena | in apertura |
| tempo per raggiungere il regime | non applicabile | da 8 a 15 minuti |

La terza riga fissa il tempo di attesa prima di ogni misura, e il protocollo delle serre lo stabilisce in quindici minuti.

## Quando il modello basta {#basta}

| Uso | Adeguato |
|---|---|
| calcolo del punto di compensazione | sì |
| confronto fra colture a parità di condizioni | sì |
| dimensionamento della schermatura | con la correzione per la fotoinibizione |
| previsione della resa stagionale | no, serve un modello di crescita |
| confronto fra luci di colore diverso | no |

La terza riga descrive l'uso corrente nelle serre, dove il modello fornisce il valore di saturazione e la correzione empirica fornisce il resto.

| Procedura adottata | Contenuto |
|---|---|
| curva misurata con luce bianca a temperatura e anidride carbonica fissate | sì |
| correzione per fotoinibizione da tabella empirica | sì |
| ritaratura ogni stagione | sì |
| uso fuori dall'intervallo misurato | escluso |

L'ultima riga è la regola che il quaderno della luce ripete: un modello tarato fra 0 e 3 400 micromoli non dice nulla oltre quel limite, e l'estrapolazione è la forma di errore più frequente nei registri delle prime stagioni.

## La temperatura assente {#temperatura}

| Temperatura in serra | Assimilazione misurata a 1 000 micromoli |
|---|---|
| 12 gradi | 8,9 |
| 18 | 12,4 |
| 24 | 14,5 |
| 30 | 14,1 |
| 36 | 10,7 |

Le cinque righe descrivono un massimo intorno ai ventiquattro gradi, e il modello di curva non lo contiene, perché tratta i parametri come costanti.

| Parametro | Dipendenza dalla temperatura |
|---|---|
| assimilazione massima | marcata, con massimo intorno a 24 gradi |
| costante di semisaturazione | debole |
| respirazione al buio | crescente, raddoppia ogni dieci gradi |

L'ultima riga ha l'effetto più semplice da trattare, perché la respirazione segue una legge esponenziale nota, e il programma la corregge direttamente invece di ritarare l'intera curva.

## Domande {#esercizi}

::: esercizio La discrepanza maggiore [base]
A quale irradianza il modello sbaglia di più?
>>> soluzione
A 3 400 micromoli, dove prevede 16,9 e la misura dà 14,2, con una differenza del sedici per cento dovuta alla fotoinibizione.
:::

::: esercizio Stesso numero di fotoni [medio]
Perché luci di colore diverso con la stessa densità di flusso fotonico danno assimilazioni diverse?
>>> soluzione
Perché il modello presuppone che ogni fotone sia assorbito allo stesso modo, mentre l'assorbimento dipende dalla lunghezza d'onda: il verde in parte attraversa la foglia e il rosso e il blu eccitano i due fotosistemi in proporzioni diverse.
:::

::: esercizio Lo stato stazionario [avanzato]
Perché un modello di stato stazionario rende inutilizzabili le misure nei primi minuti?
>>> soluzione
Perché descrive il regime raggiunto quando stomi, enzimi e meccanismi di dissipazione hanno completato la loro risposta. Nei primi minuti la conduttanza stomatica è ancora in aumento e l'apparato enzimatico non è attivato, quindi l'assimilazione misurata è inferiore al valore di regime di un fattore fino a quattro. Confrontare quel valore con la curva significa attribuire al modello un errore che proviene dal protocollo di misura.
:::
