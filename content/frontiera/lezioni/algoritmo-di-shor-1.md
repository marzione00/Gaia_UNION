---
unit: algoritmo-di-shor-1
titolo: Fattorizzazione e ricerca del periodo
sottotitolo: Il pezzo di matematica ordinaria che trasforma un problema difficile nella ricerca di un ritmo
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Scomposizione di un numero di tre cifre
$391$ è il prodotto di due numeri primi. Quali? Con qualche tentativo si trovano. Per un numero di seicento cifre i tentativi non finirebbero mai, e anche i metodi migliori conosciuti richiederebbero più tempo dell'età dell'universo. Su questa difficoltà poggiano le [chiavi RSA](unit:aritmetica-modulare-4) che proteggono buona parte delle comunicazioni.
:::

Nel 1994 Peter Shor mostrò che una macchina quantistica può scomporre un numero in un tempo che cresce poco più in fretta del cubo delle sue cifre. L'idea ha due metà. La prima è aritmetica, ed era nota da decenni: scomporre $n$ equivale a trovare il **periodo** di una successione di potenze. La seconda è quantistica: i periodi si leggono con la [trasformata di Fourier](unit:trasformata-di-fourier-quantistica-1).

Questa lezione è dedicata alla prima metà, e si può seguire con carta e penna.

## L'idea in parole {#idea}

::: idea Un giro su due giostre
Due giostre partono insieme. Una fa un giro in $4$ minuti, l'altra in $6$. Tornano entrambe alla partenza dopo $12$ minuti. A metà, dopo $6$ minuti, la seconda è di nuovo alla partenza e la prima è esattamente dalla parte opposta. In quell'istante, e solo guardandole, si capisce che le giostre sono due.
:::

Le due giostre sono i resti modulo i due fattori di $n$. Moltiplicando più volte per $a$ si gira su entrambe insieme. A metà del periodo comune, se si è fortunati, su una si legge $1$ e sull'altra $-1$: un numero così separa i due fattori.

L'analogia ha due limiti.

- Le giostre si vedono. I resti modulo i fattori sono nascosti: si vede soltanto il resto modulo $n$, e a dividerli pensa un massimo comun divisore.
- Due giostre con lo stesso passo sono dalla parte opposta nello stesso istante, e il trucco fallisce. Accade anche qui, e allora si cambia $a$.

## L'esperimento guidato {#esperimento}

Nel laboratorio si sceglie un numero da scomporre e una base $a$. Il disegno mostra il resto di $a^x$ diviso $n$ al crescere di $x$. Le linee tratteggiate cadono dove il resto torna a $1$.

::: previsione Frazione di basi utili
Con $n=21$ le basi senza fattori in comune con $21$ sono dodici. Quante portano ai fattori?
( ) Tutte: il metodo è esatto.
( ) Nessuna, se non per caso.
(x) Sei.
( ) Una sola, quella giusta.
>>> esito
Falliscono $1$, $4$ e $16$, che hanno periodo dispari, e $5$, $17$ e $20$, che a metà periodo danno $20$, cioè $-1$. Le altre sei danno $3$ e $7$. Nessuna base si sa buona in anticipo: si tira a sorte, e in media bastano due tentativi.
:::

::: laboratorio periodo
{"vista":"potenze","n":15,"base":7}
---
Con $15$ prova tutte le basi: quale periodo è il più lungo? Quale base fallisce? Poi passa a $21$ e a $35$, e guarda la quota di basi che funzionano. Che cosa succede scegliendo una base che ha un fattore in comune con il numero?
:::

Il disegno è irregolare dentro un periodo e perfettamente regolare da un periodo all'altro. È la stessa situazione del tamburo: i singoli valori sembrano a caso, il ritmo no.

## Il formalismo {#formalismo}

Sia $n$ il numero da scomporre e $a$ una base senza fattori in comune con $n$. Le potenze $1,a,a^2,\dots$ modulo $n$ sono in numero finito e prima o poi tornano a $1$.

::: definizione Periodo di una base
Il **periodo**, o ordine, di $a$ modulo $n$ è il più piccolo $r>0$ con $a^r\equiv1\pmod n$. La funzione $f(x)=a^x\bmod n$ soddisfa $f(x+r)=f(x)$, e assume valori tutti diversi dentro un periodo.
:::

