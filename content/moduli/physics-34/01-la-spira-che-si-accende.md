---
id: m01
titolo: La spira che si accende
sottotitolo: Capitolo di campo nell'officina della colonia, dove una calamita spinta dentro una bobina accende un piccolo diodo luminoso e lo spegne appena si ferma, per capire che cos'è il flusso magnetico, perché soltanto la sua variazione induce una forza elettromotrice, in quale verso circola la corrente indotta e come dallo stesso principio nasce l'alternatore che produce quasi tutta l'energia elettrica del mondo
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: legge di Faraday; legge di Lenz; forza elettromotrice di moto
fonti: Libro della galassia, capitolo «Induzione, circuiti oscillanti e radio», paragrafi «Prima di cominciare» e «Legge di Faraday e legge di Lenz»
---
## Il diodo che lampeggia {#diodo}

Nell'officina di {{colonia}}, un modulo sepolto sotto la regolite e illuminato da lampade bianche, Duccio Vannini ha preparato per Matilde Rovelli un esperimento che ricorda dai suoi anni di scuola. Una bobina di qualche centinaio di spire di filo di rame, avvolte su un tubo di cartone, è collegata a un piccolo diodo luminoso, senza pile e senza alimentatori. Duccio prende una calamita cilindrica e la spinge rapidamente dentro il tubo: il diodo lampeggia. Con la calamita ferma dentro la bobina il diodo resta spento, qualunque sia la sua intensità. Duccio estrae la calamita, e il diodo lampeggia di nuovo. Matilde prova a muovere la calamita lentamente: il lampo è appena visibile. La muove in fretta: il lampo è vivo. Conta il movimento, conclude Matilde, e conta la rapidità.

## Il flusso magnetico {#flusso}

Per dare forma all'osservazione, Duccio definisce il **flusso magnetico** attraverso una spira. Per una superficie piana di area $A$ in un campo uniforme $\vec B$, il flusso vale

$$\Phi_B = BA\cos\theta,$$

con $\theta$ angolo fra il campo e la perpendicolare alla superficie. Come il flusso del campo elettrico, conta quante linee di campo attraversano la superficie: è massimo quando la spira è perpendicolare al campo, nullo quando è parallela. Per una superficie curva o un campo non uniforme si somma sui pezzi della superficie. Il flusso magnetico si misura in **weber**, e un weber è un tesla per un metro quadrato. Quando la calamita entra nella bobina, il campo dentro le spire cresce, e con esso il flusso; quando la calamita è ferma, il flusso resta costante; quando esce, cala.

## La legge di Faraday {#faraday}

Nel 1831 Michael Faraday, a Londra, scoprì che in un circuito compare una corrente quando il flusso magnetico attraverso di esso cambia, e soltanto allora. La legge che porta il suo nome dice quanto vale la forza elettromotrice indotta in una bobina di $N$ spire:

$$\mathcal E = -N\,\frac{d\Phi_B}{dt}.$$

La forza elettromotrice è proporzionale alla rapidità con cui cambia il flusso, qualunque sia il valore del flusso stesso. Matilde ritrova le sue osservazioni: la calamita ferma, per quanto forte, lascia il diodo spento; la calamita veloce induce più di quella lenta. Duccio aggiunge un ordine di grandezza. Se il flusso attraverso ciascuna delle 300 spire passa da zero a un decimillesimo di weber in un decimo di secondo, la forza elettromotrice media vale $300\times10^{-4}/0{,}1$, cioè 0,3 volt, e con un movimento dieci volte più rapido 3 volt, abbastanza per accendere il diodo.

## Tre modi di cambiare il flusso {#modi}

