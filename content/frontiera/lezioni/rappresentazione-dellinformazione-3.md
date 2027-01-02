---
unit: rappresentazione-dellinformazione-3
titolo: Numeri in virgola mobile
sottotitolo: Come si scrive un numero con la virgola in poche caselle, e quali numeri restano fuori
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Intervallo ampio in otto bit
Un sensore di luce deve spedire ogni misura in un byte solo. Le misure vanno da $0{,}01$, quasi buio, a $200$, pieno sole. Con passi da $1$ i valori piccoli diventano tutti zero. Con passi da $0{,}01$ un byte arriva a $2{,}55$, e il sole è fuori scala. Si può scrivere tutto in otto caselle con un errore ragionevole **per ogni** misura?
:::

La domanda giusta è che cosa vuol dire «ragionevole». Sbagliare di $1$ su $200$ è un'inezia, sbagliare di $1$ su $0{,}01$ è un disastro. Conta l'errore in proporzione. Chi misura lo sa da secoli, e scrive $6{,}02\cdot10^{23}$ e $9{,}11\cdot10^{-31}$ con le stesse tre cifre.

## L'idea in parole {#idea}

::: idea Poche cifre e un indirizzo
Le caselle si dividono in due gruppi. Uno dice **dove** sta la virgola, cioè in quale fascia cade il numero: fra $1$ e $2$, fra $2$ e $4$, fra $4$ e $8$. L'altro dice **quale punto** della fascia, dividendola in parti uguali. Le fasce raddoppiano, le parti sono sempre nello stesso numero, e così l'errore in proporzione resta costante.
:::

Sulla tastiera di un pianoforte succede qualcosa di simile. Ogni ottava raddoppia la frequenza e contiene lo stesso numero di tasti. Un tasto grave e uno acuto distano dal vicino quantità diverse, in hertz, e la stessa quantità in proporzione.

L'analogia ha due limiti.

- I tasti del pianoforte dividono l'ottava in rapporti uguali. Qui la fascia si divide in passi uguali, e il rapporto fra un numero e il seguente cala un poco lungo la fascia.
- Una tastiera finisce a sinistra con un tasto qualunque. La fila di bit deve arrivare fino allo zero, e per farlo l'ultima fascia segue una regola diversa.

## L'esperimento guidato {#esperimento}

::: previsione Densità dei numeri in due fasce
In un formato a otto bit, con tre caselle per dire il punto della fascia, quanti numeri ci sono fra $1$ e $2$ e quanti fra $64$ e $128$, estremo destro escluso?
( ) $8$ e $512$, perché la seconda fascia è più larga.
(x) $8$ e $8$
( ) $1$ e $64$
( ) $128$ e $2$, perché i numeri grandi sono più rari.
>>> esito
Tre caselle danno $2^3=8$ punti in ogni fascia. Fra $1$ e $2$ distano $\tfrac18$, fra $64$ e $128$ distano $8$. Passando da una fascia alla successiva il passo raddoppia, e il rapporto fra passo e numero resta fra $\tfrac1{16}$ e $\tfrac18$.
:::

::: laboratorio bit
{"vista":"virgola","scelte":[{"nome":"otto bit","formato":"mini","numero":6.5,"fino":16},{"nome":"sedici bit","formato":"mezza","numero":0.1,"fino":4},{"nome":"trentadue bit","formato":"singola","numero":0.1,"fino":4}]}
---
Nel formato a otto bit accendi l'ultima casella e guarda di quanto si sposta il punto sulla retta. Poi cambia l'esponente e rifai la prova. Spegni tutto l'esponente: che cosa succede ai numeri vicino allo zero? Accendilo tutto: che cosa dice il laboratorio?
:::

La stessa casella vale di più o di meno secondo la fascia. Ai due estremi la regola cambia: con l'esponente tutto spento i numeri scendono verso lo zero a passi uguali, con l'esponente tutto acceso si trovano l'infinito e un segnale per i risultati impossibili.

## Il formalismo {#formalismo}

Un numero in **virgola mobile** ha tre gruppi di caselle: un bit di segno $s$, un esponente di $k$ bit, che letto senza segno vale $e$, e una frazione di $m$ bit, che letta senza segno vale $f$. Il **centro** è $c=2^{k-1}-1$, e serve ad avere esponenti negativi senza un altro segno.

