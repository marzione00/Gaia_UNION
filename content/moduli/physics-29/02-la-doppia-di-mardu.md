---
id: m02
titolo: La doppia di Mardu
sottotitolo: Capitolo di campo fra le rovine dell'osservatorio di Mardu, dove il vecchio telescopio della prima spedizione separa le due stelle di una coppia stretta soltanto con il filtro blu, per capire com'è fatta l'immagine di una stella in un telescopio perfetto, quando due stelle vicine si distinguono, perché il colore conta e quanto vedono l'occhio, i telescopi della base e i radiotelescopi
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:osservatorio
concetti: disco di Airy; criterio di Rayleigh; risoluzione dell'occhio e degli strumenti; turbolenza e ottica adattiva
fonti: Libro della galassia, capitolo «Diffrazione e potere risolutivo», paragrafi «L'apertura circolare e il disco di Airy», «Il criterio di Rayleigh» e «La turbolenza e l'ottica adattiva»
---
## Le rovine di Mardu {#rovine}

L'osservatorio di Mardu fu costruito dalla prima spedizione su un'altura a qualche ora di rover da {{colonia}}, e abbandonato quando la base costruì telescopi più grandi. La cupola è sfondata da un vecchio impatto, ma il telescopio, un riflettore di quaranta centimetri, funziona ancora. Ludovica Ferrandi vi porta Ettore Valsecchi in una notte senza lune, per osservare una coppia di stelle che a occhio nudo sembra una stella sola. Al telescopio, con un filtro rosso, Ettore vede una macchia allungata, come un'arachide. Con un filtro blu vede due puntini distinti, ciascuno circondato da un anello sottile. Ludovica gli chiede di spiegare perché il colore del filtro cambia ciò che il telescopio riesce a separare.

## L'immagine di una stella {#airy}

Una stella è così lontana che per un telescopio è a tutti gli effetti un punto. Se la luce viaggiasse per raggi, uno specchio parabolico perfetto ne concentrerebbe la luce in un punto. Nel 1835 l'astronomo inglese George Biddell Airy calcolò che cosa succede davvero. L'onda che arriva dalla stella viene tagliata dal bordo circolare dello specchio, e attraversando quell'apertura si apre come attraverso una fessura. Nel piano focale l'immagine diventa un disco luminoso circondato da anelli sempre più deboli: il disco di Airy. Il primo anello scuro cade a un angolo

$$\sin\theta_1 = 1{,}22\,\frac{\lambda}{D},$$

dove $D$ è il diametro dello specchio. Il fattore 1,22, poco più di uno, viene dalla forma circolare dell'apertura: vicino ai bordi un cerchio è più stretto di un quadrato, e le onde che arrivano dai bordi pesano meno. Il disco centrale contiene circa l'84 per cento della luce, il primo anello luminoso circa il 7 per cento.

Le dimensioni del disco dipendono soltanto dalla lunghezza d'onda e dal diametro. Nel piano focale di un telescopio di distanza focale $f$ il raggio del disco vale $1{,}22\lambda f/D$, e dipende quindi dal rapporto focale $f/D$. Il riflettore di Mardu ha un rapporto focale di 10: alla luce verde, a 550 nanometri, il suo disco di Airy ha un raggio di circa 6,7 micrometri, paragonabile ai pixel di un sensore moderno.

## Quando due stelle sono due {#rayleigh}

Due stelle vicine nel cielo danno nel telescopio due dischi di Airy che si sovrappongono. Nel 1879 Lord Rayleigh propose un criterio per dire quando si distinguono: quando il centro di un disco cade sul primo anello scuro dell'altro. A quella separazione il profilo della luce mostra due picchi, con un avvallamento di circa un quarto fra l'uno e l'altro, sufficiente per riconoscere due sorgenti. L'angolo minimo risolto vale

$$\theta_R = 1{,}22\,\frac{\lambda}{D},$$

in radianti; moltiplicandolo per 206 265 si ottiene in secondi d'arco. Il criterio è una convenzione. Qualche anno prima di Rayleigh, l'astronomo inglese William Dawes aveva trovato con l'esperienza che due stelle uguali si separano a occhio fino a circa $11{,}6/D$ secondi d'arco, con $D$ in centimetri, un poco meglio del criterio di Rayleigh.

