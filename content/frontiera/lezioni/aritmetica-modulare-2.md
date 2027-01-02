---
unit: aritmetica-modulare-2
titolo: Congruenze e inversi
sottotitolo: L'algoritmo di Euclide dice quando si può dividere su un orologio, e come farlo
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Problema dei recipienti e identità di Bézout
Si hanno un recipiente da $7$ litri e uno da $5$, senza tacche, e una fontana. Si può ottenere esattamente $1$ litro? E con recipienti da $6$ e da $4$?
:::

Riempiendo e svuotando si ottengono somme e differenze di $7$ e di $5$. La domanda diventa: esistono interi $x,y$ con $7x+5y=1$? Tre volte $5$ meno due volte $7$ fa $1$, e il litro c'è. Con $6$ e $4$ ogni combinazione è pari, quindi mai $1$. La stessa equazione, letta su un orologio di $7$ ore, dice che $5\cdot3\equiv1$: moltiplicare per $3$ annulla la moltiplicazione per $5$. Dividere, nell'aritmetica modulare, vuol dire questo.

## L'idea in parole {#idea}

::: idea Togliere il più piccolo finché si può
I divisori comuni di $a$ e $b$ sono anche i divisori comuni di $b$ e $a-b$: se un numero divide entrambi, divide la differenza. Si possono dunque sostituire numeri grandi con numeri piccoli, senza perdere informazione. Ripetendo si arriva a un numero solo, il **massimo comune divisore**. Tornando indietro sui propri passi lo si scrive come combinazione dei due numeri di partenza.
:::

Per piastrellare un pavimento rettangolare con mattonelle quadrate tutte uguali, le più grandi possibile, si posa il quadrato più grande che ci sta, poi si ripete sul rettangolo che avanza. L'ultimo quadrato è la mattonella giusta per tutto il pavimento.

L'analogia ha due limiti.

- Il pavimento mostra il divisore comune e nasconde la combinazione, che si ricava dai conti fatti lungo la strada.
- Con lati qualsiasi, per esempio $1$ e $\sqrt2$, la posa continuerebbe per sempre. L'algoritmo termina perché lavora con numeri interi.

## L'esperimento guidato {#esperimento}

::: previsione Numero di passi dell'algoritmo di Euclide
Due numeri di $20$ cifre. Quante divisioni servono, al massimo, per trovare il massimo comune divisore con il metodo di Euclide?
( ) Circa $10^{10}$.
( ) Circa un milione.
( ) $20$
(x) Meno di $100$.
>>> esito
Ogni due divisioni il numero più grande si riduce a meno della metà. Un teorema di Gabriel Lamé dice che le divisioni sono al più cinque volte le cifre del numero minore: qui $100$. Scomporre in fattori numeri simili è molto più lento, e per numeri di centinaia di cifre è fuori portata.
:::

::: laboratorio orologio
{"vista":"euclide","a":30,"b":21,"scelte":[{"nome":"30 × 21","a":30,"b":21},{"nome":"7 × 5","a":7,"b":5},{"nome":"55 × 34","a":55,"b":34},{"nome":"60 × 12","a":60,"b":12}]}
---
Leggi le divisioni accanto al disegno e ritrovale nei quadrati: il quoziente dice quanti quadrati uguali, il resto il lato dei successivi. Perché $55\times34$ richiede tanti passi, e $60\times12$ uno soltanto?
:::

$55$ e $34$ sono numeri di Fibonacci vicini: ogni quoziente è $1$, e i resti calano il più lentamente possibile. È il caso peggiore dell'algoritmo. Quando un lato è multiplo dell'altro, invece, il primo quadrato finisce il lavoro.

Il secondo laboratorio mostra che cosa fa la moltiplicazione alle ore di un orologio.

::: laboratorio orologio
{"vista":"giri","n":7,"a":5,"operazione":"per","scelte":[{"nome":"5, modulo 7","n":7,"a":5,"operazione":"per"},{"nome":"3, modulo 7","n":7,"a":3,"operazione":"per"},{"nome":"4, modulo 10","n":10,"a":4,"operazione":"per"},{"nome":"3, modulo 10","n":10,"a":3,"operazione":"per"}]}
---
Confronta le frecce per $5$ e per $3$ modulo $7$: che relazione c'è fra i due disegni? Modulo $10$, quali moltiplicatori hanno un inverso? Fai l'elenco provandoli tutti.
:::