::: definizione Valore di un numero in virgola mobile
- Esponente misto, $0<e<2^k-1$: il numero è $(-1)^s\,\Big(1+\dfrac f{2^m}\Big)\,2^{e-c}$. L'uno davanti alla virgola è sottinteso.
- Esponente tutto spento, $e=0$: il numero è $(-1)^s\,\dfrac f{2^m}\,2^{1-c}$. Sono i **subnormali**, e fra loro c'è lo zero.
- Esponente tutto acceso, $e=2^k-1$: con $f=0$ è $\pm\infty$; con $f\neq0$ è **NaN**, «nessun numero», il risultato di operazioni come $0/0$.
:::

In base due la prima cifra diversa da zero può essere soltanto $1$. Scriverla sarebbe uno spreco, e il formato la sottintende: una casella guadagnata.

::: lettura Sei e mezzo in otto bit
{"w":420,"h":172,"items":[{"t":"poly","pts":[[34,44],[78,44],[78,88],[34,88]],"close":true,"c":"force4","w":1.8,"parte":"s"},{"t":"text","p":[56.0,73.0],"s":"0","c":"force4","size":20,"parte":"s"},{"t":"poly","pts":[[78,44],[122,44],[122,88],[78,88]],"close":true,"c":"force2","w":1.8,"parte":"e"},{"t":"text","p":[100.0,73.0],"s":"1","c":"force2","size":20,"parte":"e"},{"t":"poly","pts":[[122,44],[166,44],[166,88],[122,88]],"close":true,"c":"force2","w":1.8,"parte":"e"},{"t":"text","p":[144.0,73.0],"s":"0","c":"force2","size":20,"parte":"e"},{"t":"poly","pts":[[166,44],[210,44],[210,88],[166,88]],"close":true,"c":"force2","w":1.8,"parte":"e"},{"t":"text","p":[188.0,73.0],"s":"0","c":"force2","size":20,"parte":"e"},{"t":"poly","pts":[[210,44],[254,44],[254,88],[210,88]],"close":true,"c":"force2","w":1.8,"parte":"e"},{"t":"text","p":[232.0,73.0],"s":"1","c":"force2","size":20,"parte":"e"},{"t":"poly","pts":[[254,44],[298,44],[298,88],[254,88]],"close":true,"c":"force","w":1.8,"parte":"f"},{"t":"text","p":[276.0,73.0],"s":"1","c":"force","size":20,"parte":"f"},{"t":"poly","pts":[[298,44],[342,44],[342,88],[298,88]],"close":true,"c":"force","w":1.8,"parte":"f"},{"t":"text","p":[320.0,73.0],"s":"0","c":"force","size":20,"parte":"f"},{"t":"poly","pts":[[342,44],[386,44],[386,88],[342,88]],"close":true,"c":"force","w":1.8,"parte":"f"},{"t":"text","p":[364.0,73.0],"s":"1","c":"force","size":20,"parte":"f"},{"t":"text","p":[56.0,32],"s":"segno","c":"force4","size":14,"parte":"s"},{"t":"text","p":[166,32],"s":"esponente","c":"force2","size":14,"parte":"e"},{"t":"text","p":[320.0,32],"s":"frazione","c":"force","size":14,"parte":"f"},{"t":"poly","pts":[[81,96],[81,102],[251,102],[251,96]],"c":"force2","w":1.8,"parte":"e"},{"t":"text","p":[166.0,120],"s":"9 − 7 = 2","c":"force2","size":16,"parte":"e"},{"t":"poly","pts":[[257,96],[257,102],[383,102],[383,96]],"c":"force","w":1.8,"parte":"f"},{"t":"text","p":[320.0,120],"s":"1,101","c":"force","size":16,"parte":"f"},{"t":"text","p":[210,158],"s":"1,101 → 110,1 = 6,5","c":"ax","size":18}]}
---
$$\parte{s}{+}\;\parte{f}{1{,}101_2}\cdot2^{\parte{e}{9-7}}=110{,}1_2=6{,}5$$

[s] $+$ : segno: casella spenta, numero positivo
[e] $9-7$ : l'esponente letto senza segno vale $9$; tolto il centro, $7$, resta $2$
[f] $1{,}101_2$ : la frazione dopo l'uno sottinteso: $1+\tfrac12+\tfrac18=1{,}625$, e $1{,}625\cdot4=6{,}5$
:::

