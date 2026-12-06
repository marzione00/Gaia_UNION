---
id: m09
titolo: Dal calore di Fourier ai cristalli dei Bragg
sottotitolo: Come le idee di questo pianeta entrarono nella scienza: la formula di Eulero, la teoria del calore di Fourier e le sue serie, il fenomeno visto da Wilbraham e da Gibbs, il calcolo veloce di Gauss ritrovato da Cooley e Tukey, la legge di Fick, i raggi X dalla scoperta di Röntgen ai Bragg, il problema delle fasi e il teorema del campionamento
tipo: scoperta
livello: base
minuti: 35
luogo: sito:spedizione
concetti: esponenziale complesso e oscillatore armonico; serie di Fourier e fenomeno di Gibbs; trasformata veloce di Fourier; legge di Fick e bilancio di conservazione; legge di Bragg; fattore di struttura e problema delle fasi; campionamento e aliasing
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione»; M. T. Heideman, D. H. Johnson e C. S. Burrus, «Gauss and the history of the fast Fourier transform», Archive for History of Exact Sciences 34 (1985); J. W. Cooley e J. W. Tukey, «An algorithm for the machine calculation of complex Fourier series», Mathematics of Computation 19 (1965); H. Wilbraham, «On a certain periodic function», Cambridge and Dublin Mathematical Journal 3 (1848); E. Hewitt e R. E. Hewitt, «The Gibbs-Wilbraham phenomenon: an episode in Fourier analysis», Archive for History of Exact Sciences 21 (1979)
---
## Dodici persone e un sito da scegliere {#campo}

Diciannove anni fa dodici persone vissero per alcuni mesi in questo campo, per scegliere il luogo in cui sarebbe sorta la colonia {{colonia}}. Misurarono il suolo, l'acqua e la radiazione, e registrarono la temperatura in ogni ora del lunghissimo giorno; dei loro moduli restano gli scafi, piegati e coperti di polvere. Gelsomina Rapisarda porta qui la classe per raccontare come le idee del percorso entrarono nella scienza. Olindo Ceccarelli chiede di cominciare dal calore, perché le prime misure della spedizione riguardavano proprio la temperatura.

## Il calore e le sue serie {#fourier}

Nel 1748 Leonhard Euler pubblicò, nell'«Introductio in analysin infinitorum», la formula che lega l'esponenziale di un numero immaginario al coseno e al seno. Mezzo secolo dopo Joseph Fourier, che era stato prefetto dell'Isère sotto Napoleone, studiava la propagazione del calore nei solidi. Nel 1807 presentò all'Istituto di Francia una memoria in cui affermava che una funzione qualunque, anche con salti, si può scrivere come somma di seni e coseni. Lagrange e altri accademici dubitarono che una somma di funzioni lisce potesse rappresentare una funzione discontinua, e la memoria non fu pubblicata. Fourier raccolse le sue idee nel 1822 nella «Théorie analytique de la chaleur», dove l'equazione del calore e le serie trigonometriche comparivano insieme: ogni componente si spegne con il proprio tempo, come nei letti delle serre di Pamar. La prima dimostrazione rigorosa della convergenza delle serie, per funzioni abbastanza regolari, arrivò nel 1829 con Peter Gustav Lejeune Dirichlet.

## Le oscillazioni vicino al salto {#gibbs}

Nel 1898 il fisico Albert Michelson costruì con Samuel Stratton una macchina capace di sommare molti termini di una serie di Fourier e di disegnarne il grafico. In una serie di lettere alla rivista «Nature», fra la fine del 1898 e la primavera del 1899, Michelson, il matematico Augustus Love e il fisico Josiah Willard Gibbs discussero che cosa accada alle somme parziali della serie di un'onda quadra vicino ai salti. Gibbs chiarì che le somme parziali superano il salto di circa il 9 per cento della sua altezza, e che il superamento resta anche aggiungendo termini, concentrandosi in una regione sempre più stretta. Il fenomeno porta il suo nome, ma era stato descritto già nel 1848 da Henry Wilbraham, un giovane matematico di Cambridge il cui articolo rimase quasi ignorato per più di sessant'anni.

## Un calcolo veloce dimenticato {#fft}

Intorno al 1805, prima ancora dei lavori di Fourier, Carl Friedrich Gauss cercava di ricostruire le orbite degli asteroidi Pallade e Giunone da un numero limitato di osservazioni, e per interpolare i dati con somme trigonometriche usò un procedimento che divideva il calcolo in sottoproblemi più piccoli. Il manoscritto fu pubblicato soltanto nel 1866, nelle opere raccolte, in latino e senza un'analisi del risparmio di operazioni, e passò inosservato. Nel 1942 Gordon Danielson e Cornelius Lanczos ne pubblicarono una versione per i calcoli della cristallografia a raggi X. Nel 1965 James Cooley e John Tukey descrissero l'algoritmo in una forma generale per i calcolatori elettronici, e la trasformata veloce di Fourier divenne in pochi anni uno degli strumenti più usati del calcolo scientifico. Soltanto negli anni Ottanta tre ingegneri, Michael Heideman, Don Johnson e Sidney Burrus, ricostruirono il contributo di Gauss.

