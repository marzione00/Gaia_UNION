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

::: figura libro-frange
{"w":760,"h":285,"items":[{"t":"axes","o":[80,250],"x":[640,"distanza dal centro, frange"],"y":[225,"I/I₀"],"sx":70,"sy":50,"xt":[[0,"−3"],[1,"−2"],[2,"−1"],[3,"0"],[4,"1"],[5,"2"],[6,"3"]],"yt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"]]},{"t":"plot","o":[80,250],"sx":70,"sy":50,"pts":[[0.0,4.0],[0.02,3.9842294],[0.04,3.9371663],[0.06,3.859553],[0.08,3.7526134],[0.1,3.618034],[0.12,3.4579373],[0.14,3.274848],[0.16,3.0716536],[0.18,2.8515586],[0.2,2.618034],[0.22,2.3747626],[0.24,2.125581],[0.26,1.874419],[0.28,1.6252374],[0.3,1.381966],[0.32,1.1484414],[0.34,0.9283464],[0.36,0.725152],[0.38,0.5420627],[0.4,0.381966],[0.42,0.2473866],[0.44,0.140447],[0.46,0.0628337],[0.48,0.0157706],[0.5,0.0],[0.52,0.0157706],[0.54,0.0628337],[0.56,0.140447],[0.58,0.2473866],[0.6,0.381966],[0.62,0.5420627],[0.64,0.725152],[0.66,0.9283464],[0.68,1.1484414],[0.7,1.381966],[0.72,1.6252374],[0.74,1.874419],[0.76,2.125581],[0.78,2.3747626],[0.8,2.618034],[0.82,2.8515586],[0.84,3.0716536],[0.86,3.274848],[0.88,3.4579373],[0.9,3.618034],[0.92,3.7526134],[0.94,3.859553],[0.96,3.9371663],[0.98,3.9842294],[1.0,4.0],[1.02,3.9842294],[1.04,3.9371663],[1.06,3.859553],[1.08,3.7526134],[1.1,3.618034],[1.12,3.4579373],[1.14,3.274848],[1.16,3.0716536],[1.18,2.8515586],[1.2,2.618034],[1.22,2.3747626],[1.24,2.125581],[1.26,1.874419],[1.28,1.6252374],[1.3,1.381966],[1.32,1.1484414],[1.34,0.9283464],[1.36,0.725152],[1.38,0.5420627],[1.4,0.381966],[1.42,0.2473866],[1.44,0.140447],[1.46,0.0628337],[1.48,0.0157706],[1.5,0.0],[1.52,0.0157706],[1.54,0.0628337],[1.56,0.140447],[1.58,0.2473866],[1.6,0.381966],[1.62,0.5420627],[1.64,0.725152],[1.66,0.9283464],[1.68,1.1484414],[1.7,1.381966],[1.72,1.6252374],[1.74,1.874419],[1.76,2.125581],[1.78,2.3747626],[1.8,2.618034],[1.82,2.8515586],[1.84,3.0716536],[1.86,3.274848],[1.88,3.4579373],[1.9,3.618034],[1.92,3.7526134],[1.94,3.859553],[1.96,3.9371663],[1.98,3.9842294],[2.0,4.0],[2.02,3.9842294],[2.04,3.9371663],[2.06,3.859553],[2.08,3.7526134],[2.1,3.618034],[2.12,3.4579373],[2.14,3.274848],[2.16,3.0716536],[2.18,2.8515586],[2.2,2.618034],[2.22,2.3747626],[2.24,2.125581],[2.26,1.874419],[2.28,1.6252374],[2.3,1.381966],[2.32,1.1484414],[2.34,0.9283464],[2.36,0.725152],[2.38,0.5420627],[2.4,0.381966],[2.42,0.2473866],[2.44,0.140447],[2.46,0.0628337],[2.48,0.0157706],[2.5,0.0],[2.52,0.0157706],[2.54,0.0628337],[2.56,0.140447],[2.58,0.2473866],[2.6,0.381966],[2.62,0.5420627],[2.64,0.725152],[2.66,0.9283464],[2.68,1.1484414],[2.7,1.381966],[2.72,1.6252374],[2.74,1.874419],[2.76,2.125581],[2.78,2.3747626],[2.8,2.618034],[2.82,2.8515586],[2.84,3.0716536],[2.86,3.274848],[2.88,3.4579373],[2.9,3.618034],[2.92,3.7526134],[2.94,3.859553],[2.96,3.9371663],[2.98,3.9842294],[3.0,4.0],[3.02,3.9842294],[3.04,3.9371663],[3.06,3.859553],[3.08,3.7526134],[3.1,3.618034],[3.12,3.4579373],[3.14,3.274848],[3.16,3.0716536],[3.18,2.8515586],[3.2,2.618034],[3.22,2.3747626],[3.24,2.125581],[3.26,1.874419],[3.28,1.6252374],[3.3,1.381966],[3.32,1.1484414],[3.34,0.9283464],[3.36,0.725152],[3.38,0.5420627],[3.4,0.381966],[3.42,0.2473866],[3.44,0.140447],[3.46,0.0628337],[3.48,0.0157706],[3.5,0.0],[3.52,0.0157706],[3.54,0.0628337],[3.56,0.140447],[3.58,0.2473866],[3.6,0.381966],[3.62,0.5420627],[3.64,0.725152],[3.66,0.9283464],[3.68,1.1484414],[3.7,1.381966],[3.72,1.6252374],[3.74,1.874419],[3.76,2.125581],[3.78,2.3747626],[3.8,2.618034],[3.82,2.8515586],[3.84,3.0716536],[3.86,3.274848],[3.88,3.4579373],[3.9,3.618034],[3.92,3.7526134],[3.94,3.859553],[3.96,3.9371663],[3.98,3.9842294],[4.0,4.0],[4.02,3.9842294],[4.04,3.9371663],[4.06,3.859553],[4.08,3.7526134],[4.1,3.618034],[4.12,3.4579373],[4.14,3.274848],[4.16,3.0716536],[4.18,2.8515586],[4.2,2.618034],[4.22,2.3747626],[4.24,2.125581],[4.26,1.874419],[4.28,1.6252374],[4.3,1.381966],[4.32,1.1484414],[4.34,0.9283464],[4.36,0.725152],[4.38,0.5420627],[4.4,0.381966],[4.42,0.2473866],[4.44,0.140447],[4.46,0.0628337],[4.48,0.0157706],[4.5,0.0],[4.52,0.0157706],[4.54,0.0628337],[4.56,0.140447],[4.58,0.2473866],[4.6,0.381966],[4.62,0.5420627],[4.64,0.725152],[4.66,0.9283464],[4.68,1.1484414],[4.7,1.381966],[4.72,1.6252374],[4.74,1.874419],[4.76,2.125581],[4.78,2.3747626],[4.8,2.618034],[4.82,2.8515586],[4.84,3.0716536],[4.86,3.274848],[4.88,3.4579373],[4.9,3.618034],[4.92,3.7526134],[4.94,3.859553],[4.96,3.9371663],[4.98,3.9842294],[5.0,4.0],[5.02,3.9842294],[5.04,3.9371663],[5.06,3.859553],[5.08,3.7526134],[5.1,3.618034],[5.12,3.4579373],[5.14,3.274848],[5.16,3.0716536],[5.18,2.8515586],[5.2,2.618034],[5.22,2.3747626],[5.24,2.125581],[5.26,1.874419],[5.28,1.6252374],[5.3,1.381966],[5.32,1.1484414],[5.34,0.9283464],[5.36,0.725152],[5.38,0.5420627],[5.4,0.381966],[5.42,0.2473866],[5.44,0.140447],[5.46,0.0628337],[5.48,0.0157706],[5.5,0.0],[5.52,0.0157706],[5.54,0.0628337],[5.56,0.140447],[5.58,0.2473866],[5.6,0.381966],[5.62,0.5420627],[5.64,0.725152],[5.66,0.9283464],[5.68,1.1484414],[5.7,1.381966],[5.72,1.6252374],[5.74,1.874419],[5.76,2.125581],[5.78,2.3747626],[5.8,2.618034],[5.82,2.8515586],[5.84,3.0716536],[5.86,3.274848],[5.88,3.4579373],[5.9,3.618034],[5.92,3.7526134],[5.94,3.859553],[5.96,3.9371663],[5.98,3.9842294],[6.0,4.0]],"c":"force2","w":2.4},{"t":"plot","o":[80,250],"sx":70,"sy":50,"pts":[[0,2],[6,2]],"c":"muted","w":1.6,"dash":true},{"t":"text","p":[525.0,150],"s":"media 2I₀","c":"muted","size":10,"a":"start"},{"t":"text","p":[300,54],"s":"4I₀","c":"force2","size":10,"a":"start"}]}
---
Intensità sullo schermo nell'esperimento di Young, in unità dell'intensità $I_0$ di una sola fenditura, in funzione della distanza dal centro misurata in frange. I massimi valgono $4I_0$, i minimi zero; la linea tratteggiata è la media, $2I_0$, uguale alla somma delle due onde senza interferenza.
:::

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

