---
id: m01
titolo: La tolleranza dei processori
sottotitolo: Capitolo di base sui limiti e sulla continuità, a partire dalla regolazione dell'aria e dai serbatoi di una città adattata; la convergenza con una tolleranza fissata prima, l'ordine dei quantificatori, il limite di una funzione, la completezza dei reali, il teorema dei valori intermedi con il metodo di bisezione e i massimi garantiti su un intervallo chiuso
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: convergenza e tolleranza; limite di una funzione; completezza dei reali; continuità e teorema dei valori intermedi; massimi e minimi su un intervallo chiuso
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafi «Una precisione assegnata prima dell'approssimazione» e «I reali, la continuità e i valori che vengono raggiunti», e problemi AV-P04.01 e AV-P04.03; il regolatore e il serbatoio della colonia sono di fantasia
---
## Un errore che deve scendere {#regolatore}

La colonia {{colonia}} è una città adattata. All'aperto l'aria ha una pressione di {{pBar|2}} bar e una temperatura media di {{Tc|0}} gradi, e chi esce dai blocchi porta una maschera. Dentro, i processori atmosferici tengono l'aria a 24 gradi. Tarcisio Pignatelli, il tecnico che li cura, spiega alla classe di Gilberta Mazzocchi come funziona il regolatore di un blocco appena riaperto. A ogni ciclo di regolazione il processore misura la temperatura e corregge il raffreddamento, e lo scarto dal valore richiesto, in gradi, dopo $n$ cicli è
$$a_n=\frac{3}{2n+1}.$$
Dopo un ciclo lo scarto vale 1 grado, dopo dieci cicli circa 0,14, dopo cento cicli circa 0,015. Ninfa Bellagamba chiede che cosa succeda continuando: lo scarto arriva a zero?

Gilberta risponde che lo scarto resta sempre positivo e diventa più piccolo di qualunque tolleranza si voglia fissare. Il regolamento della colonia chiede che, entro un certo numero di cicli, lo scarto resti sotto 0,1 gradi per sempre. Ninfa cerca il primo ciclo che va bene. Serve $3/(2n+1)<0{,}1$, cioè $2n+1>30$, cioè $n\ge15$: infatti $a_{15}=3/31\approx0{,}097$, mentre $a_{14}=3/29\approx0{,}103$. Poiché la successione diminuisce, da $n=15$ in poi tutti gli scarti stanno sotto la tolleranza. Se il regolamento chiedesse 0,01 gradi, servirebbero 150 cicli: $a_{150}=3/301\approx0{,}00997$.

## Una tolleranza qualunque {#convergenza}

Gilberta scrive la definizione che raccoglie queste prove. Una successione $(a_n)$ tende al numero $L$ se
$$\text{per ogni }\varepsilon>0\ \text{esiste }N\ \text{tale che, per ogni }n\ge N,\quad |a_n-L|<\varepsilon.$$
La tolleranza $\varepsilon$ è un numero positivo qualunque, un decimo come un milionesimo. L'indice $N$ può dipendere dalla tolleranza, e una volta scelto deve controllare tutti i termini successivi. Per gli scarti del regolatore basta scegliere un intero $N\ge3/(2\varepsilon)$: per $n\ge N$ si ha $0<3/(2n+1)<3/(2N)\le\varepsilon$. Che un intero così grande esista sempre è la proprietà archimedea dei reali.

Ninfa propone di cercare un unico $N$ che vada bene per tutte le tolleranze. Gilberta le chiede di provare: ogni scarto è positivo, e per lo scarto $a_N$ basta la tolleranza $\varepsilon=a_N/2$ a far fallire quel $N$. Un unico indice per ogni tolleranza esisterebbe soltanto se lo scarto diventasse esattamente zero da un certo ciclo in poi. L'ordine delle due frasi conta: «per ogni tolleranza esiste un indice» dice che l'indice si adatta alla tolleranza; «esiste un indice per ogni tolleranza» chiederebbe di sceglierlo prima. È la stessa differenza fra «per ogni naturale esiste un naturale più grande», vero, ed «esiste un naturale più grande di tutti», falso.

Tarcisio confronta il regolatore con quello dei blocchi più nuovi, che a ogni ciclo dimezzano lo scarto: partendo da un grado, dopo $n$ cicli resta $2^{-n}$ gradi. Per la tolleranza di un centesimo bastano 7 cicli, perché $2^{-7}=1/128$; per un decimillesimo ne bastano 14. Con il vecchio regolatore, invece, dividere la tolleranza per dieci moltiplica per dieci i cicli necessari. Entrambe le successioni tendono a zero, e la definizione le tratta allo stesso modo; la rapidità con cui l'indice $N$ cresce al restringersi della tolleranza è un'informazione in più, decisiva per chi deve scegliere l'impianto.