I formati di uso comune seguono lo standard IEEE 754, del 1985.

| Formato | Segno, esponente, frazione | Centro | Il più grande | Cifre decimali |
|---|---|---|---|---|
| otto bit di questa lezione | $1,4,3$ | $7$ | $240$ | circa $1$ |
| mezza precisione | $1,5,10$ | $15$ | $65\,504$ | circa $3$ |
| singola precisione | $1,8,23$ | $127$ | $3{,}4\cdot10^{38}$ | circa $7$ |
| doppia precisione | $1,11,52$ | $1023$ | $1{,}8\cdot10^{308}$ | circa $16$ |

::: legge Procedimento di conversione
- **Segno.** Si annota e si lavora con $|x|$.
- **Fascia.** Si divide o si moltiplica per due finché il numero sta fra $1$ e $2$, contando i passi: è l'esponente vero $E$, e si scrive $e=E+c$.
- **Punto.** Si toglie l'uno, si moltiplica per $2^m$ e si arrotonda all'intero più vicino; in caso di parità, all'intero pari. È $f$.
- **Ritocco.** Se $f$ è arrivato a $2^m$, si mette $f=0$ e l'esponente sale di uno.
:::

L'arrotondamento sposta al massimo di mezzo passo. Quali conseguenze abbia nei calcoli lunghi, e come evitarle, lo racconta [Aritmetica in virgola mobile e fasori](unit:numeri-reali-e-complessi-4). Qui interessa la scrittura: due numeri vicini hanno file vicine, e fra i positivi quello più grande ha la fila più grande anche letta come intero.

::: approfondimento Formati ridotti per le reti neurali
Le reti neurali fanno miliardi di moltiplicazioni e tollerano errori piccoli. Con la mezza precisione la memoria si dimezza rispetto a trentadue bit, e i valori sopra $65\,504$ diventano infiniti: durante l'apprendimento capita. Un formato alternativo, chiamato bfloat16, taglia semplicemente a metà la singola precisione: tiene il segno, tutti gli otto bit di esponente e sette di frazione. Ha lo stesso intervallo della singola precisione, fino a $10^{38}$, e meno di tre cifre decimali. La scelta è fra ampiezza e finezza, e chi progetta un formato sposta il confine fra i due gruppi di caselle. Oggi si usano anche formati a otto bit, molto simili a quello di questa lezione.
:::

## Le dimostrazioni {#dimostrazione}

**Chi si scrive esattamente.** Un numero in virgola mobile è un intero per una potenza di due. Una frazione ridotta ai minimi termini, $\tfrac ab$, è di questa forma soltanto se $b$ è una potenza di due: da $\tfrac ab=\tfrac j{2^r}$ segue $a\,2^r=j\,b$, quindi $b$ divide $a\,2^r$, ed essendo primo con $a$ divide $2^r$. Ecco perché $\tfrac38$ entra senza errore e $\tfrac1{10}$ resta sempre fuori, quante che siano le caselle. $\square$

