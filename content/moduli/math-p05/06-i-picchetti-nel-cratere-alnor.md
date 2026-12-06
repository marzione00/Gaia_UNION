---
id: m06
titolo: I picchetti nel cratere Alnor
sottotitolo: Stima del numero di picchetti di una griglia quadrata che cadono dentro il bordo circolare di un cratere, con l'area del cerchio e una fascia di errore; poi i picchetti alla stessa distanza dal centro contati con gli interi gaussiani, la media che si avvicina a pi greco e le distanze che nella griglia non compaiono mai
tipo: stima
livello: applica
minuti: 40
luogo: raro:cratere
concetti: somme di due quadrati; interi gaussiani e unità; fattorizzazione unica e teorema di Wilson
fonti: Matematica di base, dispensa del corso, argomento avanzato P05 «Radici, campi e nuovi sistemi numerici», paragrafi «Norma, divisibilità e quattro unità», «Dalla divisione alla fattorizzazione» e «Quali interi sono somme di due quadrati»; il rilievo del cratere è di fantasia
---
## Una griglia sul fondo {#griglia}

Il cratere Alnor è largo 53 metri e profondo 5, con un bordo ancora netto, segno di un impatto recente. Un corpo che arriva da lontano colpisce il pianeta almeno alla velocità di fuga, 13,4 chilometri al secondo, e porta un'energia di circa 89 megajoule per ogni chilogrammo; poiché un impatto scava una cavità una ventina di volte più larga del corpo, quello che ha scavato Alnor misurava poco meno di tre metri. Lungo l'orlo si raccolgono ancora schegge metalliche di ferro e nichel.

Wanda Ricchiuti vuole misurare la profondità del cratere in molti punti per ricostruirne la forma, e decide di piantare un picchetto in ogni punto di una griglia quadrata di passo un metro, con un picchetto al centro del cratere. Prima di partire dalla colonia {{colonia}} deve sapere quanti picchetti portare. Chiede alla classe di Ermelinda Saporiti una stima: quanti punti della griglia cadono dentro il cerchio del bordo, di raggio 26,5 metri?

## Quanti picchetti dentro il bordo {#conteggio}

Kesiro propone un ragionamento rapido. Ogni picchetto si può pensare al centro di un quadratino di un metro quadrato, e i quadratini ricoprono il piano senza sovrapporsi. Il numero di picchetti dentro il cerchio dovrebbe quindi essere vicino all'area del cerchio in metri quadrati:
$$\pi\cdot26{,}5^2\approx2206.$$
Ermelinda chiede quanto ci si possa fidare di questa stima. L'errore viene dai quadratini tagliati dal bordo: alcuni hanno il centro dentro il cerchio e sporgono fuori, altri hanno il centro fuori e una parte dentro. Un quadratino ha diagonale $\sqrt2$, quindi ogni suo punto dista dal centro del quadratino al più $\sqrt2/2\approx0{,}71$ metri.

Ne segue una forchetta. Tutti i quadratini dei picchetti interni stanno dentro il cerchio di raggio $26{,}5+0{,}71$, e tutti i quadratini che toccano il cerchio di raggio $26{,}5-0{,}71$ hanno il centro dentro il bordo. Il numero di picchetti è quindi compreso fra
$$\pi\cdot25{,}79^2\approx2090\qquad\text{e}\qquad\pi\cdot27{,}21^2\approx2326.$$
L'ampiezza della forchetta è circa la lunghezza della circonferenza moltiplicata per $\sqrt2$, poco più di 230 picchetti, cioè circa il dieci per cento del totale. Il conteggio esatto, fatto da un programma che prova tutte le coppie di interi $(a,b)$ con $a^2+b^2\le702$, dà 2217 picchetti: la stima per area sbaglia di 11, molto meno di quanto la forchetta permetta. Wanda decide di portarne 2300.

Kesiro chiede perché l'errore vero sia così piccolo. Ermelinda spiega che lungo il bordo gli eccessi e i difetti si compensano in buona parte, e che il problema di stimare con precisione questo errore, per cerchi sempre più grandi, porta il nome di Gauss ed è ancora aperto. La forchetta ricavata con la diagonale del quadratino è grossolana; garantisce però il risultato senza alcun calcolo al computer.

## Picchetti alla stessa distanza {#cerchi}

Per ricostruire la forma del cratere, che è quasi simmetrica rispetto al centro, Wanda vuole confrontare le profondità dei picchetti che stanno alla stessa distanza dal centro. Un picchetto in posizione $(a,b)$ dista dal centro $\sqrt{a^2+b^2}$ metri, cioè la radice della norma dell'intero gaussiano $a+bi$. I picchetti a distanza $\sqrt n$ sono gli interi gaussiani di norma $n$.