Il flusso $BA\cos\theta$ può cambiare in tre modi, e Duccio li mostra uno dopo l'altro. Il primo è cambiare il campo, come con la calamita che si avvicina, o accendendo e spegnendo una corrente in una seconda bobina vicina: anche senza movimento, la bobina sente il campo che cresce e cala. Il secondo è cambiare l'area: Duccio fa scorrere una sbarretta di rame su due binari collegati fra loro, fra i poli di una grande calamita, e il circuito formato dai binari e dalla sbarretta si allarga o si stringe. Il terzo è cambiare l'orientazione: una spira che ruota in un campo uniforme vede un flusso che oscilla fra un valore positivo e uno negativo. In tutti i casi la legge è la stessa, e conta soltanto la variazione del flusso.

::: figura libro-faraday
{"w":760,"h":270,"items":[{"t":"poly","pts":[[142.0,150.0],[141.9,156.3],[141.5,162.5],[140.9,168.5],[140.1,174.4],[139.1,180.0],[137.8,185.3],[136.3,190.1],[134.7,194.6],[132.9,198.5],[131.0,202.0],[128.9,204.8],[126.8,207.1],[124.6,208.7],[122.3,209.7],[120.0,210.0],[117.7,209.7],[115.4,208.7],[113.2,207.1],[111.1,204.8],[109.0,202.0],[107.1,198.5],[105.3,194.6],[103.7,190.1],[102.2,185.3],[100.9,180.0],[99.9,174.4],[99.1,168.5],[98.5,162.5],[98.1,156.3],[98.0,150.0],[98.1,143.7],[98.5,137.5],[99.1,131.5],[99.9,125.6],[100.9,120.0],[102.2,114.7],[103.7,109.9],[105.3,105.4],[107.1,101.5],[109.0,98.0],[111.1,95.2],[113.2,92.9],[115.4,91.3],[117.7,90.3],[120.0,90.0],[122.3,90.3],[124.6,91.3],[126.8,92.9],[128.9,95.2],[131.0,98.0],[132.9,101.5],[134.7,105.4],[136.3,109.9],[137.8,114.7],[139.1,120.0],[140.1,125.6],[140.9,131.5],[141.5,137.5],[141.9,143.7],[142.0,150.0]],"c":"force2","w":2.2},{"t":"rect","p":[175,135,50,30],"c":"force4","r":3},{"t":"rect","p":[225,135,30,30],"c":"force2","r":3},{"t":"text","p":[200,154],"s":"N","c":"ax","size":11},{"t":"text","p":[240,154],"s":"S","c":"ax","size":11},{"t":"arrow","p":[240,105,190,105],"c":"force","w":2,"head":8},{"t":"text","p":[215,95],"s":"v","c":"force","size":11},{"t":"arrow","p":[175,130,125,130],"c":"muted","w":1.2,"head":6},{"t":"arrow","p":[175,150,125,150],"c":"muted","w":1.2,"head":6},{"t":"arrow","p":[175,170,125,170],"c":"muted","w":1.2,"head":6},{"t":"text","p":[130,250],"s":"campo che cresce","c":"ax","size":11},{"t":"line","p":[300,90,500,90],"c":"ax","w":2},{"t":"line","p":[300,210,500,210],"c":"ax","w":2},{"t":"line","p":[300,90,300,210],"c":"ax","w":2},{"t":"line","p":[440,82,440,218],"c":"force4","w":4},{"t":"arrow","p":[446,150,496,150],"c":"force","w":2,"head":8},{"t":"text","p":[470,140],"s":"v","c":"force","size":11},{"t":"line","p":[316,106,324,114],"c":"muted","w":1.2},{"t":"line","p":[316,114,324,106],"c":"muted","w":1.2},{"t":"line","p":[316,136,324,144],"c":"muted","w":1.2},{"t":"line","p":[316,144,324,136],"c":"muted","w":1.2},{"t":"line","p":[316,166,324,174],"c":"muted","w":1.2},{"t":"line","p":[316,174,324,166],"c":"muted","w":1.2},{"t":"line","p":[316,196,324,204],"c":"muted","w":1.2},{"t":"line","p":[316,204,324,196],"c":"muted","w":1.2},{"t":"line","p":[346,106,354,114],"c":"muted","w":1.2},{"t":"line","p":[346,114,354,106],"c":"muted","w":1.2},{"t":"line","p":[346,136,354,144],"c":"muted","w":1.2},{"t":"line","p":[346,144,354,136],"c":"muted","w":1.2},{"t":"line","p":[346,166,354,174],"c":"muted","w":1.2},{"t":"line","p":[346,174,354,166],"c":"muted","w":1.2},{"t":"line","p":[346,196,354,204],"c":"muted","w":1.2},{"t":"line","p":[346,204,354,196],"c":"muted","w":1.2},{"t":"line","p":[376,106,384,114],"c":"muted","w":1.2},{"t":"line","p":[376,114,384,106],"c":"muted","w":1.2},{"t":"line","p":[376,136,384,144],"c":"muted","w":1.2},{"t":"line","p":[376,144,384,136],"c":"muted","w":1.2},{"t":"line","p":[376,166,384,174],"c":"muted","w":1.2},{"t":"line","p":[376,174,384,166],"c":"muted","w":1.2},{"t":"line","p":[376,196,384,204],"c":"muted","w":1.2},{"t":"line","p":[376,204,384,196],"c":"muted","w":1.2},{"t":"line","p":[406,106,414,114],"c":"muted","w":1.2},{"t":"line","p":[406,114,414,106],"c":"muted","w":1.2},{"t":"line","p":[406,136,414,144],"c":"muted","w":1.2},{"t":"line","p":[406,144,414,136],"c":"muted","w":1.2},{"t":"line","p":[406,166,414,174],"c":"muted","w":1.2},{"t":"line","p":[406,174,414,166],"c":"muted","w":1.2},{"t":"line","p":[406,196,414,204],"c":"muted","w":1.2},{"t":"line","p":[406,204,414,196],"c":"muted","w":1.2},{"t":"text","p":[400,250],"s":"area che cresce","c":"ax","size":11},{"t":"poly","pts":[[660.0,150.0],[659.9,156.5],[659.6,162.9],[659.0,169.2],[658.3,175.2],[657.3,181.0],[656.2,186.4],[654.9,191.5],[653.4,196.1],[651.8,200.2],[650.0,203.7],[648.1,206.6],[646.2,209.0],[644.2,210.6],[642.1,211.7],[640.0,212.0],[637.9,211.7],[635.8,210.6],[633.8,209.0],[631.9,206.6],[630.0,203.7],[628.2,200.2],[626.6,196.1],[625.1,191.5],[623.8,186.4],[622.7,181.0],[621.7,175.2],[621.0,169.2],[620.4,162.9],[620.1,156.5],[620.0,150.0],[620.1,143.5],[620.4,137.1],[621.0,130.8],[621.7,124.8],[622.7,119.0],[623.8,113.6],[625.1,108.5],[626.6,103.9],[628.2,99.8],[630.0,96.3],[631.9,93.4],[633.8,91.0],[635.8,89.4],[637.9,88.3],[640.0,88.0],[642.1,88.3],[644.2,89.4],[646.2,91.0],[648.1,93.4],[650.0,96.3],[651.8,99.8],[653.4,103.9],[654.9,108.5],[656.2,113.6],[657.3,119.0],[658.3,124.8],[659.0,130.8],[659.6,137.1],[659.9,143.5],[660.0,150.0]],"c":"force2","w":2.2},{"t":"poly","pts":[[666.0,80]],"c":"ax","w":1.6},{"t":"poly","pts":[[611.8,79.3],[614.0,78.0],[617.0,76.9],[620.7,75.9],[625.0,75.1],[629.7,74.5],[634.8,74.1],[640.0,74.0],[645.2,74.1],[650.3,74.5],[655.0,75.1],[659.3,75.9],[663.0,76.9],[666.0,78.0],[668.2,79.3]],"c":"force","w":1.8},{"t":"arrow","p":[668.2,79.3,669.9,81.3],"c":"force","w":1.8,"head":7},{"t":"arrow","p":[570,110,710,110],"c":"muted","w":1.2,"head":6},{"t":"arrow","p":[570,150,710,150],"c":"muted","w":1.2,"head":6},{"t":"arrow","p":[570,190,710,190],"c":"muted","w":1.2,"head":6},{"t":"text","p":[640,250],"s":"spira che ruota","c":"ax","size":11}]}
---
Tre modi di cambiare il flusso magnetico attraverso una spira: aumentare il campo, per esempio avvicinando una calamita; cambiare l'area, facendo scorrere un lato mobile; ruotare la spira nel campo. In ogni caso la corrente indotta circola nel verso che si oppone alla variazione, secondo la legge di Lenz.
:::

