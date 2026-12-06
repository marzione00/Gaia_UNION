---
id: m05
titolo: I tiranti della miniera Tose
sottotitolo: Laboratorio sui telai quadrati che sostengono le gallerie, chiusi da tiranti diagonali tagliati a multipli di dieci centimetri; la misura dello scarto fra tirante e diagonale, i convergenti della radice di due, il segno della norma che dice se il tirante è lungo o corto e l'identità che calcola lo scarto con una divisione
tipo: laboratorio
livello: applica
minuti: 45
luogo: sito:miniera
concetti: frazioni continue e convergenti; equazione di Pell e discesa; campi quadratici e norma
fonti: Matematica di base, dispensa del corso, argomento avanzato P05 «Radici, campi e nuovi sistemi numerici», paragrafi «Una frazione che contiene la propria coda», «Una quasi uguaglianza diventa un'equazione esatta» e «Abitare un campo quadratico»; il kit di telai e le misure sono di fantasia
---
## Telai quadrati e tiranti diagonali {#telai}

Nella miniera Tose quattro persone estraggono minerale di rame e di ferro, che un rover porta alla colonia {{colonia}}, a 2,3 chilometri. Con una gravità di 1,20 volte quella terrestre, ogni tonnellata di roccia sopra le gallerie preme più che sulla Terra, e le gallerie sono sostenute da telai d'acciaio quadrati. Fausto Caporaso, che dirige la miniera, spiega alla classe di Ermelinda Saporiti che un telaio quadrato da solo si deforma facilmente in un rombo, e che per bloccarlo basta un tirante lungo una diagonale.

Il magazzino della miniera usa un kit modulare: tutte le barre sono tagliate a multipli di dieci centimetri, per poterle scambiare fra un cantiere e l'altro. I lati dei telai sono quindi multipli di un decimetro, e anche i tiranti. Ma la diagonale di un quadrato di lato $q$ decimetri misura $q\sqrt2$ decimetri, mai un numero intero. Fausto chiede alla classe di scegliere, per ogni telaio, il tirante intero più adatto, e di misurare quanto si scosta dalla diagonale.

## Il materiale e il metodo {#metodo}

Sul banco del laboratorio della miniera ci sono quattro telai, con lati di 1, 5, 12 e 29 decimetri, montati su una dima che tiene gli angoli retti con una precisione di un decimo di millimetro su un metro. I tiranti disponibili misurano 1, 7, 17 e 41 decimetri. Per ogni telaio si appoggia il tirante lungo la diagonale, con un'estremità fissata a un vertice. Se il tirante è corto, si misura con spessori calibrati la distanza fra la sua estremità libera e il vertice opposto; se è lungo, si misura di quanto l'estremità sporge oltre il vertice. Ogni misura si ripete tre volte, e l'incertezza stimata è di due decimi di millimetro.

Kesiro chiede perché proprio quelle lunghezze. Ermelinda risponde che sono numeratori e denominatori dei convergenti della radice di due, $1/1$, $7/5$, $17/12$ e $41/29$, e che il laboratorio serve a vedere se la teoria prevede gli scarti al decimo di millimetro.

## Le misure {#misure}

La classe annota le misure; uno scarto negativo indica un tirante corto, uno positivo un tirante che sporge.

| lato del telaio (dm) | 1 | 5 | 12 | 29 |
|---|---|---|---|---|
| tirante (dm) | 1 | 7 | 17 | 41 |
| diagonale calcolata (mm) | 141,42 | 707,11 | 1697,06 | 4101,22 |
| scarto previsto (mm) | −41,42 | −7,11 | +2,94 | −1,22 |
| scarto misurato (mm) | −41,3 | −7,2 | +2,8 | −1,3 |

Il primo telaio serve soltanto da confronto: un tirante lungo quanto il lato è del tutto inadatto. Negli altri tre lo scarto scende da sette millimetri a poco più di uno, mentre il telaio diventa più grande. Le misure coincidono con le previsioni entro l'incertezza. Fausto commenta che un tirante corto di un millimetro si recupera con uno spessore sotto il bullone, mentre un tirante che sporge di tre millimetri costringe a forzare il telaio, e la forzatura lo deforma.

## Il segno della norma {#segno}

Ermelinda chiede di calcolare, per ogni coppia di tirante $p$ e lato $q$, la quantità $p^2-2q^2$. Per $(1,1)$ vale $-1$, per $(7,5)$ vale $49-50=-1$, per $(17,12)$ vale $289-288=1$, per $(41,29)$ vale $1681-1682=-1$. È la norma di $p+q\sqrt2$ nel campo $\mathbb Q(\sqrt2)$, e vale sempre $\pm1$. Il segno coincide con il segno dello scarto misurato: con la norma $-1$ si ha $p^2<2q^2$, cioè $p<q\sqrt2$, e il tirante è corto; con la norma $+1$ il tirante sporge. La coppia $(17,12)$ è una soluzione dell'equazione di Pell $x^2-2y^2=1$, e la prossima soluzione, $(99,70)$, richiederebbe un telaio di sette metri.

