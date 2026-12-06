---
id: m07
titolo: Tre identità sotto il monolite Zaza
sottotitolo: Tre dimostrazioni complete, con l'enunciato separato dalla prova; la formula di inversione della trasformata discreta di Fourier con l'identità di Parseval, il teorema che trasforma la convoluzione circolare in un prodotto, e la condizione di stabilità dello schema esplicito per la diffusione con il principio del massimo
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:inselberg
concetti: radici dell'unità e ortogonalità; ricostruzione e identità di Parseval; convoluzione e prodotto di polinomi; schema esplicito e condizione di stabilità; trasformata discreta di Fourier
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», paragrafi «Somme che si cancellano per simmetria», «Quattro campioni, quattro frequenze», «La stessa energia in coordinate diverse», «Moltiplicare polinomi attraverso le frequenze» e «Conservare la quantità mentre diminuiscono i contrasti»; la sosta sotto il monolite è di fantasia
---
## Lastre che si staccano {#monolite}

Il monolite Zaza è un blocco di granito alto 51 metri e lungo 182, rimasto in piedi mentre l'erosione portava via le rocce intorno, più fratturate. Alla base la roccia regge una pressione di circa 1,6 megapascal; alleggerita dal peso delle rocce erose, la superficie si espande appena e si stacca in lastre curve, una dopo l'altra. La classe di Gelsomina Rapisarda si ripara all'ombra della parete durante un'escursione dalla colonia {{colonia}}, nelle ore più calde del lungo giorno. Olindo Ceccarelli chiede di completare tre dimostrazioni che nei capitoli erano rimaste allo stato di schizzo.

## Prima prova: tornare ai campioni senza perdere energia {#inversione}

**Enunciato.** Sia $x_0,\dots,x_{N-1}$ una sequenza di numeri complessi e sia $X_k=\sum_jx_je^{-2\pi ikj/N}$ la sua trasformata discreta. Allora, per ogni $j$,
$$x_j=\frac1N\sum_{k=0}^{N-1}X_ke^{2\pi ikj/N},\qquad\sum_{j=0}^{N-1}|x_j|^2=\frac1N\sum_{k=0}^{N-1}|X_k|^2.$$

**Dimostrazione.** Si comincia dalla relazione delle radici dell'unità: per un intero $m$, la somma $\sum_{k=0}^{N-1}e^{2\pi ikm/N}$ vale $N$ se $N$ divide $m$, perché ogni termine vale 1, e vale zero altrimenti, perché è una somma geometrica di rapporto $e^{2\pi im/N}\ne1$ con $N$-esima potenza uguale a 1. Sostituendo la definizione dei coefficienti nel membro destro della prima formula, con un indice $h$ per i campioni, e scambiando le due somme finite, si ottiene
$$\frac1N\sum_hx_h\sum_ke^{2\pi ik(j-h)/N}.$$
Per $h$ e $j$ fra 0 e $N-1$ il numero $N$ divide $j-h$ soltanto se $h=j$, quindi la somma interna vale $N$ per $h=j$ e zero negli altri casi, e resta $x_j$. Per la seconda formula si scrive $|X_k|^2=X_k\overline{X_k}=\sum_j\sum_hx_j\overline{x_h}e^{2\pi ik(h-j)/N}$, si somma su $k$ e si scambiano le somme: la somma su $k$ seleziona di nuovo i termini con $h=j$, ciascuno moltiplicato per $N$. Si ottiene $\sum_k|X_k|^2=N\sum_j|x_j|^2$.

Olindo controlla le formule su $x=(1,0,-1,0)$, con trasformata $(0,2,0,2)$: l'inversa dà $\frac14(2i^j+2(-i)^j)=\cos(\pi j/2)$, e le energie valgono 2 e $8/4$. Gelsomina sottolinea che la prova vale per qualunque sequenza, regolare o irregolare, perché è un'identità fra somme finite. Aggiunge una lettura geometrica: la trasformata è il prodotto per una matrice le cui colonne sono le oscillazioni $u_k$, a due a due perpendicolari e tutte di lunghezza $\sqrt N$. Divisa per $\sqrt N$, la matrice conserva le lunghezze e gli angoli come una rotazione nello spazio complesso a $N$ dimensioni; l'identità di Parseval dice proprio questo, e il fattore $1/N$ nasce dalla normalizzazione scelta.

