---
id: m02
titolo: I semi delle serre di Isca
sottotitolo: Capitolo applicativo sui modelli che dipendono dal presente o dai dati, a partire dalla luce e dai semi di una serra pressurizzata; le catene di Markov con la distribuzione stazionaria, l'aggiornamento bayesiano con la probabilità predittiva, poi il paradosso di Bertrand, la funzione di distribuzione con la densità, il campionamento corretto in un disco e il metodo Monte Carlo
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:serre
concetti: catene di Markov e distribuzione stazionaria; aggiornamento bayesiano e probabilità predittiva; paradosso di Bertrand; funzione di distribuzione e densità; modelli di campionamento e simulazione; metodo Monte Carlo
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi», paragrafi «Dipendere soltanto dallo stato presente», «Aggiornare un'ipotesi dopo ogni osservazione», «Una corda scelta a caso: il paradosso di Bertrand», «Estremi, distanze e punti medi definiscono esperimenti diversi», «La legge della distanza rende visibile la differenza» e «Calcolare un'area mediante punti casuali», e problemi AV-P07.01, AV-P07.02 e AV-P07.05; la serra, i semi e i modelli del cielo sono di fantasia
---
## Giornate limpide e giornate di polvere {#markov}

Nelle serre di Isca cinque coltivatori producono una parte del cibo della colonia {{colonia}}. La stella dà a questa distanza circa tre quarti dell'energia che la Terra riceve dal Sole, abbastanza per le colture, e l'anno dura così a lungo che le serre seguono stagioni proprie. Ercolino Sgambati, uno dei coltivatori, regola le lampade di riserva secondo il cielo: nei giorni di polvere la luce cala, e le lampade si accendono. Speranza Cavalcanti porta la classe in serra, e Ercolino mostra il modello che usa per prevedere il cielo dei giorni seguenti.

Il modello distingue due stati, limpido e polveroso, e assegna le probabilità del giorno dopo sulla base del solo giorno presente: dopo un giorno limpido, il successivo è limpido con probabilità 0,8 e polveroso con probabilità 0,2; dopo un giorno polveroso, è limpido con probabilità 0,3 e polveroso con probabilità 0,7. È una catena di Markov, con matrice di transizione
$$P=\begin{pmatrix}0{,}8&0{,}2\\0{,}3&0{,}7\end{pmatrix},$$
in cui ogni riga somma a uno. Una volta noto il presente, la storia dei giorni precedenti non aggiunge informazione. Ercolino precisa che i numeri vengono da un primo anno di osservazioni, e che il modello è una semplificazione.

Se $q_n$ è la probabilità che il giorno $n$ sia limpido, la probabilità totale dà
$$q_{n+1}=0{,}8\,q_n+0{,}3\,(1-q_n)=0{,}3+0{,}5\,q_n.$$
Il punto fisso della ricorrenza è $q=0{,}6$, e la soluzione è $q_n=0{,}6+(q_0-0{,}6)\,2^{-n}$. Qualunque sia il cielo di oggi, dopo pochi giorni la probabilità di un giorno limpido si avvicina a 0,6: dopo cinque giorni lo scarto si è ridotto a un trentaduesimo di quello iniziale. Il vettore $(0{,}6;0{,}4)$ è la distribuzione stazionaria, che soddisfa $\pi P=\pi$. Zelinda Rocchetti osserva che il cielo continua a cambiare anche dopo, e Speranza conferma: stazionarie sono le probabilità complessive, e i passaggi fra limpido e polveroso continuano. In alcune catene la convergenza manca. Con la matrice che scambia sempre i due stati, la distribuzione $(1/2;1/2)$ è stazionaria, eppure partendo da un giorno limpido i giorni si alternano con certezza, e le probabilità non convergono. Per una catena finita, la convergenza è assicurata se ogni stato può raggiungere ogni altro e i ritorni in uno stato possono avvenire dopo numeri di passi privi di un divisore comune maggiore di uno.

Ercolino usa il modello anche per le lampade. La probabilità di passare da un giorno limpido a uno limpido dopo due giorni si legge nel quadrato della matrice: $0{,}8\cdot0{,}8+0{,}2\cdot0{,}3=0{,}70$. Una serie di giorni polverosi termina ogni giorno con probabilità 0,3, quindi la sua lunghezza segue una legge geometrica con media $1/0{,}3=10/3$ giorni; una serie limpida dura in media $1/0{,}2=5$ giorni. Alternando serie limpide di 5 giorni e serie polverose di $10/3$ giorni, la frazione polverosa è $(10/3)/(5+10/3)=0{,}4$, la stessa della distribuzione stazionaria. Su un mese di 30 giorni le lampade di riserva restano accese in media per circa 12 giorni, e Ercolino dimensiona le batterie su serie polverose ben più lunghe della media, perché una legge geometrica con media di tre giorni e un terzo produce ogni tanto serie di dieci giorni: la probabilità che una serie polverosa superi i dieci giorni è $0{,}7^{10}\approx0{,}028$.