Supponiamo che $r$ sia pari, e chiamiamo $b=a^{r/2}\bmod n$ il valore a metà strada. Allora $b^2\equiv1$, cioè

$$(b-1)(b+1)\equiv0\pmod n.$$

Il prodotto è multiplo di $n$. Se nessuno dei due fattori lo è da solo, i divisori di $n$ si sono divisi fra $b-1$ e $b+1$, e un massimo comun divisore li recupera.

::: lettura Quindici, con la base sette
{"w":440,"h":200,"items":[{"t":"poly","pts":[[170.0,100.0],[169.6,106.9],[168.6,113.7],[166.8,120.4],[164.3,126.8],[161.2,133.0],[157.4,138.8],[153.0,144.2],[148.2,149.0],[142.8,153.4],[137.0,157.2],[130.8,160.3],[124.4,162.8],[117.7,164.6],[110.9,165.6],[104.0,166.0],[97.1,165.6],[90.3,164.6],[83.6,162.8],[77.2,160.3],[71.0,157.2],[65.2,153.4],[59.8,149.0],[55.0,144.2],[50.6,138.8],[46.8,133.0],[43.7,126.8],[41.2,120.4],[39.4,113.7],[38.4,106.9],[38.0,100.0],[38.4,93.1],[39.4,86.3],[41.2,79.6],[43.7,73.2],[46.8,67.0],[50.6,61.2],[55.0,55.8],[59.8,51.0],[65.2,46.6],[71.0,42.8],[77.2,39.7],[83.6,37.2],[90.3,35.4],[97.1,34.4],[104.0,34.0],[110.9,34.4],[117.7,35.4],[124.4,37.2],[130.8,39.7],[137.0,42.8],[142.8,46.6],[148.2,51.0],[153.0,55.8],[157.4,61.2],[161.2,67.0],[164.3,73.2],[166.8,79.6],[168.6,86.3],[169.6,93.1],[170.0,100.0]],"c":"muted","w":1.3},{"t":"circle","p":[104.0,34.0,18],"c":"body"},{"t":"poly","pts":[[122.0,34.0],[121.7,37.5],[120.6,40.9],[119.0,44.0],[116.7,46.7],[114.0,49.0],[110.9,50.6],[107.5,51.7],[104.0,52.0],[100.5,51.7],[97.1,50.6],[94.0,49.0],[91.3,46.7],[89.0,44.0],[87.4,40.9],[86.3,37.5],[86.0,34.0],[86.3,30.5],[87.4,27.1],[89.0,24.0],[91.3,21.3],[94.0,19.0],[97.1,17.4],[100.5,16.3],[104.0,16.0],[107.5,16.3],[110.9,17.4],[114.0,19.0],[116.7,21.3],[119.0,24.0],[120.6,27.1],[121.7,30.5],[122.0,34.0]],"c":"force","w":2.4,"parte":"u"},{"t":"text","p":[104.0,40.0],"s":"1","size":17,"c":"force","parte":"u"},{"t":"circle","p":[170.0,100.0,18],"c":"body"},{"t":"poly","pts":[[188.0,100.0],[187.7,103.5],[186.6,106.9],[185.0,110.0],[182.7,112.7],[180.0,115.0],[176.9,116.6],[173.5,117.7],[170.0,118.0],[166.5,117.7],[163.1,116.6],[160.0,115.0],[157.3,112.7],[155.0,110.0],[153.4,106.9],[152.3,103.5],[152.0,100.0],[152.3,96.5],[153.4,93.1],[155.0,90.0],[157.3,87.3],[160.0,85.0],[163.1,83.4],[166.5,82.3],[170.0,82.0],[173.5,82.3],[176.9,83.4],[180.0,85.0],[182.7,87.3],[185.0,90.0],[186.6,93.1],[187.7,96.5],[188.0,100.0]],"c":"force2","w":2.4,"parte":"g"},{"t":"text","p":[170.0,106.0],"s":"7","size":17,"c":"force2","parte":"g"},{"t":"circle","p":[104.0,166.0,18],"c":"body"},{"t":"poly","pts":[[122.0,166.0],[121.7,169.5],[120.6,172.9],[119.0,176.0],[116.7,178.7],[114.0,181.0],[110.9,182.6],[107.5,183.7],[104.0,184.0],[100.5,183.7],[97.1,182.6],[94.0,181.0],[91.3,178.7],[89.0,176.0],[87.4,172.9],[86.3,169.5],[86.0,166.0],[86.3,162.5],[87.4,159.1],[89.0,156.0],[91.3,153.3],[94.0,151.0],[97.1,149.4],[100.5,148.3],[104.0,148.0],[107.5,148.3],[110.9,149.4],[114.0,151.0],[116.7,153.3],[119.0,156.0],[120.6,159.1],[121.7,162.5],[122.0,166.0]],"c":"accent","w":2.4,"parte":"m"},{"t":"text","p":[104.0,172.0],"s":"4","size":17,"c":"accent","parte":"m"},{"t":"circle","p":[38.0,100.0,18],"c":"body"},{"t":"poly","pts":[[56.0,100.0],[55.7,103.5],[54.6,106.9],[53.0,110.0],[50.7,112.7],[48.0,115.0],[44.9,116.6],[41.5,117.7],[38.0,118.0],[34.5,117.7],[31.1,116.6],[28.0,115.0],[25.3,112.7],[23.0,110.0],[21.4,106.9],[20.3,103.5],[20.0,100.0],[20.3,96.5],[21.4,93.1],[23.0,90.0],[25.3,87.3],[28.0,85.0],[31.1,83.4],[34.5,82.3],[38.0,82.0],[41.5,82.3],[44.9,83.4],[48.0,85.0],[50.7,87.3],[53.0,90.0],[54.6,93.1],[55.7,96.5],[56.0,100.0]],"c":"force2","w":2.4,"parte":"g"},{"t":"text","p":[38.0,106.00000000000001],"s":"13","size":17,"c":"force2","parte":"g"},{"t":"text","p":[104,106],"s":"×7","size":16,"c":"muted"},{"t":"text","p":[214,52],"s":"il giro ha 4 tappe: r = 4","size":15,"c":"force","a":"start","parte":"u"},{"t":"text","p":[214,84],"s":"a metà strada: 7² = 4","size":15,"c":"accent","a":"start","parte":"m"},{"t":"text","p":[214,122],"s":"MCD(4 − 1, 15) = 3","size":16,"c":"force3","a":"start","parte":"f"},{"t":"text","p":[214,148],"s":"MCD(4 + 1, 15) = 5","size":16,"c":"force3","a":"start","parte":"f"}]}
---
$$\parte{u}{7^4\equiv1}\pmod{15},\qquad\parte{m}{b=7^2\equiv4},\qquad\parte{f}{\operatorname{MCD}(b-1,15)=3,\ \ \operatorname{MCD}(b+1,15)=5}$$

