---
id: m04
titolo: Replicatori di carta
sottotitolo: Simulare crescita ed errori con gettoni, una moneta e un dado
tipo: esperimento
livello: base
minuti: 45
luogo: sito:serre
concetti: crescita geometrica; precisione di copiatura; soglia d'errore
fonti: Libro della galassia, capitolo «Il mondo a RNA», sezione Un'esperienza: copie con monete e dadi; J. R. Taylor, An Introduction to Error Analysis, 2ª ed., cap. 11
c-gr: g/9.81
---

Le serre di {{colonia}} ospitano l'esercitazione perché hanno i banchi più lunghi, e i gettoni che si moltiplicano richiedono spazio.

Aurelio Pinto la propone prima della formula, così che le classi vedano la crescita prima di calcolarla.

## Il materiale e la procedura {#procedura}

Servono un centinaio di gettoni o quadratini di carta, una moneta, un dado e una tabella con tre colonne.

1. Si parte con quattro gettoni, che rappresentano molecole corrette.
2. A ogni ciclo, per ogni gettone presente si lancia la moneta: con testa il gettone viene copiato e se ne aggiunge uno nuovo.
3. Per ogni copia si lancia anche il dado: se esce uno la copia contiene un errore e il nuovo gettone viene segnato con una croce.
4. Una copia di un gettone segnato è anch'essa segnata.
5. Si ripete per sei cicli, registrando ogni volta il totale e il numero di gettoni senza croce.

La frazione copiata vale quindi un mezzo, e la probabilità di errore per copia un sesto.

## Che cosa il modello prevede {#prevede}

Il totale segue la crescita geometrica con frazione copiata un mezzo:

$$N_n = 4 \times 1{,}5^n$$

I gettoni corretti seguono la stessa legge con la frazione copiata ridotta dalla probabilità di copia corretta, cinque sesti:

$$C_n = 4 \times \left(1 + \frac{1}{2}\cdot\frac{5}{6}\right)^n = 4 \times 1{,}4167^n$$

| Ciclo | Totale previsto | Corretti previsti | Frazione corretta |
|---|---|---|---|
| 0 | 4,0 | 4,0 | 100 % |
| 1 | 6,0 | 5,67 | 94,4 % |
| 2 | 9,0 | 8,03 | 89,2 % |
| 3 | 13,5 | 11,4 | 84,2 % |
| 4 | 20,3 | 16,1 | 79,6 % |
| 5 | 30,4 | 22,8 | 75,1 % |
| 6 | 45,6 | 32,3 | 71,0 % |

L'ultima colonna cala di circa cinque punti per ciclo, e il suo andamento è geometrico con ragione 0,944.

## I risultati della classe {#risultati}

La tabella riporta la media di sette gruppi.

| Ciclo | Totale osservato | Corretti osservati |
|---|---|---|
| 1 | 6,3 | 5,9 |
| 2 | 9,4 | 8,3 |
| 3 | 13,9 | 11,6 |
| 4 | 21,1 | 16,4 |
| 5 | 31,6 | 23,4 |
| 6 | 47,3 | 33,1 |

Gli scarti dal modello stanno entro il cinque per cento su tutte le righe, e la media di sette gruppi è molto più vicina alla previsione di qualunque gruppo singolo.

Il confronto è il punto didattico principale: il gruppo che ha ottenuto il totale più alto dopo sei cicli ne aveva 61, quello più basso 34, cioè uno scarto del trenta per cento attorno alla media.

## Perché i singoli gruppi si discostano {#singoli}

La ragione è statistica, e il conto la rende precisa.

A ogni ciclo il numero di copie segue una distribuzione binomiale: su $N$ gettoni, il numero di teste ha media $N/2$ e scarto tipo $\sqrt{N}/2$.

| Ciclo | N medio | Scarto tipo delle copie | Scarto relativo |
|---|---|---|---|
| 1 | 4 | 1,0 | 25 % |
| 2 | 6 | 1,2 | 20 % |
| 3 | 9 | 1,5 | 17 % |
| 4 | 13,5 | 1,8 | 14 % |
| 5 | 20,3 | 2,3 | 11 % |
| 6 | 30,4 | 2,8 | 9,1 % |

Gli scarti relativi dei singoli cicli si accumulano, e il risultato finale ha una dispersione dell'ordine del trenta per cento, in accordo con l'osservazione.

Riunire sette gruppi divide la dispersione per la radice di sette, cioè la porta all'undici per cento, e questa è la ragione per cui la media è vicina alla previsione.

## La variante con più errori {#variante}

L'esercitazione prosegue cambiando la regola: l'errore si verifica se esce uno oppure due, cioè con probabilità un terzo.

| Ciclo | Frazione corretta con errore 1/6 | Con errore 1/3 |
|---|---|---|
| 1 | 94,4 % | 88,9 % |
| 3 | 84,2 % | 70,2 % |
| 6 | 71,0 % | 49,3 % |
| 10 | 56,5 % | 30,8 % |
| 20 | 31,9 % | 9,5 % |

Con errori doppi la frazione corretta scende sotto la metà in sei cicli invece che in tredici, e con molti cicli i gettoni corretti diventano una minoranza trascurabile.

## Il pezzo che manca {#manca}

Pinto chiude l'esercitazione con l'osservazione che la rende utile.

