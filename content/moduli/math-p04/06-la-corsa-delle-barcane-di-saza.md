---
id: m06
titolo: La corsa delle Barcane di Saza
sottotitolo: Stime sulla migrazione delle dune a mezzaluna; una velocità inversamente proporzionale all'altezza, la derivata che misura quanto la velocità dipende da un errore sull'altezza, lo spostamento di una duna che si abbassa calcolato come integrale e confrontato con una stima rapida, e il tempo in cui una duna piccola raggiunge una grande
tipo: stima
livello: applica
minuti: 40
luogo: raro:barcane
concetti: derivata come approssimazione lineare; somme di Riemann e integrale; teorema fondamentale del calcolo; derivata seconda e convessità
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafi «La derivata come parte lineare della variazione», «Rettangoli, sezioni e integrale di Riemann» e «Il teorema fondamentale e le primitive»; relazione fra velocità di migrazione delle barcane, flusso di sabbia alla cresta e altezza della duna; il valore del flusso è un'ipotesi di lavoro
---
## Sei mezzelune nel vento {#dune}

Le Barcane di Saza sono sei dune a mezzaluna, alte da meno di tre a più di sei metri, con le corna rivolte a ovest: il vento dominante soffia da est. Dune di questo tipo si formano dove il vento soffia quasi sempre dalla stessa direzione e la sabbia è poca. Il fianco esposto al vento sale dolcemente, quello opposto è ripido, vicino all'angolo di riposo della sabbia, circa 33 gradi, oltre il quale la sabbia frana. Le dune avanzano: il vento sposta la sabbia su per il fianco dolce, e la sabbia ricade oltre la cresta sul fianco ripido.

Olimpia Sbaraglia ha seguito le dune per qualche anno con le immagini dell'avamposto e porta i dati alla classe di Gilberta Mazzocchi. La duna più bassa, alta 2,8 m, corre circa 2,3 volte più in fretta della più alta, alta 6,5 m. Ninfa Bellagamba chiede perché le dune piccole siano più veloci.

## Una velocità inversa all'altezza {#velocita}

Olimpia spiega il motivo. La quantità di sabbia che il vento trasporta oltre la cresta, per ogni metro di larghezza, è simile per tutte le dune, perché dipende soprattutto dal vento. Per avanzare di un metro, però, una duna alta deve spostare più sabbia di una bassa, in proporzione alla sua altezza. Se $Q$ è il volume di sabbia che passa la cresta in un anno per ogni metro di larghezza e $H$ l'altezza, la velocità della duna è circa
$$v=\frac{Q}{H}.$$
Il rapporto fra le altezze delle dune estreme, $6{,}5/2{,}8\approx2{,}32$, coincide con il rapporto fra le velocità osservato. Olimpia stima $Q$ in circa 60 m² all'anno, un valore che prende come ipotesi di lavoro. Con questo valore la duna più bassa avanza di circa 21 m all'anno, la più alta di circa 9 m.

Gilberta fa notare che la formula ha senso soltanto entro un certo intervallo di altezze. Ninfa chiede che cosa succeda quando l'altezza diventa molto piccola: la velocità crescerebbe senza limite. Olimpia risponde che una duna troppo bassa smette di essere una barcana, perché sotto una certa altezza il fianco ripido non si forma e la sabbia si disperde. La formula descrive dune vere, e il suo comportamento per $H$ vicino a zero va escluso dal modello.

## Quanto pesa un errore sull'altezza {#sensibilita}

Le altezze delle dune sono misurate dalle immagini, con un errore di circa 10 cm. Quanto sbaglia allora la velocità? Gilberta usa la derivata come approssimazione lineare: una piccola variazione $\Delta H$ dell'altezza produce una variazione della velocità di circa $v'(H)\,\Delta H$, con $v'(H)=-Q/H^2$. Per la duna di 2,8 m un errore di 10 cm sull'altezza cambia la velocità di circa $60\cdot0{,}1/2{,}8^2\approx0{,}77$ m all'anno; per la duna di 6,5 m soltanto di circa 0,14 m all'anno. La velocità delle dune piccole è molto più sensibile agli errori di misura.

Ninfa osserva che, in termini relativi, le due dune sono simili: 10 cm sono il 3,6% di 2,8 m e l'1,5% di 6,5 m, e la velocità cambia della stessa percentuale dell'altezza, con il segno opposto. Gilberta conferma: per una legge del tipo $v=Q/H$ la variazione relativa della velocità è l'opposto della variazione relativa dell'altezza. E un errore del 30% su $Q$, l'ipotesi più incerta, sposta tutte le velocità del 30%, lasciando invariati i loro rapporti. Per questo il rapporto 2,3 fra le velocità è un dato più solido delle velocità stesse.

## Una duna che si abbassa {#integrale}