Kesiro nota che i convergenti si alternano: corto, corto, lungo, corto. Ermelinda gli fa notare che nella tabella manca il convergente $3/2$, con norma $9-8=1$: un telaio di 2 decimetri con un tirante di 3 sporgerebbe di oltre 17 millimetri. Con quel telaio la successione completa sarebbe corto, lungo, corto, lungo, corto, come prevede il cambio di segno della norma a ogni passo.

## Una divisione al posto della radice {#identita}

Lo scarto previsto è stato calcolato con la radice di due fino alla quinta cifra decimale. Ermelinda mostra un modo che evita la radice. Poiché $(p-q\sqrt2)(p+q\sqrt2)=p^2-2q^2=\pm1$, lo scarto in decimetri è
$$|p-q\sqrt2|=\frac{1}{p+q\sqrt2},$$
e il denominatore vale circa $2p$. In millimetri, lo scarto è circa $100/(2p)$, cioè $50/p$. Per il tirante di 7 decimetri si ottiene circa 7,1 millimetri, per quello di 17 circa 2,9, per quello di 41 circa 1,2. Una divisione basta a prevedere lo scarto, e mostra che esso decresce come l'inverso della lunghezza del tirante: raddoppiando il tirante si dimezza lo scarto, a patto di scegliere un convergente.

Fausto prova con un tirante qualunque, 30 decimetri per un telaio di 21: $30^2-2\cdot21^2=900-882=18$. La norma è 18, e lo scarto vale $18/(30+21\sqrt2)\approx0{,}30$ decimetri, cioè circa 30 millimetri. La stessa identità funziona per ogni coppia, e spiega perché i convergenti sono speciali: la loro norma è la più piccola possibile, 1 in valore assoluto, mentre una coppia qualunque ha una norma più grande e uno scarto in proporzione.

## Che cosa decide la scelta {#scelta}

La classe confronta gli scarti con altri effetti. L'acciaio si dilata di circa dodici milionesimi della sua lunghezza per ogni grado di temperatura: un tirante di 4,1 metri, scaldato di dieci gradi, si allunga di circa mezzo millimetro. Per il telaio di 29 decimetri lo scarto di 1,2 millimetri e la dilatazione sono dello stesso ordine, e Fausto decide di montare quei tiranti nelle gallerie più profonde, dove la temperatura è stabile. Per il telaio di 12 decimetri, con un tirante che sporge di quasi tre millimetri, la classe propone di ruotare il tirante su un perno eccentrico che recupera qualche millimetro, oppure di accettare un telaio di 5 decimetri con il tirante corto e uno spessore.

Kesiro osserva che per un telaio di 10 decimetri, il più comune nelle gallerie strette, nessun tirante intero è buono: la diagonale vale 14,14 decimetri, e i tiranti di 14 e di 15 decimetri sbagliano di 14 e di 86 millimetri. I convergenti dicono quali lati del telaio conviene scegliere, se si vuole un tirante intero.

## Che cosa resta {#bilancio}

Il laboratorio ha mostrato tre cose. I convergenti della radice di due danno tiranti interi con scarti di pochi millimetri, che si possono misurare e che coincidono con la teoria. Il segno della norma $p^2-2q^2$ dice in anticipo se il tirante sarà corto o lungo. E l'identità $|p-q\sqrt2|=1/(p+q\sqrt2)$ trasforma il calcolo di uno scarto in una divisione, senza estrarre radici, e spiega perché nessuna coppia di interi fa meglio di un convergente con tiranti di lunghezza simile.

## Domande di controllo {#controllo}

::: esercizio Il prossimo telaio [base]
Con un telaio di 70 decimetri e un tirante di 99, di quanto il tirante sporge oppure resta corto? Usa l'identità della norma.
>>> soluzione
$99^2-2\cdot70^2=1$, quindi il tirante sporge di $1/(99+70\sqrt2)\approx1/198$ decimetri, circa 0,5 millimetri.
:::

::: esercizio Un tirante qualunque [medio]
Per un telaio di 8 decimetri, confronta i tiranti di 11 e di 12 decimetri calcolando la norma e lo scarto.
>>> soluzione
$11^2-2\cdot64=-7$ e $12^2-128=16$. Gli scarti sono $7/(11+8\sqrt2)\approx0{,}31$ dm e $16/(12+8\sqrt2)\approx0{,}69$ dm: il primo tirante è corto di circa 31 mm, il secondo sporge di circa 69 mm.
:::

::: esercizio Il segno dalla ricorrenza [medio]
Spiega perché, passando da un convergente $p/q$ al successivo $(p+2q)/(p+q)$, il tirante passa da corto a lungo o viceversa.
>>> soluzione
$(p+2q)^2-2(p+q)^2=-(p^2-2q^2)$: la norma cambia segno, e con essa il segno di $p-q\sqrt2$, cioè la posizione del tirante rispetto alla diagonale.
:::
