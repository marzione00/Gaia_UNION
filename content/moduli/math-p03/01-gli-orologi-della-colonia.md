---
id: m01
titolo: Gli orologi della colonia
sottotitolo: Capitolo di base sull'aritmetica dei resti, a partire dai turni e dai cicli di una colonia sigillata; le congruenze e le classi, i calcoli che conservano soltanto il resto, l'algoritmo di Euclide, l'identità di Bézout, gli inversi e i divisori dello zero, le potenze che ritornano all'unità e un numero ricostruito da due resti
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: congruenze e classi di resti; operazioni modulo n; algoritmo di Euclide; identità di Bézout ed equazioni diofantee lineari; inversi modulari e divisori dello zero; teorema di Eulero e piccolo teorema di Fermat; teorema cinese del resto
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafi «Numeri diversi che lasciano lo stesso resto», «Calcolare senza conservare tutti gli interi», «Il MCD attraverso una catena di resti», «Risalire ai coefficienti di Bézout», «Gli elementi che si possono invertire», «Divisori dello zero e perdita della cancellazione», «Potenze che ritornano all'unità» e «Ricostruire un numero da due resti»; i turni e i cicli della colonia sono di fantasia
---
## Un orologio che ricomincia {#orologio}

Nella colonia {{colonia}} nessuno vede il cielo dalle stanze di lavoro. I moduli sono sigillati, illuminati da lampade, e seguono un orologio di 24 ore scelto per abitudine dai primi coloni, indipendente dal giorno del pianeta, che dura {{dayH|1}} ore. Smeralda Ricciotti, l'insegnante della scuola, apre la lezione con il foglio dei turni appeso nella sala comune. Il turno di notte delle serre comincia alle 23 e dura 5 ore. A che ora finisce?

Dalila Giacomazzi risponde subito: alle 4. Smeralda le chiede di scrivere il calcolo. La somma $23+5$ dà 28, ma il quadrante dell'orologio riparte da zero dopo le 23, e 28 ore corrispondono a un giorno intero più 4 ore. Dalila osserva che il quoziente, cioè il numero di giorni trascorsi, è sparito dalla risposta: dell'intero 28 è rimasto soltanto il resto della divisione per 24.

Smeralda introduce la scrittura che serve. Fissato un intero $n\ge2$, due interi $a$ e $b$ si dicono congruenti modulo $n$, e si scrive $a\equiv b \pmod n$, quando $n$ divide la differenza $a-b$. Così $28\equiv4 \pmod{24}$, perché $28-4=24$. Nello stesso modo $38\equiv3 \pmod 7$, perché $38-3=35$, e anche $-4\equiv3 \pmod 7$, perché $-4-3=-7$. Due numeri congruenti lasciano lo stesso resto, compreso fra 0 e $n-1$, quando si dividono per $n$, e due numeri con lo stesso resto hanno una differenza multipla di $n$: le due descrizioni dicono la stessa cosa.

La congruenza afferma che 38 e 3 appartengono alla stessa classe. La classe di 3 modulo 7, indicata con $[3]$, contiene tutti i numeri della forma $3+7k$ con $k$ intero: 3, 10, 17, 38, e anche $-4$ e $-11$. Modulo 7 ci sono sette classi, da $[0]$ a $[6]$, e ciascuna contiene infiniti interi. Dalila disegna la successione degli interi avvolta attorno a un cerchio di sette posizioni, che si ripete senza fine.

## Calcolare con i soli resti {#operazioni}

Il calendario della colonia divide il tempo in settimane di sette giorni, numerati da 0 a 6. Il rover della Miniera Oraver ha consegnato un carico di terre rare nel giorno 3, e Gaudenzio Spadavecchia, il responsabile della miniera, chiede in quale giorno della settimana cadrà la consegna fissata cento giorni dopo. Dalila calcola $3+100=103$ e divide per 7: $103=14\cdot7+5$, quindi il giorno 5. Smeralda propone una strada più breve: $100=98+2\equiv2 \pmod 7$, e $3+2=5$. Si può ridurre ciascun addendo prima di sommare.

La ragione è semplice. Se $a\equiv b$ e $c\equiv d$ modulo $n$, si scrive $a=b+kn$ e $c=d+hn$. Allora $a+c=b+d+(k+h)n$, e anche il prodotto differisce da $bd$ per un multiplo di $n$:
$$ac=bd+n\,(bh+dk+khn).$$
Somma, differenza e prodotto rispettano quindi la congruenza, e le potenze seguono applicando più volte il prodotto. Per il resto di $38\cdot51$ modulo 7 basta sostituire 38 con 3 e 51 con 2: il prodotto $3\cdot2=6$ dà il resto 6, lo stesso che si ottiene dividendo $1938$ per 7. Dalila controlla per due strade, come fa sempre, e trova lo stesso numero.

