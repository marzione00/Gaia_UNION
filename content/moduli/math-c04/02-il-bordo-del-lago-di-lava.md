---
id: m02
titolo: Il bordo del lago di lava
sottotitolo: Capitolo di campo sul bordo di un cratere a pozzo, dove una fascia di sicurezza, una piattaforma per gli strumenti e le placche di crosta galleggianti portano a equazioni di secondo grado, al completamento del quadrato, al discriminante, alle relazioni fra coefficienti e radici e alle equazioni biquadratiche
tipo: capitolo
livello: applica
minuti: 45
luogo: raro:lava
concetti: completamento del quadrato; formula risolutiva e discriminante; relazioni fra coefficienti e radici; equazioni di grado superiore e sostituzione; dal testo all'equazione
fonti: Matematica di base, dispensa del corso, capitolo «Equazioni e sistemi», paragrafi «Il completamento del quadrato», «Relazioni tra coefficienti e radici» e «Grado superiore: ridurre la struttura»
c-x: 26*(sqrt(2)-1)
---
## Il lago di lava {#lago}

Il Lacus ignis Coros occupa il fondo di un cratere a pozzo profondo 13 metri, ed è largo 52 metri. La superficie si raffredda in placche di crosta scura; la convezione della lava sottostante le spinge, le spezza e le fa sprofondare, e nelle fratture la lava resta incandescente. A circa 1130 gradi un metro quadrato di lava scoperta irradia circa 218 chilowatt, diciannove volte la luce che la stella porta su un metro quadrato del pianeta. Un lago come questo resta liquido per anni soltanto se il magma continua a salire e a ridiscendere nel condotto.

Arrigo Sacchetti, il vulcanologo dell'avamposto di {{colonia}} che studia il raffreddamento delle colate, deve preparare il bordo del pozzo per una campagna di misure. Porta con sé Livia Righini, e le affida i conti. Sono tre problemi semplici da enunciare, e tutti e tre portano a un'equazione di secondo grado.

## Una fascia di sicurezza {#fascia}

Il primo problema riguarda una fascia di sicurezza intorno al lago, dove nessuno deve sostare senza protezione. Il regolamento chiede che la fascia abbia la stessa area del lago. Il lago è circa un cerchio di raggio 26 metri; indicando con $x$ la larghezza della fascia, il cerchio esterno ha raggio $26+x$, e la condizione è
$$\pi(26+x)^2-\pi\cdot26^2=\pi\cdot26^2,\qquad\text{cioè}\qquad(26+x)^2=2\cdot26^2.$$
L'equazione è già nella forma più comoda: un quadrato uguale a un numero positivo. Le soluzioni sono $26+x=26\sqrt2$ oppure $26+x=-26\sqrt2$. La seconda darebbe una larghezza negativa ed è esclusa dal significato del problema. Resta $x=26(\sqrt2-1)\approx{{x|1}}$ metri. Il controllo è immediato: con un raggio esterno di circa 36,8 metri l'area del cerchio grande è il doppio di quella del lago.

Il fattore $\pi$ è scomparso nel primo passaggio, e con esso ogni dipendenza dalla forma esatta del numero. Lo stesso calcolo, ripetuto per un lago di raggio $R$ qualsiasi, dà una fascia larga $R(\sqrt2-1)$, circa il 41% del raggio: la larghezza cresce in proporzione al lago, e la regola vale per ogni cratere circolare.

Livia nota che il calcolo è stato facile perché l'incognita compariva soltanto dentro un quadrato. Arrigo le risponde che ogni equazione di secondo grado si può portare in quella forma, e che il procedimento ha un nome: completare il quadrato.

## Completare il quadrato {#completare}