La definizione dice anche quando una successione non converge. Il segnale di un relè che alterna acceso e spento, $(-1)^n$, vale 1 infinite volte, eppure resta lontano da 1: con la tolleranza 1, dopo qualunque indice compare ancora un termine, $-1$, a distanza 2. Un limite, quando esiste, è unico. Se ci fossero due limiti diversi $L$ e $M$, con la tolleranza $|L-M|/3$ si troverebbe un termine vicino a entrambi meno di un terzo della loro distanza, e la disuguaglianza triangolare darebbe $|L-M|<|L-M|$.

## Avvicinarsi a un punto {#funzione}

Per una funzione il ruolo dell'indice è preso dalla distanza dell'ingresso da un punto. Si scrive $\lim_{x\to a}f(x)=L$ se per ogni $\varepsilon>0$ esiste $\delta>0$ tale che, per ogni $x$ del dominio con $0<|x-a|<\delta$, si ha $|f(x)-L|<\varepsilon$. L'esclusione di $x=a$ permette di studiare la funzione vicino a un punto in cui non è definita. Tarcisio porta un esempio dal registro dei processori, dove una formula di taratura contiene il rapporto $(x^2-1)/(x-1)$, privo di valore in $x=1$. Per $x\ne1$ il rapporto vale $x+1$, e il suo limite per $x\to1$ è 2.

Gilberta mostra come si sceglie $\delta$ con $f(x)=x^2$ vicino a 2. Si ha $|x^2-4|=|x-2|\,|x+2|$. Imponendo prima $|x-2|<1$, l'ingresso sta fra 1 e 3 e $|x+2|<5$. Basta allora $\delta=\min\{1,\varepsilon/5\}$: con $|x-2|<\delta$ si ottiene $|x^2-4|<5\delta\le\varepsilon$. Per avere l'uscita entro un centesimo da 4, basta avere l'ingresso entro due millesimi da 2. La tolleranza sull'uscita si traduce in una tolleranza sull'ingresso.

I limiti rispettano la somma, il prodotto e il quoziente, quando il limite del denominatore è diverso da zero. Per la somma, se due errori sono ciascuno minori di $\varepsilon/2$, la loro somma è minore di $\varepsilon$, e si sceglie la più piccola delle due soglie. Vale anche il confronto: una successione stretta fra due successioni che tendono allo stesso limite tende anch'essa a quel limite.

## I reali sono completi {#completezza}

Ninfa chiede perché la successione $1$; $1{,}4$; $1{,}41$; $1{,}414$; … delle approssimazioni decimali di $\sqrt2$ debba avere un limite. Gilberta risponde con una proprietà dei reali che si assume come fondamentale, la completezza: ogni insieme non vuoto di reali limitato superiormente ha un estremo superiore reale, cioè un più piccolo maggiorante. L'estremo superiore può mancare nell'insieme: per l'intervallo aperto da 0 a 1 è 1.

Dalla completezza segue che ogni successione crescente e limitata converge. Se $L$ è l'estremo superiore dei suoi termini, il numero $L-\varepsilon$ non è un maggiorante, quindi qualche termine $a_N$ lo supera, e per la crescita lo superano tutti i termini successivi, che restano al di sotto di $L$. Le approssimazioni di $\sqrt2$ crescono e stanno sotto 2: hanno un limite reale. Fra i soli razionali quel limite mancherebbe, perché nessun razionale ha quadrato 2.

## Il livello di un serbatoio sferico {#bisezione}

Tarcisio presenta un problema pratico. I serbatoi d'acqua della colonia sono sfere, e il sensore di livello misura l'altezza $h$ dell'acqua dal fondo. Per un serbatoio di raggio 1 m, a che altezza l'acqua riempie un quarto del volume? Il volume d'acqua fino all'altezza $h$ è $\pi h^2(3-h)/3$, e un quarto del volume della sfera è $\pi/3$. Si cerca quindi $h$ con $h^2(3-h)=1$, cioè uno zero di
$$g(h)=h^3-3h^2+1\quad\text{fra }0\text{ e }1.$$
Si ha $g(0)=1$ e $g(1)=-1$. Gilberta enuncia il teorema degli zeri: se una funzione continua su un intervallo chiuso assume agli estremi valori di segno opposto, si annulla in almeno un punto interno.

