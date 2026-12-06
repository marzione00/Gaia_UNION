---
id: m02
titolo: Gli impollinatori delle serre di Vapa
sottotitolo: Capitolo applicativo sulla mappa logistica, a partire da una popolazione di insetti impollinatori allevata nelle serre a membrana; i punti fissi e la loro stabilità letta nella derivata, il passaggio da un equilibrio a un ciclo di periodo due con il suo moltiplicatore, il diagramma di biforcazione, una finestra di periodo tre e due orbite vicine che si separano
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:serre
concetti: mappa logistica; stabilità e derivata nel punto fisso; cicli e moltiplicatore; biforcazioni; sensibilità alle condizioni iniziali; orbite e punti fissi
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», paragrafi «La parabola logistica e i suoi equilibri», «Una pendenza misura l'effetto delle perturbazioni», «Quando un equilibrio lascia posto a un ciclo» e «Biforcazioni e limiti dell'esplorazione numerica», e problema AV-P08.02; gli insetti, le serre e i parametri sono di fantasia
---
## Insetti sotto le membrane {#serre}

Nelle serre di Vapa sei coltivatori producono cibo per la colonia {{colonia}}. La stella arancione dà a questa distanza circa due terzi dell'energia che la Terra riceve dal Sole, e l'anno di 258 giorni scandisce stagioni proprie anche sotto le membrane. Per impollinare le piante i coltivatori allevano piccoli insetti portati dalla Terra, che si riproducono a generazioni separate: gli adulti depongono le uova e muoiono, e la generazione successiva sfarfalla circa tre settimane dopo, così che un anno del pianeta ne contiene una dozzina e ogni stagione appena tre o quattro. Ausilia Bertoglio, una delle coltivatrici, conta gli insetti a ogni generazione, campionando un certo numero di piante in ogni serra, e mostra i registri alla classe di Benvenuta Lazzarotto.

In alcune stagioni la popolazione si stabilizza, in altre alterna una generazione numerosa a una scarsa, in altre ancora cambia in modo irregolare. Benvenuta propone di studiare il più semplice modello capace di produrre tutti questi comportamenti.

## La parabola logistica {#logistica}

Si misuri la popolazione come frazione $x$ del massimo che la serra può ospitare. Il modello logistico a tempo discreto è
$$x_{n+1}=f_r(x_n)=r\,x_n(1-x_n),\qquad0\le x\le1,\quad0\le r\le4.$$
Il fattore $x$ rappresenta una crescita proporzionale agli insetti presenti, il fattore $1-x$ la frena quando la serra si affolla, e il parametro $r$ riassume la fertilità della generazione, che cambia con la temperatura e con la luce. Benvenuta avverte che si tratta di una semplificazione drastica: la validità per una popolazione concreta richiederebbe dati e ipotesi biologiche che il modello ignora.

Completando il quadrato si ha $x(1-x)=\frac14-(x-\frac12)^2$, che su $[0,1]$ vale al massimo $\frac14$. Quindi $f_r$ manda $[0,1]$ in $[0,r/4]$, contenuto in $[0,1]$ se $r\le4$. Con $r>4$ già $f_r(\frac12)$ supera 1, e la popolazione supererebbe la capienza della serra: il limite sul parametro viene da una condizione verificabile.

I punti fissi risolvono $rx(1-x)=x$, cioè $x[(r-1)-rx]=0$. Lo zero è sempre un punto fisso, e per $r\ge1$ compare anche $p_r=1-1/r$. Per $r<1$ vale $f_r(x)<rx$, quindi $x_n\le r^nx_0$ e la popolazione si estingue.

## La pendenza decide {#stabilita}

La derivata della parabola è $f_r'(x)=r(1-2x)$, e nel punto fisso positivo vale $r(1-2p_r)=2-r$. Benvenuta scrive anche una relazione esatta per lo scarto $e_n=x_n-p_r$:
$$e_{n+1}=(2-r)\,e_n-r\,e_n^2.$$
Il primo termine domina per scarti piccoli; il secondo misura quanto la linearizzazione trascura. Se $|2-r|<1$ si può scegliere un intervallo attorno a $p_r$ abbastanza piccolo perché il secondo termine non disturbi, e gli scarti tendono a zero. Il punto fisso positivo è quindi attrattivo per $1<r<3$ e repulsivo per $r>3$; alle soglie $r=1$ e $r=3$ il criterio tace.

