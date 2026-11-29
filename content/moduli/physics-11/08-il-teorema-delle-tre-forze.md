---
id: m08
titolo: Il teorema delle tre forze
sottotitolo: La dimostrazione che tre forze in equilibrio su un corpo rigido passano per uno stesso punto, con il caso delle due forze e quello della coppia, applicata a una lastra di roccia appoggiata al pilone dell'arco naturale
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: condizioni di equilibrio del corpo rigido; scelta del polo; momento di una forza; coppia di forze; reazioni vincolari; attrito nell'equilibrio; braccio e retta d'azione
fonti: Libro della galassia, capitolo «Momenti, leve ed equilibrio», paragrafo «Le condizioni di equilibrio del corpo rigido»; J. L. Meriam, L. G. Kraige, Engineering Mechanics: Statics (Wiley), sui corpi soggetti a due e a tre forze
c-a6: atan(1/(2*tan(60*pi/180)))*180/pi
c-m6: 1/(2*tan(60*pi/180))
---
## La lastra sotto l'arco {#lastra}

A nord di {{colonia}} il vento ha scavato in una parete di arenaria un arco naturale, alto una ventina di metri. Sotto l'arco, una lastra di roccia caduta dalla volta si è fermata in piedi, appoggiata con la sommità al pilone liscio e con il piede sulla sabbia compatta, inclinata di circa 60 gradi sul suolo. Marta Kovač vuole sapere se è sicuro passarle accanto, e Kofi Asante, che ha già studiato la scala dell'avamposto, si accorge che il problema è lo stesso. Marta gli mostra un modo più rapido per risolverlo, basato su un teorema che si dimostra in poche righe.

## L'enunciato {#enunciato}

Se un corpo rigido è in equilibrio sotto l'azione di tre forze, e due di esse non sono parallele, allora le rette d'azione delle tre forze stanno in uno stesso piano e passano per uno stesso punto. Se le tre forze sono parallele, stanno in uno stesso piano e la loro somma è nulla.

## La dimostrazione {#dimostrazione}

**Ipotesi.** Sul corpo agiscono soltanto tre forze, $\vec F_1$, $\vec F_2$ e $\vec F_3$, con le rette d'azione in uno stesso piano, come in tutti i problemi di statica di questi moduli; il corpo è in equilibrio, quindi la risultante e il momento risultante rispetto a ogni polo sono nulli; $\vec F_1$ e $\vec F_2$ non sono parallele. Nello spazio il teorema vale ancora, con una dimostrazione un poco più lunga che qui si omette.

**Il punto d'incontro.** Due rette di un piano che non sono parallele si incontrano in un punto. Sia $P$ il punto in cui si incontrano le rette d'azione di $\vec F_1$ e $\vec F_2$.

**Il polo.** Si sceglie il polo in $P$. Le forze $\vec F_1$ e $\vec F_2$ hanno rette d'azione che passano per il polo, quindi braccio nullo e momento nullo. La seconda condizione di equilibrio dice che il momento totale rispetto a $P$ è zero, e quindi anche il momento di $\vec F_3$ rispetto a $P$ deve essere nullo.

**La conclusione.** Una forza diversa da zero ha momento nullo rispetto a un punto soltanto se la sua retta d'azione passa per quel punto, perché il suo braccio deve essere nullo. La retta di $\vec F_3$ passa dunque per $P$, e le tre rette sono concorrenti. Il valore di $\vec F_3$ è poi fissato dalla prima condizione, $\vec F_3 = -(\vec F_1 + \vec F_2)$.

**Il caso parallelo.** Se le tre forze sono parallele, la prima condizione dice che la loro somma algebrica è nulla, e la seconda fissa la posizione della terza: è la legge della leva, con il fulcro che fornisce la forza mancante.

## Il caso delle due forze {#due}

Un corollario è ancora più semplice. Se un corpo rigido è in equilibrio sotto due sole forze, queste sono uguali, opposte e agiscono lungo la stessa retta. Dalla prima condizione sono uguali e opposte; se non agissero lungo la stessa retta formerebbero una coppia, con momento diverso da zero. Ne segue che un tirante o un puntone, un'asta leggera collegata alle estremità con cerniere e caricata soltanto lì, è tesa o compressa lungo il proprio asse: la forza che trasmette ha la direzione dell'asta. È il principio su cui si calcolano le travature reticolari, come il traliccio della stazione.

## La coppia {#coppia}

Un'ultima proprietà completa il quadro: il momento di una coppia è lo stesso rispetto a ogni polo. Siano $\vec F$ e $-\vec F$ applicate nei punti $A$ e $B$. Rispetto a un polo $O$, il momento totale è $\vec r_A \times \vec F + \vec r_B \times (-\vec F) = (\vec r_A - \vec r_B) \times \vec F = \overrightarrow{BA} \times \vec F$, che dipende soltanto dalle posizioni relative dei due punti di applicazione. Una coppia, dunque, può essere bilanciata soltanto da un'altra coppia, e mai da una forza sola.