**L'ordine si conserva.** Fra due positivi con lo stesso $e$, il valore cresce con $f$. Se $e<e'$, il primo numero è minore di $2^{e+1-c}$, e il secondo vale almeno $2^{e'-c}\ge2^{e+1-c}$. Leggendo esponente e frazione di seguito come un intero, $e\,2^m+f$, si ottiene lo stesso ordine, perché $f<2^m$. Per i subnormali il passaggio è continuo: il più grande vale $(1-2^{-m})2^{1-c}$, un passo sotto il primo numero normale. $\square$

## Esempi svolti {#esempi}

::: esempio Scrittura di un decimo in otto bit
Scrivi $0{,}1$ nel formato a otto bit, con $k=4$, $m=3$, $c=7$.

**La fascia.** Raddoppiando: $0{,}2$, $0{,}4$, $0{,}8$, $1{,}6$. Quattro passi, quindi $E=-4$ ed $e=-4+7=3$, cioè $0011$.

**Il punto.** $0{,}6\cdot8=4{,}8$, arrotondato a $5$, cioè $101$.

**La fila.** $0\;0011\;101$, che vale $1{,}625\cdot2^{-4}=0{,}1015625$. L'errore è dell'$1{,}6\%$, e con otto caselle sole è un buon risultato.
:::

::: esempio Decodifica di un numero a $32$ bit
Una scheda manda la misura `0xC2C80000` in singola precisione. Quale numero è?

**I gruppi.** $1100\;0010\;1100\;1000\dots$: segno $1$, esponente $10000101$, frazione $1001000\dots$

**L'esponente.** $128+4+1=133$, e $133-127=6$.

**Il valore.** $1+\tfrac12+\tfrac1{16}=1{,}5625$, e $-1{,}5625\cdot64=-100$.
:::

Il programma smonta un numero in singola precisione, ne mostra il valore esatto e il vicino, e risponde al problema del sensore con il formato a otto bit.

```python Smontare un numero, costruire un formato
import struct
from decimal import Decimal
from math import floor, log2

def smonta(x):
    n = int.from_bytes(struct.pack(">f", x), "big")
    return n >> 31, (n >> 23 & 255) - 127, format(n & (2**23 - 1), "023b")

print(smonta(0.1), smonta(-100.0))
print(Decimal(struct.unpack(">f", struct.pack(">f", 0.1))[0]))
print(Decimal(0.1))

def otto_bit(x):
    E = max(floor(log2(x)), -6)
    passo = 2.0 ** (E - 3)
    return round(x / passo) * passo

for luce in (0.01, 0.1, 3.7, 55, 200):
    v = otto_bit(luce)
    print(luce, v, f"{abs(v - luce) / luce:.1%}")
>>> uscita
(0, -4, '10011001100110011001101') (1, 6, '10010000000000000000000')
0.100000001490116119384765625
0.1000000000000000055511151231257827021181583404541015625
0.01 0.009765625 2.3%
0.1 0.1015625 1.6%
3.7 3.75 1.4%
55 56.0 1.8%
200 192.0 4.0%
```

Nessuno dei due formati contiene un decimo: la seconda e la terza riga scrivono per intero i numeri che ne prendono il posto. Nelle ultime righe si vede la promessa mantenuta: da un centesimo a duecento l'errore resta sotto il $5\%$, con un byte solo.

## Gli errori tipici {#errori}

::: errore Uguaglianza esatta fra risultati
Due calcoli che sulla carta danno lo stesso numero possono finire su due file vicine. In doppia precisione $0{,}1+0{,}2$ e $0{,}3$ sono diversi. Si confronta la distanza con una tolleranza adatta alla grandezza dei numeri.
:::

::: errore Interi in singola precisione
Con $23$ caselle di frazione si scrivono tutti gli interi fino a $2^{24}=16\,777\,216$. Il successivo, $16\,777\,217$, cade in una fascia dove il passo è $2$, e viene spostato. Un contatore tenuto in singola precisione si ferma lì: aggiungere $1$ lo lascia com'è.
:::

::: errore Esponente ampliato per la precisione
Le caselle dell'esponente aggiungono fasce, cioè numeri più grandi e più piccoli. Le cifre buone vengono soltanto dalla frazione. A parità di bit, più intervallo significa meno finezza.
:::

## Esercizi {#esercizi}

::: esercizio Lettura di due numeri a otto bit [base]
Nel formato a otto bit quanto valgono $0\;1000\;010$ e $1\;0111\;000$?
>>> soluzione
**La prima.** $e=8$, $E=1$, frazione $\tfrac28$: $1{,}25\cdot2=2{,}5$.
---
**La seconda.** Segno meno, $e=7$, $E=0$, frazione nulla: $-1$.
:::

::: esercizio Scrittura di una frazione esatta [base]
Scrivi $-0{,}375$ nel formato a otto bit. L'errore è nullo?
>>> soluzione
**La fascia.** $0{,}375\cdot4=1{,}5$: $E=-2$, $e=5$, cioè $0101$.
---
**La fila.** $0{,}5\cdot8=4$, cioè $100$: $1\;0101\;100$. L'errore è nullo, perché $0{,}375=\tfrac38$ e otto è una potenza di due.
:::

::: esercizio Numeri adiacenti [medio]
Nel formato a otto bit, quali numeri precedono e seguono $13$? E dove finiscono $14{,}4$ e $16{,}9$?
>>> soluzione
**La fascia da $8$ a $16$.** Il passo è $8/8=1$: i vicini sono $12$ e $14$, e $14{,}4$ va a $14$.
---
**La fascia da $16$ a $32$.** Il passo è $2$: $16{,}9$ dista $0{,}9$ da $16$ e $1{,}1$ da $18$, quindi va a $16$.
:::

::: esercizio Valori estremi di un formato [medio]
Nel formato a otto bit trova il più grande numero finito, il più piccolo positivo, e quanti numeri diversi si scrivono in tutto, lasciando da parte infiniti e NaN.
>>> soluzione
**Il più grande.** $e=14$, $f=7$: $\tfrac{15}8\cdot2^7=240$.
---
**Il più piccolo.** $e=0$, $f=1$: $\tfrac18\cdot2^{-6}=2^{-9}\approx0{,}00195$.
---
**Quanti.** Gli esponenti finiti sono $15$, le frazioni $8$, i segni $2$: $240$ file. Lo zero ne occupa due, $+0$ e $-0$, quindi i numeri diversi sono $239$.
:::

::: esercizio Primo intero non rappresentabile [avanzato]
Dimostra che con $m$ caselle di frazione, e un esponente abbastanza ampio, tutti gli interi da $0$ a $2^{m+1}$ si scrivono esattamente, e che $2^{m+1}+1$ è il primo escluso. Quale numero è in doppia precisione?
>>> soluzione
**Quelli che ci stanno.** Un intero $x$ con $2^E\le x<2^{E+1}$ sta in una fascia di passo $2^{E-m}$. Se $E\le m$ il passo divide $1$, e $x$ è un multiplo del passo. Così si arriva a $2^{m+1}-1$; e $2^{m+1}$ è una potenza di due, che si scrive con frazione nulla.
---
**Il primo escluso.** Per $2^{m+1}+1$ si ha $E=m+1$, passo $2$. La fascia contiene soltanto numeri pari, e questo è dispari. $\square$
---
**In doppia precisione.** $2^{53}+1=9\,007\,199\,254\,740\,993$. Alcuni linguaggi che usano soltanto numeri in virgola mobile, come JavaScript, trattano gli identificativi più lunghi come testo proprio per questo.
:::

## Hai capito? {#domande}

::: domanda Ripartizione dei bit fra esponente e frazione
A un formato si può aggiungere una casella. Se si vuole dimezzare l'errore in proporzione, dove va messa?
( ) Va bene ovunque. | I due gruppi di caselle fanno due lavori diversi.
( ) Nell'esponente. | Aggiungerebbe fasce più grandi e più piccole, con la stessa finezza.
(x) Nella frazione. | Raddoppia i punti di ogni fascia, e il passo si dimezza.
:::

::: domanda Numeri rappresentabili esattamente
Quale di questi numeri si scrive esattamente in virgola mobile, con abbastanza caselle?
(x) $\tfrac{13}{64}$ | $64=2^6$: bastano sei cifre dopo la virgola.
( ) $\tfrac15$ | Il denominatore $5$ non è una potenza di due.
( ) $0{,}3$ | È $\tfrac3{10}$, e dieci contiene il fattore $5$.
:::

::: domanda Distanza fra numeri consecutivi
In singola precisione, vicino a $10$ milioni due numeri consecutivi distano $1$. Quanto distano vicino a $40$ milioni?
(x) $4$ | Due fasce più su il passo è raddoppiato due volte.
( ) $0{,}25$ | Il passo cresce insieme ai numeri.
( ) $1$ | Varrebbe se i passi fossero uguali ovunque, come fra gli interi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Segno, esponente, frazione: $(-1)^s(1+f/2^m)\,2^{e-c}$, con l'uno sottinteso.
- Ogni fascia fra due potenze di due ha $2^m$ numeri: il passo raddoppia, l'errore in proporzione resta.
- Sono esatte soltanto le frazioni con una potenza di due al denominatore.
- Esponente tutto spento: subnormali e zero. Tutto acceso: infinito e NaN.
:::

**Prima di questa lezione**: [Interi con segno e complemento a due](unit:rappresentazione-dellinformazione-2).

**Dopo questa lezione**: [Codifica di testi, immagini, suoni](unit:rappresentazione-dellinformazione-4), [Aritmetica in virgola mobile e fasori](unit:numeri-reali-e-complessi-4).

**Per approfondire**: D. Goldberg, *What Every Computer Scientist Should Know About Floating-Point Arithmetic*, ACM Computing Surveys, 1991.
