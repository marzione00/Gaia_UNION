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
