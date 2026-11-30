---
id: m13
titolo: La batteria che sembrava carica
sottotitolo: Caso dell'avamposto evacuato all'alba dopo una lunga notte d'inverno, quando una batteria che segnava ancora il settanta per cento di carica non riuscì ad avviare il riscaldamento, ricostruito con la forza elettromotrice, la resistenza interna che cresce al freddo, la caduta di tensione ai morsetti e la potenza massima che un generatore può dare
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: forza elettromotrice e resistenza interna; leggi di Kirchhoff; potenza ed effetto Joule; legge di Ohm e resistenza; resistori in serie e in parallelo
fonti: Libro della galassia, capitolo «Circuiti e legge di Ohm», paragrafi «Le leggi di Kirchhoff» e «Potenza ed effetto Joule»; per l'aumento della resistenza interna delle celle agli ioni di litio al freddo, le note tecniche dei laboratori di prova delle batterie; la vicenda dell'avamposto è di fantasia
---
## La notte lunga {#notte}

L'avamposto Riar era un rifugio per i convogli diretti alle miniere del nord, a un giorno di rover dal borgo. Viveva di un piccolo campo solare e di un gruppo di batterie agli ioni di litio con una forza elettromotrice di 48 V, sistemato in un vano esterno, addossato al modulo abitativo. Una notte d'inverno, mentre due tecnici vi dormivano in attesa del convoglio, il buio durò quasi quindici ore, e all'alba una delle lune passò davanti alla stella proprio mentre il campo solare cominciava a produrre, lasciandolo quasi al buio per alcuni minuti.

Per risparmiare energia, il sistema di controllo aveva spento durante la notte il piccolo riscaldatore del vano batterie. Al mattino il pannello del modulo segnava una carica del settanta per cento. Quando il termostato del modulo chiese il riscaldamento e il ventilatore dell'aria si avviò insieme al compressore, l'intero impianto si spense. Il sistema di controllo aveva staccato le batterie: la loro tensione ai morsetti era scesa sotto la soglia di sicurezza di 42 V. I due tecnici si chiusero nelle tute, salirono sul rover e raggiunsero il borgo. L'avamposto non fu più riaperto.

Aigerim Nurlanova, che allora era appena arrivata alla rete del borgo, si fece dare i registri e ricostruì l'accaduto.

## La tensione ai morsetti {#morsetti}

Una batteria è un generatore con una forza elettromotrice $\mathcal{E}$ e una resistenza interna $r$. Applicando la legge delle maglie al circuito che collega la batteria a un carico, la tensione ai morsetti è

$$V = \mathcal{E} - rI.$$

Lo stato di carica, il settanta per cento mostrato dal pannello, dice quanta energia chimica resta nella batteria, e determina la forza elettromotrice: a quella carica, circa 48 V. La resistenza interna, invece, dipende soprattutto dalla temperatura. Nelle celle agli ioni di litio gli ioni si muovono più lentamente nell'elettrolita freddo, e le reazioni agli elettrodi rallentano: a −20 gradi la resistenza interna è da tre a cinque volte quella a temperatura ambiente, e a temperature ancora più basse cresce di più.

I registri mostravano che il vano batterie, senza riscaldatore, si era raffreddato durante la notte fino a circa −30 gradi. Le prove di laboratorio della colonia su batterie dello stesso tipo davano a quella temperatura una resistenza interna di circa 0,25 Ω, contro 0,05 Ω a temperatura ambiente.

## Il conto {#conto}

All'avvio, il riscaldamento, il ventilatore e il compressore chiesero insieme circa 40 A. Con la batteria calda la tensione ai morsetti sarebbe stata

$$V = 48 - 0{,}05 \cdot 40 = 46\ \text{V},$$

ben sopra la soglia. Con la batteria fredda:

$$V = 48 - 0{,}25 \cdot 40 = 38\ \text{V}.$$

Quattro volt sotto la soglia: il sistema di controllo, che interpreta una tensione bassa come il segno di una batteria scarica e la stacca per proteggerla, fece esattamente quello per cui era stato programmato. La batteria aveva l'energia, ma non poteva fornirla con quella rapidità. La massima corrente erogabile restando sopra i 42 V era $(48 - 42)/0{,}25 = 24$ A, poco più della metà di quella richiesta.

## La potenza che manca {#potenza}

Il caso si legge anche in termini di potenza. Un generatore con forza elettromotrice $\mathcal{E}$ e resistenza interna $r$ può dare al più $\mathcal{E}^2/4r$, quando il carico ha la stessa resistenza del generatore. A temperatura ambiente il gruppo di Riar poteva quindi dare in teoria più di undici kilowatt; a −30 gradi soltanto 2,3 kW. Nei 40 A dell'avvio, inoltre, la batteria fredda dissipava dentro di sé $rI^2 = 400$ W, una perdita che di giorno l'avrebbe scaldata e aiutata, ma che non ebbe il tempo di farlo prima del distacco.

