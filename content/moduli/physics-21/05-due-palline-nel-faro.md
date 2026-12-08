---
id: m05
titolo: Due palline nel faro
sottotitolo: Esperimento nella stanza della lanterna di un faro in rovina, dove due palline leggere appese a fili di seta si respingono dopo essere state caricate, per verificare che la forza di Coulomb è proporzionale al prodotto delle cariche, stimare la carica delle palline e discutere le fonti d'errore di una misura elettrostatica fatta a mano
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:faro
concetti: legge di Coulomb; conduttori e isolanti; carica elettrica e sua conservazione; elettrizzazione per strofinio e per induzione
fonti: Libro della galassia, capitolo «Cariche e campo elettrico», paragrafo «Carica elettrica, forza e campo»
c-F: 1e-4*g*0.040/(2*0.50)*1e5
c-q: 0.040*sqrt(1e-4*g*0.040/(2*0.50)/8.99e9)*1e9
c-d2: 4.0*0.5^(1/3)
c-d3: 4.0*0.25^(1/3)
c-w: 1e-4*g*1e3
c-fr: 0.040/(2*0.50)*100
---
## La stanza della lanterna {#stanza}

Il Pharus Orato è una torre di pietra sulla punta del fiordo, costruita dalla prima spedizione per guidare le barche fra gli scogli e abbandonata quando la colonia installò i radiofari. In cima, la stanza della lanterna ha perso la grande lente, ma ha ancora le finestre chiuse e un pavimento piano: è uno dei pochi luoghi riparati dal vento fra {{colonia}} e il mare aperto. Nicola Barbieri vi sale con Akosua Boateng per un esperimento che richiede aria immobile.

Il materiale è semplice. Due palline di polistirolo, del diametro di un centimetro e della massa di un decimo di grammo ciascuna, sono rivestite di una vernice conduttrice e appese allo stesso gancio con due fili di seta lunghi mezzo metro. Un righello fissato dietro le palline e una macchina fotografica permettono di misurare la loro distanza. Una bacchetta di plastica, strofinata con un panno di lana, serve a caricarle.

## Il principio {#principio}

Nicola tocca le due palline con la bacchetta carica. Le palline, uguali e conduttrici, si dividono la carica in parti uguali, e si respingono: i fili si aprono a V, e le palline si fermano a una certa distanza $d$ l'una dall'altra.

In equilibrio, su ogni pallina agiscono tre forze: il peso $mg$ verso il basso, la tensione del filo lungo il filo e la forza di Coulomb $F$ in orizzontale. Se il filo forma con la verticale un angolo $\theta$, l'equilibrio dà $\tan\theta = F/(mg)$. Per angoli piccoli, la tangente è circa uguale a $(d/2)/L$, dove $L$ è la lunghezza del filo, e quindi

$$F \approx mg\,\frac{d}{2L}.$$

La forza si ricava dalla distanza, misurando una lunghezza invece di una forza minuscola.

## La prima misura {#misura}

Con le palline cariche, la foto mostra una distanza di 4,0 centimetri. La forza di repulsione vale allora

$$F \approx 10^{-4} \times {{g|2}} \times \frac{0{,}040}{2 \times 0{,}50} \approx {{F|1}} \times 10^{-5}\ \text{N},$$

circa il {{fr|0}} per cento del peso di una pallina, che è di circa {{w|1}} × 10⁻³ N. Se le palline hanno la stessa carica $q$ e si possono trattare come puntiformi, la legge di Coulomb dà $F = kq^2/d^2$, e la carica di ciascuna vale

$$q = d\,\sqrt{\frac{F}{k}} \approx {{q|1}}\ \text{nC}.$$

Pochi nanocoulomb: una carica che una bacchetta strofinata cede senza fatica.

## Dimezzare la carica {#dimezzare}

Il cuore dell'esperimento è cambiare la carica in modo controllato. Nicola prende una terza pallina, identica alle prime, neutra, appesa a un bastoncino isolante, e la fa toccare a una delle due palline cariche. Le due palline uguali si dividono la carica: quella appesa al filo resta con metà della carica di prima. La conservazione della carica permette così di dimezzare una carica senza misurarla.

Ora il prodotto delle due cariche è la metà di prima. Combinando la legge di Coulomb con l'equilibrio per angoli piccoli, $kq_1q_2/d^2 = mg\,d/(2L)$, si ottiene che il cubo della distanza è proporzionale al prodotto delle cariche:

$$d^3 = \frac{2kL}{mg}\,q_1q_2.$$

Se il prodotto si dimezza, la distanza deve diventare $4{,}0 \times (1/2)^{1/3} \approx {{d2|1}}$ centimetri. La foto mostra 3,2 centimetri. Nicola ripete l'operazione con l'altra pallina, dimezzando anche la sua carica: il prodotto diventa un quarto di quello iniziale, e la distanza prevista è $4{,}0 \times (1/4)^{1/3} \approx {{d3|1}}$ centimetri. La foto mostra 2,5 centimetri.

