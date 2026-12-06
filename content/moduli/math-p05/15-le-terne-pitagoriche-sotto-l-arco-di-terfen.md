---
id: m15
titolo: Le terne pitagoriche sotto l'arco di Terfen
sottotitolo: Ponte fra l'aritmetica degli interi gaussiani e il rilievo topografico di un arco di roccia; gli angoli retti tracciati con una corda a nodi, le terne pitagoriche ottenute come quadrati di interi gaussiani, la fattorizzazione unica che le produce tutte, i punti razionali della circonferenza e la scelta del triangolo che sbaglia meno
tipo: ponte
livello: applica
minuti: 40
luogo: raro:arco
concetti: interi gaussiani e unità; somme di due quadrati; fattorizzazione unica e teorema di Wilson
fonti: Matematica di base, dispensa del corso, argomento avanzato P05 «Radici, campi e nuovi sistemi numerici», paragrafi «Norma, divisibilità e quattro unità», «Dalla divisione alla fattorizzazione» e «Quali interi sono somme di due quadrati»; il rilievo dell'arco è di fantasia
---
## Un arco da sorvegliare {#arco}

L'arco di Terfen è largo 38 metri e alto 27. L'acqua e il vento lo hanno scavato in uno strato di roccia tenera, sotto uno strato più resistente che oggi forma la volta. Il peso della volta comprime la roccia lungo la curva, come accade ai conci di un arco di pietra, e l'arco resiste finché la sua forma segue la linea lungo cui si trasmettono le spinte. Su questo pianeta la gravità è 1,20 volte quella terrestre, e a parità di roccia e di forma un arco regge soltanto se è più piccolo, nella stessa proporzione, di uno terrestre. Gli archi di Terfen sono quindi osservati con attenzione: un piccolo spostamento delle basi può annunciare un crollo.

Wanda Ricchiuti deve installare una rete di capisaldi attorno all'arco, per misurarne ogni anno la posizione. Il teodolite della colonia {{colonia}} è in riparazione, e i primi capisaldi vanno tracciati con nastri e corde. Il problema pratico è tracciare angoli retti sul terreno con la massima precisione possibile. Kesiro, che accompagna la squadra, propone il metodo più antico.

## Angoli retti con una corda {#corda}

Una corda chiusa con dodici nodi equidistanti, tesa a formare un triangolo con lati di tre, quattro e cinque intervalli, ha un angolo retto fra i due lati più corti. È il viceversa del teorema di Pitagora: un triangolo con lati $a$, $b$, $c$ e $a^2+b^2=c^2$ è rettangolo. La corda funziona perché $3^2+4^2=5^2$ è un'uguaglianza fra interi, e gli interi si contano senza strumenti di misura.

Wanda osserva che la terna 3, 4, 5 è la più piccola, e che triangoli più grandi danno angoli più precisi. Servono quindi altre terne di interi con $a^2+b^2=c^2$, le terne pitagoriche. Kesiro conosce 6, 8, 10, che è la stessa terna raddoppiata, e chiede come trovarne di nuove. Ermelinda Saporiti risponde che gli interi gaussiani le producono tutte.

## Quadrati di interi gaussiani {#quadrati}

La norma è moltiplicativa, quindi il quadrato di un intero gaussiano $a+bi$ ha norma $(a^2+b^2)^2$, un quadrato perfetto. In coordinate,
$$(a+bi)^2=(a^2-b^2)+2ab\,i,\qquad (a^2-b^2)^2+(2ab)^2=(a^2+b^2)^2.$$
Ogni intero gaussiano dà quindi una terna. La classe compila una tabella: $(2+i)^2=3+4i$ dà la terna 3, 4, 5; $(3+2i)^2=5+12i$ dà 5, 12, 13; $(4+i)^2=15+8i$ dà 8, 15, 17; $(5+2i)^2=21+20i$ dà 20, 21, 29; $(6+i)^2=35+12i$ dà 12, 35, 37; $(5+4i)^2=9+40i$ dà 9, 40, 41.

Le ipotenuse sono 5, 13, 17, 29, 37 e 41: tutti primi della forma $4k+1$, cioè somme di due quadrati. Kesiro nota che è inevitabile, perché l'ipotenusa è proprio $a^2+b^2$. Per ottenere terne primitive, con i tre numeri senza divisori comuni, basta scegliere $a$ e $b$ primi fra loro e di parità diversa.

## Tutte le terne primitive {#primitive}

Ermelinda mostra che la tabella non lascia fuori nessuna terna primitiva. Sia $x^2+y^2=z^2$ con $x$, $y$, $z$ senza divisori comuni, $x$ dispari e $y$ pari, come deve accadere perché due dispari darebbero una somma congrua a 2 modulo 4, che non è un quadrato. In $\mathbb Z[i]$ si ha
$$(x+yi)(x-yi)=z^2.$$
I due fattori sono primi fra loro. Un irriducibile $\pi$ che li dividesse entrambi dividerebbe la loro somma $2x$ e la loro differenza $2yi$. Se $\pi$ dividesse 2, sarebbe associato a $1+i$, e la sua norma 2 dividerebbe $z^2$, mentre $z$ è dispari, perché $x$ è dispari e $y$ è pari. Altrimenti $\pi$ dividerebbe sia $x$ sia $y$, e un primo che divide la norma di $\pi$ dividerebbe $x^2$ e $y^2$, contro l'ipotesi che la terna sia primitiva. Per la fattorizzazione unica, se il prodotto di due numeri primi fra loro è un quadrato, ciascuno è un quadrato a meno di un'unità. Quindi $x+yi=u\,(a+bi)^2$ con $u$ fra $1$, $-1$, $i$ e $-i$, e confrontando le coordinate si ritrova la terna della tabella, eventualmente con i cateti scambiati.

