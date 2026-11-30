---
id: m07
titolo: Da Coulomb a Gauss
sottotitolo: Dimostrazione, all'ombra di un arco di travertino, della legge di Gauss a partire dalla legge di Coulomb con l'idea di angolo solido, seguita dal teorema del guscio sferico e dal calcolo diretto del campo di un piano carico, e conclusa con l'argomento per cui un campo nullo dentro una sfera carica è la prova più sensibile della legge dell'inverso del quadrato
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:arco
concetti: legge di Gauss; legge di Coulomb; flusso del campo elettrico; campo di distribuzioni simmetriche; principio di sovrapposizione; integrali di linea e teoremi integrali
fonti: Libro della galassia, capitolo «Cariche e campo elettrico», paragrafi «Derivazione della legge di Gauss da Coulomb» e «Integrali di linea, flussi e teoremi integrali»
---
## L'arco {#arco}

L'Arco di Dada è una volta di travertino che scavalca un ruscello, a un'ora di cammino da {{colonia}}, costruita in millenni dall'acqua calda che vi gocciola e lascia il suo calcare. Akosua Boateng vi si siede con Nicola Barbieri, che vuole vedere come si passa dalla legge di Coulomb alla legge di Gauss. Akosua procede in quattro passi sul taccuino.

## Primo passo: l'angolo solido {#angolo}

Un angolo piano misura quanto si apre un ventaglio di semirette da un punto: in radianti, è la lunghezza dell'arco che il ventaglio taglia su una circonferenza di raggio $r$, divisa per $r$. L'angolo giro vale $2\pi$.

Un angolo solido misura quanto si apre un cono di semirette nello spazio. Si definisce allo stesso modo: è l'area che il cono taglia su una sfera di raggio $r$ centrata nel vertice, divisa per $r^2$. Si misura in steradianti, e l'angolo solido di tutto lo spazio vale $4\pi$, perché la sfera intera ha area $4\pi r^2$.

Se un piccolo pezzetto di superficie $dA$, a distanza $r$ dal vertice, è inclinato, conta soltanto la sua proiezione perpendicolare alla direzione del vertice: l'angolo solido che sottende vale $d\Omega = dA\cos\theta/r^2$, dove $\theta$ è l'angolo fra la perpendicolare al pezzetto e la direzione del vertice.

## Secondo passo: il flusso di una carica {#flusso}

Prendiamo una carica puntiforme $q$ e una superficie chiusa qualunque che la racchiuda. Il campo della carica in un punto della superficie è radiale, con modulo $kq/r^2$. Il suo flusso attraverso un pezzetto $dA$ vale

$$d\Phi = E\,dA\cos\theta = \frac{q}{4\pi\varepsilon_0}\,\frac{dA\cos\theta}{r^2} = \frac{q}{4\pi\varepsilon_0}\,d\Omega.$$

Ecco il punto decisivo: il fattore $1/r^2$ del campo si semplifica esattamente con il fattore $r^2$ dell'angolo solido. Il flusso attraverso un pezzetto dipende soltanto dall'angolo solido con cui la carica lo vede, qualunque sia la sua distanza. Sommando su tutta la superficie chiusa, gli angoli solidi danno $4\pi$, e il flusso totale vale

$$\Phi = \frac{q}{4\pi\varepsilon_0} \times 4\pi = \frac{q}{\varepsilon_0},$$

qualunque sia la forma della superficie.

Se la carica è fuori dalla superficie, ogni cono che parte da essa taglia la superficie un numero pari di volte, entrando ed uscendo. I pezzetti tagliati in entrata e quelli tagliati in uscita sottendono lo stesso angolo solido, con flussi di segno opposto, e il flusso totale è nullo.

## Terzo passo: molte cariche {#molte}

Per un insieme di cariche, il campo è la somma dei campi di ciascuna, per il principio di sovrapposizione, e il flusso è la somma dei flussi. Ogni carica interna contribuisce con $q_i/\varepsilon_0$, ogni carica esterna con zero. Si ottiene la legge di Gauss:

$$\oint \vec{E}\cdot d\vec{A} = \frac{Q_\text{int}}{\varepsilon_0}.$$

Per una distribuzione continua di carica, la somma diventa un integrale della densità di carica sul volume racchiuso. Il teorema della divergenza trasforma poi il flusso in un integrale di volume della divergenza del campo, e la legge in forma locale, $\nabla\cdot\vec{E} = \rho/\varepsilon_0$, segue confrontando i due integrali su volumi piccoli a piacere.

## Quarto passo: il guscio sferico {#guscio}

Ora una conseguenza famosa. Un guscio sferico sottile, di raggio $R$, porta una carica $Q$ distribuita uniformemente. Dentro il guscio, in un punto qualunque, che campo c'è?