La dimostrazione è anche un metodo di calcolo, la bisezione. Si divide l'intervallo a metà e si conserva la metà ai cui estremi la funzione ha segni opposti. Ninfa esegue i primi passi: $g(0{,}5)=0{,}375$, positivo, quindi lo zero sta fra 0,5 e 1; $g(0{,}75)\approx-0{,}266$, quindi fra 0,5 e 0,75; $g(0{,}625)\approx0{,}072$, quindi fra 0,625 e 0,75; $g(0{,}6875)\approx-0{,}093$, quindi fra 0,625 e 0,6875. Ogni passo dimezza l'intervallo: dopo dieci passi la sua ampiezza è $1/1024$ m, circa un millimetro. Lo zero è $h\approx0{,}653$ m, e Tarcisio segna il quarto di serbatoio a 65 cm dal fondo.

Gli intervalli ottenuti sono annidati: gli estremi sinistri crescono, quelli destri diminuiscono, e la loro distanza tende a zero. Per la completezza convergono allo stesso numero $c$. Se in $c$ la funzione fosse positiva, per la continuità sarebbe positiva anche vicino a $c$, dove invece entrano estremi in cui è negativa; lo stesso ragionamento esclude un valore negativo, e resta $g(c)=0$. Applicando il teorema a $f(x)-y$ si ottiene il teorema dei valori intermedi: una funzione continua su un intervallo assume ogni valore compreso fra due suoi valori.

Ninfa nota che entrambe le ipotesi servono. Una funzione che vale $-1$ per $x<0$ e $1$ per $x\ge0$ cambia segno senza annullarsi, perché salta. E la funzione $x^2-2$, considerata soltanto sui razionali fra 1 e 2, cambia segno senza annullarsi, perché nel suo dominio manca il punto $\sqrt2$. Il primo ostacolo è un salto nei valori, il secondo un vuoto nel dominio.

## Un massimo garantito {#weierstrass}

Il processore di un blocco consuma più energia in certe ore. Tarcisio vuole sapere se il consumo, che varia con continuità nel corso di un turno, raggiunge davvero un valore massimo, oppure se potrebbe avvicinarsi a un valore senza raggiungerlo mai. Gilberta risponde con il teorema di Weierstrass: una funzione continua su un intervallo chiuso e limitato raggiunge un massimo e un minimo. Le tre ipotesi lavorano tutte. La funzione $f(x)=x$ sull'intervallo aperto da 0 a 1 è continua e limitata, eppure manca entrambi i valori 0 e 1, che avvicina quanto si vuole. Sui reali è continua e cresce senza limite. Il teorema garantisce che il massimo esiste; trovarlo richiede altri strumenti, come la derivata. Tarcisio conclude che il picco di consumo di un turno esiste davvero, e che l'impianto di alimentazione si può dimensionare su quel valore, purché la misura del consumo sia continua e il turno abbia un inizio e una fine.

Ninfa prova con $f(x)=x(2-x)$, la portata di un ugello in funzione della sua apertura in unità opportune. Sull'intervallo chiuso da 0 a 2 il massimo vale 1, raggiunto in $x=1$, e il minimo vale 0, raggiunto agli estremi. Sull'intervallo aperto il massimo resta, perché $x=1$ è interno, mentre il minimo scompare: la funzione si avvicina a 0 senza raggiungerlo.

## Domande di controllo {#controllo}

::: esercizio Un'altra tolleranza [base]
Con lo scarto $a_n=3/(2n+1)$, da quale ciclo in poi lo scarto resta sotto 0,05 gradi?
>>> soluzione
Serve $2n+1>60$, cioè $n\ge30$: $a_{30}=3/61\approx0{,}049$, mentre $a_{29}=3/59\approx0{,}051$.
:::

::: esercizio Un limite senza valore [base]
Calcola $\lim_{x\to2}\frac{x^2-4}{x-2}$ e indica il valore da assegnare in 2 per rendere continua la funzione.
>>> soluzione
Per $x\ne2$ il rapporto vale $x+2$, che tende a 4. Assegnando il valore 4 in $x=2$ la funzione diventa continua.
:::

::: esercizio Un serbatoio a metà [medio]
Verifica con l'equazione $h^2(3-h)=2$ che metà del serbatoio sferico di raggio 1 m si raggiunge a $h=1$, e spiega il risultato con la simmetria.
>>> soluzione
$1^2\cdot(3-1)=2$. La sfera è simmetrica rispetto al piano equatoriale, che si trova a 1 m dal fondo: sotto e sopra c'è lo stesso volume.
:::