## Il circolo vizioso {#circolo}

Aigerim ricostruisce anche la sequenza che portò al freddo. La decisione di spegnere il riscaldatore del vano, presa da un programma di risparmio energetico, aveva una logica: il riscaldatore consumava 150 W, e nella lunga notte invernale ogni wattora contava. Ma una batteria fredda può dare meno potenza, e quindi diventa meno capace di alimentare proprio il riscaldamento che la terrebbe calda. Il programma valutava l'energia residua, e trascurava la potenza disponibile. A Riar mancava il secondo numero.

## Scaldare la batteria con la sua corrente {#preriscaldo}

Nella ricostruzione di Aigerim c'è anche una soluzione che a Riar nessuno aveva provato. Una batteria fredda ha una resistenza interna alta, e ogni corrente che la attraversa vi dissipa la potenza $rI^2$. Quella perdita, che di solito si cerca di ridurre, al freddo diventa utile: una corrente moderata, prelevata per qualche decina di minuti da un carico che la batteria sostiene senza scendere sotto la soglia, la scalda dall'interno in modo uniforme. Con 20 A e 0,25 Ω la batteria di Riar avrebbe dissipato al suo interno 100 W, restando a 43 V ai morsetti, sopra la soglia; man mano che si scaldava, la sua resistenza interna sarebbe calata, e la corrente disponibile sarebbe cresciuta. Molti veicoli elettrici terrestri usano strategie simili prima di una ricarica rapida nelle giornate d'inverno. Su {{pianeta}}, dove le notti d'inverno sono lunghe e gelide, il sistema di controllo degli avamposti esegue oggi questo preriscaldo ogni mattina, prima di avviare i carichi grandi.

::: esercizio Il preriscaldo [medio]
Una batteria con $\mathcal{E} = 48$ V e $r = 0{,}25$ Ω deve restare sopra 42 V. Quale corrente massima può erogare, e quale potenza dissipa al suo interno con quella corrente?
>>> soluzione
$I_{\max} = (48 - 42)/0{,}25 = 24$ A; $rI^2 = 0{,}25 \cdot 576 = 144$ W.
:::

## Le conclusioni {#conclusioni}

Il rapporto di Aigerim portò a tre cambiamenti nelle regole della rete, ancora in vigore. I vani batterie di tutti gli avamposti sono isolati termicamente e mantenuti sopra i −10 gradi, a qualunque costo: il riscaldatore delle batterie è l'ultimo carico a essere spento. I carichi grandi partono sempre uno alla volta: il sistema di controllo avvia il compressore, il ventilatore e il riscaldamento a qualche secondo di distanza, in modo che la corrente di picco resti bassa. E la soglia di distacco tiene conto della corrente: una tensione bassa con una corrente alta significa una resistenza interna alta, e la risposta giusta è ridurre il carico, invece di staccare la batteria.

## Riassunto {#riassunto}

La tensione ai morsetti di una batteria è la forza elettromotrice meno la caduta sulla resistenza interna, $\mathcal{E} - rI$. Lo stato di carica fissa la forza elettromotrice e l'energia disponibile; la resistenza interna, che nelle celle agli ioni di litio cresce di diverse volte al freddo, limita la corrente e la potenza. All'avamposto Riar una batteria fredda con il settanta per cento di carica, chiamata a dare 40 A, scese sotto la soglia di distacco. La potenza massima di un generatore vale $\mathcal{E}^2/4r$, e cala quando la resistenza interna cresce.

## Domande di controllo {#controllo}

::: esercizio La soglia [base]
Con quale resistenza interna la batteria di Riar avrebbe dato 40 A restando esattamente a 42 V?
>>> soluzione
$r = (48 - 42)/40 = 0{,}15$ Ω.
:::

::: esercizio L'avvio scaglionato [medio]
Se il compressore da 25 A partisse da solo, e il ventilatore e il riscaldamento da 15 A soltanto dopo, la batteria fredda resterebbe sopra la soglia in ciascuna fase?
>>> soluzione
Con 25 A: $48 - 0{,}25 \cdot 25 \approx 41{,}8$ V, appena sotto; con 40 A sarebbe comunque a 38 V. Lo scaglionamento da solo basta a una batteria tiepida; per quella fredda serve anche il riscaldatore del vano.
:::

::: esercizio La potenza massima [medio]
Quale potenza massima può dare una batteria da 48 V con una resistenza interna di 0,10 Ω, e a quale corrente?
>>> soluzione
$P = \mathcal{E}^2/4r = 2304/0{,}40 = 5760$ W, alla corrente $\mathcal{E}/2r = 240$ A, quando la tensione ai morsetti è scesa a 24 V.
:::
