---
id: m07
titolo: Dal campo all'energia
sottotitolo: La dimostrazione, passo per passo, dell'energia potenziale gravitazionale a partire dalla legge di Newton, con il recupero della formula mgh, la velocità di fuga e la formula delle maree come conseguenze, verificata con un sasso lasciato cadere dall'arco di roccia
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:arco
concetti: energia potenziale gravitazionale; potenziale gravitazionale; velocità di fuga; maree; campo gravitazionale; variazione del campo con la quota
fonti: Libro della galassia, capitolo «Gravitazione», paragrafi «Potenziale ed energia gravitazionale» e «Maree, gradienti gravitazionali e limite di Roche»; D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), capitolo sull'energia
c-er: 30/(R*1000)*1e6
c-vs: sqrt(2*g*30)
c-e5: 500/R*100
c-w1: g*1e6/1e6
c-dn: 1+1000/R
c-w2: g*1e6/(1+1000/R)/1e6
c-gq: (R/(R+1000))^2
---
## Il sasso dall'arco {#arco}

Sull'isola orientale, a est di {{colonia}}, il mare ha scavato in una scogliera un arco di roccia alto una trentina di metri. Bao Tran ci porta Mateus Ribeiro per una dimostrazione con carta e matita, seduti sulla sommità dell'arco. Mateus lascia cadere un sasso nell'acqua e chiede se la velocità con cui arriva, calcolata con $mgh$, sia esatta. Bao risponde che non lo è del tutto, e che il modo migliore per capire quanto sbaglia è ricavare l'energia potenziale gravitazionale dalla legge di Newton e vedere come $mgh$ ne esca come approssimazione.

## L'enunciato {#enunciato}

Per un corpo di massa $m$ attratto da un pianeta sferico di massa $M$, il lavoro compiuto dalla gravità quando il corpo passa dalla distanza $r_i$ alla distanza $r_f$ dal centro vale

$$ W = G M m \left( \frac{1}{r_f} - \frac{1}{r_i} \right) , $$

e non dipende dal percorso. La gravità è quindi una forza conservativa, con energia potenziale $U(r) = -GMm/r$, nulla all'infinito.

## La dimostrazione {#dimostrazione}

**Ipotesi.** Il pianeta è sferico, e attrae come un punto di massa $M$ nel centro; il corpo si trova sempre all'esterno del pianeta; le altre forze sono assenti o non contano per il lavoro della gravità.

**Un percorso radiale.** Si consideri prima un percorso lungo un raggio. Si divide il tratto da $r_i$ a $r_f$ in tanti pezzi piccoli, di lunghezza $\mathrm d r$. Su ciascun pezzo la forza vale circa $GMm/r^2$, diretta verso il centro; il lavoro sul pezzo, per un corpo che si allontana, è $-GMm\,\mathrm dr/r^2$. Sommando tutti i pezzi, cioè integrando,

$$ W = -\int_{r_i}^{r_f} \frac{G M m}{r^2}\, \mathrm dr = G M m \left[ \frac{1}{r} \right]_{r_i}^{r_f} = G M m \left( \frac{1}{r_f} - \frac{1}{r_i} \right) . $$

Per un corpo che si allontana, $r_f > r_i$, il lavoro è negativo: la gravità frena il corpo.

**Un percorso qualsiasi.** Ogni percorso si può scomporre in tratti piccolissimi, ciascuno formato da un pezzo radiale e da un pezzo lungo un arco di circonferenza centrato nel pianeta. Lungo gli archi la forza, diretta verso il centro, è perpendicolare allo spostamento, e il lavoro è nullo. Restano i pezzi radiali, che insieme percorrono la differenza fra $r_i$ e $r_f$, comunque siano disposti. Il lavoro è lo stesso del percorso radiale: dipende soltanto dalle distanze iniziale e finale.

**L'energia potenziale.** Poiché il lavoro dipende soltanto dagli estremi, si può definire un'energia potenziale con $W = U(r_i) - U(r_f)$. La scelta $U(r) = -GMm/r$ soddisfa la relazione e si annulla all'infinito.

## Prima conseguenza: mgh {#mgh}

Per un corpo che sale dalla superficie, $r_i = R$, fino alla quota $h$, $r_f = R + h$, la variazione dell'energia potenziale vale

$$ \Delta U = G M m \left( \frac{1}{R} - \frac{1}{R + h} \right) = \frac{G M m}{R^2} \cdot \frac{h}{1 + h/R} = \frac{m g h}{1 + h/R} . $$

Se $h$ è piccola rispetto a $R$, il denominatore vale quasi uno, e si ritrova $mgh$. L'errore relativo vale circa $h/R$. Per il sasso dell'arco, trenta metri, è di circa {{er|1}} parti per milione: la velocità d'arrivo, circa {{vs|2}} m/s trascurando l'aria, è esatta per qualsiasi scopo pratico. Per un razzo che sale a cento chilometri l'errore è già del due per cento, e per un satellite diventa grande.

## Una verifica numerica {#verifica}

