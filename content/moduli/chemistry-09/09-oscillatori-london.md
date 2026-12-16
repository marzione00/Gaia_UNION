---
id: m09
titolo: Due oscillatori e la sesta potenza
sottotitolo: Una dimostrazione, con due atomi modellati come molle cariche, del perché le forze di dispersione esistono anche fra atomi sferici, del perché decrescono con la sesta potenza della distanza e di come la formula di London prevede l'attrazione fra due atomi di argon
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:abbandonato
concetti: forze di dispersione e polarizzabilità; energia termica e confronto con RT; attrazioni fra dipoli permanenti; ordini di grandezza
fonti: F. London, Zur Theorie und Systematik der Molekularkräfte, Zeitschrift für Physik 63 (1930) 245-279; J. N. Israelachvili, Intermolecular and Surface Forces, 3ª edizione, Academic Press, 2011, capitolo 5; K. T. Tang, J. P. Toennies, The van der Waals potentials between all the rare gas atoms from He to Rn, Journal of Chemical Physics 118 (2003) 4976-4983; Libro della galassia, capitolo «Forze intermolecolari», riquadro «Una stima dell'energia di dispersione»
---
## Il riparo {#riparo}

Un vecchio avamposto, abbandonato da quando la colonia ha spostato le prese d'acqua più a sud, serve ancora da riparo durante i temporali. Mireia Puigdomènech e Selene vi aspettano che smetta di piovere, e Selene chiede una cosa che il libro dà per scontata: come possono attrarsi due atomi di argon, perfettamente sferici e privi di dipolo? Mireia prende il quaderno e costruisce una dimostrazione con il modello più semplice possibile.

## Il modello {#modello}

Ogni atomo è rappresentato da un nucleo fisso e da un elettrone legato a esso da una molla. Se l'elettrone si sposta di $x$ dal nucleo, l'atomo ha un momento di dipolo $p = ex$, e la molla lo richiama con una forza $-kx$. L'elettrone oscilla con una pulsazione $\omega_0 = \sqrt{k/m}$. In un campo elettrico $E$ l'elettrone si sposta di $x = eE/k$, e il dipolo indotto vale $p = (e^2/k)\,E$: la polarizzabilità del modello è $\alpha = e^2/k$. Conviene usare la polarizzabilità di volume, $\alpha' = \alpha/(4\pi\varepsilon_0)$, che si misura in metri cubi.

## Due atomi vicini {#coppia}

Mettiamo due di questi atomi a distanza $r$ lungo l'asse $x$, e lasciamo che i loro elettroni si muovano lungo lo stesso asse. Due dipoli allineati sullo stesso asse hanno un'energia di interazione $-2p_1p_2/(4\pi\varepsilon_0 r^3)$. L'energia potenziale totale del sistema vale quindi

$$V = \tfrac12 k x_1^2 + \tfrac12 k x_2^2 - \frac{2e^2}{4\pi\varepsilon_0 r^3}\, x_1 x_2 .$$

Il termine misto accoppia le due molle. Si disaccoppia con le coordinate $x_\pm = (x_1 \pm x_2)/\sqrt2$, i due modi normali: nel primo gli elettroni oscillano insieme, nel secondo in senso opposto. Le costanti delle due molle equivalenti diventano $k(1 \mp 2c)$, con $c = \alpha'/r^3$, e le pulsazioni

$$\omega_\pm = \omega_0\sqrt{1 \mp 2c} .$$

## L'energia di punto zero {#punto-zero}

Qui entra la meccanica quantistica. Un oscillatore, anche nel suo stato più basso, possiede un'energia di punto zero pari a $\tfrac12\hbar\omega$. L'energia minima dei due atomi vale quindi $\tfrac12\hbar(\omega_+ + \omega_-)$. Sviluppando le radici per $c$ piccolo, $\sqrt{1 \pm 2c} \simeq 1 \pm c - c^2/2$, i termini lineari si cancellano e resta

