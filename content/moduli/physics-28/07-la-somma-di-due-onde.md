---
id: m07
titolo: La somma di due onde
sottotitolo: Dimostrazione scritta all'ombra del monolite di Rinrin, per ricavare dalla somma dei campi di due onde coerenti l'intensità delle frange di Young, verificare che l'energia media si conserva, e poi applicare lo stesso conto alle due riflessioni di un film sottile, con il salto di fase che accompagna la riflessione su un materiale più denso, fino alla condizione per uno strato che cancella i riflessi
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: sovrapposizione e fase; intensità delle frange; interferenza nei film sottili; strati antiriflesso e specchi dielettrici; differenza di cammino
fonti: Libro della galassia, capitolo «Interferenza e interferometri», paragrafi «Fase, cammino e coerenza», «L'intensità delle frange» e «Film sottili»
---
## All'ombra del monolite {#ombra}

Il monolite di Rinrin è una cupola di roccia scura alta un centinaio di metri, isolata sulla piana a est di {{colonia}}. Senza aria, la sua ombra è nera e tagliente come un pezzo di cielo notturno posato sul suolo, e dentro l'ombra le tute si raffreddano in pochi minuti. Marisol Quintero, la tecnica dei rivestimenti ottici, vi si ferma con Nicolò Arena durante un giro di controllo dei telescopi, e sul tablet della tuta gli mostra da dove vengono le formule che usa ogni giorno.

## Due campi che si sommano {#campi}

In un punto dello schermo arrivano due onde della stessa frequenza e della stessa ampiezza $E_0$, che hanno percorso cammini diversi. I loro campi oscillano come

$$E_1 = E_0\cos(\omega t), \qquad E_2 = E_0\cos(\omega t + \varphi),$$

dove $\varphi = 2\pi\Delta/\lambda$ è la differenza di fase dovuta alla differenza di cammino $\Delta$. Per il principio di sovrapposizione il campo totale è la somma. Usando la formula di prostaferesi $\cos a + \cos b = 2\cos\frac{a - b}{2}\cos\frac{a + b}{2}$:

$$E = 2E_0\cos\frac{\varphi}{2}\,\cos\left(\omega t + \frac{\varphi}{2}\right).$$

Il campo totale oscilla alla stessa frequenza, con un'ampiezza $2E_0\cos(\varphi/2)$ che dipende dalla differenza di fase.

## L'intensità {#intensita}

L'intensità è proporzionale al quadrato dell'ampiezza. Indicando con $I_0$ l'intensità di una sola onda,

$$I = 4I_0\cos^2\frac{\varphi}{2} = 4I_0\cos^2\frac{\pi\Delta}{\lambda}.$$

Per $\Delta = m\lambda$ l'intensità è massima, quattro volte quella di una sola onda; per $\Delta = (m + \tfrac12)\lambda$ è nulla. Con le due fenditure, $\Delta = d\sin\theta \approx dy/L$, e le frange chiare cadono a $y = m\lambda L/d$, separate da $\lambda L/d$.

Marisol fa notare a Nicolò un dettaglio. Il valore medio di $\cos^2$ su molte frange è un mezzo, e l'intensità media sullo schermo è $2I_0$: esattamente la somma delle intensità delle due onde prese separatamente. L'interferenza non crea né distrugge energia. La sposta dalle frange scure, dove manca, a quelle chiare, dove è il doppio della media.

## La somma con le frecce {#fasori}

Lo stesso risultato si ottiene con un disegno, che molti trovano più chiaro delle formule trigonometriche. Ogni onda che oscilla in un punto si rappresenta con una freccia, lunga quanto la sua ampiezza e inclinata di un angolo pari alla sua fase; tutte le frecce ruotano insieme alla frequenza della luce, e quello che conta è il loro angolo relativo. Il campo risultante corrisponde alla somma delle frecce, fatta mettendole una in coda all'altra. Due frecce uguali, di lunghezza $E_0$, che formano un angolo $\Delta\varphi$, danno una risultante che chiude un triangolo isoscele; la sua lunghezza vale $2E_0\cos(\Delta\varphi/2)$, come si vede tracciando l'altezza che dal punto di giunzione delle due frecce cade sulla risultante. Elevando al quadrato si ritrova $4E_0^2\cos^2(\Delta\varphi/2)$, proporzionale all'intensità delle frange.

Il disegno rende evidenti i casi estremi. Con le frecce allineate la risultante è lunga il doppio, e l'intensità quadruplica; con le frecce opposte la risultante è nulla. Il metodo si estende senza fatica a più onde: tre, dieci o mille frecce messe in coda, ciascuna ruotata rispetto alla precedente, si avvolgono in un arco di cerchio, e la distanza fra la coda della prima e la punta dell'ultima dà il campo risultante. È lo strumento con cui si studiano i reticoli e la diffrazione, che seguono la stessa logica con molte sorgenti invece di due.

## Due onde incoerenti {#incoerenti}

Se la differenza di fase $\varphi$ cambia a caso nel tempo, come per due lampade indipendenti, l'intensità osservata è la media di $4I_0\cos^2(\varphi/2)$ su tutti i valori di $\varphi$, cioè $2I_0$ in ogni punto. Le frange spariscono, e le intensità semplicemente si sommano. È la differenza fra luce coerente e incoerente, ridotta a un'unica media.