::: figura libro-risoluzione
{"w":760,"h":290,"items":[{"t":"axes","o":[90,255],"x":[660,"diametro D, m"],"y":[240,"angolo minimo, secondi d'arco"],"sx":165,"sy":40,"xt":[[0,"0,01"],[1,"0,1"],[2,"1"],[3,"10"]],"yt":[[0,"10⁻³"],[1,"10⁻²"],[2,"10⁻¹"],[3,"10⁰"],[4,"10¹"],[5,"10²"]]},{"t":"rect","p":[90,135,602.2,12.0],"c":"muted","r":0},{"t":"text","p":[106.5,145.0],"s":"seeing nei siti migliori","c":"ax","size":10,"a":"start"},{"t":"plot","o":[90,255],"sx":165,"sy":40,"pts":[[0.0,4.1411481],[0.05,4.0911481],[0.1,4.0411481],[0.15,3.9911481],[0.2,3.9411481],[0.25,3.8911481],[0.3,3.8411481],[0.35,3.7911481],[0.4,3.7411481],[0.45,3.6911481],[0.5,3.6411481],[0.55,3.5911481],[0.6,3.5411481],[0.65,3.4911481],[0.7,3.4411481],[0.75,3.3911481],[0.8,3.3411481],[0.85,3.2911481],[0.9,3.2411481],[0.95,3.1911481],[1.0,3.1411481],[1.05,3.0911481],[1.1,3.0411481],[1.15,2.9911481],[1.2,2.9411481],[1.25,2.8911481],[1.3,2.8411481],[1.35,2.7911481],[1.4,2.7411481],[1.45,2.6911481],[1.5,2.6411481],[1.55,2.5911481],[1.6,2.5411481],[1.65,2.4911481],[1.7,2.4411481],[1.75,2.3911481],[1.8,2.3411481],[1.85,2.2911481],[1.9,2.2411481],[1.95,2.1911481],[2.0,2.1411481],[2.05,2.0911481],[2.1,2.0411481],[2.15,1.9911481],[2.2,1.9411481],[2.25,1.8911481],[2.3,1.8411481],[2.35,1.7911481],[2.4,1.7411481],[2.45,1.6911481],[2.5,1.6411481],[2.55,1.5911481],[2.6,1.5411481],[2.65,1.4911481],[2.7,1.4411481],[2.75,1.3911481],[2.8,1.3411481],[2.85,1.2911481],[2.9,1.2411481],[2.95,1.1911481],[3.0,1.1411481],[3.05,1.0911481],[3.1,1.0411481],[3.15,0.9911481],[3.2,0.9411481],[3.25,0.8911481],[3.3,0.8411481],[3.35,0.7911481],[3.4,0.7411481],[3.45,0.6911481],[3.5,0.6411481],[3.55,0.5911481],[3.6,0.5411481],[3.65,0.4911481]],"c":"force2","w":2.4},{"t":"text","p":[160.0,121.4],"s":"0,55 μm","c":"force2","size":10,"a":"start"},{"t":"plot","o":[90,255],"sx":165,"sy":40,"pts":[[0.0,4.7432081],[0.05,4.6932081],[0.1,4.6432081],[0.15,4.5932081],[0.2,4.5432081],[0.25,4.4932081],[0.3,4.4432081],[0.35,4.3932081],[0.4,4.3432081],[0.45,4.2932081],[0.5,4.2432081],[0.55,4.1932081],[0.6,4.1432081],[0.65,4.0932081],[0.7,4.0432081],[0.75,3.9932081],[0.8,3.9432081],[0.85,3.8932081],[0.9,3.8432081],[0.95,3.7932081],[1.0,3.7432081],[1.05,3.6932081],[1.1,3.6432081],[1.15,3.5932081],[1.2,3.5432081],[1.25,3.4932081],[1.3,3.4432081],[1.35,3.3932081],[1.4,3.3432081],[1.45,3.2932081],[1.5,3.2432081],[1.55,3.1932081],[1.6,3.1432081],[1.65,3.0932081],[1.7,3.0432081],[1.75,2.9932081],[1.8,2.9432081],[1.85,2.8932081],[1.9,2.8432081],[1.95,2.7932081],[2.0,2.7432081],[2.05,2.6932081],[2.1,2.6432081],[2.15,2.5932081],[2.2,2.5432081],[2.25,2.4932081],[2.3,2.4432081],[2.35,2.3932081],[2.4,2.3432081],[2.45,2.2932081],[2.5,2.2432081],[2.55,2.1932081],[2.6,2.1432081],[2.65,2.0932081],[2.7,2.0432081],[2.75,1.9932081],[2.8,1.9432081],[2.85,1.8932081],[2.9,1.8432081],[2.95,1.7932081],[3.0,1.7432081],[3.05,1.6932081],[3.1,1.6432081],[3.15,1.5932081],[3.2,1.5432081],[3.25,1.4932081],[3.3,1.4432081],[3.35,1.3932081],[3.4,1.3432081],[3.45,1.2932081],[3.5,1.2432081],[3.55,1.1932081],[3.6,1.1432081],[3.65,1.0932081]],"c":"force","w":2.4},{"t":"text","p":[160.0,71.3],"s":"2,2 μm","c":"force","size":10,"a":"start"},{"t":"circle","p":[482.7,184.6,5],"c":"accent"},{"t":"text","p":[490.7,198.6],"s":"Hubble","c":"accent","size":10,"a":"start"},{"t":"circle","p":[554.1,177.8,5],"c":"accent"},{"t":"text","p":[562.1,191.8],"s":"Webb","c":"accent","size":10,"a":"start"},{"t":"circle","p":[682.5,208.9,5],"c":"accent"},{"t":"text","p":[690.5,222.9],"s":"ELT","c":"accent","size":10,"a":"start"}]}
---
Angolo minimo risolto secondo il criterio di Rayleigh in funzione del diametro dell'apertura, su scale logaritmiche, per luce visibile a $0{,}55$ μm e infrarossa a $2{,}2$ μm. La banda grigia indica la nitidezza tipica imposta dalla turbolenza atmosferica nei siti migliori. Il modello del laboratorio calcola la stessa curva.
:::

