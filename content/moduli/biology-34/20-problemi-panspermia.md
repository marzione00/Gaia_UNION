---
id: m20
titolo: Problemi sulla panspermia
sottotitolo: Fuga, dosi, carichi e probabilità
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: velocità di fuga; energia specifica di fuga; dose decimale; dose annua; schermatura; carico biologico; contaminazione diretta
fonti: registro della collezione di {{colonia}}, raccolta di problemi; Libro della galassia, capitolo «Panspermia e protezione planetaria», sezione Problemi
c-gr: g/9.81
c-albp: 100*albedo
c-co2p: 100*co2
c-dayh: dayH
---

Il relitto del velivolo da rilevamento, recuperato dal fondo del cratere e collocato accanto alla stazione come monumento, ospita l'ultima sessione del ciclo.

## I dati di {{pianeta}} {#dati}

| Grandezza | Valore |
|---|---|
| gravità superficiale | {{g|3}} metri al secondo quadrato |
| velocità di fuga | {{vesc|3}} chilometri al secondo |
| pressione atmosferica | {{pBar|4}} bar |
| temperatura media | {{T|1}} kelvin |
| raggio | {{R|1}} chilometri |
| frazione di anidride carbonica | {{co2p|1}} per cento |
| durata del giorno | {{dayh|2}} ore |

Le soluzioni adottano due o tre cifre significative, e i valori intermedi vanno conservati senza arrotondamenti.

## Le costanti ricorrenti {#costanti}

| Costante | Valore |
|---|---|
| dose annua in superficie dietro schermatura leggera | 0,17 gray all'anno |
| dose annua a venti metri di profondità | 0,001 gray all'anno |
| dose decimale di una spora resistente | 2 kilogray |
| colonna d'aria locale | 129,3 chilogrammi per metro quadrato |
| carico biologico al livello più severo | 30 spore |

Le prime tre righe bastano per tutti i problemi sulla sopravvivenza, e le ultime due per quelli sulla protezione planetaria.

## Domande {#esercizi}

::: esercizio Energia specifica di fuga [base]
Calcola l'energia per unità di massa necessaria a espellere materiale da {{pianeta}}.
>>> soluzione
L'energia specifica vale metà del quadrato della velocità di fuga. Con {{vesc|3}} chilometri al secondo si ottiene 49,7 megajoule per chilogrammo, contro i 62,6 della Terra e i 12,7 di Marte.
:::

::: esercizio Confronto con Marte [base]
Quante volte costa di più espellere materiale da {{pianeta}} che da Marte?
>>> soluzione
Il rapporto fra le energie specifiche vale 49,7 diviso 12,7, cioè 3,9 volte.
:::

::: esercizio Tempo di una riduzione di dieci volte [base]
Quanto tempo occorre perché la popolazione di spore in superficie scenda a un decimo?
>>> soluzione
Il tempo vale il rapporto fra dose decimale e dose annua: 2 000 diviso 0,17 dà circa 11 800 anni, cioè poco meno di dodicimila.
:::

::: esercizio La stessa grandezza in profondità [base]
Quanto vale lo stesso tempo a venti metri di profondità?
>>> soluzione
2 000 diviso 0,001 dà 2 milioni di anni, centosettanta volte più che in superficie.
:::

::: esercizio Sopravvivenza di un volo [medio]
Un volo verso i bacini dura quattro settimane dietro schermatura leggera. Quale frazione delle spore sopravvive?
>>> soluzione
La dose accumulata vale 0,17 moltiplicato per 4 diviso 52, cioè 0,0131 gray; il numero di riduzioni vale 0,0131 diviso 2 000, cioè 0,0000065; la sopravvivenza vale dieci elevato a meno quel numero, cioè il 99,998 per cento.
:::

::: esercizio Un milione di anni in superficie [medio]
Quale frazione di spore sopravvive a un milione di anni dietro schermatura leggera?
>>> soluzione
La dose vale 170 000 gray, cioè 85 riduzioni di dieci volte: la frazione è dieci elevato a meno 85, numero senza significato fisico. Nessuna spora sopravvive.
:::

