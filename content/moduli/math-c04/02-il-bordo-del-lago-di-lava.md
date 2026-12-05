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

Il Lago di lava Coros occupa il fondo di un cratere a pozzo profondo 13 metri, ed è largo 52 metri. La superficie si raffredda in placche di crosta scura; la convezione della lava sottostante le spinge, le spezza e le fa sprofondare, e nelle fratture la lava resta incandescente. A circa 1130 gradi un metro quadrato di lava scoperta irradia circa 218 chilowatt, diciannove volte la luce che la stella porta su un metro quadrato del pianeta. Un lago come questo resta liquido per anni soltanto se il magma continua a salire e a ridiscendere nel condotto.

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