Si consideri l'equazione $x^2+6x+5=0$. Il primo passo isola i termini che dovranno formare un quadrato: $x^2+6x=-5$. Un quadrato del tipo $(x+h)^2$ si sviluppa in $x^2+2hx+h^2$; per ottenere il termine $6x$ serve $h=3$, e manca il termine $h^2=9$. Aggiungendo 9 ai due membri,
$$x^2+6x+9=4,\qquad\text{cioè}\qquad(x+3)^2=4.$$
Ora $x+3=2$ oppure $x+3=-2$, e le soluzioni sono $-1$ e $-5$. La verifica nell'equazione di partenza dà $1-6+5=0$ e $25-30+5=0$.

Il procedimento ha un'immagine geometrica, quando $x$ è positivo. Il termine $x^2$ è un quadrato di lato $x$; il termine $6x$ si divide in due rettangoli di lati $x$ e 3, appoggiati su due lati del quadrato. La figura che si ottiene è un quadrato di lato $x+3$ con un angolo mancante, un quadratino di lato 3 e area 9. Aggiungere 9 significa completare la figura. Il disegno spiega la scelta del numero da aggiungere; l'identità algebrica $(x+3)^2=x^2+6x+9$ vale poi per ogni $x$, anche negativo.

Lo stesso ragionamento, applicato all'equazione generale $ax^2+bx+c=0$ con $a\neq0$, porta alla formula risolutiva. Si divide per $a$, si porta il termine noto a destra, si aggiunge il quadrato della metà del coefficiente di $x$, cioè $b^2/(4a^2)$, e si ottiene
$$\left(x+\frac b{2a}\right)^2=\frac{b^2-4ac}{4a^2}.$$
Il numero $\Delta=b^2-4ac$ si chiama discriminante. Quando è positivo o nullo si può estrarre la radice, e
$$x=\frac{-b\pm\sqrt\Delta}{2a}.$$
Ogni passaggio è una trasformazione equivalente: si è diviso per $a\neq0$ e si è aggiunta la stessa quantità ai due membri.

## Scorciatoie riconoscibili {#scorciatoie}

La formula risolutiva funziona sempre, ma spesso la struttura dell'equazione suggerisce una strada più breve. Se manca il termine noto, come in $3x^2-12x=0$, si raccoglie $x$ e si usa la legge di annullamento del prodotto: $3x(x-4)=0$, quindi $x=0$ oppure $x=4$. Se manca il termine di primo grado, come in $2x^2-50=0$, si isola il quadrato: $x^2=25$, e le soluzioni sono $\pm5$. Se il trinomio si scompone a vista, come $x^2-5x+6=(x-2)(x-3)$, le soluzioni si leggono nei fattori.

Quando il coefficiente di $x$ è pari conviene la formula ridotta, che evita di portarsi dietro fattori 2 inutili. Scrivendo $b=2k$, la formula diventa
$$x=\frac{-k\pm\sqrt{k^2-ac}}{a}.$$
Per l'equazione della fascia di sicurezza, sviluppata, $x^2+52x-676=0$, si ha $k=26$ e $k^2-ac=676+676=1352$, da cui $x=-26\pm\sqrt{1352}=-26\pm26\sqrt2$, lo stesso risultato ottenuto prima. Livia conclude che la scelta del metodo fa parte della soluzione: ogni strada corretta porta allo stesso insieme soluzione, ma alcune sono più corte e lasciano meno spazio agli errori di calcolo.

## Il discriminante decide {#discriminante}

Il secondo problema riguarda una piattaforma rettangolare per gli strumenti, da montare sul bordo del pozzo. Il telaio disponibile è lungo 40 metri, e deve diventare il perimetro della piattaforma; Arrigo chiede quale area si possa ottenere. Se un lato è $x$, l'altro è $20-x$, e per un'area $A$ fissata si ha
$$x(20-x)=A,\qquad\text{cioè}\qquad x^2-20x+A=0.$$
Il discriminante vale $\Delta=400-4A$. Con $A=96$ metri quadrati si ha $\Delta=16$ e due soluzioni, $x=(20\pm4)/2$, cioè 8 e 12: la piattaforma misura 8 metri per 12. Con $A=100$ il discriminante è nullo, la soluzione è una sola, $x=10$, e la piattaforma è quadrata. Con $A=110$ il discriminante è negativo, $-40$, e nessun numero reale risolve l'equazione: con 40 metri di telaio non si può racchiudere un rettangolo di 110 metri quadrati.