Le frecce di $3$ sono quelle di $5$ percorse al contrario, perché $5\cdot3\equiv1$. Modulo $10$ gli invertibili sono $1,3,7,9$, i numeri senza divisori comuni con $10$. Per gli altri due ore diverse finiscono nello stesso posto.

## Il formalismo {#formalismo}

::: legge Algoritmo di Euclide e identità di Bézout
Se $a=qb+r$, allora $\operatorname{MCD}(a,b)=\operatorname{MCD}(b,r)$. Ripetendo fino al resto $0$, l'ultimo resto non nullo è $d=\operatorname{MCD}(a,b)$. Esistono interi $x,y$ con $ax+by=d$.
:::

La sigla MCD sta per massimo comune divisore. Due numeri con $\operatorname{MCD}=1$ si dicono **primi fra loro**, o coprimi. Per trovare $x$ e $y$ si aggiungono due colonne alla tabella delle divisioni, che dicono come ogni resto si scrive con $a$ e $b$.

::: lettura Euclide andata e ritorno, per 43 e 17
{"w":420,"h":228,"items":[{"t":"line","p":[40,44,392,44],"c":"muted","w":1.4},{"t":"text","p":[92,30],"s":"resto","c":"force","size":16,"parte":"r"},{"t":"text","p":[92,72],"s":"43","c":"force","size":19,"parte":"r"},{"t":"text","p":[92,106],"s":"17","c":"force","size":19,"parte":"r"},{"t":"text","p":[92,140],"s":"9","c":"force","size":19,"parte":"r"},{"t":"text","p":[92,174],"s":"8","c":"force","size":19,"parte":"r"},{"t":"text","p":[92,208],"s":"1","c":"force","size":19,"parte":"r"},{"t":"text","p":[178,30],"s":"q","c":"muted","size":16},{"t":"text","p":[178,72],"s":"","c":"muted","size":19},{"t":"text","p":[178,106],"s":"2","c":"muted","size":19},{"t":"text","p":[178,140],"s":"1","c":"muted","size":19},{"t":"text","p":[178,174],"s":"1","c":"muted","size":19},{"t":"text","p":[178,208],"s":"8","c":"muted","size":19},{"t":"text","p":[258,30],"s":"x · 43","c":"force2","size":16,"parte":"x"},{"t":"text","p":[258,72],"s":"1","c":"force2","size":19,"parte":"x"},{"t":"text","p":[258,106],"s":"0","c":"force2","size":19,"parte":"x"},{"t":"text","p":[258,140],"s":"1","c":"force2","size":19,"parte":"x"},{"t":"text","p":[258,174],"s":"−1","c":"force2","size":19,"parte":"x"},{"t":"text","p":[258,208],"s":"2","c":"force2","size":19,"parte":"x"},{"t":"text","p":[344,30],"s":"y · 17","c":"force3","size":16,"parte":"y"},{"t":"text","p":[344,72],"s":"0","c":"force3","size":19,"parte":"y"},{"t":"text","p":[344,106],"s":"1","c":"force3","size":19,"parte":"y"},{"t":"text","p":[344,140],"s":"−2","c":"force3","size":19,"parte":"y"},{"t":"text","p":[344,174],"s":"3","c":"force3","size":19,"parte":"y"},{"t":"text","p":[344,208],"s":"−5","c":"force3","size":19,"parte":"y"},{"t":"poly","pts":[[44,184],[388,184],[388,218],[44,218]],"close":true,"c":"force4","w":2.2}]}
---
$$\parte{r}{1}=\parte{x}{2}\cdot43\;\parte{y}{-\,5}\cdot17\qquad\Longrightarrow\qquad 17\cdot\parte{y}{(-5)}\equiv1\pmod{43}$$

[r] $43,17,9,8,1$ : i resti: ciascuno è quello di due righe sopra meno $q$ volte quello di una riga sopra
[x] $x$ : quante volte entra $43$: la stessa regola, applicata alla colonna
[y] $y$ : quante volte entra $17$: nell'ultima riga si legge l'inverso, $-5\equiv38$
:::

::: definizione Inverso modulo $n$
Un **inverso** di $a$ modulo $n$ è un numero $x$ con $ax\equiv1\pmod n$. Si scrive $a^{-1}$.
:::