::: esercizio Un milione di anni in profondità [medio]
E a venti metri di profondità?
>>> soluzione
La dose vale 1 000 gray, cioè 0,5 riduzioni: la frazione vale dieci elevato a meno 0,5, cioè il 32 per cento. La differenza con il problema precedente dipende soltanto dalla schermatura.
:::

::: esercizio La colonna d'aria [medio]
Verifica la colonna d'aria locale a partire dalla pressione e dalla gravità.
>>> soluzione
La colonna vale la pressione divisa per la gravità: 1 130 pascal diviso {{g|3}} metri al secondo quadrato dà 129 chilogrammi per metro quadrato, contro i 164 di Marte e i 10 329 della Terra.
:::

::: esercizio Il rastrello e la legge [medio]
Il rastrello esposto per tre anni accumula quale dose, e quale perdita prevede la legge?
>>> soluzione
La dose vale 0,17 per 3, cioè 0,51 gray; le riduzioni valgono 0,51 diviso 2 000, cioè 0,00026; la sopravvivenza prevista vale il 99,9 per cento. La misura dà il dodici per cento, quindi altri meccanismi dominano.
:::

::: esercizio Probabilità per volo [avanzato]
Con i sei fattori della stima, calcola il numero atteso di eventi di colonizzazione per volo e la probabilità di almeno uno su cento voli.
>>> soluzione
Il prodotto vale 30 per 1 per 0,01 per 0,3 per 0,001 per 0,01, cioè 9 per dieci alla meno settima. Su cento voli il numero atteso vale 9 per dieci alla meno quinta, e poiché resta molto minore di uno la probabilità di almeno un evento coincide praticamente con esso, cioè circa una possibilità su undicimila.
:::

::: esercizio L'effetto della sterilizzazione [avanzato]
Come cambia il risultato precedente senza la sterilizzazione a secco, cioè con trecentomila spore?
>>> soluzione
Il carico biologico entra come fattore lineare, quindi il numero atteso si moltiplica per diecimila: da 9 per dieci alla meno settima a 9 per dieci alla meno terza, cioè 0,009 per volo. Su cento voli il numero atteso diventa 0,9 e la probabilità di almeno un evento sale al 59 per cento. Il requisito internazionale, una parte su diecimila per missione, verrebbe superato di novanta volte già al primo volo.
:::

::: esercizio Il numero di tamponi necessari [avanzato]
Quanti tamponi da 25 centimetri quadrati servirebbero per campionare l'uno per cento di una superficie di trentotto metri quadrati, e che cosa questo comporta?
>>> soluzione
L'uno per cento di 380 000 centimetri quadrati vale 3 800 centimetri quadrati, cioè 152 tamponi contro i quaranta adottati. Il campionamento resterebbe comunque insufficiente a verificare un requisito di trenta spore, perché anche un conteggio nullo su quella frazione sarebbe compatibile con alcune centinaia di spore sulla superficie complessiva. La verifica resta affidata al processo di sterilizzazione, e il campionamento ne controlla le condizioni di validità.
:::

::: esercizio Il frammento e la sua schermatura [avanzato]
Un blocco di tre metri di diametro offre al suo centro una schermatura di un metro e mezzo di roccia, corrispondente a una dose annua di 0,004 gray. Quanto a lungo una spora resistente sopravvive al suo centro, e che cosa il risultato implica per la litopanspermia?
>>> soluzione
Il tempo per una riduzione di dieci volte vale 2 000 diviso 0,004, cioè 500 000 anni. In cinque milioni di anni la popolazione subisce dieci riduzioni, scendendo a una parte su dieci miliardi: per una popolazione iniziale di dieci alla dodicesima spore ne resterebbero un centinaio. Il risultato implica che il trasferimento su scala di milioni di anni richieda blocchi di dimensione metrica con gli organismi vicini al centro, e questo vincolo si somma a quello dell'espulsione, che favorisce i frammenti piccoli: la finestra in cui entrambi i vincoli sono soddisfatti resta stretta e non documentata sperimentalmente.
:::

## Fonti {#fonti}

Registro della collezione di {{colonia}}, raccolta di problemi. Libro della galassia, capitolo «Panspermia e protezione planetaria», sezione Problemi.