Il segno del discriminante ha quindi un significato concreto: dice se il problema è possibile. Il caso limite, $\Delta=0$, corrisponde all'area massima, ottenuta con il quadrato. Il controllo del segno di $\Delta$ precede sempre l'estrazione della radice.

Sul grafico la situazione è chiara. La funzione $y=x^2-20x+A$ ha per grafico una parabola rivolta verso l'alto; al variare di $A$ la parabola si alza o si abbassa senza cambiare forma. Per $A<100$ taglia l'asse orizzontale in due punti, per $A=100$ lo tocca, per $A>100$ resta tutta sopra.

::: figura calcolo-math-c04
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,228.12,552,228.12],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52.0,284,52.0,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,262.12],"s":"x (m)","c":"ax","size":13,"a":"end"},{"t":"text","p":[61.0,22],"s":"y","c":"ax","size":13,"a":"start"},{"t":"line","p":[115.0,228.12,115.0,233.12],"c":"ax"},{"t":"text","p":[115.0,247.12],"s":"6","c":"muted","size":12,"a":"middle"},{"t":"line","p":[205.0,228.12,205.0,233.12],"c":"ax"},{"t":"text","p":[205.0,247.12],"s":"8","c":"muted","size":12,"a":"middle"},{"t":"line","p":[295.0,228.12,295.0,233.12],"c":"ax"},{"t":"text","p":[295.0,247.12],"s":"10","c":"muted","size":12,"a":"middle"},{"t":"line","p":[385.0,228.12,385.0,233.12],"c":"ax"},{"t":"text","p":[385.0,247.12],"s":"12","c":"muted","size":12,"a":"middle"},{"t":"line","p":[475.0,228.12,475.0,233.12],"c":"ax"},{"t":"text","p":[475.0,247.12],"s":"14","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47.0,228.12,52.0,228.12],"c":"ax"},{"t":"text","p":[43.0,232.12],"s":"0","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,154.0,52.0,154.0],"c":"ax"},{"t":"text","p":[43.0,158.0],"s":"10","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,79.88,52.0,79.88],"c":"ax"},{"t":"text","p":[43.0,83.88],"s":"20","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[61.0,57.35],[66.2,66.16],[71.4,74.77],[76.6,83.18],[81.8,91.4],[87.0,99.41],[92.2,107.23],[97.4,114.85],[102.6,122.27],[107.8,129.5],[113.0,136.53],[118.2,143.36],[123.4,149.99],[128.6,156.42],[133.8,162.65],[139.0,168.69],[144.2,174.53],[149.4,180.17],[154.6,185.62],[159.8,190.86],[165.0,195.91],[170.2,200.76],[175.4,205.41],[180.6,209.86],[185.8,214.12],[191.0,218.18],[196.2,222.04],[201.4,225.7],[206.6,229.16],[211.8,232.43],[217.0,235.5],[222.2,238.37],[227.4,241.04],[232.6,243.51],[237.8,245.79],[243.0,247.87],[248.2,249.75],[253.4,251.43],[258.6,252.92],[263.8,254.2],[269.0,255.29],[274.2,256.18],[279.4,256.87],[284.6,257.37],[289.8,257.67],[295.0,257.76],[300.2,257.67],[305.4,257.37],[310.6,256.87],[315.8,256.18],[321.0,255.29],[326.2,254.2],[331.4,252.92],[336.6,251.43],[341.8,249.75],[347.0,247.87],[352.2,245.79],[357.4,243.51],[362.6,241.04],[367.8,238.37],[373.0,235.5],[378.2,232.43],[383.4,229.16],[388.6,225.7],[393.8,222.04],[399.0,218.18],[404.2,214.12],[409.4,209.86],[414.6,205.41],[419.8,200.76],[425.0,195.91],[430.2,190.86],[435.4,185.62],[440.6,180.17],[445.8,174.53],[451.0,168.69],[456.2,162.65],[461.4,156.42],[466.6,149.99],[471.8,143.36],[477.0,136.53],[482.2,129.5],[487.4,122.27],[492.6,114.85],[497.8,107.23],[503.0,99.41],[508.2,91.4],[513.4,83.18],[518.6,74.77],[523.8,66.16],[529.0,57.35]],"c":"force3","w":2.4},{"t":"text","p":[295.0,275.76],"s":"A = 96","c":"force3","size":13,"a":"middle"},{"t":"poly","pts":[[61.17,28.0],[66.37,36.8],[71.57,45.39],[76.76,53.79],[81.96,62.0],[87.15,70.0],[92.35,77.81],[97.55,85.42],[102.74,92.83],[107.94,100.04],[113.13,107.06],[118.33,113.88],[123.53,120.5],[128.72,126.92],[133.92,133.15],[139.12,139.18],[144.31,145.01],[149.51,150.64],[154.7,156.08],[159.9,161.31],[165.1,166.35],[170.29,171.2],[175.49,175.84],[180.68,180.29],[185.88,184.54],[191.08,188.59],[196.27,192.44],[201.47,196.1],[206.67,199.56],[211.86,202.82],[217.06,205.88],[222.25,208.75],[227.45,211.42],[232.65,213.89],[237.84,216.16],[243.04,218.24],[248.23,220.11],[253.43,221.79],[258.63,223.28],[263.82,224.56],[269.02,225.65],[274.22,226.54],[279.41,227.23],[284.61,227.72],[289.8,228.02],[295.0,228.12],[300.2,228.02],[305.39,227.72],[310.59,227.23],[315.78,226.54],[320.98,225.65],[326.18,224.56],[331.37,223.28],[336.57,221.79],[341.77,220.11],[346.96,218.24],[352.16,216.16],[357.35,213.89],[362.55,211.42],[367.75,208.75],[372.94,205.88],[378.14,202.82],[383.33,199.56],[388.53,196.1],[393.73,192.44],[398.92,188.59],[404.12,184.54],[409.32,180.29],[414.51,175.84],[419.71,171.2],[424.9,166.35],[430.1,161.31],[435.3,156.08],[440.49,150.64],[445.69,145.01],[450.88,139.18],[456.08,133.15],[461.28,126.92],[466.47,120.5],[471.67,113.88],[476.87,107.06],[482.06,100.04],[487.26,92.83],[492.45,85.42],[497.65,77.81],[502.85,70.0],[508.04,62.0],[513.24,53.79],[518.43,45.39],[523.63,36.8],[528.83,28.0]],"c":"force2","w":2.4},{"t":"text","p":[295.0,219.12],"s":"A = 100","c":"force2","size":13,"a":"middle"},{"t":"poly","pts":[[109.46,28.0],[113.58,33.54],[117.71,38.95],[121.83,44.24],[125.95,49.4],[130.08,54.44],[134.2,59.36],[138.32,64.15],[142.45,68.82],[146.57,73.36],[150.69,77.78],[154.81,82.07],[158.94,86.24],[163.06,90.28],[167.18,94.2],[171.31,98.0],[175.43,101.67],[179.55,105.22],[183.68,108.64],[187.8,111.94],[191.92,115.11],[196.05,118.16],[200.17,121.08],[204.29,123.88],[208.41,126.56],[212.54,129.11],[216.66,131.54],[220.78,133.84],[224.91,136.02],[229.03,138.07],[233.15,140.0],[237.28,141.8],[241.4,143.48],[245.52,145.04],[249.65,146.47],[253.77,147.78],[257.89,148.96],[262.02,150.02],[266.14,150.95],[270.26,151.76],[274.38,152.44],[278.51,153.0],[282.63,153.44],[286.75,153.75],[290.88,153.94],[295.0,154.0],[299.12,153.94],[303.25,153.75],[307.37,153.44],[311.49,153.0],[315.62,152.44],[319.74,151.76],[323.86,150.95],[327.98,150.02],[332.11,148.96],[336.23,147.78],[340.35,146.47],[344.48,145.04],[348.6,143.48],[352.72,141.8],[356.85,140.0],[360.97,138.07],[365.09,136.02],[369.22,133.84],[373.34,131.54],[377.46,129.11],[381.59,126.56],[385.71,123.88],[389.83,121.08],[393.95,118.16],[398.08,115.11],[402.2,111.94],[406.32,108.64],[410.45,105.22],[414.57,101.67],[418.69,98.0],[422.82,94.2],[426.94,90.28],[431.06,86.24],[435.19,82.07],[439.31,77.78],[443.43,73.36],[447.55,68.82],[451.68,64.15],[455.8,59.36],[459.92,54.44],[464.05,49.4],[468.17,44.24],[472.29,38.95],[476.42,33.54],[480.54,28.0]],"c":"force","w":2.4},{"t":"text","p":[295.0,145.0],"s":"A = 110","c":"force","size":13,"a":"middle"},{"t":"circle","p":[205.0,228.12,4.5],"c":"force3"},{"t":"circle","p":[385.0,228.12,4.5],"c":"force3"},{"t":"circle","p":[295.0,228.12,4.5],"c":"force2"}]}
---
La parabola $y=x^2-20x+A$ per tre aree della piattaforma. Con $A=96$ taglia l'asse in 8 e in 12, con $A=100$ lo tocca in 10, con $A=110$ resta tutta sopra: con 40 metri di telaio quell'area è irraggiungibile.
:::

