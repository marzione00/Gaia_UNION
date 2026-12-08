---
id: m08
titolo: Il quaderno dell'avamposto Isto
sottotitolo: Nel quaderno di un avamposto abbandonato dopo una mareggiata, sei errori di trigonometria: la calcolatrice in radianti, una sola soluzione dove ce n'erano due, il seno di una somma spezzato in due, una divisione che fa perdere soluzioni, il periodo di un argomento doppio e un segno sbagliato nel quadrante
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: radianti e lunghezza dell'arco; funzioni goniometriche inverse; formule di addizione; equazioni goniometriche; sinusoidi, ampiezza, periodo e fase; angoli associati
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «Angoli orientati e radianti», «La circonferenza goniometrica», «Le identità come conseguenze delle rotazioni» e «Equazioni e famiglie di soluzioni»
---
## L'avamposto e la mareggiata {#mareggiata}

L'Excubitorium Isto fu abbandonato sette anni fa, dopo che una mareggiata aveva allagato i piani bassi; la salsedine corrose gli impianti, e gli strumenti rimasti sono coperti dalla polvere dell'altopiano. Elisabetta Tornielli, la vulcanologa dell'Excubitorium Solten, ha recuperato dal piano alto il quaderno dei ricercatori, che studiavano le onde e le maree della costa, e lo ha affidato a Ottavia Lanzoni.

Il quaderno è ordinato, e contiene sei errori. Ottavia chiede alla classe di trovarli, spiegarli e indicare per ciascuno il controllo che li avrebbe scoperti. Nicolò Fabbriani prende appunti.

## Primo errore: la calcolatrice in radianti {#radianti}

Una pagina calcola l'altezza di un'onda vista da una scogliera: distanza orizzontale 50 metri, angolo di depressione 30 gradi, e quindi dislivello $50\tan30$. L'autore scrive $50\cdot(-6{,}41)=-320$ metri, e prosegue senza accorgersi dell'assurdo. La calcolatrice era impostata in radianti, e ha calcolato la tangente di 30 radianti. Il valore giusto è $50\tan30°=50\sqrt3/3\approx28{,}9$ metri. Il controllo è immediato: la tangente di un angolo acuto fra 0 e 45 gradi sta fra 0 e 1, e un dislivello negativo, o dieci volte maggiore della distanza, segnala che l'impostazione della calcolatrice è sbagliata.

## Secondo errore: una soluzione sola {#una-sola}

Per trovare gli istanti in cui l'onda raggiunge metà della sua ampiezza massima, l'autore risolve $\sin x=\tfrac12$ e scrive $x=30°+k\cdot360°$. La calcolatrice restituisce un solo angolo, l'arcoseno, fra $-90°$ e $90°$. Sulla circonferenza goniometrica i punti con ordinata $\tfrac12$ sono due, simmetrici rispetto all'asse verticale, con angoli $30°$ e $150°$, e le famiglie di soluzioni sono due: $x=30°+k\cdot360°$ oppure $x=150°+k\cdot360°$. Il controllo è un disegno della circonferenza con la retta orizzontale $y=\tfrac12$, che la taglia in due punti.

## Terzo errore: il seno di una somma {#somma}

Per sommare due onde sfasate l'autore usa $\sin(a+b)=\sin a+\sin b$. Con $a=b=30°$ la formula darebbe $\sin60°=\tfrac12+\tfrac12=1$, mentre $\sin60°=\tfrac{\sqrt3}2\approx0{,}866$. La formula giusta è quella di addizione, $\sin(a+b)=\sin a\cos b+\cos a\sin b$, che con gli stessi angoli dà $2\cdot\tfrac12\cdot\tfrac{\sqrt3}2=\tfrac{\sqrt3}2$. Il seno trasforma le somme in modo diverso dalla somma dei seni, come accade per il quadrato e per la radice. Il controllo è un caso semplice: $a=b=90°$ darebbe $\sin180°=2$, un seno maggiore di 1.

## Quarto errore: una divisione che fa perdere soluzioni {#divisione}

L'equazione $\sin x\cos x=\cos x$ viene semplificata dividendo per $\cos x$, e l'autore ottiene $\sin x=1$, cioè $x=90°+k\cdot360°$. La divisione è lecita soltanto dove $\cos x\neq0$, e gli angoli con coseno nullo vanno controllati a parte. Portando tutto a sinistra si ottiene $\cos x\,(\sin x-1)=0$: un prodotto nullo richiede che si annulli un fattore. Il primo fattore dà $\cos x=0$, cioè $x=90°+k\cdot180°$, che comprende anche gli angoli di $270°$; il secondo dà $\sin x=1$, già incluso nel primo. L'autore ha perso metà delle soluzioni. Il controllo è sostituire $x=270°$ nell'equazione iniziale: $(-1)\cdot0=0$, vera.

## Quinto errore: il periodo di un argomento doppio {#periodo}

Un'onda di marea secondaria viene descritta con $\sin(2t)$, e l'autore ne dichiara il periodo uguale a $4\pi$, pensando che raddoppiare l'argomento raddoppi anche il periodo. Raddoppiare l'argomento fa correre l'angolo due volte più in fretta, e il giro si completa in metà tempo: il periodo di $\sin(2t)$ è $\pi$. In generale $\sin(\omega t)$ ha periodo $2\pi/|\omega|$. Il controllo è seguire un punto: $\sin(2t)$ torna a zero crescendo per $2t=2\pi$, cioè $t=\pi$.