::: figura libro-film
{"w":760,"h":245,"items":[{"t":"text","p":[190.0,20],"s":"lamina di sapone in aria","c":"ax","size":12},{"t":"rect","p":[40,80,300,40],"c":"muted","r":0},{"t":"poly","pts":[[40,120],[340,120],[340,180],[40,180]],"close":true,"c":"ax","w":1},{"t":"line","p":[40,80,340,80],"c":"ax","w":1.2},{"t":"line","p":[40,120,340,120],"c":"ax","w":1.2},{"t":"arrow","p":[80,45,115,80],"c":"force","w":2,"head":8},{"t":"arrow","p":[115,80,150,45],"c":"force3","w":2,"head":8},{"t":"line","p":[115,80,150,120],"c":"force","w":1.6},{"t":"line","p":[150,120,185,80],"c":"force","w":1.6},{"t":"arrow","p":[185,80,220,45],"c":"force2","w":2,"head":8},{"t":"text","p":[158,42],"s":"1","c":"force3","size":12},{"t":"text","p":[228,42],"s":"2","c":"force2","size":12},{"t":"text","p":[332,105],"s":"sapone, n = 1,33","c":"force2","size":11,"a":"end"},{"t":"text","p":[332,155],"s":"aria","c":"ax","size":11,"a":"end"},{"t":"text","p":[190.0,205],"s":"salto di fase soltanto nell'onda 1","c":"muted","size":11},{"t":"text","p":[190.0,225],"s":"spessore L, cammino aggiuntivo 2nL","c":"muted","size":10},{"t":"text","p":[570.0,20],"s":"antiriflesso su vetro","c":"ax","size":12},{"t":"rect","p":[420,80,300,40],"c":"muted","r":0},{"t":"poly","pts":[[420,120],[720,120],[720,180],[420,180]],"close":true,"c":"ax","w":1},{"t":"line","p":[420,80,720,80],"c":"ax","w":1.2},{"t":"line","p":[420,120,720,120],"c":"ax","w":1.2},{"t":"arrow","p":[460,45,495,80],"c":"force","w":2,"head":8},{"t":"arrow","p":[495,80,530,45],"c":"force3","w":2,"head":8},{"t":"line","p":[495,80,530,120],"c":"force","w":1.6},{"t":"line","p":[530,120,565,80],"c":"force","w":1.6},{"t":"arrow","p":[565,80,600,45],"c":"force2","w":2,"head":8},{"t":"text","p":[538,42],"s":"1","c":"force3","size":12},{"t":"text","p":[608,42],"s":"2","c":"force2","size":12},{"t":"text","p":[712,105],"s":"MgF₂, n = 1,38","c":"force4","size":11,"a":"end"},{"t":"text","p":[712,155],"s":"vetro, n = 1,5","c":"ax","size":11,"a":"end"},{"t":"text","p":[570.0,205],"s":"salto di fase in entrambe le onde","c":"muted","size":11},{"t":"text","p":[570.0,225],"s":"spessore L, cammino aggiuntivo 2nL","c":"muted","size":10}]}
---
Riflessioni su uno strato sottile. A sinistra una lamina di sapone in aria: una sola riflessione inverte la fase. A destra un trattamento antiriflesso su vetro: entrambe le riflessioni invertono la fase, e uno spessore di un quarto di lunghezza d'onda nel materiale mette in opposizione le due onde riflesse.
:::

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