Mateus vuole vedere la differenza fra le due formule con un caso in cui conta. Prende un razzo che sale dalla superficie fino a mille chilometri di quota. Con $mgh$, il lavoro contro la gravità per ogni chilogrammo sarebbe $g \times 10^6$ m, circa {{w1|1}} milioni di joule. Con la formula esatta, il denominatore $1 + h/R$ vale circa {{dn|3}}, e il lavoro risulta di circa {{w2|1}} milioni di joule, un sesto in meno. La differenza viene dal campo, che a mille chilometri di quota è già sceso a circa due terzi del valore della superficie: la formula $mgh$, che usa sempre il campo del suolo, sopravvaluta la fatica della salita. Per un satellite in un'orbita alta, o per una sonda diretta verso la luna, usare $mgh$ porterebbe a sprecare propellente o, peggio, a sbagliare la traiettoria.

## Seconda conseguenza: la fuga {#fuga}

Un corpo lanciato dalla superficie con velocità $v$ arriva all'infinito se la sua energia meccanica totale, $\tfrac12 m v^2 - GMm/R$, è positiva o nulla. Il valore limite, con energia totale nulla, dà la velocità di fuga $v_\text{f} = \sqrt{2GM/R}$, circa {{vesc|2}} km/s per il pianeta. La dimostrazione mostra anche perché la direzione del lancio è indifferente: il lavoro della gravità dipende soltanto dalle distanze, e un corpo lanciato di lato o verso l'alto, con la stessa velocità, ha la stessa energia.

## Terza conseguenza: le maree {#maree}

Il campo di una massa $M$ a distanza $r$ vale $GM/r^2$. Due punti a distanze $r$ e $r + L$ sentono campi diversi, e la differenza, per $L$ piccola rispetto a $r$, si calcola con la derivata del campo rispetto alla distanza:

$$ \Delta g \approx \left| \frac{\mathrm d}{\mathrm dr} \frac{GM}{r^2} \right| L = \frac{2 G M}{r^3}\, L . $$

È la formula delle maree. La derivata trasforma l'inverso del quadrato in un inverso del cubo, e spiega perché la marea di un corpo lontano diminuisce più in fretta della sua attrazione.

## Il pozzo visto dall'alto {#pozzo}

Bao disegna sul taccuino di Mateus il grafico dell'energia potenziale di un chilogrammo in funzione della distanza dal centro del pianeta. Fuori dal pianeta la curva sale da $-gR$ alla superficie verso lo zero dell'infinito, ripida vicino alla superficie e sempre più piatta lontano. Una retta orizzontale tracciata alla quota dell'energia totale di un corpo dice tutto del suo moto: dove la retta sta sopra la curva, la differenza è l'energia cinetica; dove la incontra, il corpo si ferma e torna indietro. Un sasso lanciato a 20 m/s ha un'energia di poco sopra il fondo del pozzo, e la sua retta incontra la curva a meno di trenta metri dal suolo; un razzo a 8 km/s ha un'energia quasi nulla, e la sua retta incontra la curva lontanissimo; un razzo più veloce della fuga ha un'energia positiva, e la sua retta resta sempre sopra la curva. Mateus nota che lo stesso grafico descrive i sassi e le sonde interplanetarie, e che la formula $mgh$ corrisponde soltanto al tratto della curva più vicino al fondo, dove si confonde con una retta.

## Limiti di validità {#limiti}

La dimostrazione vale fuori dal pianeta e per un pianeta sferico. Dentro il pianeta il campo non segue più l'inverso del quadrato, e l'energia potenziale ha un'altra forma; per un pianeta schiacciato o irregolare il campo esterno differisce un poco da quello di un punto. Vale inoltre nella fisica di Newton: per campi molto intensi, vicino a stelle compatte o buchi neri, la relatività generale cambia il quadro.

## Domande di controllo {#controllo}

::: esercizio L'errore di mgh [base]
Di quanto sbaglia la formula $mgh$, in percentuale, per una salita di 500 km sopra la superficie del pianeta?
>>> soluzione
Circa $h/R$, cioè circa {{e5|0}} per cento, sovrastimando il lavoro.
:::

::: esercizio Il percorso a scala [medio]
Un corpo sale radialmente da $R$ a $2R$, poi si sposta lungo un arco di circonferenza a distanza $2R$, poi scende radialmente a $1{,}5R$. Quanto lavoro ha compiuto la gravità in tutto?
>>> soluzione
Dipende soltanto dagli estremi: $W = GMm\,(1/1{,}5R - 1/R) = -GMm/(3R)$. L'arco non contribuisce.
:::

::: esercizio La fuga in orizzontale [medio]
Un corpo lanciato orizzontalmente dalla cima di una montagna alta 1200 m con la velocità di fuga calcolata alla superficie sfuggirebbe al pianeta? Perché?
>>> soluzione
Sì, con un piccolo margine: dalla cima basta un poco meno della velocità di fuga della superficie, perché il corpo parte già più in alto nel pozzo di potenziale. La direzione del lancio è indifferente per l'energia, purché la traiettoria non incontri il suolo.
:::