Lo stesso errore compare nelle soluzioni. Per $\sin2t=\tfrac12$ l'autore scrive $t=15°+k\cdot360°$, dividendo per 2 l'angolo e dimenticando di dividere anche il termine periodico. Le soluzioni giuste sono $t=15°+k\cdot180°$ oppure $t=75°+k\cdot180°$.

## Sesto errore: il segno del quadrante {#segno}

L'ultima pagina calcola la componente orizzontale di una corrente che scorre nella direzione di $120°$: $v\cos120°$, con $\cos120°=+\tfrac12$. L'angolo di $120°$ sta nel secondo quadrante, dove il coseno è negativo: $\cos120°=-\cos60°=-\tfrac12$. La corrente ha quindi una componente verso ovest, e l'autore l'ha mandata verso est. Il controllo è il disegno: una freccia a $120°$ punta verso sinistra e verso l'alto, e la sua componente orizzontale è negativa.

## Da dove vengono gli errori {#origine}

Ottavia raggruppa gli errori in tre famiglie. Il primo e il sesto riguardano la lettura di un angolo: l'unità di misura e il quadrante. Il secondo e il quarto perdono soluzioni: per la convenzione delle funzioni inverse o per una divisione per zero non controllata. Il terzo e il quinto attribuiscono alle funzioni goniometriche proprietà che hanno soltanto le funzioni lineari, come il rispetto delle somme o un periodo che cresce con l'argomento. In tutti i casi il controllo più efficace è lo stesso: un disegno della circonferenza goniometrica e la sostituzione di un valore semplice.

## Un errore in più: l'arcotangente senza quadrante {#arcotangente}

Sul retro della copertina Nicolò trova un settimo errore, della prima famiglia. L'autore calcola la direzione di una corrente con componenti $-3$ metri al secondo verso est e $-4$ verso nord, e scrive $\arctan\tfrac{-4}{-3}=\arctan\tfrac43\approx53{,}1°$, una direzione verso nord-est. Le componenti sono entrambe negative, e la corrente va verso sud-ovest: la direzione giusta è $53{,}1°+180°=233{,}1°$. L'arcotangente restituisce angoli fra $-90°$ e $90°$, e confonde le direzioni opposte, che hanno la stessa tangente. Il controllo è lo stesso del sesto errore: il disegno della freccia, e il confronto fra i segni delle componenti e quelli del coseno e del seno dell'angolo trovato.

## Un controllo per ogni pagina {#controlli}

Ottavia trasforma le correzioni in una lista di controlli da applicare a ogni calcolo di trigonometria. Primo: scrivere accanto a ogni angolo l'unità, gradi o radianti. Secondo: disegnare la circonferenza goniometrica e segnare il punto, per decidere il quadrante e i segni. Terzo: per ogni equazione, contare quante soluzioni ci sono in un giro prima di aggiungere la periodicità. Quarto: prima di dividere, cercare i valori che annullano il divisore. Quinto: sostituire nell'equazione di partenza almeno una soluzione di ogni famiglia. La classe incolla la lista sulla prima pagina del quaderno di Isto, prima delle correzioni.

## Che cosa resta {#bilancio}

Prima di ogni calcolo si controlla l'unità degli angoli. Le equazioni goniometriche hanno di solito due famiglie di soluzioni in un giro, e la calcolatrice ne mostra una sola. Il seno e il coseno di una somma si calcolano con le formule di addizione. Prima di dividere per un'espressione si controllano i valori che la annullano. Moltiplicare l'argomento per $\omega$ divide il periodo per $\omega$, e la stessa divisione va applicata al termine periodico delle soluzioni. L'arcotangente va sempre accompagnata dal quadrante. Il segno di seno e coseno dipende dal quadrante. Elisabetta riporta il quaderno all'archivio della colonia, con le correzioni della classe allegate.

## Domande di controllo {#controllo}

::: esercizio Le due famiglie [base]
Risolvi $\cos x=-\tfrac{\sqrt2}2$ in gradi, con tutte le soluzioni.
>>> soluzione
Gli angoli di un giro con coseno $-\tfrac{\sqrt2}2$ sono $135°$ e $225°$: $x=\pm135°+k\cdot360°$.
:::

::: esercizio Una divisione da evitare [base]
Risolvi $\sin^2x=\sin x$ in $[0°;360°)$.
>>> soluzione
$\sin x\,(\sin x-1)=0$: $\sin x=0$ dà $0°$ e $180°$, $\sin x=1$ dà $90°$. Le soluzioni sono tre; dividendo per $\sin x$ si sarebbero perse $0°$ e $180°$.
:::

::: esercizio Un periodo [base]
Qual è il periodo di $\cos(3t)$? E di $\cos(t/2)$?
>>> soluzione
$2\pi/3$ e $4\pi$. Moltiplicare l'argomento per 3 accorcia il periodo a un terzo, dividerlo per 2 lo raddoppia.
:::

::: esercizio Una direzione con il quadrante [base]
Una corrente ha componenti $4$ verso est e $-4$ verso nord. Quale direzione ha?
>>> soluzione
$\tan\theta=-1$, con coseno positivo e seno negativo: quarto quadrante, $\theta=-45°$, cioè $315°$, verso sud-est.
:::
