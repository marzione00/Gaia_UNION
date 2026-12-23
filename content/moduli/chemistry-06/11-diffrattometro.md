---
id: m11
titolo: Il diffrattometro
sottotitolo: Come lo strumento dell'osservatorio di {{pianeta}} misura le distanze fra i piani di ioni di un cristallo con i raggi X, e come distingue in pochi minuti il salgemma dalla silvite
tipo: strumento
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: reticolo cristallino e cella elementare; densità dalla cella elementare; carica e raggio degli ioni; ordini di grandezza
fonti: W. H. Bragg, W. L. Bragg, The reflection of X-rays by crystals, Proceedings of the Royal Society A 88 (1913) 428-438; B. D. Cullity, S. R. Stock, Elements of X-Ray Diffraction, 3ª edizione, Prentice Hall, 2001, capitoli 3 e 9; International Centre for Diffraction Data, schede di riferimento del cloruro di sodio e del cloruro di potassio; Libro della galassia, capitolo «Legame ionico e interazioni elettrostatiche», sezione «Il cristallo ionico»
---
## A che cosa serve {#scopo}

Nel laboratorio dell'osservatorio di {{pianeta}}, accanto agli strumenti per la stella, c'è una cassa schermata grande come un armadio: il diffrattometro a raggi X. Ilinca Dobre lo usa per riconoscere i minerali che arrivano dalle saline e dalla miniera. Un campione macinato finissimo viene steso su un vetrino, lo strumento lavora per una ventina di minuti, e il risultato è un grafico con una serie di picchi: l'impronta digitale del cristallo. Dalla posizione dei picchi si ricavano le distanze fra i piani di ioni, e da queste la cella elementare; dall'altezza, una stima delle quantità.

## I raggi X e i cristalli {#storia}

Nel 1912 Max von Laue e i suoi collaboratori mostrarono che un cristallo diffrange i raggi X, perché le distanze fra gli atomi sono dello stesso ordine della loro lunghezza d'onda, circa un decimo di nanometro. L'anno seguente William Henry Bragg e suo figlio William Lawrence trovarono un modo semplice di interpretare il fenomeno e lo usarono per risolvere le prime strutture, a cominciare dal salgemma. Nel 1915 padre e figlio ricevettero insieme il premio Nobel per la fisica; William Lawrence aveva venticinque anni, ed è ancora oggi il più giovane vincitore di un premio Nobel in una disciplina scientifica.

## La legge di Bragg {#bragg}

L'idea dei Bragg è trattare il cristallo come una pila di piani paralleli di ioni, ciascuno dei quali riflette una piccola parte del fascio. I raggi riflessi da piani adiacenti percorrono cammini diversi: quello che va più in profondità fa un tratto in più, pari a $2d\sin\theta$, dove $d$ è la distanza fra i piani e $\theta$ l'angolo fra il fascio e i piani. I raggi si rinforzano soltanto se quel tratto è un numero intero di lunghezze d'onda:

$$n\lambda = 2d\sin\theta.$$

Per ogni famiglia di piani, dunque, c'è un angolo preciso in cui il cristallo riflette fortemente i raggi X. Misurando quell'angolo e conoscendo la lunghezza d'onda si ricava la distanza fra i piani.

## Com'è fatto {#struttura}

Il tubo a raggi X dell'osservatorio ha un anodo di rame, bombardato da elettroni accelerati a qualche decina di migliaia di volt. Il rame emette la sua riga $\mathrm{K}\alpha$, con una lunghezza d'onda di 154,06 picometri, la stessa riga che la legge di Moseley lega al numero atomico del rame. Un sottile filtro di nichel assorbe quasi tutta la riga $\mathrm{K}\beta$, più energetica, e lascia passare la $\mathrm{K}\alpha$. Il fascio colpisce il campione in polvere, in cui milioni di cristallini sono orientati in tutte le direzioni: per ogni famiglia di piani, qualche cristallino si trova sempre all'angolo giusto. Il rivelatore ruota attorno al campione su un goniometro, e registra l'intensità dei raggi diffusi in funzione dell'angolo $2\theta$ fra il fascio incidente e quello diffuso.

## Leggere un diffrattogramma {#lettura}

Per un cristallo cubico di lato $a$ le distanze fra i piani sono date da