[u] $7^4\equiv1$ : le potenze $1,7,4,13$ e poi di nuovo $1$: periodo $4$
[g] $1,7,4,13$ : ogni tappa è la precedente moltiplicata per $7$
[m] $b=4$ : il valore a metà periodo: $4^2=16\equiv1$
[f] $\operatorname{MCD}(b\pm1,15)$ : $3$ e $5$ dividono uno $b-1$ e l'altro $b+1$
:::

::: legge Fattori ricavati dal periodo
Se $r$ è pari e $a^{r/2}\not\equiv-1\pmod n$, i numeri $\operatorname{MCD}\bigl(a^{r/2}-1,n\bigr)$ e $\operatorname{MCD}\bigl(a^{r/2}+1,n\bigr)$ sono divisori propri di $n$. Se $n$ è dispari e ha almeno due fattori primi diversi, almeno metà delle basi soddisfa le due condizioni.
:::

**Che cosa resta difficile.** Il massimo comun divisore e le potenze modulo $n$ si calcolano in un attimo anche con seicento cifre, con l'algoritmo di Euclide e con i [quadrati ripetuti](unit:aritmetica-modulare-3). Il periodo no: può essere lungo quasi quanto $n$, e per trovarlo elencando le potenze servirebbero $10^{600}$ passi. Tutta la difficoltà si è raccolta in un punto solo, ed è lì che entra la macchina quantistica.