## La diffusione della materia {#fick}

Nel 1855 il fisiologo tedesco Adolf Fick, studiando il passaggio dei sali attraverso le membrane, propose che il flusso di una sostanza disciolta fosse proporzionale al gradiente della sua concentrazione, per analogia con la legge di Fourier per il calore. Le sue leggi descrivono ancora oggi la diffusione nei liquidi e nei solidi, e lo stesso Fick le verificò con esperimenti su soluzioni di sale in tubi di vetro. La spiegazione molecolare arrivò cinquant'anni dopo, quando la diffusione fu collegata al moto disordinato delle particelle, cioè al cammino casuale.

## Raggi che rivelano i cristalli {#bragg}

Nel 1895 Wilhelm Röntgen scoprì a Würzburg una radiazione invisibile capace di attraversare i corpi, che chiamò raggi X. Per anni non fu chiaro se si trattasse di onde o di particelle. Nel 1912 Max von Laue propose che un cristallo, con i suoi atomi disposti a distanze di pochi decimi di nanometro, potesse diffrangere i raggi X come un reticolo diffrange la luce, e Walter Friedrich e Paul Knipping osservarono le macchie di diffrazione su una lastra fotografica. L'anno dopo William Lawrence Bragg, allora poco più che ventenne, e suo padre William Henry Bragg interpretarono le macchie con la legge che porta il loro nome e determinarono la struttura del sale da cucina. Padre e figlio ricevettero insieme il premio Nobel per la fisica nel 1915; il figlio aveva venticinque anni.

Il problema delle fasi accompagnò la cristallografia per tutto il secolo. Nel 1934 Arthur Lindo Patterson mostrò che dalle sole intensità si ricava l'autocorrelazione della densità, cioè le distanze fra gli atomi. Negli anni Cinquanta Herbert Hauptman e Jerome Karle svilupparono metodi che deducono le fasi dalle relazioni fra le intensità, sfruttando la positività della densità e la presenza di atomi discreti; per questi metodi ricevettero il premio Nobel per la chimica nel 1985.

## Quanto spesso misurare {#campionamento}

Il teorema del campionamento, secondo cui un segnale che contiene soltanto frequenze inferiori a una soglia è determinato dai suoi campioni presi a una frequenza più che doppia, ha una storia con molti protagonisti. Lo si trova in un lavoro del matematico Edmund Whittaker del 1915, nelle ricerche sui telegrafi di Harry Nyquist del 1928, in un articolo dell'ingegnere sovietico Vladimir Kotelnikov del 1933 e nel 1949 in un articolo di Claude Shannon, che lo rese noto agli ingegneri delle comunicazioni.

## Che cosa resta {#bilancio}

Gelsomina fa notare che le idee del percorso nacquero in campi diversi: il calore, l'astronomia degli asteroidi, la fisiologia delle membrane, i raggi X, i telegrafi. Olindo osserva che lo stesso calcolo, una somma di prodotti per oscillazioni, compare in tutti questi problemi, e che il calcolo veloce di Gauss fu dimenticato per più di un secolo perché mancavano le macchine capaci di sfruttarlo.

## Domande di controllo {#controllo}

::: esercizio Il superamento di Gibbs [base]
Le somme parziali della serie di un'onda quadra che salta da $-1$ a $1$ superano il salto di circa il 9 per cento della sua altezza. Quale valore massimo raggiungono?
>>> soluzione
Il salto è alto 2, e il 9 per cento vale circa 0,18: le somme parziali arrivano a circa 1,18.
:::

::: esercizio Il risparmio del calcolo veloce [base]
Per $N=1024$ campioni, confronta il numero di operazioni del calcolo diretto, dell'ordine di $N^2$, con quello del calcolo veloce, dell'ordine di $N\log_2N$.
>>> soluzione
$N^2\approx1{,}05\cdot10^6$ e $N\log_2N=1024\cdot10\approx1{,}02\cdot10^4$: il calcolo veloce richiede circa cento volte meno operazioni.
:::

::: esercizio La distanza nel sale [medio]
I Bragg trovarono nel sale da cucina piani distanti circa 0,282 nanometri. Con raggi X di lunghezza d'onda 0,154 nanometri, a quale angolo $\theta$ compare il primo ordine?
>>> soluzione
$\sin\theta=0{,}154/(2\cdot0{,}282)\approx0{,}273$, quindi $\theta\approx15{,}8$ gradi.
:::
