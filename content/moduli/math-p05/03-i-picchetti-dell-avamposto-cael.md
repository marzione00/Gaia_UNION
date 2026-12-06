---
id: m03
titolo: I picchetti dell'avamposto Cael
sottotitolo: Capitolo di approfondimento su due modi di leggere un numero primo, a partire dai rilievi sulla cima di una mesa e dai pacchetti di un ponte radio; la fattorizzazione unica negli interi gaussiani e il teorema di Wilson, il criterio che dice quali interi sono somme di due quadrati, poi la valutazione p-adica con la distanza ultrametrica, gli interi p-adici e la loro completezza, il sollevamento di Hensel e il passo di Newton letto con due distanze
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:avamposto
concetti: fattorizzazione unica e teorema di Wilson; somme di due quadrati; valutazione e distanza p-adica; interi p-adici e completezza; sollevamento di Hensel; metodo di Newton in due distanze
fonti: Matematica di base, dispensa del corso, argomento avanzato P05 «Radici, campi e nuovi sistemi numerici», paragrafi «Dalla divisione alla fattorizzazione», «Quali interi sono somme di due quadrati», «Una disuguaglianza più forte di quella triangolare», «Conservare tutte le congruenze compatibili», «Una somma crescente che si avvicina a meno uno», «Sollevare una radice da una cifra alla successiva» e «La correzione di Newton attraverso due distanze», e problemi AV-P05.03 e AV-P05.04; i rilievi e il ponte radio dell'avamposto sono di fantasia
---
## Picchetti sulla cima di una mesa {#picchetti}

L'avamposto Cael sorge a un chilometro dalla colonia {{colonia}}, ai piedi di una mesa. Vi lavorano tre ricercatori, che studiano l'età degli strati di roccia e una specie che cresce soltanto sul pianeta, e i loro dati arrivano alla colonia attraverso un ponte radio. Wanda Ricchiuti, che dirige i rilievi, ha piantato sulla cima piatta della mesa una griglia di picchetti a un metro di distanza l'uno dall'altro, per cartografare gli affioramenti. La distanza fra due picchetti che differiscono di $a$ passi in una direzione e di $b$ nell'altra è $\sqrt{a^2+b^2}$ metri.

Ermelinda Saporiti chiede alla classe quali quadrati di distanze compaiano davvero fra due picchetti. Kesiro elenca i primi: 1, 2, 4, 5, 8, 9, 10, 13, e nota che 3, 6, 7, 11 e 12 mancano. Per i numeri come 3, 7 e 11 la ragione è semplice: un quadrato lascia resto 0 oppure 1 nella divisione per 4, quindi una somma di due quadrati lascia resto 0, 1 o 2, mai 3. Per i primi della forma $4k+1$, come 5, 13, 17 e 29, Kesiro trova sempre una coppia: $5=1+4$, $13=4+9$, $17=1+16$, $29=4+25$. Ermelinda annuncia che per dimostrare che la coppia esiste sempre serve l'aritmetica del reticolo degli interi gaussiani.

## Fattori irriducibili {#fattorizzazione}

Un intero gaussiano diverso da zero e dalle unità si dice irriducibile se in ogni sua fattorizzazione uno dei fattori è un'unità. La divisione con resto del reticolo permette di dimostrare la proprietà che rende utili gli irriducibili: se un irriducibile $\pi$ divide un prodotto $ab$, divide almeno uno dei due fattori. Infatti, se $\pi$ non divide $a$, il massimo comun divisore di $\pi$ e $a$ è un'unità, e la relazione di Bézout dà $u\pi+va=1$. Moltiplicando per $b$ si ottiene $u\pi b+vab=b$, e il primo membro è divisibile per $\pi$.

Ogni elemento diverso da zero e dalle unità si scrive come prodotto di irriducibili: se non lo è già, si scompone in due fattori di norma almeno 2 e minore della norma iniziale, e si ragiona per induzione sulla norma. La proprietà appena dimostrata rende la scomposizione unica a meno dell'ordine e delle unità: un irriducibile della prima scomposizione divide un fattore della seconda, quindi ne è associato, e lo si può cancellare. Il reticolo ha una fattorizzazione unica, sostenuta dalla geometria dell'arrotondamento.