## Le due riflessioni di un film {#film}

Un film sottile di spessore $t$ e indice $n$, per esempio una pellicola di sapone nell'aria, riflette la luce due volte: sulla superficie superiore e su quella inferiore. Per la luce che arriva quasi perpendicolare, l'onda riflessa dalla superficie inferiore percorre in più due volte lo spessore dentro il film, con una differenza di cammino ottico $2nt$.

C'è però un secondo ingrediente. Quando la luce si riflette passando da un materiale meno denso a uno più denso, cioè con indice maggiore, l'onda riflessa si capovolge: acquista un salto di fase di mezzo periodo, $\pi$, equivalente a mezza lunghezza d'onda di cammino. Quando si riflette su un materiale meno denso, conserva il proprio verso. Nella pellicola di sapone la prima riflessione, dall'aria all'acqua saponata, si capovolge; la seconda, dall'acqua all'aria, no. La differenza di fase totale è quindi

$$\varphi = 2\pi\frac{2nt}{\lambda} + \pi,$$

e la riflessione è massima quando $2nt = (m + \tfrac12)\lambda$, minima quando $2nt = m\lambda$. Una pellicola molto più sottile della lunghezza d'onda, con $t \to 0$, riflette quasi niente: è per questo che la parte più alta di una bolla, che si assottiglia prima di scoppiare, diventa nera.

## Lo strato che cancella i riflessi {#antiriflesso}

Su una lente di vetro, con indice 1,52, si deposita uno strato sottile di un materiale con indice intermedio, per esempio fluoruro di magnesio con indice 1,38. Ora entrambe le riflessioni, dall'aria allo strato e dallo strato al vetro, avvengono verso un materiale più denso, ed entrambe si capovolgono: i due salti di fase si compensano. Resta la differenza di cammino $2nt$, e le due onde riflesse si cancellano quando

$$2nt = \frac{\lambda}{2}, \qquad t = \frac{\lambda}{4n}.$$

Per la luce verde, a 550 nanometri, lo strato deve essere spesso circa 100 nanometri. La cancellazione è completa soltanto se le due onde riflesse hanno la stessa ampiezza, cioè se l'indice dello strato è la media geometrica di quelli dell'aria e del vetro, $\sqrt{1{,}52} \approx 1{,}23$. Il fluoruro di magnesio non ci arriva, e uno strato singolo riduce la riflessione dal quattro per cento a poco più dell'uno per cento. Strati multipli, alternando materiali con indici alti e bassi, fanno di meglio: possono cancellare i riflessi quasi del tutto su tutto il visibile, oppure, con spessori scelti per rinforzare le riflessioni, costruire specchi che riflettono più del novantanove per cento di un colore. Sono gli specchi dielettrici dei laser e delle visiere che Marisol prepara.

## Riassunto {#riassunto}

La somma di due onde coerenti di uguale ampiezza con differenza di fase $\varphi = 2\pi\Delta/\lambda$ ha ampiezza $2E_0\cos(\varphi/2)$ e intensità $4I_0\cos^2(\pi\Delta/\lambda)$; la media sulle frange è $2I_0$, e l'energia è soltanto ridistribuita. Con fasi casuali l'intensità vale $2I_0$ ovunque e le frange spariscono. In un film sottile le due riflessioni differiscono di $2nt$ in cammino, più un salto di $\pi$ per ogni riflessione verso un materiale più denso: per una pellicola di sapone la riflessione è massima a $2nt = (m + \tfrac12)\lambda$, e una pellicola sottilissima è nera. Uno strato antiriflesso spesso $\lambda/(4n)$ cancella i riflessi, del tutto se il suo indice è $\sqrt{n_{\text{vetro}}}$.

## Domande di controllo {#controllo}

::: esercizio A un quarto di lunghezza d'onda [base]
Due onde coerenti di uguale intensità $I_0$ differiscono di un quarto di lunghezza d'onda di cammino. Quale intensità producono insieme?
>>> soluzione
$4I_0\cos^2(\pi/4) = 2I_0$.
:::

::: esercizio La bolla colorata [medio]
Quale spessore minimo deve avere una pellicola d'acqua saponata, con indice 1,33, per riflettere al massimo la luce da 600 nm?
>>> soluzione
Con $m = 0$: $2nt = \lambda/2$, quindi $t = 600/(4 \times 1{,}33) \approx 113$ nm.
:::

::: esercizio Lo strato per il rosso [medio]
Quanto deve essere spesso uno strato di fluoruro di magnesio per cancellare al meglio i riflessi della luce da 650 nm?
>>> soluzione
$t = 650/(4 \times 1{,}38) \approx 118$ nm.
:::

::: esercizio Le ampiezze diverse [avanzato]
Se le due onde hanno ampiezze $E_1$ ed $E_2$ diverse, quanto valgono l'intensità massima e minima delle frange, in proporzione?
>>> soluzione
L'ampiezza totale va da $E_1 + E_2$ a $|E_1 - E_2|$, e l'intensità da $(E_1 + E_2)^2$ a $(E_1 - E_2)^2$: le frange scure non sono più nere, e il contrasto si riduce.
:::