## Una verifica senza calcolatrice {#verifica}

Livia chiede come si controlli il risultato della fascia, $x=26(\sqrt2-1)$, senza calcolatrice. Arrigo le suggerisce di confrontare le aree in un altro modo: la fascia ha la stessa area del lago se il cerchio esterno ha area doppia, cioè se il suo raggio è $\sqrt2$ volte quello interno. Poiché $1{,}4^2=1{,}96$ e $1{,}42^2\approx2{,}02$, il fattore sta fra 1,4 e 1,42, e il raggio esterno fra 36,4 e 36,9 metri. La larghezza della fascia sta quindi fra 10,4 e 10,9 metri, in accordo con il valore calcolato. Stime di questo tipo affiancano il calcolo e scoprono subito un errore grossolano, come una fascia di cento metri o di un metro.

## Somma e prodotto delle radici {#vieta}

Livia osserva che le due soluzioni trovate per $A=96$, cioè 8 e 12, sono proprio i due lati della piattaforma, e che la loro somma è 20 e il loro prodotto è 96: i coefficienti dell'equazione, a parte il segno. È un fatto generale. Se un trinomio $ax^2+bx+c$ ha le radici reali $r_1$ e $r_2$, allora si scompone in $a(x-r_1)(x-r_2)$; sviluppando e confrontando i coefficienti si ottiene
$$r_1+r_2=-\frac ba,\qquad r_1\,r_2=\frac ca.$$
Queste relazioni permettono di dire molto delle radici senza calcolarle. Se $c/a$ è negativo, le radici esistono sempre e hanno segni opposti: il discriminante $b^2-4ac$ è allora maggiore di $b^2$, quindi positivo. Se il prodotto è positivo, bisogna prima controllare che il discriminante non sia negativo, e poi il segno della somma distingue due radici positive da due negative. Nel caso della piattaforma, somma e prodotto positivi dicono che, se le radici esistono, sono entrambe positive: proprio quello che serve per due lati.