## Seconda prova: la convoluzione diventa un prodotto {#convoluzione}

**Enunciato.** Siano $a$ e $b$ due sequenze di lunghezza $N$, con trasformate $A$ e $B$, e sia $c_j=\sum_ra_rb_{(j-r)\bmod N}$ la loro convoluzione circolare. Allora la trasformata di $c$ è il prodotto termine per termine: $C_k=A_kB_k$.

**Dimostrazione.** Per definizione, ponendo $\omega=e^{-2\pi i/N}$,
$$C_k=\sum_jc_j\omega^{kj}=\sum_j\sum_ra_rb_{(j-r)\bmod N}\,\omega^{kj}.$$
Si sostituisce l'indice $j$ con $s=(j-r)\bmod N$. Per ogni $r$ fissato, quando $j$ percorre tutti gli indici da 0 a $N-1$ anche $s$ li percorre tutti, una volta ciascuno. Poiché $\omega^N=1$, vale $\omega^{kj}=\omega^{k(r+s)}=\omega^{kr}\omega^{ks}$, anche quando $r+s$ supera $N-1$. La doppia somma si separa quindi nel prodotto
$$C_k=\Big(\sum_ra_r\omega^{kr}\Big)\Big(\sum_sb_s\omega^{ks}\Big)=A_kB_k.$$

Gelsomina ne ricava il metodo per moltiplicare polinomi. I coefficienti del prodotto di due polinomi sono la convoluzione ordinaria dei loro coefficienti. Se la lunghezza $N$ è almeno la somma dei gradi più uno, e si completano le sequenze con zeri, nessun termine torna circolarmente all'inizio, e la convoluzione circolare coincide con quella ordinaria. Per $1+2x$ e $3+x$, con $N=4$, le sequenze $(1,2,0,0)$ e $(3,1,0,0)$ danno $(3,7,2,0)$, cioè $3+7x+2x^2$. Con $N=2$ il termine di secondo grado si sommerebbe al termine noto, e si otterrebbe $(5,7)$. Olindo verifica il teorema sui numeri: le trasformate di $(1,2,0,0)$ e di $(3,1,0,0)$ sono $(3,\,1-2i,\,-1,\,1+2i)$ e $(4,\,3-i,\,2,\,3+i)$, e i loro prodotti valgono $12$, $1-7i$, $-2$ e $1+7i$. La trasformata di $(3,7,2,0)$, calcolata direttamente, dà gli stessi quattro numeri: per esempio $C_1=3-7i-2=1-7i$. Con l'algoritmo veloce, che calcola una trasformata con un numero di operazioni proporzionale a $N\log_2N$, il prodotto di due polinomi di grado alto diventa molto più rapido del calcolo diretto, che richiede un numero di operazioni proporzionale a $N^2$.

## Terza prova: uno schema che non amplifica {#stabilita}

**Enunciato.** Sulla griglia periodica di $N$ punti, lo schema $u_j^{n+1}=(1-2r)u_j^n+r\,u_{j-1}^n+r\,u_{j+1}^n$ moltiplica la componente di frequenza $\theta=2\pi k/N$ per il fattore $g(\theta)=1-4r\sin^2(\theta/2)$. Per $r\ge0$ tutti i fattori hanno valore assoluto al massimo 1 se e soltanto se $r\le\frac12$. In questo caso vale anche il principio del massimo: ogni nuovo valore è compreso fra il minimo e il massimo dei valori precedenti.