In questo gioco i gettoni corretti sono privi di qualunque vantaggio, perché si copiano con la stessa probabilità di quelli segnati, quindi la loro frazione cala inesorabilmente.

In una popolazione reale le molecole funzionali hanno un vantaggio selettivo, e proprio quel vantaggio permette a una sequenza di resistere agli errori.

| Situazione | Esito della frazione corretta |
|---|---|
| nessun vantaggio, come nel gioco | cala verso zero |
| vantaggio insufficiente | cala verso zero più lentamente |
| vantaggio che compensa gli errori | si stabilizza |
| vantaggio abbondante | si stabilizza vicino a uno |

La condizione della terza riga è esattamente la soglia d'errore, e il modulo sulla dimostrazione la ricava.

Aggiungerla al gioco richiede una regola in più, e la sezione seguente ne propone una: togliere dal tavolo una parte dei gettoni segnati a ogni ciclo. La frazione corretta si stabilizza allora attorno a un valore che dipende da quanti se ne tolgono.

## La variante con selezione {#variante}

Il gioco nella forma base mostra la degradazione e tace sulla selezione, quindi Aurelio Pinto propone una seconda tornata con una regola aggiuntiva.

**La regola.** Alla fine di ogni ciclo, per ogni gettone segnato si lancia la moneta: con croce il gettone viene tolto dal tavolo. I gettoni corretti restano sempre.

La regola imita il fatto che una molecola difettosa smette di funzionare e scompare dalla popolazione, e basta a cambiare l'esito del gioco.

| Ciclo | Frazione corretta senza selezione | Frazione corretta con selezione |
|---|---|---|
| 0 | 100 % | 100 % |
| 5 | 55,5 % | 88,1 % |
| 10 | 30,8 % | 87,5 % |
| 20 | 9,5 % | 87,5 % |
| 40 | 0,9 % | 87,5 % |

La seconda colonna tende a zero, la terza si stabilizza all'ottantasette e mezzo per cento dopo appena dieci cicli, e il confronto è la rappresentazione più diretta di che cosa faccia la selezione.

Il valore di equilibrio dipende dalla severità, cioè dalla probabilità con cui un gettone segnato viene tolto.

| Probabilità di scarto | Frazione corretta all'equilibrio |
|---|---|
| croce sulla moneta, 1/2 | 87,5 % |
| due facce su sei del dado, 1/3 | 75,0 % |
| una faccia su sei del dado, 1/6 | 37,5 % |
| nessuno scarto | tendente a zero |

L'ultima riga segnala la condizione limite: con errore un terzo per copia i gettoni corretti crescono di quattro terzi per ciclo e i segnati di tre mezzi, quindi senza scarto i secondi prevalgono sempre.

La condizione perché la frazione si stabilizzi è che il fattore di crescita dei segnati, pari a tre mezzi moltiplicato per la probabilità di sopravvivenza, resti sotto quattro terzi, cioè che lo scarto superi un nono. È la forma elementare della soglia d'errore.

Una regolarità curiosa chiude la tavola: all'equilibrio la frazione di gettoni tolti dal tavolo a ogni ciclo vale un nono in tutti e tre i casi, perché a regime le due popolazioni crescono allo stesso ritmo e lo scarto deve compensare esattamente gli errori prodotti.

Pinto fa notare che il compromesso visibile nella seconda tavola è lo stesso che la formula della soglia d'errore esprime in modo compatto: una selezione severa conserva molta informazione a prezzo di una popolazione più piccola, una blanda conserva poco e non spreca nulla.

La discussione che segue il gioco riguarda sempre lo stesso punto, e il registro delle copie lo riporta come la domanda che gli studenti pongono più spesso: che cosa svolga il ruolo dell'insegnante che scarta, in un sistema chimico senza nessuno che decida.

La risposta è che lo scarto non richiede un arbitro, perché una molecola troppo segnata smette semplicemente di funzionare e quindi di copiare, e il gioco lo simula con una regola esplicita per renderlo visibile in dieci minuti invece che per necessità.

## Domande {#esercizi}

::: esercizio Il totale dopo otto cicli [base]
Quanti gettoni prevede il modello dopo otto cicli, partendo da quattro?
>>> soluzione
$4 \times 1{,}5^{8} = 4 \times 25{,}6 = 102{,}5$ gettoni.
:::

::: esercizio La frazione corretta [medio]
Dopo quanti cicli la frazione corretta scende sotto il cinquanta per cento, con probabilità di errore un sesto?
>>> soluzione
La frazione segue $0{,}944^n$, quindi da $0{,}944^n = 0{,}5$ si ricava $n = \ln 0{,}5/\ln 0{,}944 = 12$: dal tredicesimo ciclo in poi i gettoni corretti sono in minoranza.
:::

::: esercizio La dispersione fra gruppi [avanzato]
Spiegare perché la dispersione fra i gruppi è del trenta per cento, e come dipende dal numero di cicli.
>>> soluzione
Perché a ogni ciclo il numero di copie è una variabile binomiale con scarto relativo pari a un mezzo diviso la radice del numero di gettoni presenti. Gli scarti dei cicli successivi si compongono: un eccesso iniziale viene amplificato da tutti i cicli seguenti, perché la crescita è moltiplicativa. Con quattro gettoni iniziali lo scarto arriva al ventotto per cento dopo sei cicli e si ferma attorno al ventinove, perché i cicli successivi partono da molti gettoni.
:::