::: legge Condizione di invertibilità
$a$ ha un inverso modulo $n$ se e solo se $\operatorname{MCD}(a,n)=1$, e l'inverso è unico modulo $n$. In quel caso da $ax\equiv ay$ segue $x\equiv y$, e $ax\equiv b$ ha la sola soluzione $x\equiv a^{-1}b$.
:::

Quando $\operatorname{MCD}(a,n)=d>1$ l'equazione $ax\equiv b\pmod n$ ha due destini. Se $d$ manca di dividere $b$ le soluzioni sono zero. Se $d$ divide $b$, si divide tutto per $d$, modulo compreso, e si trovano $d$ soluzioni modulo $n$. Per esempio $6x\equiv4\pmod{10}$ diventa $3x\equiv2\pmod5$, con soluzione $x\equiv4$: modulo $10$ sono $4$ e $9$.

Se $n=p$ è primo, tutti i numeri da $1$ a $p-1$ sono invertibili. In $\mathbb Z_p$ si divide per qualunque elemento diverso da zero, come fra le frazioni. È un **campo**, e su di esso valgono i metodi dell'algebra lineare. In $\mathbb Z_{12}$ si dividono soltanto $1,5,7,11$.

::: approfondimento Unicità della fattorizzazione
Che $60=2^2\cdot3\cdot5$ si possa scrivere in un modo soltanto sembra evidente, perché lo si è imparato presto. È invece un teorema, e la sua dimostrazione passa per l'identità di Bézout. Il punto è questo: se un primo $p$ divide un prodotto $ab$, divide $a$ oppure $b$. Per capire che serve una ragione basta un mondo in cui è falso. Si prendano soltanto i numeri pari, $2,4,6,8,\dots$, e si chiamino «primi» quelli che sono fuori dalla portata di un prodotto di due pari: $2,6,10,14,18,30,\dots$ Allora $180=6\cdot30=10\cdot18$, due scomposizioni in «primi» diversi. Fra i pari manca il numero $1$, manca Bézout, e con essi l'unicità. Nell'Ottocento la scoperta che l'unicità fallisce in certi sistemi di numeri fermò alcuni tentativi di dimostrare l'ultimo teorema di Fermat, e portò alla nascita dell'algebra moderna.
:::

## Le dimostrazioni {#dimostrazione}

**L'algoritmo è corretto.** Se $a=qb+r$, chi divide $b$ e $r$ divide $a$; chi divide $a$ e $b$ divide $r=a-qb$. Le due coppie hanno gli stessi divisori comuni, quindi lo stesso massimo. I resti sono interi, decrescono e sono $\ge0$: si arriva a $0$, e $\operatorname{MCD}(d,0)=d$. $\square$

**Bézout.** Per induzione forte sulle righe: le prime due sono $a=1a+0b$ e $b=0a+1b$. Se due resti consecutivi sono combinazioni di $a$ e $b$, lo è anche il successivo, che è il primo meno $q$ volte il secondo. $\square$

**L'inverso.** Se $\operatorname{MCD}(a,n)=1$, da $ax+ny=1$ segue $ax\equiv1$. Viceversa, se $ax\equiv1$ allora $ax-kn=1$, e un divisore comune di $a$ e $n$ divide $1$. $\square$

**Un primo che divide un prodotto.** Sia $p\mid ab$ e $p$ non divida $a$. Allora $\operatorname{MCD}(a,p)=1$, e $ax+py=1$. Moltiplicando per $b$: $abx+pby=b$, e $p$ divide entrambi gli addendi, quindi $b$. $\square$

## Esempi svolti {#esempi}

::: esempio Algoritmo di Euclide esteso
Trovare $d=\operatorname{MCD}(240,46)$ e scriverlo come combinazione.

**Le divisioni.** $240=5\cdot46+10$; $46=4\cdot10+6$; $10=1\cdot6+4$; $6=1\cdot4+2$; $4=2\cdot2+0$. Quindi $d=2$.

**Il ritorno.** $2=6-4=6-(10-6)=2\cdot6-10=2(46-4\cdot10)-10=2\cdot46-9\cdot10$.

**Si finisce.** $=2\cdot46-9(240-5\cdot46)=47\cdot46-9\cdot240$. Controllo: $2162-2160=2$.
:::

