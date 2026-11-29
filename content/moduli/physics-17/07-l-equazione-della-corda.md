---
id: m07
titolo: L'equazione della corda
sottotitolo: Dimostrazione, ai piedi del monolite dove i tiranti di un'antenna cantano nel vento, dell'equazione delle onde per una corda tesa a partire dalla seconda legge di Newton, con la velocità che ne discende, le soluzioni che viaggiano senza deformarsi e le onde stazionarie ottenute come somma di due onde opposte
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: velocità su una corda; onde stazionarie e modi normali; sovrapposizione e interferenza; onda meccanica; lunghezza d'onda, frequenza e velocità
fonti: Libro della galassia, capitolo «Onde e sovrapposizione», paragrafi «Onde meccaniche: propagazione e trasporto di energia» e «Equazioni alle derivate parziali e condizioni al contorno»; J. le Rond d'Alembert, «Recherches sur la courbe que forme une corde tendue mise en vibration», Histoire de l'Académie royale des sciences et belles-lettres de Berlin (1747)
c-tt: 4*30^2*4^2*0.6
c-tv: 2*30*4
---
## I tiranti che cantano {#tiranti}

Sulla cima del monolite a nord di {{colonia}}, una roccia isolata alta una trentina di metri, la stazione ha montato un'antenna per i collegamenti con gli avamposti lontani. Il palo dell'antenna è tenuto diritto da tiranti d'acciaio, lunghi trenta metri, ancorati alla roccia. Quando il vento soffia forte, i tiranti vibrano e producono un suono basso e continuo, che si sente appena nell'aria sottile ma che Kwabena Ofori registra con un geofono appoggiato alla roccia. Kwabena porta Davi Brandão a controllarli, perché un tirante che cambia nota ha cambiato tensione, e un tirante che si allenta mette in pericolo l'antenna.

Per capire il legame fra la nota e la tensione, Kwabena propone a Davi di ricavare l'equazione che governa le vibrazioni di una corda tesa.

## Le ipotesi {#ipotesi}

La corda ha una massa per unità di lunghezza $\mu$ uniforme ed è tesa con una tensione $T$. A riposo sta lungo l'asse $x$; quando vibra, ogni suo punto si sposta perpendicolarmente all'asse, di un tratto $y(x, t)$. Gli spostamenti sono piccoli, e così le pendenze della corda, $\partial y/\partial x$: la corda si inclina di pochi gradi. In queste condizioni la tensione resta praticamente la stessa lungo la corda, e la gravità, che sui tiranti produce una piccola freccia, si può trascurare rispetto alla tensione.

## Un tratto di corda {#tratto}

Si considera un tratto di corda compreso fra le posizioni $x$ e $x + \Delta x$, con una massa $\mu\,\Delta x$. Su di esso agiscono due forze: la tensione all'estremo destro, che tira verso destra lungo la direzione della corda in quel punto, e la tensione all'estremo sinistro, che tira verso sinistra. Se la corda fosse diritta, le due forze sarebbero opposte e si annullerebbero. Se la corda è curva, le due forze hanno inclinazioni diverse, e la loro somma ha una componente perpendicolare all'asse.

La componente verticale della tensione in un punto vale $T\sin\theta$, dove $\theta$ è l'inclinazione della corda in quel punto. Per inclinazioni piccole il seno coincide con la tangente, che è la pendenza della corda: $T\sin\theta \approx T\,\partial y/\partial x$. La forza verticale risultante sul tratto è quindi

$$F_y = T\left.\frac{\partial y}{\partial x}\right|_{x+\Delta x} - T\left.\frac{\partial y}{\partial x}\right|_{x} \approx T\,\frac{\partial^2 y}{\partial x^2}\,\Delta x.$$

La differenza delle pendenze ai due estremi è la variazione della pendenza lungo il tratto, cioè la derivata seconda per la lunghezza del tratto: la forza è proporzionale alla curvatura della corda. Una corda incurvata verso il basso è tirata verso l'alto, e viceversa.

Le componenti orizzontali, $T\cos\theta$, sono quasi uguali ai due estremi, perché il coseno di un angolo piccolo è quasi uno, e si annullano: il tratto di corda si muove soltanto in verticale, come previsto.

## L'equazione delle onde {#equazione}

Per la seconda legge di Newton, la forza verticale è uguale alla massa del tratto per la sua accelerazione verticale:

$$\mu\,\Delta x\,\frac{\partial^2 y}{\partial t^2} = T\,\frac{\partial^2 y}{\partial x^2}\,\Delta x.$$

Semplificando $\Delta x$ si ottiene l'[equazione delle onde](unit:physics-17#s-0-33) unidimensionale:

$$\frac{\partial^2 y}{\partial t^2} = \frac{T}{\mu}\,\frac{\partial^2 y}{\partial x^2}.$$

