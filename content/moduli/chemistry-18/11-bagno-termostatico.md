---
id: m11
titolo: Tenere ferma la temperatura
sottotitolo: Come il bagno termostatato dell'avamposto di {{pianeta}} mantiene un decimo di grado per ore, perché in cinetica quel decimo conta, e come si tara un termometro contro i punti fissi invece di fidarsi della scala stampata
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: equazione di Arrhenius; confronto fra due temperature; energia di attivazione; grafico di Arrhenius; ordini di grandezza
fonti: H. Preston-Thomas, The International Temperature Scale of 1990 (ITS-90), Metrologia 27 (1990) 3-10; D. C. Harris, Quantitative Chemical Analysis, 9ª edizione, Freeman, 2015, capitolo 2; J. V. Nicholas, D. R. White, Traceable Temperatures, 2ª edizione, Wiley, 2001, capitoli 1 e 6; Libro della galassia, capitolo «Temperatura e attivazione», sezione «Confrontare due temperature»
---
## A che cosa serve {#scopo}

Nel laboratorio dell'avamposto di {{pianeta}} il banco cinetico è fatto di cinque vasche d'acciaio piene di liquido, ciascuna con un agitatore, una serpentina di raffreddamento, una resistenza e un regolatore. Sono bagni termostatati, e il loro compito è uno solo: tenere una temperatura ferma mentre qualcun altro misura qualcos'altro.

Olof Lindén li chiama gli strumenti meno appariscenti e più decisivi del laboratorio. «Un cronometro sbagliato dell'uno per cento rovina una misura dell'uno per cento. Un bagno che deriva di due gradi la rovina di quasi il venti.»

## Perché un decimo di grado conta {#decimo}

Il conto si fa con l'equazione di Arrhenius. Con un'energia di attivazione di 60 kilojoule per mole, intorno a 300 kelvin, un grado cambia la costante di velocità di

$$\frac{\Delta k}{k} \approx \frac{E_a}{RT^2}\,\Delta T = \frac{60\,000}{8{,}314 \times 300^2} \approx 0{,}080 ,$$

cioè dell'otto per cento. Un decimo di grado vale quindi lo 0,8 per cento, e mezzo grado il quattro.

Gli studenti riconoscono la conseguenza. Per misurare una costante di velocità con un'incertezza dell'uno per cento serve una temperatura stabile entro un decimo di grado, e per un grafico di Arrhenius servono cinque temperature ciascuna nota a quel livello. L'incertezza sulla temperatura si propaga sull'energia di attivazione, e si propaga tanto di più quanto più l'intervallo di temperature è stretto.

## Come funziona un bagno {#funziona}

Il regolatore misura la temperatura del liquido e accende la resistenza quando scende sotto il valore impostato. Un regolatore semplice, che accende e spegne, fa oscillare la temperatura di qualche decimo intorno al valore; uno proporzionale, che dosa la potenza in base alla distanza dal valore impostato, riduce l'oscillazione a qualche centesimo.

Tre accorgimenti contano quanto il regolatore. L'agitazione, perché un bagno fermo ha strati a temperature diverse e il campione sente quella del suo strato. Il raffreddamento continuo, perché un regolatore che può soltanto scaldare non corregge una temperatura troppo alta, e per questo la serpentina lascia passare sempre un filo di liquido freddo. E la massa del bagno, perché un bagno grande cambia temperatura lentamente e smorza i disturbi, come la roccia delle gallerie smorza una notte senza caldaia.

Su {{pianeta}}, osserva Olof, il raffreddamento è facile e il riscaldamento costa: i bagni dell'avamposto prendono il freddo dall'esterno, con uno scambiatore, e il consumo netto è soltanto quello delle resistenze.

## La taratura {#taratura}

La scala stampata sul regolatore dice che cosa il regolatore crede, e la temperatura vera va misurata a parte, con un termometro tarato.