## Un lotto di semi da giudicare {#bayes}

Ercolino ha ricevuto un lotto di semi da una serra vicina. I lotti sono di due tipi: buoni, nei quali ogni seme germoglia con probabilità $3/4$, e scadenti, nei quali germoglia con probabilità $1/4$. Prima della semina considera i due tipi ugualmente probabili. Pianta un seme alla volta e aggiorna il giudizio con la formula di Bayes. Dopo $h$ semi germogliati e $t$ falliti, le probabilità di quella sequenza sotto le due ipotesi sono $(3/4)^h(1/4)^t$ e $(1/4)^h(3/4)^t$, il cui rapporto è $3^{h-t}$. Le probabilità a posteriori stanno quindi nel rapporto
$$\frac{P(\text{buono}\mid\text{dati})}{P(\text{scadente}\mid\text{dati})}=3^{h-t}.$$
Ogni seme germogliato moltiplica le quote per tre, ogni seme fallito le divide per tre. Dopo due germogli e un fallimento, la probabilità che il lotto sia buono è $3/4$. Ercolino decide di seminare l'intero lotto quando la probabilità del lotto buono supera 0,99, cioè quando le quote superano 99. Servono cinque germogli in più dei fallimenti, perché $3^4=81$ dà ancora $81/82\approx0{,}988$, mentre $3^5=243$ dà $243/244\approx0{,}996$. Con un lotto davvero buono la differenza fra germogli e fallimenti cresce in media di mezzo seme a ogni prova, e la soglia si raggiunge di solito dopo una decina di semi.

Zelinda chiede quale sia allora la probabilità che il prossimo seme germogli, e propone $3/4$. Speranza la corregge: $3/4$ è la probabilità che il lotto sia buono, mentre l'esito del prossimo seme richiede un altro calcolo. Per prevedere il prossimo seme bisogna fare la media sulle due ipotesi ancora possibili:
$$\tfrac34\cdot\tfrac34+\tfrac14\cdot\tfrac14=\tfrac58.$$
È la probabilità predittiva. Il risultato finale dipende soltanto dal numero di germogli e di fallimenti, qualunque sia il loro ordine, perché le verosimiglianze si moltiplicano; questo vale perché il tipo del lotto resta costante e i semi germogliano indipendentemente, una volta noto il tipo.

## Una trave gettata a caso {#bertrand}

Nella serra c'è una vasca circolare, e Zelinda propone un gioco: una trave dritta posata a caso attraverso la vasca, quanto spesso taglierà una corda più lunga del lato del triangolo equilatero inscritto? Speranza mostra che la domanda non ha ancora una risposta. Per un cerchio di raggio uno, una corda il cui punto medio dista $r$ dal centro è lunga $2\sqrt{1-r^2}$, e supera il lato $\sqrt3$ esattamente quando $r<1/2$. Resta da dire come si sceglie la corda, e la classe prova tre procedimenti.

Scegliendo due estremi indipendenti e uniformi sulla circonferenza, la corda supera il lato quando il secondo estremo cade in un arco pari a un terzo della circonferenza: probabilità $1/3$. Scegliendo una direzione uniforme e una distanza $R$ dal centro uniforme fra 0 e 1, la probabilità è $P(R<1/2)=1/2$. Scegliendo il punto medio uniformemente nel disco, la probabilità è il rapporto fra l'area del disco di raggio $1/2$ e quella del disco unitario: $1/4$. Sono le tre risposte del paradosso di Bertrand. Nessun calcolo è sbagliato; i tre procedimenti assegnano probabilità diverse alle stesse famiglie di corde, e la parola «a caso» non basta a scegliere fra loro. Per la trave di Zelinda bisognerebbe descrivere come viene davvero lanciata. Se la trave arriva da lontano, con una direzione qualunque e uno spostamento laterale distribuito in modo uniforme rispetto alla vasca, la distanza della sua retta dal centro risulta uniforme, e il procedimento adatto è il secondo.

## La legge della distanza {#distribuzione}

