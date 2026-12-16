---
id: m11
titolo: La sonda a membrana
sottotitolo: Come si misura una pressione parziale in equilibrio con un liquido
tipo: strumento
livello: applica
minuti: 40
luogo: sito:sonda
concetti: costante in pressione; equilibrio eterogeneo; condizione di equilibrio; quoziente di reazione; miscela di reazione
fonti: W. Stumm, J. J. Morgan, Aquatic Chemistry, 3ª edizione, Wiley, 1996, capitolo 4; R. Sander, Compilation of Henry’s Law Constants, Atmospheric Chemistry and Physics 15 (2015) 4399-4981; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Cengage, 2014, capitolo 23; Libro della galassia, capitolo «Equilibrio chimico», sezione «Costanti in pressione»
---

## Che cosa misura {#cosa}

I dati delle sorgenti riportano una pressione parziale di anidride carbonica misurata nell'acqua, e la frase è imprecisa: in un liquido non c'è una pressione parziale, c'è una concentrazione di gas disciolto. Lo strumento misura la pressione del gas che starebbe in equilibrio con quel liquido, e che si chiama pressione parziale di equilibrio.

La distinzione è pratica. Due acque con la stessa concentrazione di anidride carbonica disciolta ma a temperature diverse hanno pressioni di equilibrio diverse, perché la costante di Henry dipende dalla temperatura. La grandezza che determina il verso dello scambio con l'aria è la pressione di equilibrio, invece della concentrazione.

## Come è fatta {#fatta}

La sonda a membrana è un cilindro di acciaio lungo venti centimetri, chiuso a un'estremità da una membrana di silicone spessa venticinque micrometri. Dentro c'è una camera di gas da tre millilitri, collegata a un sensore di anidride carbonica a infrarossi e a una valvola di spurgo.

La membrana è permeabile all'anidride carbonica e impermeabile all'acqua e agli ioni. Immergendo la sonda, il gas passa attraverso la membrana in entrambi i versi, e dopo qualche minuto la camera raggiunge l'equilibrio con il liquido: la pressione parziale nella camera eguaglia quella di equilibrio dell'acqua.

Il sensore a infrarossi misura la concentrazione nella camera sfruttando l'assorbimento a 4,26 micrometri, una banda vibrazionale dell'anidride carbonica. Il segnale si converte in pressione parziale conoscendo la pressione totale e la temperatura della camera.

## La taratura {#taratura}

La taratura richiede due punti, e il registro prescrive di rifarla ogni trenta giorni di immersione.

Il punto di zero si fa in azoto puro, con la valvola di spurgo aperta e un flusso che lava la camera per cinque minuti. Il sensore deve leggere zero entro il suo fondo scala diviso cento.

Il punto alto si fa con una miscela certificata, di solito al cinque per cento di anidride carbonica in azoto, alla pressione atmosferica locale. Si verifica che la lettura corrisponda, e si corregge il guadagno.

Tomás Enquist aggiunge un terzo controllo, assente dalle istruzioni del costruttore, cioè una misura in acqua distillata satura d'aria, il cui valore di equilibrio è noto e vale la pressione parziale atmosferica. Il controllo verifica la membrana oltre al sensore, perché una membrana sporca o screpolata dà un sensore perfettamente tarato e una lettura sbagliata.

## I tempi di risposta {#tempi}

Il tempo di equilibrazione dipende dallo spessore della membrana, dall'area e dal volume della camera. Per la sonda in uso vale circa quattro minuti nell'acqua ferma e novanta secondi in acqua corrente, perché il movimento rinnova lo strato a contatto.

Il tempo è la limitazione principale dello strumento. Un profilo lungo una sorgente richiede quindi una sosta di cinque minuti per punto, e misurare in movimento dà valori mediati su un tratto del percorso.

Nella campagna sulle terrazze, la squadra misura il tempo di risposta all'inizio di ogni giornata immergendo la sonda in due bagni a pressioni note e cronometrando il passaggio dall'uno all'altro. Un tempo di risposta in aumento segnala una membrana che si sta incrostando, cosa frequente in acque sature di carbonato.

## Che cosa falsa la lettura {#falsa}