Olimpia ha notato che una delle dune centrali perde sabbia: in vent'anni la sua altezza dovrebbe scendere da 4 m a 2 m, in modo circa uniforme. Di quanto avanzerà? Ninfa propone una stima rapida: l'altezza media è 3 m, la velocità media sarebbe allora $60/3=20$ m all'anno, e in vent'anni la duna avanzerebbe di 400 m.

Gilberta propone il calcolo esatto nel modello. L'altezza è $H(t)=4-0{,}1\,t$, con $t$ in anni, e lo spostamento è l'integrale della velocità:
$$s=\int_0^{20}\frac{60}{4-0{,}1\,t}\,dt=\Bigl[-600\,\ln(4-0{,}1\,t)\Bigr]_0^{20}=600\,\ln2\approx416\ \text{m}.$$
La stima rapida sbaglia di circa il 4%, e sbaglia per difetto. Gilberta spiega il perché con la convessità: la funzione $1/H$ ha derivata seconda positiva, il suo grafico è curvato verso l'alto, e la media dei valori di $1/H$ supera il valore di $1/H$ nella media. Le fasi in cui la duna è bassa e veloce pesano più di quanto la stima rapida riconosca. Per una stima d'ordine di grandezza la strada rapida basta; per prevedere quando la duna raggiungerà la strada dei rover, serve l'integrale.

## Una duna che ne raggiunge un'altra {#sorpasso}

La duna più bassa si trova 200 m a est della più alta, sulla stessa linea di vento. Ninfa chiede quando la raggiungerà. Se le altezze restassero costanti, la velocità relativa sarebbe circa $21{,}4-9{,}2=12{,}2$ m all'anno, e la distanza si annullerebbe in circa 16 anni. Olimpia racconta che quando una barcana piccola raggiunge una grande, le due si scambiano sabbia e la piccola sembra attraversare la grande, ricomparendo dall'altra parte: un comportamento che la formula della velocità non descrive. La stima dice quando cominceranno a interagire, e lascia ad altri modelli ciò che accadrà dopo.

Olimpia aggiunge un'osservazione sul fianco ripido delle dune. La sabbia che il vento porta oltre la cresta si accumula sul lato sottovento finché la pendenza raggiunge l'angolo di riposo, circa 33 gradi; a quel punto frana, e la pendenza torna appena sotto la soglia. Il fianco ripido cresce così per piccole frane successive, e la duna avanza a scatti, ciascuno minuscolo. Ninfa nota che la velocità della duna, calcolata come derivata della posizione, è una media su molte frane: su scale di giorni la posizione cresce a gradini, su scale di anni la si può trattare come una funzione derivabile. La scelta della scala decide se un modello continuo è adatto.

## Che cosa resta {#bilancio}

La velocità di una barcana è circa il flusso di sabbia alla cresta diviso l'altezza, e questo spiega perché le dune piccole corrono più in fretta. La derivata della velocità rispetto all'altezza misura quanto un errore di misura si propaghi, e mostra che le dune piccole sono le più sensibili. Lo spostamento di una duna che cambia altezza è l'integrale della velocità; una stima con l'altezza media sbaglia per difetto, perché $1/H$ è convessa. Ogni modello ha un intervallo di validità, e i suoi comportamenti estremi vanno confrontati con il fenomeno.

## Domande di controllo {#controllo}

::: esercizio Una duna di 5 m [base]
Con $Q=60$ m² all'anno, quanto avanza in un anno una duna alta 5 m? Quanto cambia la velocità se l'altezza è sbagliata di 20 cm?
>>> soluzione
$60/5=12$ m all'anno. La derivata è $-60/25=-2{,}4$ m all'anno per metro, e 20 cm cambiano la velocità di circa $0{,}48$ m all'anno, il 4%.
:::

::: esercizio Il rapporto delle velocità [base]
Due dune alte 3 m e 4,5 m: quale corre di più, e di quante volte?
>>> soluzione
La più bassa, $4{,}5/3=1{,}5$ volte più in fretta, qualunque sia il valore di $Q$.
:::

::: esercizio Una duna che cresce [medio]
Una duna cresce da 3 m a 5 m in vent'anni, in modo uniforme. Calcola lo spostamento con $Q=60$ m² all'anno e confrontalo con la stima che usa l'altezza media.
>>> soluzione
$H=3+0{,}1\,t$, e $s=\int_0^{20}\frac{60}{3+0{,}1t}dt=600\ln\frac53\approx306$ m. Con l'altezza media di 4 m: $20\cdot15=300$ m, ancora per difetto.
:::

::: esercizio La sensibilità relativa [medio]
Mostra che per $v=Q/H$ la variazione relativa della velocità, $\Delta v/v$, è circa l'opposto di $\Delta H/H$.
>>> soluzione
Con l'approssimazione lineare $\Delta v\approx v'(H)\Delta H=-\frac{Q}{H^2}\Delta H$. Dividendo per $v=Q/H$ si ottiene $\frac{\Delta v}{v}\approx-\frac{\Delta H}{H}$.
:::