::: esempio Soluzione di una congruenza lineare
$17x\equiv10\pmod{43}$.

**L'inverso.** Dalla lettura, $17^{-1}\equiv38$. Controllo: $17\cdot38=646=15\cdot43+1$.

**La soluzione.** $x\equiv38\cdot10=380\equiv36$.

**La verifica.** $17\cdot36=612=14\cdot43+10$.
:::

::: esempio Importi ottenibili con due gettoni
Un distributore accetta soltanto gettoni da $15$ e da $21$, e dà il resto con gli stessi gettoni. Quali importi si possono pagare esattamente?

**Il divisore.** $\operatorname{MCD}(15,21)=3$: ogni importo è un multiplo di $3$.

**Tutti i multipli.** $3=3\cdot15-2\cdot21$: con tre gettoni da $15$ e due di resto da $21$ si paga $3$. Ripetendo, ogni multiplo.

**Senza resto** la domanda cambia, ed è quella dei francobolli: gli importi piccoli possono mancare.
:::

Il programma è l'algoritmo esteso, con la tabella della lettura, e risolve qualunque congruenza lineare.

```python Euclide esteso
def euclide(a, b):
    r, x, y = (a, b), (1, 0), (0, 1)
    while r[1]:
        q = r[0] // r[1]
        r, x, y = ((s[1], s[0] - q * s[1]) for s in (r, x, y))
    return r[0], x[0], y[0]

def risolvi(a, b, n):
    """Le soluzioni di a x = b (mod n)."""
    d, x, _ = euclide(a, n)
    if b % d:
        return []
    prima = x * (b // d) % (n // d)
    return [prima + k * (n // d) for k in range(d)]

print(euclide(240, 46), euclide(43, 17))
print(risolvi(17, 10, 43), risolvi(6, 4, 10), risolvi(6, 3, 10))
print([(a, pow(a, -1, 12)) for a in range(12) if euclide(a, 12)[0] == 1])
>>> uscita
(2, -9, 47) (1, 2, -5)
[36] [4, 9] []
[(1, 1), (5, 5), (7, 7), (11, 11)]
```

Da Python $3.8$ in poi `pow(a, -1, n)` dà l'inverso, e solleva un errore quando manca. Modulo $12$ ogni invertibile è inverso di se stesso.

## Gli errori tipici {#errori}

::: errore Divisione senza ridurre il modulo
Da $6x\equiv4\pmod{10}$ si passa a $3x\equiv2\pmod5$. Scrivere $3x\equiv2\pmod{10}$ perde la soluzione $x=9$.
:::

::: errore Inverso cercato con la fattorizzazione
Il massimo comune divisore si trova anche dalle scomposizioni, e per numeri grandi è una strada chiusa: scomporre è difficile, Euclide è rapido. La crittografia vive di questa differenza.
:::

::: errore Unicità attribuita ai coefficienti di Bézout
$1=3\cdot5-2\cdot7$ e anche $1=-4\cdot5+3\cdot7$. Si può sempre aggiungere $7$ al primo coefficiente e togliere $5$ dal secondo. Unico è l'inverso modulo $7$: $3\equiv-4$.
:::

## Esercizi {#esercizi}

::: esercizio Massimo comune divisore e coefficienti [base]
Con l'algoritmo di Euclide trova $\operatorname{MCD}(1071,462)$ e $\operatorname{MCD}(97,35)$.
>>> soluzione
**Il primo.** $1071=2\cdot462+147$; $462=3\cdot147+21$; $147=7\cdot21$: $21$.
---
**Il secondo.** Resti $27,8,3,2,1$: sono primi fra loro.
:::

::: esercizio Inversi modulo sette e modulo otto [base]
Trova l'inverso di ogni elemento diverso da zero modulo $7$. Poi risolvi $3x\equiv5\pmod7$.
>>> soluzione
**La tabella.** $1\to1$, $2\to4$, $3\to5$, $4\to2$, $5\to3$, $6\to6$.
---
**L'equazione.** $x\equiv5\cdot5=25\equiv4$. Controllo: $3\cdot4=12\equiv5$.
:::

