---
id: m04
titolo: Sassolini nelle buche
sottotitolo: Analogia raccontata accanto al cippo del primo pozzo, dove una tavola di pietra con le buche e una manciata di sassolini diventano un modello dei solidi, per contare i microstati, capire perché il calore passa dal caldo al freddo e intravedere il fattore di Boltzmann, insieme ai punti in cui il gioco smette di somigliare alla fisica
tipo: analogia
livello: base
minuti: 25
luogo: minore:cippo
concetti: microstati e molteplicità; fattore di Boltzmann; calore e temperatura; modello di Einstein
fonti: Libro della galassia, capitolo «Calore e capacità termica», paragrafo «Oscillatori, microstati e proprietà termiche dei solidi»
---
## La tavola del cippo {#cippo}

Accanto al primo pozzo scavato dai fondatori di {{colonia}} c'è un cippo di basalto, e sulla sua base qualcuno ha inciso una tavola da gioco: due file di tre buche, che i bambini della colonia riempiono di sassolini. Lukas Steiner vi si ferma con Itzel Ramírez durante una pausa, e Itzel gli propone di usare la tavola per capire una cosa che nei libri sembra astratta: che cosa sono i microstati, e perché il calore va sempre dal caldo al freddo.

## Le regole del gioco {#regole}

Ogni buca rappresenta un oscillatore, uno degli atomi di un solido che vibra intorno alla sua posizione. Ogni sassolino rappresenta un quanto d'energia: secondo la meccanica quantistica un oscillatore può avere soltanto un numero intero di quanti, tutti uguali. I sassolini sono indistinguibili; conta soltanto quanti ce ne sono in ogni buca.

Itzel mette tre sassolini nelle tre buche della prima fila. Il macrostato, cioè ciò che si misurerebbe dall'esterno, è «tre quanti in tre oscillatori», una certa energia totale. I microstati sono i modi diversi di realizzarlo: tre sassolini in una sola buca, oppure due in una e uno in un'altra, oppure uno per buca. Contandoli tutti, Lukas ne trova dieci: tre modi con tutti i sassolini nella stessa buca, sei con due in una buca e uno in un'altra, uno con un sassolino per buca. Il numero dei microstati di un macrostato si chiama molteplicità.

## Due file a contatto {#contatto}

Ora Itzel usa entrambe le file. La prima rappresenta un piccolo solido A, la seconda un solido B, entrambi di tre oscillatori, a contatto fra loro. In tutto ci sono sei sassolini, e i due solidi possono scambiarseli: è lo scambio di calore. Se A ha $q_A$ sassolini, B ne ha $6 - q_A$, e il numero di microstati dell'insieme è il prodotto delle molteplicità delle due file.

Lukas conta con pazienza. Se tutti e sei i sassolini sono in B, i microstati sono 28. Con un sassolino in A e cinque in B, 63. Con due e quattro, 90. Con tre e tre, 100. Poi la tabella si ripete al contrario: 90, 63, 28. In tutto, 462 microstati.

Itzel aggiunge l'ipotesi fondamentale: se i sassolini si spostano a caso fra le buche, come l'energia si sposta fra gli atomi negli urti e nelle vibrazioni, ogni microstato dell'insieme è ugualmente probabile. Allora la divisione più probabile è quella con tre sassolini per parte, che ha 100 microstati su 462, più di uno su cinque. Le due divisioni con tutti i sassolini da una parte, in A o in B, ne hanno appena 28 ciascuna.

## Il caldo e il freddo {#caldo}

Lukas mette sei sassolini in A e nessuno in B, e chiede a Itzel di scuotere la tavola, spostando un sassolino a caso alla volta. Dopo qualche mossa, i sassolini si sono distribuiti fra le due file, e oscillano intorno a tre per parte. Ricondurli tutti in A per caso è possibile, ma raro.

È la descrizione statistica del passaggio di calore. Un solido «caldo» ha molti quanti per oscillatore, uno «freddo» pochi. Quando i due si toccano, l'energia si sposta a caso fra gli atomi, e l'insieme finisce quasi sempre nei macrostati con più microstati, quelli in cui l'energia per oscillatore è circa la stessa da entrambe le parti. Il calore passa dal caldo al freddo perché ci sono molti più modi di avere l'energia divisa che concentrata.

Con sei sassolini l'equilibrio è soltanto la divisione più probabile, e le fluttuazioni sono grandi. In un solido vero, con miliardi di miliardi di atomi e di quanti, il picco della molteplicità diventa così stretto che le divisioni lontane dall'equilibrio non si osservano mai. La seconda fila di tre buche diventa una montagna di basalto, e il gioco diventa una legge.

## Tavole più grandi {#grandi}