## Una radice di meno uno {#wilson}

Per un primo $p$, fra i resti non nulli modulo $p$ ognuno si accoppia con il proprio inverso, tranne 1 e $p-1$, che coincidono con il proprio inverso. Il prodotto di tutti i resti diversi da zero vale quindi $-1$, e questo è il teorema di Wilson, $(p-1)!\equiv-1\pmod p$. Se $p=4k+1$, si raggruppano i fattori $j$ e $p-j\equiv-j$; i $2k$ cambi di segno si compensano, e resta
$$\big((2k)!\big)^2\equiv-1\pmod p.$$
Esiste quindi un intero $t$ con $t^2+1$ divisibile per $p$.

Ora si calcola nel reticolo un massimo comun divisore $\delta$ di $p$ e $t+i$. Non è un'unità, altrimenti da una relazione $Ap+B(t+i)=1$, moltiplicata per $t-i$, seguirebbe che $p$ divide $t-i$, impossibile perché la parte immaginaria di $t-i$ è $-1$. Non è neppure associato a $p$, perché $p$ non divide $t+i$. La norma di $\delta$ divide $N(p)=p^2$, è maggiore di 1 e minore di $p^2$: vale $p$. Scrivendo $\delta=a+bi$ si ottiene $p=a^2+b^2$.

Wanda prova con $p=13$, per cui $k=3$ e $(2k)!=720\equiv5\pmod{13}$; infatti $5^2+1=26$. L'algoritmo di Euclide dà
$$13=(2-i)(5+i)+(2+3i),\qquad 5+i=(1-i)(2+3i),$$
e il massimo comun divisore $2+3i$ ha norma $4+9=13$. La coppia di quadrati è uscita da una radice di $-1$ modulo 13 e da due divisioni nel reticolo, senza alcun tentativo.

## Il criterio dei due quadrati {#criterio}

Un intero positivo $n$ è somma di due quadrati esattamente quando ogni primo della forma $4k+3$ compare nella sua fattorizzazione con esponente pari. Per la necessità, se un primo $\ell\equiv3\pmod4$ divide $a^2+b^2$ senza dividere $b$, il quoziente $a/b$ fra i resti modulo $\ell$ sarebbe un elemento $t$ con $t^2=-1$. Il piccolo teorema di Fermat darebbe $1=t^{\ell-1}=(-1)^{(\ell-1)/2}=-1$, perché $(\ell-1)/2$ è dispari. Quindi $\ell$ divide $b$, poi anche $a$, e $\ell^2$ si estrae dalla somma; ripetendo, l'esponente di $\ell$ risulta pari. Per la sufficienza bastano le norme: $2=N(1+i)$, ogni primo $4k+1$ è una norma, e $\ell^{2r}=N(\ell^r)$. Il prodotto degli interi gaussiani corrispondenti ha norma $n$, e in coordinate la moltiplicatività è l'identità
$$(a^2+b^2)(c^2+d^2)=(ac-bd)^2+(ad+bc)^2.$$

Sulla mesa la distanza al quadrato 65 compare due volte in modi diversi, perché $65=5\cdot13$ e si possono scegliere fattori coniugati diversi: $(2+i)(3+2i)=4+7i$ e $(2+i)(3-2i)=8-i$ danno $65=4^2+7^2=8^2+1^2$. La distanza al quadrato 75 invece manca, perché $75=3\cdot5^2$ contiene il primo 3 con esponente dispari. Wanda conclude che la griglia non contiene due picchetti a distanza $\sqrt{75}$ metri, per quanto la si estenda.

## Strati di precisione {#padici}