## Placche di crosta e grado quattro {#superiore}

Il terzo problema nasce da una fotografia. Una placca di crosta quasi rettangolare, vista dall'alto, ha una diagonale di 5 metri e un'area di 12 metri quadrati, e Arrigo vuole i lati. Con lati $x$ e $y$ positivi valgono $x^2+y^2=25$ e $xy=12$. Ricavando $y=12/x$ e sostituendo,
$$x^2+\frac{144}{x^2}=25,\qquad\text{cioè}\qquad x^4-25x^2+144=0.$$
L'equazione è di quarto grado, ma contiene soltanto potenze pari di $x$. Ponendo $t=x^2$, con $t\ge0$, diventa $t^2-25t+144=0$, un'equazione di secondo grado con soluzioni 9 e 16. Entrambe sono positive e quindi ammesse; da $x^2=9$ e $x^2=16$ seguono $x=\pm3$ e $x=\pm4$, e il significato del problema lascia i valori positivi. La placca misura 3 metri per 4. Le due soluzioni positive dell'equazione in $x$ sono i due lati della placca, scambiati fra loro: la simmetria del problema, in cui $x$ e $y$ hanno lo stesso ruolo, si ritrova nelle soluzioni.

La sostituzione è la strategia generale per il grado superiore: si cerca una struttura che riduca il problema a uno già noto. Quando la struttura manca, per polinomi a coefficienti interi si cercano radici razionali con la regola di Ruffini, abbassando il grado di uno a ogni radice trovata. Un polinomio di grado $n$ ha al massimo $n$ zeri reali distinti, perché ogni zero corrisponde a un fattore di primo grado.