## La sbarretta che scorre {#moto}

La sbarretta sui binari merita un'attenzione speciale. Se è lunga $\ell$ e si muove con velocità $v$ perpendicolarmente a un campo $B$, l'area del circuito cresce di $\ell v$ ogni secondo, e la forza elettromotrice vale

$$\mathcal E = B\ell v.$$

Matilde riconosce la forza di Lorentz studiata a scuola: le cariche della sbarretta si muovono con essa nel campo, e la forza $qvB$ le spinge lungo la sbarretta, da un'estremità all'altra. Le due descrizioni, il flusso che cresce e la forza sulle cariche in moto, danno lo stesso risultato. Duccio cita un esempio terrestre: un aereo con un'apertura alare di 60 metri, che vola a 250 metri al secondo dove la componente verticale del campo terrestre vale 40 microtesla, ha fra le estremità delle ali una forza elettromotrice di circa 0,6 volt. Su {{pianeta}}, che non ha un campo magnetico globale, un rover può correre quanto vuole senza indurre nulla nella sua carrozzeria.

## Senza muovere niente {#fermo}

Matilde vuole verificare che conti davvero il flusso e non il movimento. Duccio infila nel tubo di cartone, al posto della calamita, una seconda bobina più piccola, collegata a una pila attraverso un interruttore. Niente si muove. Quando Duccio chiude l'interruttore, la corrente nella bobina piccola sale, il suo campo cresce, il flusso attraverso la bobina grande cresce, e il diodo lampeggia. Finché l'interruttore resta chiuso e la corrente è costante, il diodo resta spento. All'apertura, il campo sparisce in un istante e il diodo lampeggia di nuovo, più forte, perché la corrente si spegne più in fretta di quanto si accenda. Duccio aggiunge che la cucina della colonia sfrutta lo stesso fenomeno: sotto la piastra a induzione una bobina percorsa da corrente alternata produce un campo che cambia decine di migliaia di volte al secondo, e quel campo induce correnti nel fondo metallico della pentola, che si scalda mentre la piastra di vetro resta fredda.