**Dimostrazione.** Si applica lo schema alla componente $u_j^n=e^{ij\theta}$. I due vicini valgono $e^{i(j\mp1)\theta}=e^{ij\theta}e^{\mp i\theta}$, e il nuovo valore è
$$e^{ij\theta}\big(1-2r+r(e^{-i\theta}+e^{i\theta})\big)=e^{ij\theta}\big(1-2r+2r\cos\theta\big)=e^{ij\theta}\big(1-4r\sin^2(\theta/2)\big),$$
per la formula $1-\cos\theta=2\sin^2(\theta/2)$. Poiché $0\le\sin^2(\theta/2)\le1$, con $r\ge0$ il fattore $g$ non supera 1, e il suo valore minimo, raggiunto per la componente alternata con $\theta=\pi$, è $1-4r$. Questo valore è maggiore o uguale a $-1$ se e soltanto se $r\le\frac12$. Per il principio del massimo: se $0\le r\le\frac12$, i tre pesi $1-2r$, $r$, $r$ sono non negativi e sommano a 1, quindi il nuovo valore è una media pesata dei tre precedenti e sta fra il loro minimo e il loro massimo.

Olindo calcola alcuni valori del fattore per $r=\frac14$: vale 1 per la componente costante, circa 0,93 per un'oscillazione di dodici punti, cioè con $\theta=\pi/6$, e 0 per la componente alternata, che viene cancellata in un solo passo. Con $r=\frac12$ il fattore della componente alternata vale $-1$: il suo modulo resta costante e il segno cambia a ogni passo, al confine fra stabilità e instabilità. Poi verifica la soglia con $r=\frac34$: la componente alternata viene moltiplicata per $1-3=-2$, e un profilo inizialmente quasi liscio, con un piccolo disturbo alternato, sviluppa oscillazioni che raddoppiano a ogni passo. Gelsomina aggiunge che la conservazione della somma vale per ogni $r$, perché la componente costante, con $\theta=0$, ha fattore 1: lo schema instabile conserva la quantità totale mentre ne distrugge la distribuzione.

Gelsomina confronta il fattore dello schema con quello dell'equazione continua. Nell'equazione del calore una componente di frequenza spaziale $\kappa$ viene moltiplicata, in un tempo $\Delta t$, per $e^{-D\kappa^2\Delta t}$, sempre compreso fra 0 e 1. Sulla griglia, con $\theta=\kappa\,\Delta x$, il fattore dello schema è $1-4r\sin^2(\theta/2)$, che per $\theta$ piccolo vale circa $1-r\theta^2=1-D\kappa^2\Delta t$, i primi due termini dello sviluppo dell'esponenziale. Per le frequenze basse lo schema imita bene la diffusione; per quelle vicine alla più alta rappresentabile se ne allontana, e la condizione su $r$ serve proprio a impedire che le amplifichi.

## Che cosa resta {#bilancio}

Le tre prove poggiano sulla stessa relazione: la somma delle radici dell'unità, che vale $N$ o zero. Essa rende invertibile la trasformata e ne garantisce la conservazione dell'energia, separa la convoluzione in un prodotto di trasformate e permette di calcolare il fattore con cui uno schema numerico moltiplica ogni frequenza. Una volta scritto un problema nelle coordinate delle frequenze, ogni componente si tratta per conto proprio.

## Domande di controllo {#controllo}

::: esercizio Un'inversa di due campioni [base]
Per $N=2$ e $x=(3,1)$, calcola la trasformata e verifica la formula di inversione e l'identità di Parseval.
>>> soluzione
$X_0=3+1=4$ e $X_1=3-1=2$. L'inversa dà $x_0=\frac12(4+2)=3$ e $x_1=\frac12(4-2)=1$. Le energie valgono $9+1=10$ e $(16+4)/2=10$.
:::

::: esercizio Un prodotto con gli zeri [medio]
Quale lunghezza minima serve per ottenere con la convoluzione circolare il prodotto di due polinomi di gradi 3 e 4? Che cosa accade con una lunghezza di 6?
>>> soluzione
Il prodotto ha grado 7 e otto coefficienti, quindi serve $N\ge8$. Con $N=6$ i coefficienti di grado 6 e 7 si sommerebbero a quelli di grado 0 e 1.
:::

::: esercizio Il fattore per un quarto di giro [medio]
Con $r=\frac12$, quanto vale il fattore $g(\theta)$ per $\theta=\pi/2$ e per $\theta=\pi$?
>>> soluzione
$g(\pi/2)=1-2\sin^2(\pi/4)=1-1=0$ e $g(\pi)=1-2=-1$: la componente alternata conserva il modulo e cambia segno a ogni passo, al limite della stabilità.
:::