Vittorino Sgarbossa, che cura il ponte radio, porta un altro problema. I pacchetti di dati portano un numero d'ordine scritto in binario, e a volte arrivano soltanto le ultime cifre. Due numeri d'ordine che coincidono nelle ultime dieci cifre binarie differiscono per un multiplo di $2^{10}$, e per il ponte radio sono più confondibili di due numeri che differiscono di 1. Ermelinda propone di misurare la vicinanza con la divisibilità. Fissato un primo $p$, ogni razionale non nullo si scrive $x=p^k\,a/b$ con $a$ e $b$ non divisibili per $p$; l'esponente $k$ è la valutazione $v_p(x)$, e si pone
$$|x|_p=p^{-v_p(x)},\qquad |0|_p=0,\qquad d_p(x,y)=|x-y|_p.$$
Per esempio $72/25=2^3\cdot9/25$ ha valore assoluto 2-adico $1/8$ e valore assoluto 5-adico 25.

Poiché gli esponenti si sommano nei prodotti, $|xy|_p=|x|_p|y|_p$. Per la somma, se $x=p^ru$ e $y=p^sv$ con $r\le s$, si ha $x+y=p^r(u+p^{s-r}v)$, e la parentesi non introduce potenze negative di $p$. Ne segue la disuguaglianza ultrametrica
$$|x+y|_p\le\max\big(|x|_p,|y|_p\big),$$
più forte di quella triangolare. Ogni triangolo ha due lati massimi uguali: con $p=3$, $d_3(1,10)=1/9$, mentre $d_3(10,4)=d_3(1,4)=1/3$. Fra interi, $d_p(x,y)\le p^{-n}$ significa $x\equiv y\pmod{p^n}$: una palla raccoglie una classe di resto, e ogni cifra in più la divide in $p$ classi più piccole. Wanda riconosce una struttura familiare: come uno strato contiene sottostrati sempre più sottili, ogni classe contiene classi più fini, e due palle dello stesso raggio coincidono oppure sono disgiunte.

Un intero $p$-adico conserva un resto $r_n$ modulo $p^n$ per ogni $n$, con la compatibilità $r_{n+1}\equiv r_n\pmod{p^n}$. L'insieme di queste successioni si indica con $\mathbb Z_p$. La compatibilità equivale a scegliere una cifra alla volta, a partire dalle potenze più basse: $x=a_0+a_1p+a_2p^2+\dots$, e somme e prodotti si calcolano a ogni livello riducendo modulo $p^n$. Una successione di Cauchy in questa distanza ha, per ogni $n$, i resti modulo $p^n$ definitivamente uguali, e quei resti definiscono il limite: lo spazio è completo. Ammettendo un numero finito di potenze negative si ottiene il campo $\mathbb Q_p$, un completamento dei razionali diverso dai reali.

La differenza si vede subito. Le somme $1+2+\dots+2^N=2^{N+1}-1$ crescono senza limite nei reali, eppure $|(2^{N+1}-1)-(-1)|_2=2^{-(N+1)}$ tende a zero, e in $\mathbb Q_2$ vale $1+2+4+8+\dots=-1$. Le somme finite sono le stesse; è cambiata la nozione di vicinanza secondo cui si avvicinano a un limite. Anche una frazione ordinaria può richiedere infinite cifre. In $\mathbb Z_2$ il numero 3 è un'unità, e i suoi inversi modulo 2, 4, 8, 16, 32 e 64 sono 1, 3, 3, 11, 11 e 43. Quando il rappresentante si ripete, la cifra nuova è zero, e lo sviluppo completo è $1/3=1+2+2^3+2^5+\dots$, che si giustifica con la somma geometrica di ragione 4, la cui potenza $4^{N}$ tende a zero nella distanza 2-adica.

## Una radice cifra dopo cifra {#hensel}

Ermelinda costruisce in $\mathbb Z_5$ una radice di $x^2=6$ con resto iniziale 1. Se $r_n^2\equiv6\pmod{5^n}$, si cerca $r_{n+1}=r_n+c\,5^n$. Sviluppando il quadrato modulo $5^{n+1}$ il termine $c^2\,5^{2n}$ scompare, e resta la congruenza lineare
$$2r_n\,c\equiv\frac{6-r_n^2}{5^n}\pmod5,$$
che ha una sola soluzione $c$, perché $2r_n\equiv2$ è invertibile modulo 5. Da $r_1=1$ si ottengono $r_2=16$, $r_3=16$, $r_4=516$ e $r_5=1766$: la radice comincia con le cifre $1,3,0,4,2$. È il sollevamento di Hensel, che vale per ogni polinomio $f$ a coefficienti interi quando $f(r_1)\equiv0$ e la derivata $f'(r_1)$ non è divisibile per $p$. Senza quest'ultima ipotesi la conclusione può cadere in due modi opposti. Per $x^2-2$ il resto 0 è una radice modulo 2, eppure né 0 né 2 hanno quadrato congruo a 2 modulo 4. Per $x^2-1$ il resto 1 ammette invece due prosecuzioni modulo 4, cioè 1 e 3. Possono mancare prosecuzioni oppure essercene più d'una.