Smeralda insiste su un punto: ridurre un numero al suo resto è un'operazione esatta per l'informazione che si vuole conservare. Con le classi e queste operazioni si ottiene una struttura, indicata con $\mathbb Z/n\mathbb Z$, in cui la somma e il prodotto hanno le stesse proprietà che hanno fra gli interi: associative, commutative, con lo zero, gli opposti e l'unità $[1]$, e il prodotto distributivo sulla somma. Una struttura di questo tipo si chiama anello commutativo con unità.

## Le piastrelle più grandi {#euclide}

Remigio Castagnoli, il tecnico delle comunicazioni, sta allestendo un nuovo modulo per gli apparati radio, con un pavimento rettangolare di 260 cm per 100 cm. Vuole coprirlo con piastrelle quadrate tutte uguali, le più grandi possibili, senza tagliarle. Il lato cercato è il massimo comun divisore di 260 e 100.

Smeralda mostra come trovarlo senza scomporre i numeri in fattori primi. Dal rettangolo si tolgono i quadrati più grandi che vi entrano: due quadrati di lato 100, e resta una striscia di 60 per 100. Dalla striscia si tolgono un quadrato di lato 60 e resta un rettangolo di 60 per 40; poi un quadrato di lato 40, e resta 40 per 20; infine due quadrati di lato 20 riempiono tutto. In cifre:
$$260=2\cdot100+60,\quad 100=1\cdot60+40,\quad 60=1\cdot40+20,\quad 40=2\cdot20.$$
L'ultimo resto diverso da zero è 20, e Remigio userà piastrelle di 20 cm.

Il procedimento funziona per una ragione generale. Se $a=bq+r$, ogni divisore comune di $a$ e $b$ divide anche $r=a-bq$, e ogni divisore comune di $b$ e $r$ divide $a=bq+r$: le due coppie hanno gli stessi divisori comuni, e quindi lo stesso massimo comun divisore. Ripetendo la sostituzione i resti diminuiscono, e prima o poi uno si annulla. È l'algoritmo di Euclide, ed è rapido anche con numeri lunghi, perché in due divisioni successive il resto scende sotto la metà del numero da cui si era partiti.

## Un'ora di scarto ogni ciclo {#bezout}

Nel modulo di Remigio funzionano due apparati con cicli diversi: il riciclatore dell'acqua compie un ciclo ogni 7 ore, il filtro dell'aria richiede una manutenzione ogni 160 ore. Remigio chiede se l'inizio di un ciclo del riciclatore possa cadere esattamente un'ora dopo l'inizio di una manutenzione del filtro.

Smeralda applica l'algoritmo a 160 e 7: $160=22\cdot7+6$, poi $7=1\cdot6+1$, poi $6=6\cdot1$. Il massimo comun divisore è 1. Poi risale la catena. Dalla seconda divisione $1=7-6$; dalla prima $6=160-22\cdot7$; sostituendo,
$$1=7-(160-22\cdot7)=23\cdot7-160.$$
Ventitré cicli del riciclatore durano 161 ore, un'ora più di una manutenzione del filtro. Il numero 1 è stato scritto come combinazione intera di 7 e 160, con un coefficiente negativo. In generale l'algoritmo di Euclide, percorso all'indietro, scrive il massimo comun divisore $g$ di $a$ e $b$ nella forma $ua+vb$ con $u$ e $v$ interi: è l'identità di Bézout.

La stessa idea dice quando un'equazione $ax+by=c$ ha soluzioni intere. Ogni combinazione $ax+by$ è divisibile per $g$, quindi serve che $g$ divida $c$; se lo divide, basta moltiplicare l'identità di Bézout per $c/g$. Gaudenzio porta un esempio dalla miniera: le casse di minerale pesano 6 kg o 9 kg, e un carico deve pesare esattamente 21 kg. L'equazione $6x+9y=21$ si semplifica in $2x+3y=7$; una soluzione è $(2;1)$, e tutte le altre sono
$$x=2+3t,\qquad y=1-2t,\qquad t\ \text{intero}.$$
Per dimostrare che non ce ne sono altre, si sottrae l'equazione della soluzione $(2;1)$ da quella di una soluzione qualunque: $2(x-2)=-3(y-1)$. Poiché 2 e 3 sono primi fra loro, 3 divide $x-2$, e posto $x-2=3t$ segue $y-1=-2t$. Il numero delle casse deve però essere positivo o nullo, e servono quindi $2+3t\ge0$ e $1-2t\ge0$, e l'unico intero che soddisfa entrambe è $t=0$. Il carico è di due casse da 6 kg e una da 9 kg.

## Dividere fra le classi {#inversi}

Fra i reali si divide moltiplicando per l'inverso. Modulo $n$, un inverso di $[a]$ è una classe $[u]$ con $au\equiv1 \pmod n$, cioè con $au+nv=1$ per qualche intero $v$. Per Bézout un inverso esiste esattamente quando $a$ e $n$ sono primi fra loro. Modulo 7 l'inverso di 3 è 5, perché $3\cdot5=15\equiv1$, e la congruenza $3x\equiv4 \pmod 7$ si risolve moltiplicando per 5: $x\equiv20\equiv6$. Dalila verifica: $3\cdot6=18$, che lascia resto 4. Dalla relazione $23\cdot7-160=1$ si legge anche che l'inverso di 7 modulo 160 è 23.