## La legge di Lenz {#lenz}

Resta il segno meno. Matilde collega alla bobina, al posto del diodo, un galvanometro con lo zero al centro. Spingendo dentro il polo nord della calamita l'ago devia a destra; estraendolo, a sinistra; spingendo dentro il polo sud, a sinistra. Il verso della corrente indotta, spiega Duccio, segue la **legge di Lenz**, formulata dal fisico Heinrich Lenz nel 1834: la corrente indotta circola in modo da opporsi alla variazione di flusso che la produce. Quando il polo nord della calamita si avvicina, il flusso verso l'interno della bobina cresce, e la corrente indotta produce un campo opposto, che trasforma la faccia vicina della bobina in un polo nord e respinge la calamita. Quando la calamita si allontana, la corrente si inverte e la faccia della bobina diventa un polo sud, che la trattiene.

## Perché proprio così {#energia}

Matilde chiede perché la natura abbia scelto questo verso. Duccio le propone di immaginare il contrario. Se la corrente indotta favorisse la variazione, la bobina attirerebbe la calamita che si avvicina; la calamita accelererebbe, la corrente crescerebbe, l'attrazione anche, e da una piccola spinta nascerebbero energia cinetica e calore senza limite. La legge di Lenz è la conservazione dell'energia vista dalla parte dell'induzione. Chi spinge la calamita sente una piccola resistenza e compie un lavoro; quel lavoro diventa l'energia elettrica che accende il diodo. Matilde prova con una calamita molto forte e una bobina chiusa su sé stessa, senza diodo: spingere la calamita dentro la bobina richiede uno sforzo percepibile.