Ausilia stima che in primavera la fertilità valga circa $r=2{,}6$. L'equilibrio è $p=1-1/2{,}6\approx0{,}615$, e la derivata vale $-0{,}6$. Partendo da una popolazione di 0,2 i registri del modello danno 0,416, 0,632, 0,605, 0,621, 0,612, 0,618: la popolazione si avvicina all'equilibrio alternando i due lati, perché la derivata è negativa, e lo scarto si riduce ogni volta di circa il 40 per cento. Per $1<r<2$ la derivata è positiva, e le piccole perturbazioni si riducono conservando il segno. Per $r=2$ la derivata si annulla, la relazione diventa $e_{n+1}=-2e_n^2$, e l'avvicinamento è rapidissimo.

## Stimare la fertilità dai registri {#registri}

Soravi chiede da dove venga il valore 2,6. Ausilia spiega che lo ricava dai conteggi: se il modello vale, il rapporto $x_{n+1}/\big(x_n(1-x_n)\big)$ dovrebbe dare $r$ per ogni coppia di generazioni consecutive. Nei registri di una primavera la popolazione passa da 0,40 a 0,62, poi a 0,55, poi a 0,66, e i tre rapporti valgono circa 2,58, 2,33 e 2,67. Il valore medio è vicino a 2,5, e le differenze fra un rapporto e l'altro dicono quanto il modello sia approssimato.

Benvenuta mette in guardia su un effetto di amplificazione. I conteggi hanno un errore di qualche punto percentuale, perché gli insetti si stimano campionando poche piante. Un errore del 5 per cento sulla popolazione 0,62 sposta la stima di $r$ da circa 2,45 a circa 2,71. Per valori vicini alle soglie, come 2,9 o 3,1, una stima così incerta non basta a dire se la popolazione si stabilizzerà o oscillerà. Il problema di stimare il parametro è sensibile ai dati proprio dove il comportamento del modello cambia.

## Un ciclo al posto dell'equilibrio {#ciclo}

In estate la fertilità sale e il modello si comporta in un altro modo. Con $r=3{,}2$ la popolazione, dopo qualche generazione, alterna due valori, circa 0,513 e 0,800: una generazione scarsa, una numerosa, poi di nuovo scarsa. Soravi, studente che viene dal {{villaggio}}, riconosce l'andamento dei registri estivi di Ausilia.

Benvenuta cerca i punti che ritornano dopo due generazioni, risolvendo $f_r(f_r(x))=x$. L'equazione ha quarto grado e si fattorizza:
$$f_r(f_r(x))-x=-x\,(rx-r+1)\big(r^2x^2-r(r+1)x+r+1\big).$$
I primi due fattori danno i punti fissi già noti; il fattore quadratico dà
$$a_r,\ b_r=\frac{r+1\mp\sqrt{(r-3)(r+1)}}{2r},$$
reali e distinti per $r>3$. In $r=3$ coincidono entrambi con $\frac23$, il valore del punto fisso: il ciclo nasce proprio dall'equilibrio che perde l'attrazione.

Per la stabilità del ciclo conta come cambia una perturbazione dopo un giro completo, cioè dopo due generazioni. Per la regola della catena la derivata di $f_r\circ f_r$ è il prodotto delle derivate nei due punti, e con la somma e il prodotto delle radici del fattore quadratico si ottiene il moltiplicatore
$$f_r'(a_r)\,f_r'(b_r)=4+2r-r^2.$$
Il ciclo è attrattivo quando il moltiplicatore ha valore assoluto minore di 1, cioè per $3<r<1+\sqrt6\approx3{,}449$. Con $r=3{,}2$ il moltiplicatore vale $0{,}16$: una piccola perturbazione si riduce a meno di un sesto a ogni coppia di generazioni, e il ciclo si ricostituisce in fretta dopo un disturbo.

Romualdo Pezzimenti, che ha programmato il modello, fa un esperimento rivelatore: parte esattamente dal punto fisso $p=1-1/3{,}2=0{,}6875$. In aritmetica esatta la popolazione resterebbe costante; il calcolatore, che arrotonda ogni risultato, dopo qualche decina di generazioni si allontana e raggiunge il ciclo. Un punto fisso repulsivo resta un punto fisso, ma nessuna orbita reale, disturbata dagli arrotondamenti o dalle stagioni, vi rimane.

## Il diagramma di biforcazione {#biforcazioni}

Romualdo fa variare $r$ da 2,8 a 4 e, per ogni valore, calcola una lunga orbita, scarta le prime seicento generazioni e disegna le successive sopra il parametro. Ne esce un diagramma di biforcazione. Un equilibrio attrattivo lascia un solo punto per ogni parametro; il ciclo di periodo due ne lascia due; poco dopo $r\approx3{,}449$ i rami si sdoppiano ancora, in quattro, poi in otto, a intervalli sempre più stretti, finché il disegno sembra riempire intere fasce.