Le tre misure stanno sulla curva prevista. Riportando su un grafico il logaritmo della distanza in funzione del logaritmo del prodotto delle cariche, i punti si allineano su una retta di pendenza vicina a un terzo: la conferma che la forza è proporzionale al prodotto delle cariche e, insieme, all'inverso del quadrato della distanza.

## Le fonti d'errore {#errori}

Akosua chiede a Nicola di elencare ciò che può falsare la misura.

La prima fonte è la dispersione della carica. Le palline perdono lentamente carica verso l'aria e lungo i fili. Nell'aria secca del pianeta la perdita è lenta, molto più che in un laboratorio terrestre umido, ma in mezz'ora si nota; per questo le tre foto vanno scattate in pochi minuti.

La seconda è la forma delle palline. La legge di Coulomb vale per cariche puntiformi, o per sfere con la carica distribuita in modo uniforme. Quando due sfere conduttrici sono vicine, le cariche di ciascuna si spostano per induzione verso il lato più lontano dall'altra, e la forza risulta un po' più debole di quella prevista. A distanze di qualche centimetro, con palline di un centimetro, l'effetto è di qualche per cento.

La terza è l'approssimazione degli angoli piccoli. Con fili di mezzo metro e distanze di quattro centimetri, l'angolo è di poco più di due gradi, e la tangente differisce dal rapporto $(d/2)/L$ di meno di un millesimo: un errore trascurabile.

La quarta sono le correnti d'aria e le cariche vaganti: un respiro troppo vicino fa oscillare le palline, e una mano carica che si avvicina le attira per induzione. Per questo Nicola lavora con un guanto collegato a terra e trattiene il fiato mentre scatta.

## Che cosa dice la pendenza {#pendenza}

Nicola si chiede che cosa avrebbe visto se la forza fosse calata con un'altra potenza della distanza, per esempio con il cubo. Akosua gli fa rifare il conto. Con una forza proporzionale a $q_1q_2/d^n$ e l'equilibrio per angoli piccoli, la distanza d'equilibrio soddisfa $d^{n+1} \propto q_1q_2$. Per $n = 2$ il cubo della distanza è proporzionale al prodotto delle cariche, e la pendenza del grafico logaritmico vale un terzo; per $n = 3$ varrebbe un quarto.

Con le tre misure di Nicola, la pendenza è vicina a un terzo, e un quarto è escluso: dimezzando il prodotto delle cariche, con $n = 3$ la distanza sarebbe scesa a $4{,}0 \times 2^{-1/4} \approx 3{,}4$ centimetri invece di 3,2. La differenza è di due millimetri, abbastanza grande da vedersi nelle foto. L'esperimento distingue quindi fra esponenti diversi, ma con una precisione modesta: con misure di distanza al millimetro, un esponente di 2 e uno di 2,05 risulterebbero indistinguibili. Le verifiche precise richiedono metodi diversi, come mostra un altro modulo.

## Una misura storica {#storia}

Coulomb, nel 1785, usò una bilancia di torsione: un'asta sospesa a un filo sottile, con una pallina carica a un'estremità, che ruotava quando le si avvicinava un'altra pallina carica, torcendo il filo. L'angolo di torsione misurava la forza. Fra i suoi metodi c'era proprio quello di dimezzare le cariche facendo toccare le palline con altre identiche. L'esperimento di Nicola è una versione semplificata del suo, con la gravità al posto della torsione.

## Riassunto {#riassunto}

Due palline conduttrici leggere, appese a fili e caricate con la stessa carica, si respingono e si fermano a una distanza che dipende dalla forza di Coulomb: per angoli piccoli $F \approx mg\,d/(2L)$. Dalla distanza si stima la carica, qualche nanocoulomb. Dimezzando una carica per contatto con una pallina identica neutra, senza misurarla, si verifica che il cubo della distanza è proporzionale al prodotto delle cariche, come prevede la legge di Coulomb. Le fonti d'errore principali sono la dispersione della carica, la ridistribuzione delle cariche per induzione fra le palline vicine, le correnti d'aria e le cariche vaganti.

## Domande di controllo {#controllo}

::: esercizio Il filo più lungo [base]
Se i fili fossero lunghi un metro invece che mezzo, con le stesse cariche, come cambierebbe la distanza fra le palline?
>>> soluzione
$d^3$ è proporzionale a $L$: raddoppiando $L$, $d$ cresce di un fattore $2^{1/3} \approx 1{,}26$.
:::

::: esercizio La pallina più pesante [medio]
Con palline di massa doppia e le stesse cariche, quale distanza ci si aspetterebbe al posto di 4,0 cm?
>>> soluzione
$d^3$ è inversamente proporzionale a $m$: $d = 4{,}0 \times (1/2)^{1/3} \approx 3{,}2$ cm.
:::

::: esercizio La conservazione al lavoro [medio]
Perché toccare una pallina carica con una identica neutra ne dimezza esattamente la carica? Che cosa succederebbe con una pallina neutra più grande?
>>> soluzione
Due conduttori identici a contatto si dividono la carica in parti uguali per simmetria, e la carica totale si conserva. Con una pallina più grande la divisione sarebbe disuguale: la pallina grande prenderebbe più carica.
:::