$$E_0 \simeq \hbar\omega_0\left(1 - \frac{c^2}{2}\right) = \hbar\omega_0 - \frac{\hbar\omega_0\,\alpha'^2}{2r^6} .$$

Il primo termine è l'energia dei due atomi lontani; il secondo è negativo, e cresce in valore assoluto quando gli atomi si avvicinano: è un'attrazione, che dipende dall'inverso della sesta potenza della distanza.

## Che cosa si è dimostrato {#significato}

Il risultato ha tre conseguenze. La prima: l'attrazione esiste anche se in media nessun atomo ha un dipolo, perché nasce dalle fluttuazioni di punto zero degli elettroni, che si correlano. Due oscillatori classici fermi non si attrarrebbero affatto; è la meccanica quantistica, con il suo moto che non si spegne mai, a creare l'attrazione. La seconda: l'energia è proporzionale al quadrato della polarizzabilità, e quindi atomi e molecole grandi, con nubi elettroniche deformabili, si attraggono molto di più. La terza: la dipendenza da $r^{-6}$ fa spegnere l'attrazione rapidissimamente, e raddoppiando la distanza l'energia si riduce di 64 volte.

## La formula di London {#london}

Nel 1930 Fritz London ripeté il calcolo in tre dimensioni, lasciando muovere gli elettroni in tutte le direzioni, e identificò $\hbar\omega_0$ con l'energia di ionizzazione $I$, la scala naturale dell'energia degli elettroni esterni. Per due atomi uguali ottenne

$$E \simeq -\frac34\,\frac{\alpha'^2\, I}{r^6} .$$

Il fattore $3/4$, invece dell'$1/2$ del modello a una dimensione, viene dalle tre direzioni di oscillazione e dalla diversa orientazione dei dipoli lungo gli assi.

## Il conto per l'argon {#argon}

Per l'argon la polarizzabilità di volume vale $1{,}641\cdot10^{-30}$ metri cubi e l'energia di ionizzazione 15,76 elettronvolt, cioè $2{,}525\cdot10^{-18}$ joule. Alla distanza di equilibrio della coppia di atomi, 376 picometri, la formula dà

$$E \simeq -\frac34\cdot\frac{(1{,}641\cdot10^{-30})^2 \times 2{,}525\cdot10^{-18}}{(3{,}76\cdot10^{-10})^6} \simeq -1{,}8\cdot10^{-21}\ \text{J} ,$$

cioè circa $-1{,}09$ kilojoule per mole. La profondità della buca misurata con la spettroscopia vale 1,19 kilojoule per mole: la stima, con una formula così semplice, sbaglia di meno del dieci per cento. Il valore è minore di $RT$ a temperatura ambiente, 2,5 kilojoule per mole, ed è per questo che l'argon è un gas fino a 87 kelvin.

## Dalla coppia al liquido {#liquido}

Selene chiede se l'energia di una coppia basti a spiegare l'argon liquido. Mireia fa un conto rapido. Nell'argon solido ogni atomo ha dodici vicini; ogni coppia di vicini è condivisa fra due atomi, e quindi ogni atomo conta per sei legami di coppia. Con 1,19 kilojoule per mole a coppia, l'energia di coesione sarebbe circa 7 kilojoule per mole. L'entalpia di vaporizzazione dell'argon liquido vale 6,4 kilojoule per mole, e quella di sublimazione del solido circa 7,7: il liquido ha un po' meno vicini e un po' più disordine del solido. Il conto torna entro una decina di punti percentuali, e mostra che la proprietà di un liquido nasce, in buona parte, dalla somma delle attrazioni fra coppie di atomi.

## Perché la stessa formula per tutto {#universale}

Selene osserva che nella formula compaiono soltanto la polarizzabilità, l'energia di ionizzazione e la distanza, nessuna proprietà specifica dell'argon. Mireia conferma che è il suo pregio. La stessa formula, con i valori adatti, stima l'attrazione fra due molecole di metano, fra due di iodio o fra un atomo di argon e uno di cripto, e spiega in un colpo solo perché le temperature di ebollizione dei gas nobili e degli alogeni crescono scendendo nella tavola periodica: la polarizzabilità, che compare al quadrato, cresce molto più in fretta di quanto diminuisca l'energia di ionizzazione.

## I limiti del calcolo {#limiti}

Mireia elenca a Selene ciò che la dimostrazione trascura. La formula vale a distanze grandi rispetto alle dimensioni degli atomi; a distanze piccole le nubi si sovrappongono, e la repulsione dovuta al principio di Pauli prevale. Il modello a molle ha una sola frequenza, mentre un atomo vero ne ha molte. Infine, a distanze molto grandi, di decine di nanometri, il tempo che il campo impiega per propagarsi da un atomo all'altro diventa paragonabile al periodo delle fluttuazioni, e l'attrazione si indebolisce più in fretta, con la settima potenza della distanza.

## Domande {#esercizi}

::: esercizio Il cripto [avanzato]
Il cripto ha una polarizzabilità di volume di $2{,}48\cdot10^{-30}$ metri cubi e un'energia di ionizzazione di 14,0 elettronvolt. Di quanto è più intensa la sua attrazione rispetto a quella dell'argon, alla stessa distanza?
>>> soluzione
Il rapporto vale $(2{,}48/1{,}641)^2 \times 14{,}0/15{,}76 \approx 2{,}28 \times 0{,}89 \approx 2{,}0$: circa il doppio, in accordo con la temperatura di ebollizione più alta, 120 kelvin contro 87.
:::

::: esercizio Il modello a una dimensione [avanzato]
Calcola l'energia di attrazione fra due atomi di argon con il modello a una dimensione, $-\hbar\omega_0\alpha'^2/(2r^6)$, e confrontala con il risultato di London.
>>> soluzione
È due terzi del risultato di London, perché il fattore è $1/2$ invece di $3/4$: circa $-0{,}72$ kilojoule per mole.
:::