## La lastra {#applicazione}

Kofi applica il teorema alla lastra. Le forze sono tre: il peso, verticale, nel baricentro, a metà della lastra; la reazione del pilone liscio, perpendicolare al pilone, quindi orizzontale, in cima; la reazione della sabbia, applicata al piede, con una componente verticale e una orizzontale dovuta all'attrito. Le prime due rette si incontrano in un punto $P$ che sta alla quota della sommità, sulla verticale del baricentro. Per il teorema, anche la reazione della sabbia deve puntare dal piede verso $P$.

La geometria fa il resto. Se la lastra è lunga $L$ e forma l'angolo $\theta$ con il suolo, il punto $P$ sta, rispetto al piede, a una distanza orizzontale $\tfrac12 L\cos\theta$ e a un'altezza $L\sin\theta$. La reazione della sabbia forma con la verticale un angolo $\alpha$ con

$$ \tan\alpha = \frac{\tfrac12 L\cos\theta}{L\sin\theta} = \frac{1}{2\tan\theta} . $$

La componente orizzontale di quella reazione, l'attrito, sta alla componente verticale, la reazione normale, nel rapporto $\tan\alpha$. La lastra resta ferma se il coefficiente d'attrito statico supera $\tan\alpha$: è la stessa condizione trovata per la scala dell'avamposto, ottenuta qui senza scrivere un'equazione dei momenti. A 60 gradi, l'angolo $\alpha$ vale circa {{a6|1}} gradi e il coefficiente richiesto circa {{m6|2}}, che la sabbia compatta fornisce con margine. La lastra è sicura, purché nessuno la spinga dall'alto, dove una forza aggiuntiva sposterebbe il punto di concorrenza.

## Una soluzione con il righello {#grafica}

Il teorema permette anche di risolvere i problemi senza equazioni, con un disegno in scala, come facevano gli ingegneri prima delle calcolatrici. Kofi disegna sul taccuino la lastra a 60 gradi e traccia le tre rette: la verticale del baricentro, l'orizzontale della reazione del pilone, la retta dal piede al loro punto d'incontro. Poi disegna a parte un triangolo delle forze: un segmento verticale lungo quanto il peso, in una scala di un centimetro ogni cento newton; dall'estremo inferiore un segmento orizzontale, parallelo alla reazione del pilone; dall'estremo superiore un segmento parallelo alla retta del piede. I tre segmenti si chiudono in un triangolo, perché la somma delle tre forze è nulla, e le loro lunghezze danno le intensità. Misurando con il righello, Kofi trova la reazione del pilone e le due componenti della reazione della sabbia con un errore di pochi punti percentuali, sufficiente per un sopralluogo.

## Limiti di validità {#limiti}

Il teorema riguarda forze applicate in punti, o equivalenti a forze in punti, e un corpo rigido. Le reazioni distribuite, come quella della sabbia sotto il piede, vanno sostituite con la loro risultante, applicata nel punto giusto; se il contatto non è puntiforme, quel punto può spostarsi all'interno della zona di contatto, e la retta d'azione con esso. Se sul corpo agiscono più di tre forze, il teorema si applica raggruppandole: due forze note si sostituiscono con la loro risultante, e il problema torna a tre forze.

## Domande di controllo {#controllo}

::: esercizio Il puntone [base]
Un'asta leggera incernierata alle estremità sostiene un tetto spiovente ed è caricata soltanto alle cerniere. In che direzione agisce la forza che la cerniera inferiore esercita sull'asta?
>>> soluzione
Lungo l'asse dell'asta. Un corpo in equilibrio sotto due sole forze le riceve uguali, opposte e sulla stessa retta, che è la retta delle due cerniere.
:::

::: esercizio La lastra più ripida [medio]
Quale coefficiente d'attrito servirebbe se la lastra fosse inclinata di 75 gradi sul suolo?
>>> soluzione
$\mu \geq 1/(2\tan 75°) \approx 0{,}13$. Più la lastra è ripida, meno attrito serve.
:::

::: esercizio Le rette che non si incontrano [avanzato]
Spiega perché tre forze in equilibrio, le cui rette d'azione stanno in un piano e formano un triangolo, sono impossibili.
>>> soluzione
Con il polo nel vertice in cui si incontrano le rette di due forze, la terza ha braccio diverso da zero, perché la sua retta non passa per quel vertice. Il suo momento è diverso da zero, e il momento totale anche: l'equilibrio è impossibile.
:::