Per confrontare i tre procedimenti senza fissare la soglia, Speranza usa la funzione di distribuzione della distanza del punto medio, $F_R(t)=P(R\le t)$ per $t$ fra 0 e 1. Con la distanza uniforme vale $t$; con il punto medio uniforme nel disco vale $t^2$, perché il disco di raggio $t$ ha area $\pi t^2$; con gli estremi uniformi vale $\frac2\pi\arcsin t$. Le tre funzioni valgono 0 in 0 e 1 in 1, e in $t=1/2$ danno di nuovo $1/2$, $1/4$ e $1/3$. Le loro derivate sono le densità, $1$, $2t$ e $2/(\pi\sqrt{1-t^2})$: la terza cresce senza limite vicino al bordo, e la probabilità totale resta comunque uno, perché una densità è una probabilità per unità di lunghezza.

La differenza diventa concreta quando si scrive un programma. Con due numeri $U$ e $V$ uniformi fra 0 e 1, il punto di coordinate polari $(U,2\pi V)$ realizza la distanza uniforme, e affolla i punti vicino al centro. Per un punto uniforme nel disco bisogna usare il raggio $\sqrt U$: infatti $P(\sqrt U\le t)=P(U\le t^2)=t^2$. Zelinda conclude che un programma di simulazione è un modello, e che un errore nella formula del raggio cambia la risposta da $1/4$ a $1/2$, per quanti punti si generino.

## Un'area misurata con punti casuali {#montecarlo}

Ercolino deve conoscere l'area di un'aiuola dal contorno irregolare, per dosare il concime. Speranza propone il metodo Monte Carlo e lo prova prima su un caso noto: punti indipendenti e uniformi nel quadrato unitario cadono nel quarto di disco $x^2+y^2\le1$ con probabilità $\pi/4$. Contando la frazione dei punti interni e moltiplicandola per 4 si ottiene una stima di $\pi$, con valore atteso $\pi$ e varianza $16p(1-p)/N\le4/N$. In una prova con 144 punti, 111 cadono nel quarto di disco, e la stima è $4\cdot111/144\approx3{,}08$: con un campione così piccolo lo scarto da $\pi$ è di circa sei centesimi, compatibile con la deviazione standard prevista, $\sqrt{2{,}70/144}\approx0{,}14$.

La deviazione standard della stima diminuisce come $1/\sqrt N$: per un errore dieci volte più piccolo servono cento volte più punti. Chebyshev garantisce $P(|\hat\pi_N-\pi|\ge\varepsilon)\le4/(N\varepsilon^2)$, una stima prudente che non richiede la curva normale. Ercolino applica il metodo all'aiuola, racchiusa in un rettangolo di 2 per 3 metri: su 1000 punti generati a caso nel rettangolo, 618 cadono dentro l'aiuola, e l'area stimata è $6\cdot0{,}618\approx3{,}7$ metri quadrati, con una deviazione standard di circa $6\sqrt{0{,}618\cdot0{,}382/1000}\approx0{,}09$ metri quadrati. Per il concime basta.

## Domande di controllo {#controllo}

::: esercizio Il cielo fra tre giorni [base]
Se oggi è un giorno polveroso, qual è la probabilità che fra tre giorni sia limpido?
>>> soluzione
Con $q_0=0$ si ha $q_3=0{,}6-0{,}6\cdot2^{-3}=0{,}6-0{,}075=0{,}525$.
:::

::: esercizio Tre germogli e un fallimento [medio]
Dopo tre semi germogliati e uno fallito, calcola la probabilità che il lotto sia buono e la probabilità predittiva che il quinto seme germogli.
>>> soluzione
Le quote sono $3^{3-1}=9$, quindi la probabilità del lotto buono è $9/10$. La probabilità predittiva è $\frac9{10}\cdot\frac34+\frac1{10}\cdot\frac14=\frac{28}{40}=0{,}7$.
:::

::: esercizio Una corda più lunga di uno [medio]
In un cerchio di raggio uno, calcola nei tre procedimenti di Bertrand la probabilità che una corda sia più lunga di 1.
>>> soluzione
Serve $2\sqrt{1-r^2}>1$, cioè $r<\sqrt3/2$. Le probabilità sono $\frac2\pi\arcsin\frac{\sqrt3}2=\frac2\pi\cdot\frac\pi3=\frac23$, poi $\frac{\sqrt3}2\approx0{,}866$ e $\frac34$.
:::

::: esercizio Un campionamento da correggere [medio]
Un programma restituisce il punto di coordinate polari $(U,2\pi V)$. Qual è la probabilità che cada nel disco di raggio $1/4$? Che cosa bisogna cambiare per ottenere punti uniformi nel disco unitario?
>>> soluzione
$P(U\le1/4)=1/4$, mentre per punti uniformi nell'area servirebbe $(1/4)^2=1/16$. Basta usare il raggio $\sqrt U$ al posto di $U$.
:::