Modulo 6, invece, succede qualcosa di nuovo: $[2]\cdot[3]=[0]$, anche se nessuno dei due fattori è zero. Un elemento con questa proprietà si chiama divisore dello zero. La regola del prodotto nullo, usata fra i reali, qui cade, e con essa la cancellazione: $2\cdot1\equiv2\cdot4 \pmod 6$, mentre 1 e 4 sono classi diverse. Moltiplicare per 2 raccoglie le sei classi in tre soli risultati, e l'equazione $2x\equiv4 \pmod 6$ ha le due soluzioni $[2]$ e $[5]$, mentre $2x\equiv3 \pmod 6$ ne è priva, perché $2x-3$ è sempre dispari. Se il modulo è un numero primo $p$, ogni classe diversa da zero ha un inverso, e $\mathbb Z/p\mathbb Z$ è un campo: si può dividere per ogni elemento non nullo.

## Potenze che ritornano {#potenze}

Gaudenzio chiede quale sia l'ultima cifra di $3^{100}$, un numero con quarantotto cifre. L'ultima cifra è il resto modulo 10. Le potenze di 3 modulo 10 sono 3, 9, 7, 1, e poi il ciclo ricomincia, perché $3^4=81\equiv1$. Poiché 100 è multiplo di 4, $3^{100}\equiv1$, e l'ultima cifra è 1.

Il ritorno all'unità ha una causa generale. Le classi invertibili modulo 10 sono quattro, 1, 3, 7 e 9, e il loro numero si indica con $\varphi(10)=4$. Se $a$ è primo con $n$, moltiplicare per $a$ tutte le classi invertibili le rimescola senza ripeterle; confrontando il prodotto di tutte prima e dopo si ottiene il teorema di Eulero, $a^{\varphi(n)}\equiv1 \pmod n$. Per un primo $p$ si ha $\varphi(p)=p-1$, e il teorema diventa il piccolo teorema di Fermat: $a^{p-1}\equiv1 \pmod p$ se $p$ non divide $a$. Per esempio $2^6=64=9\cdot7+1$. Il ritorno può arrivare prima dell'esponente garantito: $9^2=81\equiv1 \pmod{10}$, già al secondo passo.

## Due resti per un numero {#cinese}

Alla fine della lezione Smeralda propone un indovinello. Una scatola contiene meno di quindici provette di campioni. Disposte in file da tre, ne avanza 2; in file da cinque, ne avanzano 3. Quante sono? Dalila elenca i numeri che lasciano resto 3 diviso per 5, cioè 3, 8 e 13, e controlla il resto modulo 3: soltanto 8 lascia resto 2. Le provette sono 8.

Smeralda spiega perché la risposta è unica. Il resto modulo 3 distingue tre casi, quello modulo 5 cinque casi, e la coppia ne distingue quindici, tanti quante le classi modulo 15. Se due numeri hanno gli stessi due resti, la loro differenza è divisibile per 3 e per 5, e quindi per 15, perché i due moduli sono primi fra loro. Per costruire la soluzione si usa ancora Bézout: con $2\cdot3-1\cdot5=1$, il numero $-5$ vale 1 modulo 3 e 0 modulo 5, e il numero 6 vale 0 modulo 3 e 1 modulo 5. La soluzione è $2\cdot(-5)+3\cdot6=8$. È il teorema cinese del resto: quando i moduli sono primi fra loro, una coppia di resti individua esattamente una classe modulo il loro prodotto.

## Domande di controllo {#controllo}

::: esercizio Un turno più lungo [base]
Un turno di manutenzione comincia alle 19 e dura 30 ore. A che ora dell'orologio della colonia finisce?
>>> soluzione
$19+30=49=2\cdot24+1$, quindi $49\equiv1 \pmod{24}$: il turno finisce all'una, due giorni dopo.
:::

::: esercizio Piastrelle per un corridoio [base]
Un corridoio misura 280 cm per 120 cm. Trova con l'algoritmo di Euclide il lato delle piastrelle quadrate più grandi che lo coprono senza tagli.
>>> soluzione
$280=2\cdot120+40$ e $120=3\cdot40$. L'ultimo resto diverso da zero è 40, e servono piastrelle di 40 cm, sette per tre.
:::

::: esercizio Un inverso modulo 11 [medio]
Trova l'inverso di 4 modulo 11 e risolvi $4x\equiv7 \pmod{11}$.
>>> soluzione
$4\cdot3=12\equiv1$, quindi l'inverso è 3. Moltiplicando per 3: $x\equiv21\equiv10$. Verifica: $4\cdot10=40=3\cdot11+7$.
:::