::: approfondimento Decifrazione senza fattorizzazione
Mermin osserva che per RSA i fattori non sono nemmeno necessari. Chi intercetta il messaggio cifrato $c\equiv m^e$ può cercare il periodo $r$ di $c$ modulo $n$. Il messaggio $m$ è una potenza di $c$, e $c$ una potenza di $m$, quindi hanno lo stesso periodo. Basta allora trovare $d'$ con $ed'\equiv1\pmod r$: $c^{d'}\equiv m^{ed'}\equiv m$. Con la chiave della lezione su RSA, $n=391$, $e=3$ e $c=189$, il periodo di $189$ è $88$; l'inverso di $3$ modulo $88$ è $59$, e $189^{59}\equiv42$, il messaggio. La macchina quantistica ha lavorato una volta, sul testo cifrato, e la chiave segreta resta ignota.
:::

## Le dimostrazioni {#dimostrazione}

**I divisori sono propri.** $n$ divide $(b-1)(b+1)$. Non divide $b-1$, perché altrimenti $a^{r/2}\equiv1$ e il periodo sarebbe più corto di $r$. Per ipotesi non divide $b+1$. Se $\operatorname{MCD}(b-1,n)$ fosse $1$, $n$ dovrebbe dividere $b+1$; se fosse $n$, dividerebbe $b-1$. Quindi è un divisore compreso strettamente fra $1$ e $n$, e lo stesso vale per $\operatorname{MCD}(b+1,n)$. $\square$

**Almeno metà delle basi, per $n=pq$.** Per il teorema cinese dei resti scegliere $a$ equivale a scegliere, in modo indipendente, un resto modulo $p$ e uno modulo $q$. Siano $r_p$ e $r_q$ i loro periodi: $r$ è il minimo comune multiplo. Contiamo quante volte $2$ divide ciascuno.

Se i due numeri di volte sono diversi, per esempio più grande per $r_p$, allora $\tfrac r2$ è multiplo di $r_q$ e di $r_p$ no: $b\equiv1$ modulo $q$, mentre modulo $p$ vale $-1$, perché il suo quadrato è $1$ e lui è diverso da $1$. La base è buona. Se i due numeri sono uguali la base fallisce: $r$ è dispari, oppure $b\equiv-1$ su entrambi.

Resta da vedere che l'uguaglianza capita al più metà delle volte. I resti modulo $p$ sono le potenze di un solo elemento $g$, e $p-1=2^sp'$ con $p'$ dispari. $g^k$ ha periodo divisibile per $2^s$ se e solo se $k$ è dispari, cioè metà delle volte. Nessun numero di volte ha quindi probabilità maggiore di $\tfrac12$, e la probabilità di coincidere con quello dell'altro primo è al più $\tfrac12$. $\square$

## Esempi svolti {#esempi}

::: esempio Scomposizione di $21$ con base $2$
Scomponi $21$ usando $a=2$.

**Le potenze.** $1,2,4,8,16,11$ e poi $22\equiv1$: periodo $6$.

**A metà.** $b=2^3=8$, e $8^2=64=3\cdot21+1$.

**I fattori.** $\operatorname{MCD}(7,21)=7$ e $\operatorname{MCD}(9,21)=3$.
:::

::: esempio Basi inefficaci per $21$
Perché con $n=21$ le basi $4$ e $5$ non danno nulla?

**Quattro.** $4,16,64\equiv1$: periodo $3$, dispari. A metà strada non c'è nessuna potenza.

**Cinque.** Periodo $6$, e $5^3=125=6\cdot21-1\equiv-1$. Allora $b+1$ è multiplo di $21$ e $\operatorname{MCD}(b-1,21)=\operatorname{MCD}(19,21)=1$.

**La lettura.** Si butta la base e se ne prende un'altra. Il periodo trovato era giusto, e del tutto inutile.
:::

::: esempio Scomposizione di $391$
Con $n=391$ e $a=2$ il periodo è $88$, e $2^{44}\equiv254$. Trova i fattori.

**Il controllo.** $254^2=64\,516=165\cdot391+1$.

**I divisori.** $\operatorname{MCD}(253,391)=23$ e $\operatorname{MCD}(255,391)=17$.

**La lettura.** $23\cdot17=391$. Euclide ha impiegato pochi passi; il periodo, elencando, ne avrebbe chiesti $88$.
:::