Il ragionamento usa due strumenti del reticolo: la fattorizzazione unica e il fatto che le unità sono soltanto quattro. Negli anelli in cui la fattorizzazione non è unica, come quello dei numeri $a+b\sqrt{-5}$, lo stesso argomento non funziona.

## Punti razionali della circonferenza {#cerchio}

Dividendo una terna per l'ipotenusa si ottiene un punto $(x/z,\,y/z)$ della circonferenza di raggio 1 con coordinate razionali. Per 3, 4, 5 è il punto $(3/5,\,4/5)$. Ermelinda mostra un modo geometrico di trovarli tutti. Si traccia la retta che passa per il punto $(-1,0)$ con pendenza razionale $t$; essa incontra la circonferenza in un secondo punto, che si calcola risolvendo un'equazione di secondo grado di cui si conosce già la radice $-1$:
$$\left(\frac{1-t^2}{1+t^2},\ \frac{2t}{1+t^2}\right).$$
Con $t=1/2$ si ottiene $(3/5,\,4/5)$; con $t=2/3$ si ottiene $(5/13,\,12/13)$. Scrivendo $t=b/a$, le coordinate diventano $\big((a^2-b^2)/(a^2+b^2),\,2ab/(a^2+b^2)\big)$: è di nuovo il quadrato di $a+bi$, diviso per la sua norma. Geometria e aritmetica descrivono lo stesso insieme, e poiché le pendenze razionali sono fitte, i punti razionali sono fitti sulla circonferenza: ogni direzione si approssima quanto si vuole con un angolo retto tracciabile con una corda a nodi.

## Il triangolo che sbaglia meno {#rilievo}

Wanda deve scegliere il triangolo da tracciare alla base dell'arco. Con nastri lunghi 30 metri la terna 20, 21, 29 è la più adatta: i cateti quasi uguali distribuiscono l'errore in modo equilibrato, e l'ipotenusa entra in un solo nastro. Ermelinda stima la precisione. In un triangolo rettangolo con cateti $a$ e $b$ e ipotenusa $c$, un errore $\Delta c$ sull'ipotenusa sposta l'angolo retto di circa $c\,\Delta c/(ab)$ radianti. Con un errore di un centimetro, per la corda di tre, quattro e cinque metri si ottiene $5\cdot0{,}01/12\approx0{,}004$ radianti, circa un quarto di grado; per il triangolo di 20, 21 e 29 metri si ottiene $29\cdot0{,}01/420\approx0{,}0007$ radianti, circa quattro centesimi di grado. Ingrandire il triangolo di circa sei volte riduce l'errore angolare nella stessa proporzione.

Kesiro propone la terna 9, 40, 41 per attraversare tutta la luce dell'arco con un cateto di 40 metri. Ermelinda calcola $41\cdot0{,}01/360\approx0{,}0011$ radianti: il triangolo è più grande, ma più allungato, e l'errore angolare è maggiore di quello della terna 20, 21, 29. La squadra traccia due triangoli di 20, 21 e 29 metri, uno per ogni base dell'arco.

## Che cosa resta {#bilancio}

Le terne pitagoriche sono i quadrati degli interi gaussiani, e la fattorizzazione unica garantisce che non ce ne siano altre, a meno di multipli e di scambi. Le ipotenuse primitive sono somme di due quadrati, quindi prodotti di primi della forma $4k+1$. Divise per l'ipotenusa, le terne diventano i punti razionali della circonferenza, che una retta per un punto fisso descrive tutti. Nel rilievo, una terna grande e con i cateti simili traccia l'angolo retto più preciso.

## Domande di controllo {#controllo}

::: esercizio Una terna da un quadrato [base]
Calcola $(7+2i)^2$ e ricava la terna pitagorica corrispondente. È primitiva?
>>> soluzione
$(7+2i)^2=49-4+28i=45+28i$. La terna è 28, 45, 53, perché $49+4=53$, e $28^2+45^2=784+2025=2809=53^2$. È primitiva, perché 7 e 2 sono primi fra loro e di parità diversa.
:::

::: esercizio Un'ipotenusa impossibile [medio]
Esiste una terna pitagorica primitiva con ipotenusa 21?
>>> soluzione
No. L'ipotenusa di una terna primitiva è $a^2+b^2$ con $a$ e $b$ primi fra loro, e i suoi fattori primi sono della forma $4k+1$. Invece $21=3\cdot7$, con due primi della forma $4k+3$.
:::

::: esercizio Il punto della pendenza un terzo [medio]
Trova il punto razionale della circonferenza unitaria che corrisponde alla pendenza $t=1/3$, e la terna pitagorica associata.
>>> soluzione
Con $t=1/3$ si ha $1+t^2=10/9$, e il punto è $\big((8/9)/(10/9),\,(2/3)/(10/9)\big)=(4/5,\,3/5)$. La terna è 3, 4, 5 con i cateti scambiati: con $a=3$ e $b=1$, il quadrato $(3+i)^2=8+6i$ dà 6, 8, 10, la stessa terna raddoppiata.
:::
