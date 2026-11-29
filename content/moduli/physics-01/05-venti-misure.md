---
id: m05
titolo: Venti misure di un perno
sottotitolo: Cinque operatori, un calibro e un registro da leggere con attenzione prima di decidere se un pezzo è buono
tipo: dati
livello: applica
minuti: 35
luogo: sito:avamposto
concetti: errori casuali ed errori sistematici; media, deviazione standard e incertezza della media; compatibilità fra misure; risoluzione, sensibilità e taratura; cifre significative
fonti: JCGM 200:2012, International vocabulary of metrology (VIM), voci ripetibilità e riproducibilità; ISO 14253-1:2017, Geometrical product specifications. Decision rules for verifying conformity or nonconformity with specifications; i dati del registro sono di fantasia
c-ma: (12.30+12.32+12.30+12.30)/4
c-me: (12.30+12.28+12.30+12.32)/4
c-mi: (12.24+12.24+12.26+12.24)/4
c-mn: (12.30+12.30+12.32+12.30)/4
c-mt: (12.30+12.30+12.80+12.28)/4
c-mt3: (12.30+12.30+12.28)/3
c-m20: (4*ma+4*me+4*mi+4*mn+4*mt)/20
c-m15: (4*ma+4*me+4*mn+3*mt3)/15
c-ss15: (12.30-m15)^2*10+(12.32-m15)^2*3+(12.28-m15)^2*2
c-sd15: sqrt(ss15/14)
c-se15: sd15/sqrt(15)
c-dif: m15-mi
---
## Il registro {#registro}

Nell'avamposto abitato più vicino alla colonia c'è l'officina che produce i ricambi delle trivelle. Un perno di acciaio deve avere un diametro di 12,30 millimetri, con una tolleranza di 5 centesimi in più o in meno: un perno più grosso non entra nella sua sede, uno più sottile balla e si consuma. Prima di montare un lotto, il capo officina ha chiesto a cinque operatori di misurare lo stesso perno quattro volte ciascuno, con lo stesso calibro, che legge i centesimi di millimetro. Il registro, in millimetri, contiene questi valori.

| Operatore | Prima | Seconda | Terza | Quarta | Media |
|---|---|---|---|---|---|
| Ada | 12,30 | 12,32 | 12,30 | 12,30 | {{ma|3}} |
| Emeka | 12,30 | 12,28 | 12,30 | 12,32 | {{me|3}} |
| Ivo | 12,24 | 12,24 | 12,26 | 12,24 | {{mi|3}} |
| Nora | 12,30 | 12,30 | 12,32 | 12,30 | {{mn|3}} |
| Tomas | 12,30 | 12,30 | 12,80 | 12,28 | {{mt|3}} |

La media di tutti e venti i valori è {{m20|3}} millimetri, dentro la tolleranza. Il capo officina sarebbe pronto ad approvare il perno. Nora Lindqvist, chiamata a controllare il registro, gli chiede di aspettare.

## Prima lettura: un valore fuori posto {#anomalo}

Il primo dettaglio salta all'occhio: la terza misura di Tomas, 12,80, si discosta di mezzo millimetro da tutte le altre. Nessun perno cambia diametro di mezzo millimetro fra una misura e l'altra, e nessuna dispersione casuale del calibro arriva a quel valore. La spiegazione più probabile è un errore di lettura: sul calibro a nonio la scala principale ha divisioni di mezzo millimetro in alcuni modelli, e un operatore distratto può leggere la tacca sbagliata. Tomas, interrogato, conferma di aver letto in fretta.

Un valore come questo si chiama anomalo. Eliminarlo è lecito soltanto quando si conosce la causa, come in questo caso, e la scelta va scritta nel registro. Eliminare un valore soltanto perché non piace, senza una ragione fisica, è una delle forme più gravi di manipolazione dei dati, perché cancella proprio le misure che potrebbero rivelare un problema. Senza il valore anomalo la media di Tomas diventa {{mt3|3}} millimetri, in linea con gli altri.

## Seconda lettura: un operatore diverso {#operatore}

Il secondo dettaglio è più sottile. Le quattro misure di Ivo sono coerenti fra loro, con una dispersione simile a quella degli altri, ma la loro media, {{mi|3}} millimetri, è circa sei centesimi più bassa di quella dei colleghi. Ivo ha misurato con la stessa ripetibilità degli altri, eppure in modo diverso.