$$d = \frac{a}{\sqrt{h^2 + k^2 + l^2}},$$

dove $h$, $k$ e $l$ sono tre numeri interi, gli indici di Miller, che identificano la famiglia di piani. Per il salgemma, con $a = 564{,}0$ picometri, i piani paralleli alle facce del cubo hanno indici $(200)$ e distanza 282,0 picometri, che corrisponde a un picco a $2\theta = 31{,}70$ gradi; i piani $(220)$, con distanza 199,4, danno un picco a 45,45 gradi. Per la silvite, con $a = 629{,}2$, gli stessi piani cadono a 28,35 e a 40,52 gradi. In un diffrattogramma i due minerali si distinguono a colpo d'occhio, anche se a vista sono identici.

Il calcolo si può fare al contrario. Dal picco più intenso di un campione della piana, misurato a 31,70 gradi, la legge di Bragg dà una distanza di 282,0 picometri, cioè il lato di cella del salgemma puro. Un campione con un picco a 31,55 gradi indicherebbe una cella un po' più grande, segno che un po' di potassio ha sostituito il sodio nel reticolo.

## Un campione della miniera {#miniera}

Il quaderno dell'osservatorio riporta l'analisi di un campione di silvinite della vecchia miniera. Il diffrattogramma mostra due serie di picchi: quella del salgemma, con il picco principale a 31,7 gradi, e quella della silvite, con il picco principale a 28,35. Il rapporto fra le aree dei picchi principali, corretto con fattori ricavati da miscele di composizione nota, indica circa il ventisei per cento di cloruro di potassio. Un terzo gruppo di picchi deboli, a 11,6 e 20,7 gradi, appartiene al gesso, presente in piccola quantità. In venti minuti, senza sciogliere nulla, Ilinca ha risposto alla domanda che il caso della separazione della silvite pone alle saline.

## Che cosa si misura davvero {#precisione}

Il diffrattometro misura angoli, e gli angoli si traducono in distanze con una precisione sorprendente. Un errore di un centesimo di grado su un picco a trenta gradi corrisponde a meno di un decimo di picometro sulla distanza fra i piani, cioè a qualche parte su diecimila. Per raggiungere questa precisione Ilinca mescola al campione una piccola quantità di silicio in polvere, il cui lato di cella è noto con molte cifre: i picchi del silicio servono da righello interno e correggono gli errori di posizione del campione e dello strumento. Con questa precauzione il lato della cella del salgemma della piana risulta di 564,02 picometri, con un'incertezza di cinque centesimi: lo stesso valore che la relazione sulla costante di Avogadro usa per contare le unità formula in una mole.

## Cautele {#cautele}

Lo strumento ha alcuni limiti. Vede soltanto le sostanze cristalline: un vetro, un gel o un sale amorfo danno al più una gobba larga. I cristalli di salgemma, che si sfaldano in cubetti, tendono ad adagiarsi sul vetrino con una faccia piatta, e rinforzano artificialmente il picco dei piani paralleli alle facce: è l'orientazione preferenziale, che si riduce macinando a lungo e preparando il campione con cura. Infine i raggi X sono una radiazione ionizzante, e la cassa schermata, con le sue porte interbloccate che spengono il tubo quando si aprono, protegge chi lavora nel laboratorio.

## Domande {#esercizi}

::: esercizio Il picco della silvite [base]
Calcola con la legge di Bragg, per $n = 1$, la distanza fra i piani che produce il picco della silvite a 28,35 gradi in $2\theta$, con la radiazione del rame a 154,06 picometri.
>>> soluzione
$\theta = 14{,}175$ gradi, $\sin\theta \approx 0{,}2449$; $d = 154{,}06/(2 \times 0{,}2449) \approx 314{,}6$ picometri, metà del lato della cella della silvite.
:::

::: esercizio Un sale sconosciuto [medio]
Un sale cubico con la struttura del salgemma dà il picco $(200)$ a 33,5 gradi in $2\theta$. Calcola il lato della cella e proponi un sale compatibile fra cloruro di sodio, fluoruro di potassio e bromuro di sodio, con lati 564, 535 e 597 picometri.
>>> soluzione
$d = 154{,}06/(2\sin 16{,}75°) \approx 267{,}3$ picometri, quindi $a \approx 535$ picometri: il fluoruro di potassio.
:::