```python Scomporre con il periodo, e leggere un messaggio
from math import gcd

def periodo(a, n):
    """Il periodo per elenco: è il passo che la macchina quantistica sostituirà."""
    x, r = a % n, 1
    while x != 1:
        x, r = x * a % n, r + 1
    return r

def scomponi(n, a):
    if gcd(a, n) > 1:
        return "fattore in comune"
    r = periodo(a, n)
    b = pow(a, r // 2, n)
    if r % 2:
        return f"r = {r} dispari"
    if b == n - 1:
        return f"r = {r}, metà = -1"
    return f"r = {r}, {gcd(b - 1, n)} x {gcd(b + 1, n)}"

for n, a in ((15, 7), (21, 2), (21, 4), (21, 5), (391, 2), (1147, 2)):
    print(f"n = {n:4}  a = {a}: {scomponi(n, a)}")

for n in (15, 21, 35, 391, 1147):
    basi = [a for a in range(1, n) if gcd(a, n) == 1]
    buone = sum(" x " in scomponi(n, a) for a in basi)
    print(f"n = {n:4}: basi buone {buone} su {len(basi)}, {100 * buone / len(basi):.1f}%")

n, e, c = 391, 3, 189                              # una chiave pubblica e un messaggio cifrato
r = periodo(c, n)
print("periodo del testo cifrato", r, "  messaggio", pow(c, pow(e, -1, r), n))
>>> uscita
n =   15  a = 7: r = 4, 3 x 5
n =   21  a = 2: r = 6, 7 x 3
n =   21  a = 4: r = 3 dispari
n =   21  a = 5: r = 6, metà = -1
n =  391  a = 2: r = 88, 23 x 17
n = 1147  a = 2: r = 180, 31 x 37
n =   15: basi buone 6 su 8, 75.0%
n =   21: basi buone 6 su 12, 50.0%
n =   35: basi buone 18 su 24, 75.0%
n =  391: basi buone 330 su 352, 93.8%
n = 1147: basi buone 810 su 1080, 75.0%
periodo del testo cifrato 88   messaggio 42
```

Le basi buone sono sempre almeno la metà. L'ultima riga legge il messaggio usando soltanto dati pubblici e un periodo.

## Gli errori tipici {#errori}

::: errore Periodo dispari
$a^{r/2}$ con $r$ dispari non esiste fra i resti interi. Arrotondare $\tfrac r2$ dà un numero il cui quadrato non è $1$, e il massimo comun divisore sarà quasi sempre $1$.
:::

::: errore Insuccesso attribuito al numero
Un tentativo andato male riguarda la base scelta. Con dieci basi a caso la probabilità di fallire sempre è sotto uno su mille.
:::

::: errore Casi elementari trascurati
Se $n$ è pari, o è la potenza di un solo primo, il metodo può non funzionare con nessuna base. Sono casi che si riconoscono in un istante con metodi ordinari, e si controllano prima.
:::

## Esercizi {#esercizi}

::: esercizio Periodo e fattori di $15$ [base]
Trova il periodo di $2$ modulo $15$ e i fattori. Che cosa succede con $a=14$?
>>> soluzione
**La base due.** $2,4,8,16\equiv1$: $r=4$, $b=4$, e $\operatorname{MCD}(3,15)=3$, $\operatorname{MCD}(5,15)=5$.
---
**La base quattordici.** $14\equiv-1$: $r=2$ e $b=14\equiv-1$. Fallisce, ed è l'unica base fra $2$ e $14$ a farlo.
:::

::: esercizio Fattori di $35$ dal periodo [base]
$8$ modulo $35$ ha periodo $4$. Trova i fattori.
>>> soluzione
**A metà.** $8^2=64\equiv29$. Controllo: $29\equiv-6$ e $36\equiv1$.
---
**I divisori.** $\operatorname{MCD}(28,35)=7$ e $\operatorname{MCD}(30,35)=5$.
:::

::: esercizio Messaggio RSA decifrato con il periodo [medio]
La chiave pubblica è $n=55$, $e=3$, e il messaggio cifrato è $c=13$. Trova il periodo di $13$ modulo $55$, e poi il messaggio.
>>> soluzione
**Le potenze.** $13^2=169\equiv4$, $13^4\equiv16$, $13^5\equiv208\equiv43$, $13^{10}\equiv43^2=1849\equiv34$, $13^{20}\equiv34^2=1156\equiv1$. Nessun divisore più piccolo di $20$ dà $1$: $r=20$.
---
**L'esponente.** $3d'\equiv1\pmod{20}$: $d'=7$.
---
**Il messaggio.** $13^7=13^4\cdot13^2\cdot13\equiv16\cdot4\cdot13=832\equiv7$. Controllo: $7^3=343\equiv13$.
:::