La differenza è sistematica, legata all'operatore. Emeka, osservandolo, trova la causa: Ivo stringe le ganasce del calibro con forza e le appoggia un po' inclinate sul perno, vicino alla punta invece che alla base, dove il calibro è più rigido. Le ganasce si flettono e il calibro legge un diametro minore. Le misure di Ivo sono precise e inesatte, l'esempio da manuale di un errore sistematico che la ripetizione non può scoprire. Lo ha scoperto il confronto con altri operatori, cioè una prova di riproducibilità.

## Terza lettura: il risultato corretto {#risultato}

Esclusi il valore anomalo, per la causa nota, e le misure di Ivo, per l'errore di metodo identificato, restano quindici valori. La loro media è {{m15|3}} millimetri e la loro deviazione standard {{sd15|3}} millimetri; l'incertezza della media, con quindici misure, è circa {{se15|3}} millimetri.

A questa incertezza statistica si aggiunge quella dello strumento. Il calibro ha una risoluzione di due centesimi di millimetro e un certificato di taratura che dichiara un'incertezza di un centesimo. Combinando in quadratura le varie voci, l'incertezza complessiva del diametro risulta di circa un centesimo di millimetro, dominata dallo strumento più che dalla statistica.

## La decisione {#decisione}

Il perno è conforme alla specifica? Il diametro stimato, circa 12,30 millimetri, è proprio al centro dell'intervallo ammesso, da 12,25 a 12,35, e l'incertezza di un centesimo è piccola rispetto alla tolleranza di cinque. Il perno è conforme con ampio margine.

La situazione sarebbe diversa se il diametro stimato cadesse vicino a un limite. Un perno misurato 12,34 millimetri con un'incertezza di 0,01 potrebbe avere in realtà 12,36, fuori tolleranza. Le norme internazionali sulla verifica della conformità chiedono di stabilire in anticipo una regola di decisione. Una regola prudente restringe l'intervallo di accettazione di una banda di guardia pari all'incertezza, e accetta soltanto i pezzi misurati fra 12,26 e 12,34; una regola permissiva fa il contrario. La scelta dipende dal costo di un errore nei due versi: un perno buono scartato costa poco, un perno cattivo montato su una trivella può costare molto di più.

## Che cosa insegna il registro {#lezione}

La media di tutti i valori, {{m20|3}}, era dentro la tolleranza per caso: il valore anomalo di Tomas, troppo alto, compensava in parte le misure troppo basse di Ivo. Un controllo superficiale avrebbe approvato il perno per la ragione sbagliata, e il metodo di Ivo avrebbe continuato a produrre misure errate su tutti i lotti successivi. Leggere un registro significa guardare i dati uno per uno, raggrupparli per operatore, strumento e giorno, e cercare le cause di ciò che non torna, prima di calcolare una media.

## Domande di controllo {#controllo}

::: esercizio La differenza di Ivo [base]
Di quanto differisce la media di Ivo dalla media dei quindici valori corretti? Perché questa differenza è sistematica e non casuale?
>>> soluzione
Di circa {{dif|3}} mm. È sistematica perché tutte e quattro le misure di Ivo sono spostate nello stesso verso, con una dispersione interna piccola come quella degli altri: la causa è il suo modo di usare il calibro, che agisce su ogni misura allo stesso modo.
:::

::: esercizio Eliminare o tenere [medio]
Un operatore propone di eliminare anche la misura 12,32 di Emeka, «perché alza la media». È lecito? Che cosa distingue questo caso dal valore di Tomas?
>>> soluzione
Non è lecito. Il valore 12,32 è compatibile con la dispersione normale delle misure e non ha una causa d'errore nota. Il valore 12,80 di Tomas era incompatibile con ogni dispersione plausibile e aveva una causa identificata, l'errore di lettura. Eliminare valori senza una causa altera il risultato e cancella informazioni.
:::

::: esercizio La banda di guardia [medio]
Con la regola prudente e un'incertezza di 0,01 mm, un perno misurato 12,345 mm viene accettato? E con la regola semplice, che accetta tutti i valori misurati fra 12,25 e 12,35?
>>> soluzione
Con la regola prudente no, perché l'intervallo di accettazione si restringe fino a 12,34. Con la regola semplice sì. Il pezzo potrebbe avere un diametro reale fino a circa 12,355, oltre la tolleranza: la regola prudente riduce il rischio di montare pezzi difettosi.
:::