## Il colore del filtro {#colore}

Ora Ettore può spiegare l'osservazione. Per lo specchio di quaranta centimetri, alla luce rossa di 650 nanometri il limite di Rayleigh vale

$$\theta_R = 1{,}22 \times \frac{650 \times 10^{-9}}{0{,}40} \times 206\,265 \approx 0{,}41'',$$

alla luce blu di 450 nanometri circa $0{,}28''$. La coppia di stelle ha una separazione di circa un terzo di secondo d'arco: è più larga del limite blu e più stretta del limite rosso. Nel rosso i due dischi si fondono in un'arachide, nel blu si separano. A parità di diametro, la luce di lunghezza d'onda più corta dà immagini più nitide.

La stessa regola spiega perché i telescopi per l'infrarosso devono essere grandi. Il telescopio spaziale James Webb, con uno specchio di 6,5 metri, a 2 micrometri risolve circa $0{,}08''$, quanto Hubble nel visibile con i suoi 2,4 metri; a 20 micrometri soltanto circa $0{,}8''$. Nel radio la situazione è ancora più severa: un radiotelescopio di cento metri, alla lunghezza d'onda di 21 centimetri dell'idrogeno, risolve circa nove primi d'arco, meno dell'occhio umano. Per questo i radioastronomi combinano antenne lontane chilometri o migliaia di chilometri.

## Una compagna debole {#compagna}

Il criterio di Rayleigh vale per due stelle di uguale luminosità. Se una delle due è molto più debole, il problema cambia. Gli anelli del disco di Airy della stella brillante, che contengono qualche per cento della sua luce, possono essere più luminosi del disco intero della compagna, e la nascondono anche quando le due stelle distano parecchie volte $\lambda/D$. Al telescopio di Mardu, Ettore prova con una stella brillante che il catalogo indica accompagnata da una stella mille volte più debole, a un secondo d'arco, cioè a tre volte e mezzo $\lambda/D$: la vede a fatica, come un ingrossamento del terzo anello. Per scoprire compagne ancora più deboli, fino ai pianeti, gli astronomi hanno inventato strumenti che spengono la luce della stella principale prima che i suoi anelli si formino.

## Il vantaggio di un cielo senza aria {#aria}

Sulla Terra il criterio di Rayleigh vale soltanto per i telescopi piccoli. L'atmosfera è attraversata da celle d'aria a temperature leggermente diverse, che deformano il fronte d'onda della luce, e nei siti migliori l'immagine di una stella in una posa lunga è una macchia di mezzo secondo d'arco o di un secondo. Un telescopio di otto metri, che per la diffrazione risolverebbe circa $0{,}017''$, senza correzioni vede quanto uno di una ventina di centimetri. Gli astronomi terrestri hanno reagito mandando i telescopi nello spazio e inventando l'ottica adattiva, che misura e corregge la deformazione centinaia di volte al secondo.