Benvenuta distingue ciò che è stato dimostrato da ciò che il disegno suggerisce. La nascita del ciclo di periodo due e la sua stabilità sono state ottenute algebricamente. Le strutture successive richiedono risultati più profondi della teoria dei sistemi dinamici, e il disegno contiene sorprese: dentro le fasce irregolari ricompaiono finestre periodiche. Con $r=3{,}83$ l'orbita calcolata ripete tre valori, circa 0,505, 0,957 e 0,156. Il calcolo numerico osserva un ciclo di periodo tre, e da solo non dimostra né il periodo esatto né la sua attrazione su un intero intorno. Punti sovrapposti nel disegno non distinguono un periodo lungo da un comportamento senza periodo.

## Due orbite che si separano {#sensibilita}

Con $r=4$ una sostituzione rivela una formula esatta. Ponendo $x=\sin^2\theta$, la formula dell'angolo doppio dà
$$f_4(\sin^2\theta)=4\sin^2\theta\cos^2\theta=\sin^2(2\theta),\qquad x_n=\sin^2(2^n\theta_0).$$
Ogni generazione raddoppia l'angolo. Due angoli iniziali che differiscono di un milionesimo differiscono di circa un millesimo dopo dieci raddoppi e di circa uno dopo venti. Romualdo lo verifica partendo da 0,3 e da 0,300001: dopo cinque generazioni le due popolazioni coincidono nelle prime quattro cifre, dopo quindici differiscono di circa 0,03, dopo venti valgono una 0,94 e l'altra 0,03.

Soravi conclude che, con $r=4$, conoscere la popolazione iniziale con sei cifre basta a prevedere una ventina di generazioni e nulla di più. Benvenuta precisa che la formula spiega il meccanismo di stiramento e ripiegamento: il raddoppio dell'angolo allontana gli stati vicini, il passaggio dall'angolo a $x$ li ripiega dentro l'intervallo. Sarebbe scorretto dedurne che tutte le distanze fra valori di $x$ raddoppino a ogni passo, perché vicino agli estremi il passaggio da angolo a popolazione appiattisce le differenze.

Romualdo traduce l'osservazione in una regola per le previsioni. Se un errore iniziale $\varepsilon$ raddoppia in media a ogni generazione, la previsione perde valore quando $2^n\varepsilon$ diventa paragonabile all'intervallo intero, cioè dopo circa $\log_2(1/\varepsilon)$ generazioni. Ogni cifra decimale in più nella misura iniziale aggiunge soltanto $\log_210\approx3{,}3$ generazioni all'orizzonte della previsione. Per guadagnare dieci generazioni servirebbero tre cifre esatte in più nei conteggi, una precisione che nessun campionamento di insetti può raggiungere. Il limite dipende dal modello, e nessun calcolatore più potente lo sposta.

## Domande di controllo {#controllo}

::: esercizio L'equilibrio di una stagione fredda [base]
Con $r=1{,}5$, trova il punto fisso positivo e la derivata in esso. Le piccole perturbazioni cambiano segno?
>>> soluzione
$p=1-1/1{,}5=\frac13$ e $f'(p)=2-1{,}5=0{,}5$. La derivata è positiva, quindi le perturbazioni si dimezzano circa a ogni generazione conservando il segno.
:::

::: esercizio Il ciclo a 3,3 [medio]
Calcola i due valori del ciclo di periodo due e il moltiplicatore per $r=3{,}3$.
>>> soluzione
$\sqrt{(0{,}3)(4{,}3)}=\sqrt{1{,}29}\approx1{,}136$, quindi $a\approx(4{,}3-1{,}136)/6{,}6\approx0{,}479$ e $b\approx(4{,}3+1{,}136)/6{,}6\approx0{,}824$. Il moltiplicatore è $4+6{,}6-10{,}89=-0{,}29$: il ciclo è attrattivo.
:::

::: esercizio Il moltiplicatore nullo [medio]
Per quale valore di $r$ maggiore di 3 il moltiplicatore del ciclo si annulla? Quale punto del ciclo è responsabile?
>>> soluzione
$4+2r-r^2=0$ dà $r=1+\sqrt5\approx3{,}236$. Uno dei due punti del ciclo è $\frac12$, dove $f_r'(\frac12)=0$, e il prodotto delle derivate si annulla.
:::

::: esercizio Venti generazioni [base]
Con $r=4$, se l'angolo iniziale è noto con un errore di $10^{-9}$, dopo quante generazioni l'errore sull'angolo supera $0{,}1$?
>>> soluzione
L'errore raddoppia a ogni generazione: serve $2^n\cdot10^{-9}>0{,}1$, cioè $2^n>10^8$. Poiché $2^{26}\approx6{,}7\cdot10^7$ e $2^{27}\approx1{,}3\cdot10^8$, servono 27 generazioni.
:::