Tre cause, in ordine di frequenza sulle terrazze.

L'incrostazione della membrana è la prima. Il carbonato precipita sulla superficie esterna e aggiunge uno strato attraverso cui il gas deve diffondere, allungando il tempo di risposta senza cambiare il valore finale. Se la misura viene presa prima dell'equilibrio, il valore letto è più basso del vero nelle acque cariche e più alto nelle acque povere, cioè tende verso la lettura precedente.

La temperatura della camera è la seconda. Il sensore a infrarossi è tarato a venticinque gradi, e immergendolo in acqua a sessanta la camera si scalda. La correzione è nel firmware e richiede che il termometro interno sia tarato; una deriva di due gradi produce un errore del tre per cento.

Le bolle aderenti alla membrana sono la terza. Una bolla di gas attaccata alla superficie esterna frappone un volume che si equilibra con il liquido in modo proprio, e nelle acque effervescenti delle sorgenti le bolle si formano in continuazione. Il rimedio è orientare la sonda con la membrana verso il basso e scuoterla prima di ogni lettura.

## Il confronto con gli altri metodi {#confronto}

Il carbonio disciolto si misura anche per acidificazione e strippaggio, cioè aggiungendo acido a un campione e misurando il gas liberato. Quel metodo dà il carbonio inorganico totale, comprendendo bicarbonato e carbonato, mentre la sonda a membrana dà la sola anidride carbonica disciolta.

Le due misure insieme determinano il pH, perché il loro rapporto dipende dalla concentrazione di ioni idrogeno attraverso la costante di dissociazione. Tomás le usa come controllo incrociato del pH-metro, che in acque calde e cariche va fuori taratura in fretta.

La terza via è il calcolo a partire da alcalinità e pH, che richiede due misure di routine e nessuno strumento speciale. È il metodo che la colonia usa per le acque delle serre, dove la precisione richiesta è minore.

## Che cosa si registra per ogni misura {#registra}

Il quaderno di campagna prescrive otto voci per ciascuna lettura, e Tomás le ha ridotte a una riga di tabella per non rallentare la squadra.

Data e ora, perché la portata delle sorgenti varia nella giornata.

Il punto di prelievo, identificato con la sigla della stazione invece che con una descrizione.

La temperatura dell'acqua e quella della camera della sonda, separatamente.

Il valore letto e il tempo trascorso dall'immersione, perché una lettura presa a tre minuti e una a dieci non sono la stessa cosa.

La pressione atmosferica del momento, che su {{pianeta}} varia del due per cento fra il giorno e la notte.

Lo stato della membrana, giudicato a vista, con tre voci possibili: pulita, velata, incrostata.

La data dell'ultima taratura.

Le note, dove finisce tutto il resto, comprese le bolle viste aderire e le interruzioni.

Tomás fa osservare alla squadra che le prime sette voci servono a rendere la misura confrontabile e che l'ottava è quella che salva le campagne: la metà delle anomalie si spiega leggendo le note.

## Domande {#esercizi}

::: esercizio La grandezza misurata [base]
Che cosa misura esattamente una sonda a membrana immersa in acqua?
>>> soluzione
La pressione parziale del gas che starebbe in equilibrio con quell'acqua, cioè la pressione che si stabilisce nella camera interna una volta raggiunto l'equilibrio attraverso la membrana.
:::

::: esercizio La membrana incrostata [medio]
Perché un'incrostazione sulla membrana falsa la lettura solo se si misura troppo presto?
>>> soluzione
Perché l'incrostazione allunga il tempo di equilibrazione senza cambiare la composizione di equilibrio. Aspettando abbastanza, la camera arriva comunque al valore corretto.
:::

::: esercizio Le due misure insieme [avanzato]
Come si ricava il pH dal confronto fra la sonda a membrana e il carbonio inorganico totale?
>>> soluzione
La sonda dà l'anidride carbonica disciolta, la seconda misura dà la somma delle specie. Il rapporto fra bicarbonato e anidride carbonica vale $K_1/[\mathrm{H^+}]$, quindi dal rapporto misurato si ricava la concentrazione di ioni idrogeno e da questa il pH.
:::
