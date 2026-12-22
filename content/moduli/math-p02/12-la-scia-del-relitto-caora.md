---
id: m12
titolo: La scia del relitto Caora
sottotitolo: Otto frammenti di un corriere precipitato, con le loro coordinate sul terreno, diventano una nuvola di punti allungata; la direzione principale calcolata dagli autovettori, la quota della dispersione che essa spiega, la proiezione dei frammenti lungo la traiettoria e l'errore che nasce quando una coordinata è scritta in un'unità diversa
tipo: dati
livello: applica
minuti: 35
luogo: sito:relitto
concetti: componenti principali; autovettori e autovalori; grandezze, unità e scale; minimi quadrati e proiezione ortogonale; norme e distanze
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafi «Direzioni che la trasformazione riconosce» e «Le stesse direzioni in una nuvola di misure», e problema AV-P02.06; le posizioni dei frammenti sono di fantasia
---
## Un corriere precipitato {#corriere}

Il Naufragium Caora è ciò che resta di un corriere precipitato trentatré anni fa mentre scendeva verso la colonia {{colonia}}. In un'aria così sottile soltanto i motori potevano rallentare la discesa, e quando si guastarono lo scafo colpì il suolo a grande velocità e si spezzò in due. Riportarlo in orbita richiederebbe di superare la velocità di fuga del pianeta, quasi dodici chilometri al secondo, e nessuno lo ha mai tentato. Attorno alle due metà dello scafo sono sparsi i frammenti, e Agenore Mancinelli, che deve tracciare una nuova pista per i rover della miniera, vuole sapere in quale direzione si allunga la zona dei detriti.

## I dati {#dati}

Lamberto Lucchesini ha misurato con un ricevitore di posizione otto frammenti grandi, e ne ha scritto le coordinate in metri verso est e verso nord, rispetto al loro punto medio:

| frammento | est (m) | nord (m) |
|---|---|---|
| 1 | −54 | −27 |
| 2 | −32 | −25 |
| 3 | −20 | −6 |
| 4 | −3 | −5 |
| 5 | 2 | 7 |
| 6 | 20 | 6 |
| 7 | 33 | 23 |
| 8 | 54 | 27 |

Fosca Benvenuti controlla prima di tutto le unità: entrambe le coordinate sono in metri, quindi confrontabili, e le somme di ciascuna colonna valgono zero, perché i dati sono già centrati.

## La direzione principale {#direzione}

Romilda Ferracuti propone di cercare la retta per l'origine che approssima meglio la nuvola di punti, rendendo minima la somma dei quadrati delle distanze perpendicolari dei frammenti dalla retta. Come nell'analisi delle meteoriti dell'avamposto, la somma delle distanze al quadrato dal centro è fissa, e per il teorema di Pitagora si divide fra la parte lungo la retta e quella perpendicolare: rendere minima la seconda equivale a rendere massima la prima.

Disposti i dati nelle righe di una matrice $X$, la classe calcola
$$X^{T}X=\begin{pmatrix}\sum e^2&\sum en\\\sum en&\sum n^2\end{pmatrix}=\begin{pmatrix}8758&4744\\4744&2758\end{pmatrix}.$$
La direzione cercata è l'autovettore di questa matrice con l'autovalore più grande. Per una matrice simmetrica di due righe gli autovalori sono $\tfrac{a+c}{2}\pm\sqrt{\left(\tfrac{a-c}{2}\right)^2+b^2}$, dove $a$ e $c$ sono gli elementi sulla diagonale e $b$ quello fuori: qui $5758\pm\sqrt{3000^2+4744^2}\approx5758\pm5613$, cioè circa 11 371 e 145. L'angolo $\theta$ della direzione principale, misurato da est verso nord, soddisfa $\tan2\theta=2b/(a-c)=9488/6000$, e vale circa 28,8°.

La zona dei detriti si allunga quindi lungo una retta inclinata di circa 29° verso nord rispetto all'est. La quota della dispersione spiegata da questa direzione è $11\,371/11\,516\approx98{,}7\%$: la nuvola è quasi un segmento. L'autovalore piccolo, 145, è la somma dei quadrati delle distanze perpendicolari, e dà una distanza tipica dalla retta di $\sqrt{145/8}\approx4{,}3$ m.