Sul pianeta non c'è aria, e il problema scompare. Il riflettore di Mardu raggiunge ogni notte il suo limite di diffrazione, e il telescopio nuovo della base, con uno specchio di un metro e venti, risolve a 550 nanometri circa $0{,}115''$, come un telescopio spaziale. Il prezzo da pagare è un altro: senza aria che ne smorzi le escursioni, gli specchi si scaldano e si raffreddano molto fra il giorno e la notte, e si deformano. Per restare vicino al limite di diffrazione, la superficie di uno specchio deve rispettare la forma progettata entro qualche decina di nanometri, una piccola frazione della lunghezza d'onda, e la base regola la temperatura del telescopio con schermi e riscaldatori.

## L'occhio come telescopio {#occhio}

Anche l'occhio è un telescopio con la sua apertura, la pupilla. Di giorno la pupilla è larga circa tre millimetri, e il limite di Rayleigh a 550 nanometri vale

$$\theta_R = 1{,}22 \times \frac{550 \times 10^{-9}}{3 \times 10^{-3}} \times 206\,265 \approx 46''.$$

Il limite pratico della vista è un poco peggiore, circa un primo d'arco, perché le cellule sensibili della retina sono troppo distanti fra loro per campionare un disco più piccolo: l'occhio è costruito in modo che ottica e retina abbiano prestazioni simili. Un primo d'arco corrisponde a separare due punti distanti un millimetro a tre metri e mezzo di distanza, o i due fari di un rover, distanti due metri, a circa sette chilometri. Ettore prova a calcolare quale coppia di stelle può separare a occhio nudo, e scopre che servono separazioni di almeno un primo d'arco: le coppie strette del catalogo di Mardu restano tutte al di là della sua vista.

## Che cosa decide la nitidezza {#nitidezza}

Ludovica riassume a Ettore le tre grandezze che decidono quanto un telescopio vede. Il diametro dello specchio fissa la luce raccolta e, attraverso la diffrazione, il dettaglio più fine. La lunghezza d'onda fissa la scala della diffrazione: lo stesso specchio vede più fine nel blu che nel rosso. La qualità dello specchio e dell'ambiente decide se il telescopio raggiunge il suo limite: sulla Terra pesa soprattutto l'aria, sul pianeta la temperatura. Un telescopio che raggiunge il limite di diffrazione si dice limitato dalla diffrazione, ed è il massimo che l'ottica possa dare.

## Riassunto {#riassunto}

Un telescopio perfetto trasforma l'immagine di una stella in un disco di Airy, con il primo anello scuro a $1{,}22\lambda/D$ e l'84 per cento della luce nel disco centrale; nel piano focale il raggio vale $1{,}22\lambda f/D$. Secondo il criterio di Rayleigh due stelle si separano se distano più di $1{,}22\lambda/D$: il riflettore di Mardu, di 40 cm, risolve circa $0{,}41''$ nel rosso e $0{,}28''$ nel blu, e per questo una coppia stretta si separa soltanto con il filtro blu. Nel radio servono antenne enormi. Sulla Terra la turbolenza limita la nitidezza a circa mezzo secondo d'arco, mentre sul pianeta senza aria i telescopi arrivano al limite di diffrazione e la difficoltà diventa la temperatura degli specchi. L'occhio, con la pupilla di 3 mm, risolve in pratica circa un primo d'arco.

## Domande di controllo {#controllo}

::: esercizio Il telescopio nuovo nel rosso [base]
Quale separazione minima risolve il telescopio di 1,20 m della base alla luce rossa di 650 nm?
>>> soluzione
$\theta_R = 1{,}22 \times 650 \times 10^{-9}/1{,}20 \times 206\,265 \approx 0{,}14''$.
:::

::: esercizio Il disco nel piano focale [medio]
Una fotocamera con rapporto focale 4 fotografa una stella a 550 nm. Quanto è grande il raggio del disco di Airy sul sensore, e quanti pixel da 3,8 µm occupa il suo diametro?
>>> soluzione
Il raggio vale $1{,}22 \times 550 \times 10^{-9} \times 4 \approx 2{,}7$ µm, il diametro circa 5,4 µm, poco meno di un pixel e mezzo.
:::

::: esercizio La coppia nel radio [avanzato]
Due radiosorgenti distano 3 primi d'arco. Quale diametro deve avere un radiotelescopio per separarle a 21 cm, e quale base deve avere una coppia di antenne per separarle con la regola $\theta \approx \lambda/B$?
>>> soluzione
$3' = 8{,}7 \times 10^{-4}$ rad, quindi $D = 1{,}22 \times 0{,}21/8{,}7 \times 10^{-4} \approx 290$ m, mentre per due antenne basta $B \approx 0{,}21/8{,}7 \times 10^{-4} \approx 240$ m.
:::