::: esercizio Numero di basi da provare [medio]
Una base è buona con probabilità almeno $\tfrac12$. Quante basi servono perché la probabilità di fallire scenda sotto uno su un milione? E con $n=391$, dove la quota è il $93{,}75\%$?
>>> soluzione
**Nel caso peggiore.** $2^{-k}<10^{-6}$: $k=20$.
---
**Con 391.** $0{,}0625^k=2^{-4k}<10^{-6}$: $k=5$. La quota è alta perché $16$ contiene quattro volte il $2$ e $22$ una volta sola.
:::

::: esercizio Potenza di un primo dispari [avanzato]
Sia $n=p^2$ con $p$ primo dispari. Dimostra che se $b^2\equiv1\pmod n$ allora $b\equiv\pm1$. Che cosa ne segue per il metodo?
>>> soluzione
**Un fattore solo.** $p^2$ divide $(b-1)(b+1)$. I due numeri differiscono di $2$, e $p$ è dispari: $p$ ne divide uno solo.
---
**La conclusione.** Quell'uno è divisibile per tutto $p^2$, quindi $b\equiv1$ oppure $b\equiv-1$.
---
**Il metodo.** Con $r$ pari si ha sempre $b\equiv-1$, e nessuna base funziona. Per queste $n$ basta però estrarre la radice quadrata: $\sqrt n=p$. $\square$
:::

## Hai capito? {#domande}

::: domanda Passo intrattabile per un calcolatore classico
Nel metodo del periodo, quale passo una macchina ordinaria non sa fare in fretta per numeri di seicento cifre?
( ) Il massimo comun divisore. | L'algoritmo di Euclide impiega qualche migliaio di passi.
( ) Calcolare $a^x$ per $x$ enormi. | Con i quadrati ripetuti bastano poche migliaia di moltiplicazioni.
(x) Trovare il periodo. | Può essere lungo quasi quanto il numero stesso.
:::

::: domanda Radici non banali dell'unità
Perché il valore $b$ a metà periodo rivela i fattori?
( ) Perché $b$ è la metà di $n$. | Metà si riferisce all'esponente.
( ) Perché $b$ è uno dei fattori. | Nel caso di $15$ vale $4$.
(x) Perché $b^2\equiv1$ senza che $b$ sia $\pm1$, e questo è possibile soltanto se $n$ ha più fattori. | Vale $1$ rispetto a uno e $-1$ rispetto all'altro.
:::

::: domanda Radice uguale a meno uno
Hai trovato $r=10$, e $a^5\equiv-1\pmod n$. Che cosa fai?
( ) Concludi che $n$ è primo. | Accade anche con numeri composti, come $21$ con la base $5$.
( ) Provi con $a^{2}$ modulo $n$. | Dà divisori soltanto per caso.
(x) Scegli un'altra base e ricominci. | Almeno metà delle basi funziona.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Le potenze di $a$ modulo $n$ si ripetono con un periodo $r$, il più piccolo con $a^r\equiv1$.
- Se $r$ è pari e $a^{r/2}\not\equiv-1$, i massimi comuni divisori di $a^{r/2}\pm1$ con $n$ sono fattori.
- Almeno metà delle basi funziona: qualche tentativo basta.
- Il solo passo lento è trovare $r$. Con il periodo del testo cifrato si legge un messaggio RSA anche senza i fattori.
:::

**Prima di questa lezione**: [Potenze modulari e teorema cinese dei resti](unit:aritmetica-modulare-3); [Codici di controllo e sistema RSA](unit:aritmetica-modulare-4).

**Dopo questa lezione**: [Preparazione dello stato periodico](unit:algoritmo-di-shor-2).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, sezioni 3.1, 3.2, 3.3 e 3.10; P. W. Shor, «Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer», 1997; G. L. Miller, «Riemann's hypothesis and tests for primality», 1976.