Con la legge di Gauss la risposta è immediata. Per simmetria il campo, se c'è, è radiale e ha lo stesso modulo su ogni sfera concentrica. Una sfera di raggio $r < R$ racchiude una carica nulla, e quindi il flusso è nullo: $E \cdot 4\pi r^2 = 0$, cioè $E = 0$. Dentro il guscio il campo è nullo dovunque, anche lontano dal centro.

Il risultato si capisce anche direttamente, con Coulomb. Da un punto interno, due coni opposti con lo stesso piccolo angolo solido tagliano sul guscio due pezzetti. Il pezzetto più lontano è più grande, in proporzione al quadrato della sua distanza, e porta più carica; ma il suo campo è più debole, in proporzione all'inverso del quadrato della distanza. Le due cose si compensano esattamente, e i campi dei due pezzetti si annullano. Fuori dal guscio, invece, una sfera di raggio $r > R$ racchiude tutta la carica, e il campo è quello di una carica puntiforme $Q$ nel centro.

## La prova più sensibile {#prova}

L'annullamento dentro il guscio dipende dall'esponente 2 della legge di Coulomb. Se la forza calasse come $1/r^{2+\delta}$, con $\delta$ diverso da zero anche di pochissimo, i due pezzetti opposti non si compenserebbero più del tutto, e dentro un guscio carico ci sarebbe un piccolo campo.

Questo offre un modo molto più preciso di verificare la legge di Coulomb di qualunque misura diretta della forza fra due cariche: caricare una sfera conduttrice cava e cercare un campo, o una carica, al suo interno. Henry Cavendish fece l'esperimento negli anni Settanta del Settecento, trovando che l'esponente differiva da 2 di meno di un cinquantesimo; non lo pubblicò, e i suoi risultati furono ritrovati da Maxwell un secolo dopo. Gli esperimenti moderni basati sullo stesso principio hanno mostrato che l'esponente è 2 con una precisione di molte cifre decimali.

## Una verifica con il piano {#piano}

Per finire, Akosua mostra che la legge di Gauss e la legge di Coulomb danno lo stesso risultato anche quando si calcola un campo direttamente. Un piano infinito con densità di carica $\sigma$ si divide in anelli concentrici intorno al piede della perpendicolare dal punto di misura, a distanza $z$. Un anello di raggio $s$ e spessore $ds$ porta una carica $\sigma\,2\pi s\,ds$; per simmetria, del suo campo sopravvive soltanto la componente perpendicolare al piano, che è il campo dell'anello moltiplicato per $z/\sqrt{s^2+z^2}$. Sommando tutti gli anelli,

$$E = \frac{\sigma z}{2\varepsilon_0}\int_0^\infty \frac{s\,ds}{(s^2+z^2)^{3/2}} = \frac{\sigma z}{2\varepsilon_0}\cdot\frac{1}{z} = \frac{\sigma}{2\varepsilon_0}.$$

È il valore che la legge di Gauss dà in una riga con una scatoletta. I due metodi, uno locale e uno globale, raccontano la stessa fisica.

## Riassunto {#riassunto}

Il flusso del campo di una carica puntiforme attraverso un pezzetto di superficie è proporzionale all'angolo solido con cui la carica lo vede, perché il fattore $1/r^2$ del campo si semplifica con l'$r^2$ dell'angolo solido. Sommando su una superficie chiusa si ottiene $q/\varepsilon_0$ se la carica è dentro, zero se è fuori; con la sovrapposizione si arriva alla legge di Gauss. Ne segue che dentro un guscio sferico carico il campo è nullo, e fuori è quello di una carica puntiforme al centro. L'annullamento dentro il guscio vale soltanto se la forza cala esattamente con il quadrato della distanza, e offre la verifica più precisa della legge di Coulomb. Il calcolo diretto del campo di un piano conferma il risultato di Gauss.

## Domande di controllo {#controllo}

::: esercizio L'angolo solido di una faccia [base]
Una carica sta al centro di un cubo. Quale frazione del flusso totale attraversa una faccia?
>>> soluzione
Per simmetria le sei facce sottendono lo stesso angolo solido, $4\pi/6$: ognuna è attraversata da un sesto del flusso, $q/(6\varepsilon_0)$.
:::

::: esercizio La carica sul bordo [medio]
Una carica puntiforme sta esattamente su un vertice di un cubo. Quale frazione del suo flusso attraversa il cubo?
>>> soluzione
Otto cubi uguali intorno al vertice lo circonderebbero completamente, e per simmetria ognuno riceve un ottavo del flusso: $q/(8\varepsilon_0)$.
:::

::: esercizio Il guscio con un buco [avanzato]
In un guscio sferico carico si pratica un piccolo foro. Il campo al centro è ancora nullo? Se no, dove punta?
>>> soluzione
No: manca il contributo della carica del foro, che prima annullava quello del pezzetto opposto. Il campo al centro è quello di una carica uguale a quella del foro, ma di segno opposto, posta nel foro: per un guscio positivo punta verso il foro.
:::