## L'alternatore {#alternatore}

Prima di chiudere l'officina, Duccio porta Matilde davanti al gruppo elettrogeno di riserva della colonia, che entra in funzione se la centrale si ferma. Dentro, un elettromagnete gira davanti a bobine fisse, e il flusso attraverso ciascuna bobina oscilla. Per una spira di area $A$ che ruota con velocità angolare $\omega$ in un campo uniforme, il flusso vale $BA\cos\omega t$, e la forza elettromotrice

$$\mathcal E = NBA\omega\sin\omega t$$

oscilla con ampiezza $NBA\omega$. È il principio dell'**alternatore**, che con turbine mosse dal vapore, dall'acqua o dal vento produce quasi tutta l'energia elettrica della Terra. Il gruppo della colonia gira cinquanta volte al secondo e dà una tensione alternata a 50 hertz, la frequenza della rete del borgo. Più gira veloce, più alta è la tensione; più energia si preleva, più il motore che lo fa girare deve spingere, come la mano che spinge la calamita.

## Riassunto {#riassunto}

Il flusso magnetico $\Phi_B = BA\cos\theta$, in weber, conta le linee di campo che attraversano una superficie. Per la legge di Faraday una variazione del flusso induce in una bobina di $N$ spire la forza elettromotrice $-N\,d\Phi_B/dt$, proporzionale alla rapidità della variazione; un flusso costante, per quanto grande, lascia la forza elettromotrice nulla. Il flusso cambia se cambiano il campo, l'area o l'orientazione; una sbarretta in moto in un campo dà $B\ell v$, come prevede la forza di Lorentz. Per la legge di Lenz la corrente indotta si oppone alla variazione che la produce, come richiede la conservazione dell'energia. Una spira che ruota dà una forza elettromotrice sinusoidale di ampiezza $NBA\omega$: è l'alternatore.

## Domande di controllo {#controllo}

::: esercizio Il flusso inclinato [base]
Una spira di 0,050 m² sta in un campo di 0,20 T, con la perpendicolare inclinata di 60° sul campo. Quanto vale il flusso?
>>> soluzione
$\Phi_B = 0{,}20\times0{,}050\times\cos60° = 5{,}0\times10^{-3}$ Wb.
:::

::: esercizio La sbarretta sui binari [medio]
Una sbarretta lunga 0,15 m scorre a 2,0 m/s su binari, perpendicolarmente a un campo di 0,40 T. Quale forza elettromotrice compare? Con una resistenza totale di 0,30 Ω, quale corrente circola e quale forza frena la sbarretta?
>>> soluzione
$\mathcal E = B\ell v = 0{,}40\times0{,}15\times2{,}0 = 0{,}12$ V; $I = 0{,}12/0{,}30 = 0{,}40$ A; la forza frenante vale $I\ell B = 0{,}40\times0{,}15\times0{,}40 = 0{,}024$ N.
:::

::: esercizio L'alternatore [avanzato]
Una bobina di 200 spire, ciascuna di 0,010 m², ruota a 50 giri al secondo in un campo di 0,30 T. Quanto vale l'ampiezza della forza elettromotrice, e quanto il suo valore efficace?
>>> soluzione
$\omega = 2\pi\times50 \approx 314$ rad/s, e l'ampiezza vale $NBA\omega = 200\times0{,}30\times0{,}010\times314 \approx 188$ V; il valore efficace è l'ampiezza divisa per $\sqrt2$, circa 133 V.
:::