Per $n=25$ la classe trova 12 picchetti: i quattro sugli assi, $(\pm5,0)$ e $(0,\pm5)$, e gli otto come $(3,4)$, $(4,3)$ con tutti i segni. Per $n=65$ ne trova 16, perché $65=4^2+7^2=8^2+1^2$, e ogni coppia dà otto picchetti con scambi e segni. Ermelinda collega il conteggio alla fattorizzazione. In $\mathbb Z[i]$ si ha $5=(2+i)(2-i)$ e $13=(3+2i)(3-2i)$, e un intero gaussiano di norma 65 si ottiene scegliendo un fattore di 5 e uno di 13, poi moltiplicando per una delle quattro unità. Le scelte sono $2\cdot2\cdot4=16$. La fattorizzazione unica garantisce che non ci siano altri modi.

C'è anche una formula, dovuta a Jacobi: il numero di coppie con $a^2+b^2=n$ è quattro volte la differenza fra il numero dei divisori di $n$ della forma $4k+1$ e quello dei divisori della forma $4k+3$. Per 65 i divisori 1, 5, 13 e 65 sono tutti della prima forma, e si ottiene $4\cdot4=16$. Per 325, che ha i divisori 1, 5, 13, 25, 65 e 325, si ottengono 24 picchetti; per 21, con i divisori 1, 3, 7 e 21, si ottiene $4\cdot(2-2)=0$.

## Una media che si avvicina a pi greco {#media}

Kesiro nota che alcuni cerchi contengono molti picchetti e altri nessuno. Ermelinda chiede la media. Escludendo il picchetto centrale, i 2216 picchetti si distribuiscono sulle 702 possibili norme da 1 a 702, e la media è
$$\frac{2216}{702}\approx3{,}16.$$
La coincidenza con $\pi$ ha una ragione semplice: il numero di picchetti con norma fino a $N$ è circa l'area $\pi N$ del cerchio di raggio $\sqrt N$, e dividendo per $N$ resta $\pi$. Il conteggio dei picchetti nel cratere è quindi anche una misura sperimentale di pi greco, con un errore di qualche centesimo.

La media però nasconde una distribuzione molto irregolare. Le norme che compaiono davvero sono poche: fra 1 e 702 soltanto 240 interi sono somme di due quadrati, contando anche i quadrati perfetti, circa un terzo. Fra 1 e 100 sono 43, fra 1 e 1000 sono 330. La proporzione scende lentamente al crescere dei numeri, perché un intero grande ha più occasioni di contenere un primo della forma $4k+3$ con esponente dispari. Su ogni cerchio effettivamente occupato, quindi, i picchetti sono in media più di nove.

## Distanze che non compaiono {#mancanti}

Wanda chiede infine se le profondità si possano confrontare fra picchetti a distanza $\sqrt{702}$ dal centro, appena dentro il bordo. La classe applica il criterio dei due quadrati: $702=2\cdot3^3\cdot13$ contiene il primo 3 con esponente dispari, e nessun picchetto della griglia sta a quella distanza. Lo stesso vale per 700, che contiene 7 con esponente uno. Invece $697=17\cdot41$ e $689=13\cdot53$ sono prodotti di primi della forma $4k+1$, e i loro cerchi contengono 16 picchetti ciascuno. Wanda sceglie per i confronti i cerchi più affollati, come quelli di norma 325 e 625, che contengono rispettivamente 24 e 20 picchetti.

## Che cosa resta {#bilancio}

L'area del cerchio stima il numero di punti della griglia con un errore che una fascia larga quanto la diagonale di un quadratino tiene sotto controllo, e in pratica l'errore è molto più piccolo. I punti alla stessa distanza dal centro sono gli interi gaussiani di una stessa norma, e la fattorizzazione unica li conta; la loro media tende a pi greco, mentre le singole distanze si affollano o mancano secondo i primi della forma $4k+3$.

## Domande di controllo {#controllo}

::: esercizio Una stima per un cratere più piccolo [base]
Stima quanti punti di una griglia di passo un metro cadono in un cerchio di raggio 10 metri, e indica la forchetta ottenuta con la diagonale del quadratino.
>>> soluzione
L'area è $\pi\cdot100\approx314$. La forchetta va da $\pi\cdot9{,}29^2\approx271$ a $\pi\cdot10{,}71^2\approx360$. Il conteggio esatto dà 317.
:::

::: esercizio Picchetti sul cerchio di norma 50 [medio]
Quanti punti della griglia hanno $a^2+b^2=50$? Verifica con la formula di Jacobi.
>>> soluzione
$50=1+49=25+25$. La coppia $(1,7)$ dà otto punti con scambi e segni, la coppia $(5,5)$ ne dà quattro: in tutto 12. I divisori di 50 sono 1, 2, 5, 10, 25 e 50; quelli dispari, 1, 5 e 25, sono tutti della forma $4k+1$, e $4\cdot3=12$.
:::

::: esercizio Un cerchio vuoto [medio]
Spiega perché nessun punto della griglia sta a distanza $\sqrt{147}$ dall'origine.
>>> soluzione
$147=3\cdot7^2$ contiene il primo 3, della forma $4k+3$, con esponente dispari. Per il criterio dei due quadrati 147 non è somma di due quadrati.
:::