::: esercizio Numero di soluzioni di una congruenza [medio]
Quante soluzioni hanno, modulo il numero indicato: $4x\equiv6\pmod{14}$; $4x\equiv5\pmod{14}$; $15x\equiv9\pmod{24}$?
>>> soluzione
**La prima.** $d=2$ divide $6$: $2x\equiv3\pmod7$, $x\equiv5$. Due soluzioni, $5$ e $12$.
---
**La seconda.** Il primo membro è pari e così il modulo: nessuna.
---
**La terza.** $d=3$: $5x\equiv3\pmod8$, inverso di $5$ è $5$, $x\equiv15\equiv7$. Tre soluzioni: $7,15,23$.
:::

::: esercizio Equazione diofantea con soluzioni positive [medio]
Si vendono arance in sacchi da $12$ e da $17$. Un negozio ne ha ordinate $200$ in tutto. Quanti sacchi di ciascun tipo?
>>> soluzione
**L'equazione.** $12x+17y=200$. Modulo $12$: $5y\equiv200\equiv8$.
---
**L'inverso.** $5\cdot5=25\equiv1$, quindi $y\equiv40\equiv4\pmod{12}$.
---
**I sacchi.** $y=4$ dà $12x=132$, $x=11$. Con $y=16$ le arance sarebbero già $272$: soluzione unica.
:::

::: esercizio Teorema di Lamé [avanzato]
Dimostra che se Euclide, partendo da $a>b$, fa $k$ divisioni, allora $b\ge F_{k+1}$, dove $F_1=F_2=1$ sono i numeri di Fibonacci. Che cosa ne segue per il numero di passi?
>>> soluzione
**Si leggono i resti dal fondo.** L'ultimo resto non nullo è almeno $1=F_2$. Quello prima, che ne è un multiplo più grande, almeno $2=F_3$.
---
**Il passo.** Ogni termine è $q$ volte il seguente più quello dopo ancora, con $q\ge1$: è almeno la somma dei due.
---
**L'induzione.** Risalendo di riga in riga si trova $b\ge F_{k+1}$. $\square$
---
**La conseguenza.** $F_{k+1}\ge\varphi^{k-1}$, quindi $k\le1+\log_\varphi b$: circa $4{,}8$ volte le cifre di $b$. È il teorema di Lamé, del 1844.
:::

## Hai capito? {#domande}

::: domanda Elementi invertibili modulo $30$
Quale di questi numeri ha un inverso modulo $30$?
( ) $9$ | Ha in comune con $30$ il fattore $3$.
(x) $7$ | $7\cdot13=91=3\cdot30+1$.
( ) $25$ | Ha in comune il fattore $5$.
:::

::: domanda Inverso dall'identità di Bézout
Si sa che $4\cdot25-9\cdot11=1$. Qual è l'inverso di $11$ modulo $25$?
( ) $9$ | Il segno conta: $11\cdot9=99\equiv-1$.
( ) $4$ | È il coefficiente di $25$, che modulo $25$ sparisce.
(x) $16$ | $-9\equiv16$, e $11\cdot16=176=7\cdot25+1$.
:::

::: domanda Cancellazione di un fattore coprimo
Da $5x\equiv5y\pmod{12}$ si può concludere $x\equiv y\pmod{12}$?
(x) Sì, perché $5$ e $12$ sono primi fra loro. | Si moltiplica per l'inverso di $5$, che è $5$.
( ) Sì, perché $5$ è un numero primo. | Con $n=10$ il $5$ resta primo e la semplificazione fallisce.
( ) No, mai con le congruenze. | Dipende dal divisore comune fra $5$ e il modulo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Euclide: si divide, si tiene il resto, si ripete. L'ultimo resto non nullo è il massimo comune divisore.
- Tornando indietro: $ax+by=\operatorname{MCD}(a,b)$.
- $a$ si inverte modulo $n$ se e solo se $a$ e $n$ sono primi fra loro.
- $ax\equiv b\pmod n$ ha $d$ soluzioni se $d=\operatorname{MCD}(a,n)$ divide $b$, altrimenti nessuna.
:::

**Prima di questa lezione**: [Aritmetica delle classi di resto](unit:aritmetica-modulare-1); per l'algoritmo come programma, [Ricorsione e induzione](unit:ricorsione-2).

**Dopo questa lezione**: [Potenze modulari e teorema cinese dei resti](unit:aritmetica-modulare-3).

**Per approfondire**: H. Davenport, *Aritmetica superiore*, i capitoli 1 e 2; D. Knuth, *The Art of Computer Programming*, volume 2.