La stessa correzione si può fare in un solo colpo con la formula $x_{\text{nuovo}}=x-f(x)/f'(x)$, il passo di Newton. Se $f(x)$ è divisibile per $p^n$ e $f'(x)$ è un'unità $p$-adica, il nuovo residuo è divisibile per $p^{2n}$: le cifre corrette raddoppiano a ogni passo. Per $f(x)=x^2-6$ partendo da $x_0=1$ si ottengono $x_1=7/2$ e $x_2=73/28$, con residui $-5$, $25/4$ e $625/784$, di valutazione 5-adica 1, 2 e 4. Vittorino nota che, misurati con il valore assoluto usuale, i residui passano da 5 a 6,25 prima di scendere sotto 1, mentre il loro valore assoluto 5-adico scende a ogni passo, da $1/5$ a $1/25$ e poi a $1/625$. Nei reali la successione si avvicina comunque a $\sqrt6\approx2{,}449$, con un primo passo che la porta oltre la radice. La formula è comune; sono le due distanze a decidere in quale senso essa migliora un'approssimazione.

Cambiare distanza non rende risolubile ogni equazione. L'equazione $x^2=-1$ è priva di soluzioni in $\mathbb Q_2$. Una soluzione sarebbe un'unità 2-adica, e il quadrato di un dispari vale 1 modulo 4, mentre $-1\equiv3$. In $\mathbb Z_5$ invece la stessa equazione ha una radice che comincia con 2, perché $2^2+1=5$.

## Domande di controllo {#controllo}

::: esercizio Tre è irriducibile [base]
Dimostra che 3 è irriducibile in $\mathbb Z[i]$, mentre 2 non lo è.
>>> soluzione
Se $3=uv$ con due fattori che non sono unità, le norme sarebbero interi maggiori di 1 con prodotto 9, quindi entrambe uguali a 3, impossibile perché $a^2+b^2$ non vale mai 3. Invece $2=(1+i)(1-i)=-i(1+i)^2$, e $1+i$ ha norma 2.
:::

::: esercizio Somma di due quadrati o no [medio]
Stabilisci quali fra 45, 75 e 221 sono somme di due quadrati, e per quelli possibili costruisci una rappresentazione con prodotti gaussiani.
>>> soluzione
$45=3^2\cdot5$ va bene: $3(2+i)=6+3i$ dà $45=36+9$. $75=3\cdot5^2$ è escluso, perché 3 ha esponente dispari. $221=13\cdot17$, e $(3+2i)(4+i)=10+11i$ dà $221=100+121$.
:::

::: esercizio Un triangolo 3-adico [medio]
Calcola le distanze 3-adiche fra 2, 11 e 29 e verifica che il triangolo ha due lati massimi uguali.
>>> soluzione
Le differenze sono 9, 27 e 18: $d_3(2,11)=1/9$, $d_3(2,29)=1/27$ e $d_3(11,29)=1/9$. I due lati massimi valgono entrambi $1/9$.
:::

::: esercizio Una radice di meno uno fra i 5-adici [avanzato]
Costruisci i primi tre resti della radice 5-adica di $x^2=-1$ che comincia con 2, e verifica l'ultimo.
>>> soluzione
Da $r_1=2$, la congruenza $4c\equiv(-1-4)/5=-1\equiv4$ dà $c=1$ e $r_2=7$. Poi $14c\equiv(-1-49)/25=-2\equiv3$, cioè $4c\equiv3$ e $c=2$: $r_3=57$. Infatti $57^2+1=3250=26\cdot125$.
:::