Fosca chiede che cosa dica il secondo autovettore, perpendicolare al primo. Lungo di esso la nuvola è stretta: le distanze dalla retta principale hanno un valore tipico di circa 4 m. Brunella osserva che la larghezza della scia è paragonabile a quella dello scafo del corriere, e che i frammenti si sono sparsi soprattutto nella direzione del moto, quasi senza allargarsi di lato. La nuvola ha quindi una forma che conferma l'interpretazione: un corpo che arriva radente al suolo lascia una scia lunga e stretta, mentre un corpo che cade quasi verticale disperde i frammenti in un'area più rotonda, e i due autovalori sarebbero più simili.

## Lungo la traiettoria {#proiezione}

Proiettando ogni frammento sulla direzione principale, cioè calcolando il prodotto scalare delle sue coordinate con il vettore unitario $(0{,}876;\,0{,}482)$, la classe ottiene la posizione di ciascun frammento lungo la scia: circa $-60$, $-40$, $-20$, $-5$, $5$, $20$, $40$ e $60$ m. I frammenti sono distribuiti su 120 m, in modo simmetrico rispetto al centro. Le distanze perpendicolari dalla retta restano tutte sotto i 7 m.

Agenore chiede da quale parte arrivasse il corriere. Romilda risponde che la direzione principale individua la retta e lascia indeterminato il verso: un vettore e il suo opposto individuano la stessa retta, e la nuvola è simmetrica rispetto al centro. Per il verso serve un'altra informazione. Lamberto la trova nel rapporto dell'inchiesta, che pone il primo contatto con il suolo all'estremo sud-ovest della scia, dove caddero i frammenti più leggeri. Il corriere arrivava da sud-ovest, lungo una rotta che puntava verso la colonia.

## L'errore delle unità {#unita}

Fosca racconta che un primo elenco dei frammenti, compilato anni fa, riportava la coordinata nord in decimetri, per un errore di impostazione dello strumento. Con quei numeri, dieci volte più grandi per la sola coordinata nord, la stessa analisi dà una direzione principale inclinata di circa 80° verso nord: quasi verso nord, invece che verso nord-est. La nuvola sembra allungata nella direzione in cui i numeri sono più grandi, anche se nel terreno non lo è.

Romilda ne trae la regola già incontrata più volte nel percorso. Le componenti principali dipendono dalle unità delle coordinate. Quando le coordinate sono della stessa natura, come due distanze, vanno espresse nella stessa unità; quando sono grandezze diverse, bisogna dichiarare una scala per ciascuna prima di cercare le direzioni.

## Che cosa resta {#bilancio}

Una nuvola di punti centrata si riassume con gli autovettori della matrice $X^{T}X$: quello con l'autovalore più grande è la direzione di massima dispersione, e il rapporto fra il suo autovalore e la somma degli autovalori dice quanta dispersione spiega. L'autovalore più piccolo misura la dispersione perpendicolare. La direzione principale individua una retta senza verso, e il verso richiede altre informazioni. Le coordinate vanno espresse in unità coerenti, perché la direzione principale cambia con le scale. Agenore traccia la nuova pista dei rover perpendicolare alla scia, dove attraversa la zona dei detriti nel tratto più corto.

## Domande di controllo {#controllo}

::: esercizio Una nuvola di quattro frammenti [medio]
I frammenti $(4;0)$, $(-4;0)$, $(0;1)$ e $(0;-1)$ sono centrati. Calcola $X^{T}X$, la direzione principale e la quota di dispersione che spiega.
>>> soluzione
$X^{T}X$ ha diagonale 32 e 2 e zeri fuori. La direzione principale è l'asse est, con autovalore 32: spiega $32/34\approx94\%$ della dispersione.
:::

::: esercizio La proiezione di un frammento [medio]
Proietta il frammento 7, $(33;23)$, sulla direzione $(0{,}876;0{,}482)$ e calcola la sua distanza dalla retta.
>>> soluzione
Proiezione: $33\cdot0{,}876+23\cdot0{,}482\approx28{,}9+11{,}1=40{,}0$ m. La distanza dal centro è $\sqrt{33^2+23^2}\approx40{,}2$ m, quindi la distanza dalla retta è $\sqrt{40{,}2^2-40{,}0^2}\approx4{,}2$ m.
:::

::: esercizio Lo stesso elenco in decimetri [medio]
Spiega perché moltiplicare per 10 la sola coordinata nord sposta la direzione principale verso nord, usando la formula di $\tan2\theta$.
>>> soluzione
Con la coordinata nord moltiplicata per 10, $b$ diventa 10 volte più grande e $c$ 100 volte: $a-c$ diventa negativo e grande, e $2\theta$ passa nel secondo quadrante, vicino a 160°. La direzione principale si avvicina all'asse nord perché la varianza apparente della coordinata nord domina le altre.
:::