Lukas vuole vedere il picco stringersi, e la sera fa i conti al calcolatore della scuola con tavole immaginarie sempre più grandi, mantenendo un sassolino per buca in media. Con due file di tre buche e sei sassolini, la probabilità che tutti i sassolini finiscano nella fila A è di circa il 6 per cento, e le divisioni che si scostano dalla metà al massimo del dieci per cento dei sassolini raccolgono circa il 22 per cento dei microstati.

Con due file di dieci buche e venti sassolini, la probabilità che tutti i sassolini stiano in A scende a poco più di uno su diecimila, e le divisioni vicine all'equilibrio salgono al 57 per cento. Con due file di cento buche e duecento sassolini, la probabilità di trovarli tutti in A è di circa $3 \times 10^{-38}$, e le divisioni vicine all'equilibrio raccolgono il 96 per cento dei microstati.

Un granello di sabbia contiene circa $10^{19}$ atomi. Per un granello, la probabilità di vedere il calore concentrarsi spontaneamente in una sua metà è così piccola che non basterebbe aspettare per un tempo pari a molte volte l'età dell'universo per osservarla una volta.

## I sassolini che restano a terra {#boltzmann}

Itzel suggerisce un'ultima osservazione. Se la seconda fila diventa molto lunga, con centinaia di buche e centinaia di sassolini, e si guarda una sola buca della prima fila, si può chiedere quanto spesso quella buca contiene zero, uno, due o tre sassolini. La risposta è che le buche vuote sono le più frequenti, e che ogni sassolino in più rende la situazione meno probabile dello stesso fattore. La probabilità cala in modo esponenziale con l'energia della buca.

È la forma del [fattore di Boltzmann](unit:physics-19#s-6-5): in un sistema in equilibrio con un ambiente grande a temperatura $T$, la probabilità che un oscillatore abbia un'energia $E$ è proporzionale a $e^{-E/(k_BT)}$. Più l'ambiente è caldo, più lentamente cala la probabilità, e più spesso si trovano buche piene.

## Dove il gioco si ferma {#limiti}

Il gioco somiglia alla fisica in molti punti, e Itzel ne indica tre in cui se ne allontana.

Il primo riguarda il caso. Nel gioco i sassolini li sposta una mano, scegliendo la buca; nel solido l'energia passa da un atomo all'altro per le forze fra atomi vicini, e l'ipotesi che tutti i microstati siano ugualmente probabili è un'ipotesi fisica, che funziona perché il moto degli atomi è molto disordinato.

Il secondo riguarda la distanza. Nella tavola un sassolino può saltare da una buca qualunque a un'altra; in un solido l'energia passa soltanto fra atomi vicini, e per arrivare lontano deve attraversare tutti quelli in mezzo. Il conteggio dei microstati dice dove si arriva, e tace sul tempo che serve: quello lo decide la conduzione termica.

Il terzo riguarda i sassolini stessi. Nella tavola tutti i sassolini sono uguali; in un solido vero i modi di vibrare hanno frequenze diverse, e quindi quanti di grandezza diversa. Il modello con quanti tutti uguali è quello di Einstein, e funziona bene a temperature non troppo basse; per il freddo estremo serve il modello più raffinato di Debye.

## Riassunto {#riassunto}

In un solido modellato come un insieme di oscillatori, l'energia arriva in quanti uguali, come sassolini nelle buche. Un macrostato è l'energia totale; i microstati sono i modi di distribuirla, e il loro numero è la molteplicità. Due solidi a contatto si scambiano quanti a caso, e finiscono quasi sempre nella divisione con più microstati, quella con la stessa energia per oscillatore: per questo il calore va dal caldo al freddo. In un solido vero, con numeri enormi, la divisione più probabile diventa certa. Un oscillatore in equilibrio con un ambiente grande ha una probabilità di avere energia $E$ proporzionale al fattore di Boltzmann, $e^{-E/(k_BT)}$.

## Domande di controllo {#controllo}

::: esercizio Due sassolini in tre buche [base]
In quanti modi si possono mettere due sassolini indistinguibili in tre buche?
>>> soluzione
Sei: tre modi con i due sassolini nella stessa buca e tre modi con due buche diverse occupate da un sassolino ciascuna.
:::

::: esercizio La divisione più probabile [base]
Con i numeri di Lukas, qual è la probabilità che i sei sassolini si trovino tutti nella fila A?
>>> soluzione
La divisione con sei sassolini in A e zero in B ha 28 microstati su 462: circa il 6 per cento.
:::

::: esercizio Il ritorno impossibile [medio]
Perché in un solido vero non si vede mai il calore tornare spontaneamente dal corpo freddo a quello caldo, mentre nella tavola a volte i sassolini si concentrano di nuovo?
>>> soluzione
Con numeri enormi di atomi e di quanti, il numero di microstati delle divisioni vicine all'equilibrio supera quello delle divisioni lontane di fattori astronomici. Un ritorno spontaneo è possibile in linea di principio, ma così improbabile da non osservarsi mai.
:::