Il rapporto $T/\mu$ ha le dimensioni del quadrato di una velocità: è il quadrato della velocità delle onde sulla corda, $v = \sqrt{T/\mu}$. La legge che Davi aveva usato nel cortile della colonia, e nell'esperimento di Melde nelle serre, discende dalla seconda legge di Newton applicata a un tratto di corda.

## Le soluzioni che viaggiano {#soluzioni}

Nel 1747 il matematico francese Jean le Rond d'Alembert mostrò che l'equazione ha una soluzione generale sorprendentemente semplice. Qualunque funzione della forma $y = f(x - vt)$, con $f$ arbitraria e abbastanza regolare, la soddisfa. Per verificarlo basta derivare: rispetto a $x$, due volte, si ottiene $f''$; rispetto a $t$, due volte, $v^2 f''$, perché ogni derivazione rispetto al tempo porta un fattore $-v$. I due membri dell'equazione coincidono.

Il significato fisico è che qualunque forma, una gobba, un'onda armonica, un profilo irregolare, viaggia lungo la corda verso le $x$ crescenti con velocità $v$, senza deformarsi. Allo stesso modo, $g(x + vt)$ viaggia verso le $x$ decrescenti. E poiché l'equazione è lineare, la somma di due soluzioni è ancora una soluzione: è il principio di sovrapposizione, che nasce dall'aver trascurato le inclinazioni grandi.

## Le onde stazionarie {#stazionarie}

Una corda fissata agli estremi, come un tirante ancorato alla roccia e al palo, ospita onde che viaggiano nei due versi e si riflettono agli estremi. La somma di due onde armoniche uguali che viaggiano in versi opposti vale, per le formule di prostaferesi,

$$A\sin(kx - \omega t) + A\sin(kx + \omega t) = 2A\sin(kx)\cos(\omega t).$$

Il risultato ha smesso di viaggiare: è un profilo $2A\sin(kx)$ che oscilla tutto insieme nel tempo, con nodi fermi dove $\sin(kx) = 0$. Perché anche gli estremi della corda, a $x = 0$ e $x = L$, siano nodi, deve essere $\sin(kL) = 0$, cioè $kL = n\pi$, e la frequenza deve valere

$$f_n = \frac{n v}{2L} = \frac{n}{2L}\sqrt{\frac{T}{\mu}}.$$

## La tensione dalla nota {#tensione}

Kwabena applica la formula ai tiranti. Un tirante lungo 30 metri, con una massa di 0,6 kg per metro, che vibra con una fondamentale di 4 hertz, è percorso da onde a $v = 2Lf$, circa {{tv|0}} m/s, e ha una tensione

$$T = \mu\,(2Lf)^2 \approx {{tt|0}}\ \text{N},$$

circa 35 kilonewton. Se il tirante si allentasse a metà tensione, la sua fondamentale scenderebbe di un fattore $\sqrt 2$, a circa 2,8 hertz: una variazione che il geofono di Kwabena registra subito. La nota di un tirante è un tensiometro gratuito.

## Che cosa la dimostrazione esclude {#esclude}

Davi rilegge le ipotesi. Se le inclinazioni non sono piccole, la tensione cambia lungo la corda e il seno si distingue dalla tangente: l'equazione diventa non lineare, e le onde grandi si deformano mentre viaggiano. Se la corda è rigida, come un'asta d'acciaio, alla tensione si aggiunge la resistenza alla flessione, e le onde corte corrono più veloci di quelle lunghe: la corda diventa dispersiva, e le armoniche di una corda di pianoforte sono un poco più alte dei multipli esatti della fondamentale. Se la corda è immersa in un fluido o ha attriti interni, le onde si smorzano. In tutti questi casi l'equazione delle onde resta il punto di partenza, a cui si aggiungono termini correttivi.

## Domande di controllo {#controllo}

::: esercizio La curvatura e la forza [base]
In un punto in cui la corda è diritta, anche se inclinata, la forza verticale risultante su un piccolo tratto è nulla. Perché?
>>> soluzione
Perché la forza è proporzionale alla curvatura, la derivata seconda dello spostamento: in un tratto diritto la pendenza è la stessa ai due estremi, e le componenti verticali della tensione si annullano.
:::

::: esercizio Una soluzione da verificare [medio]
Verifica che $y = A e^{-(x - vt)^2/b^2}$, una gobba a campana, soddisfa l'equazione delle onde con velocità $v$.
>>> soluzione
È una funzione della sola combinazione $x - vt$. Le derivate seconde rispetto a $x$ e a $t$ differiscono soltanto per il fattore $v^2$, perché ogni derivazione rispetto a $t$ porta un fattore $-v$: l'equazione è soddisfatta.
:::

::: esercizio Il tirante più lungo [medio]
Un tirante dello stesso cavo, lungo 40 metri, è teso con la stessa tensione. Quale fondamentale ha?
>>> soluzione
La velocità è la stessa, circa 240 m/s, e la fondamentale vale $v/(2L) = 240/80 = 3$ Hz.
:::