La taratura si fa contro punti fissi, cioè temperature che la natura riproduce sempre uguali. I due classici sono il punto di fusione del ghiaccio, zero gradi, e il punto di ebollizione dell'acqua, cento gradi alla pressione di un'atmosfera. Il primo si realizza con un recipiente di ghiaccio tritato e acqua distillata, e vale lo zero entro qualche millesimo di grado; il secondo richiede di conoscere la pressione, e su {{pianeta}}, dove l'aria è a {{pBar|2}} bar, l'acqua bolle molto più in basso dei cento gradi.

Per questo l'avamposto usa il punto del ghiaccio e un secondo punto fisso insensibile alla pressione: la transizione di un sale idrato che si scioglie nella propria acqua di cristallizzazione a una temperatura ben definita. Fra i due punti la scala si interpola, e il termometro riporta una tabella di correzione invece di una sola cifra.

## Le insidie {#insidie}

Il quaderno del laboratorio elenca quattro errori che si vedono spesso.

Misurare la temperatura del bagno invece che quella del campione: fra le due può esserci mezzo grado, soprattutto se il campione è stato appena introdotto o se la reazione libera calore.

Immergere poco il termometro: la parte fuori dal liquido conduce calore e falsa la lettura di qualche decimo.

Fidarsi del valore impostato, che è la temperatura inseguita dal regolatore invece di quella raggiunta dal bagno. La differenza, in un bagno malandato, arriva a due gradi.

Dimenticare il tempo di assestamento: dopo aver cambiato il valore impostato, un bagno da venti litri impiega venti o trenta minuti a stabilizzarsi, e misurare prima significa misurare mentre la temperatura cambia.

## Come si verifica un bagno {#verifica}

Olof mostra la procedura che l'avamposto esegue ogni semestre su ciascun bagno, e che il quaderno delle temperature registra.

Si immerge il termometro tarato nel punto in cui andrà il campione, con la stessa profondità, e si registra la temperatura ogni dieci secondi per mezz'ora. Dai dati si ricavano tre numeri.

Lo scostamento è la differenza fra la media delle letture e il valore impostato sul regolatore: dice di quanto il regolatore sbaglia, e si corregge sommandolo o annotandolo in tabella.

L'oscillazione è la differenza fra la lettura massima e quella minima: dice quanto il regolatore lavora bene, e per un bagno in ordine sta sotto il decimo di grado.

La deriva è la differenza fra la media della prima metà dell'intervallo e quella della seconda: dice se il bagno sta ancora assestandosi o se qualcosa cambia lentamente, per esempio il livello del liquido che evapora.

La tabella del quaderno riporta i tre numeri per ciascun bagno, con la data. Olof fa notare che un bagno con uno scostamento grande e un'oscillazione piccola si usa benissimo, correggendo; uno con un'oscillazione grande, invece, va riparato, perché nessuna correzione recupera una temperatura che balla.

## Domande {#esercizi}

::: esercizio La sensibilità per grado [medio]
Con $E_a = 90$ kilojoule per mole a 310 kelvin, di quanto cambia la costante per ogni grado?
>>> soluzione
$\Delta k/k \approx 90\,000/(8{,}314 \times 310^2) = 0{,}113$: dell'undici per cento per grado.
:::

::: esercizio L'incertezza propagata [medio]
Se la temperatura di ciascun punto di un grafico di Arrhenius è nota a mezzo grado, e l'intervallo misurato va da 278 a 323 kelvin, l'incertezza sull'energia di attivazione è maggiore o minore che con un intervallo da 293 a 303?
>>> soluzione
Minore: lo stesso errore sulle temperature pesa meno su un intervallo ampio, perché la pendenza si misura su una base più larga.
:::

::: esercizio Scostamento o oscillazione [medio]
Un bagno ha scostamento di 1,8 gradi e oscillazione di 0,05. Un altro ha scostamento di 0,1 e oscillazione di 0,9. Quale conviene usare per una misura cinetica?
>>> soluzione
Il primo: lo scostamento si corregge sapendo quanto vale, mentre l'oscillazione introduce un errore che cambia da istante a istante e non si corregge.
:::