## Che cosa resta {#bilancio}

Un'equazione di secondo grado si risolve completando il quadrato, e la formula risolutiva è il completamento fatto una volta per tutte. Il discriminante dice quante soluzioni reali esistono, e in un problema concreto dice se il problema è possibile; il caso $\Delta=0$ segnala spesso un massimo o un minimo. Somma e prodotto delle radici si leggono nei coefficienti e permettono di prevederne i segni. Le equazioni con sole potenze pari si riducono di grado con una sostituzione, controllando che la nuova incognita rispetti il proprio vincolo. A fine giornata la fascia di sicurezza è segnata, larga poco meno di undici metri, e la piattaforma da 8 per 12 è montata.

## Domande di controllo {#controllo}

::: esercizio Completare il quadrato [medio]
Risolvi $x^2-8x+7=0$ completando il quadrato, e controlla con somma e prodotto delle radici.
>>> soluzione
Si scrive $x^2-8x=-7$ e si aggiunge 16: $(x-4)^2=9$, quindi $x-4=\pm3$ e le soluzioni sono 1 e 7. Somma $1+7=8=-b/a$ e prodotto $7=c/a$: il controllo torna.
:::

::: esercizio Un'area impossibile [medio]
Con 30 metri di telaio si può costruire una piattaforma rettangolare di 60 metri quadrati? Rispondi con il discriminante.
>>> soluzione
Con lati $x$ e $15-x$ l'equazione è $x^2-15x+60=0$, con discriminante $225-240=-15$, negativo: nessuna soluzione reale. L'area massima con 30 metri di perimetro è quella del quadrato di lato 7,5 m, circa 56 metri quadrati, minore di 60.
:::

::: esercizio Una biquadratica [medio]
Risolvi $x^4-10x^2+9=0$ con la sostituzione $t=x^2$.
>>> soluzione
L'equazione diventa $t^2-10t+9=0$, con soluzioni $t=1$ e $t=9$, entrambe positive. Da $x^2=1$ e $x^2=9$ seguono le quattro soluzioni $\pm1$ e $\pm3$. Se una soluzione in $t$ fosse negativa, andrebbe scartata, perché un quadrato reale non può essere negativo.
:::
