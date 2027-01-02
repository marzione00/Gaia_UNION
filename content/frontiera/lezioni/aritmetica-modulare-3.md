---
unit: aritmetica-modulare-3
titolo: Potenze modulari e teorema cinese dei resti
sottotitolo: Potenze per quadrati, i teoremi di Fermat e di Eulero
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Potenze con esponenti molto grandi
Ogni volta che un browser apre una pagina protetta, un calcolatore eleva un numero di trecento cifre a un esponente di trecento cifre, modulo un altro numero altrettanto lungo. Moltiplicare tante volte quanto dice l'esponente richiederebbe più tempo dell'età dell'universo, su qualunque macchina. Eppure la pagina compare in un istante. Come?
:::

Servono due idee. La prima è di calcolo: una potenza si raggiunge raddoppiando l'esponente, e bastano circa duemila moltiplicazioni al posto di $10^{300}$. La seconda è di struttura: le potenze modulo un numero primo ricominciano da capo dopo un numero di passi che si conosce in anticipo. Insieme rendono maneggiabili numeri che nessuno potrebbe scrivere come potenza sviluppata.

## L'idea in parole {#idea}

::: idea Raddoppiare invece di aggiungere
Per arrivare a $x^{16}$ bastano quattro moltiplicazioni: $x^2$, $x^4$, $x^8$, $x^{16}$, ciascuna il quadrato della precedente. Ogni altro esponente è una somma di potenze di due, e la potenza è il prodotto dei quadrati corrispondenti. Riducendo a ogni passo, i numeri restano sempre più piccoli del modulo.
:::

Per pesare qualunque oggetto con pochi campioni si usano pesi da $1,2,4,8,16$ grammi. Con cinque pesi si arriva a $31$ grammi, con venti a oltre una tonnellata. Gli esponenti si compongono allo stesso modo.

L'analogia ha due limiti.

- I pesi si sommano, le potenze si moltiplicano: agli esponenti che si sommano corrispondono fattori.
- Una bilancia dà il peso, e dal peso si risale ai campioni usati. Dal risultato di una potenza modulare risalire all'esponente è un problema per cui manca un metodo rapido, e su questa asimmetria si regge parte della crittografia.

## L'esperimento guidato {#esperimento}

::: previsione Costo dell'esponenziazione veloce
Per calcolare $3^{1000}$ modulo $7$, riducendo a ogni passo, quante moltiplicazioni servono al massimo con il metodo dei quadrati?
( ) $999$
( ) Circa $500$
( ) Circa $100$
(x) Meno di $20$
>>> esito
$1000$ in binario è $1111101000$: dieci cifre, sei delle quali $1$. Servono $9$ quadrati e $5$ prodotti, quattordici in tutto. Con un ragionamento bastano zero moltiplicazioni: le potenze di $3$ modulo $7$ si ripetono ogni $6$, $1000$ dà resto $4$, e $3^4=81\equiv4$.
:::

::: laboratorio orologio
{"vista":"potenze","a":3,"n":7,"scelte":[{"nome":"3, modulo 7","a":3,"n":7},{"nome":"2, modulo 7","a":2,"n":7},{"nome":"5, modulo 23","a":5,"n":23},{"nome":"3, modulo 20","a":3,"n":20},{"nome":"6, modulo 20","a":6,"n":20}]}
---
La linea verde segna il ritorno a $1$. Con moduli primi prova più basi e annota dopo quanti passi si torna: che relazione c'è con $n-1$? Poi scegli un modulo composto. Che cosa accade quando base e modulo hanno un divisore comune?
:::

Con $n$ primo il numero di passi divide sempre $n-1$: modulo $7$ si trova $6$ per la base $3$ e $3$ per la base $2$, modulo $23$ quasi sempre $22$ o $11$. Con $n=20$ la base $3$ torna dopo $4$ passi, e la base $6$ mai: $6,16,16,16,\dots$ Guardando i punti è difficile prevedere il prossimo, e questo disordine apparente è prezioso per chi vuole nascondere un messaggio.

## Il formalismo {#formalismo}

::: legge Elevamento a potenza per quadrati
Se $e=\sum_je_j2^j$ è la scrittura binaria dell'esponente, $a^e=\prod_{e_j=1}a^{2^j}$. Servono $\lfloor\log_2e\rfloor$ quadrati e, al più, altrettanti prodotti.
:::

::: lettura Tre alla tredicesima, modulo cinquanta
{"w":420,"h":218,"items":[{"t":"poly","pts":[[30,54],[94,54],[94,102],[30,102]],"close":true,"c":"force2","w":2.6,"parte":"q"},{"t":"text","p":[62,86],"s":"3","c":"force2","size":22,"parte":"q"},{"t":"text","p":[62,40],"s":"3¹","c":"force2","size":18,"parte":"q"},{"t":"text","p":[62,134],"s":"1","c":"force","size":22,"parte":"b"},{"t":"arrow","p":[97,78,125,78],"c":"ax","w":2,"parte":"q"},{"t":"text","p":[110,68],"s":"( )²","c":"ax","size":13,"parte":"q"},{"t":"arrow","p":[62,144,164.9,178],"c":"force3","w":1.8,"parte":"r"},{"t":"poly","pts":[[128,54],[192,54],[192,102],[128,102]],"close":true,"c":"muted","w":1.4,"parte":"q"},{"t":"text","p":[160,86],"s":"9","c":"muted","size":22,"parte":"q"},{"t":"text","p":[160,40],"s":"3²","c":"muted","size":18,"parte":"q"},{"t":"text","p":[160,134],"s":"0","c":"muted","size":22,"parte":"b"},{"t":"arrow","p":[195,78,223,78],"c":"ax","w":2,"parte":"q"},{"t":"text","p":[208,68],"s":"( )²","c":"ax","size":13,"parte":"q"},{"t":"poly","pts":[[226,54],[290,54],[290,102],[226,102]],"close":true,"c":"force2","w":2.6,"parte":"q"},{"t":"text","p":[258,86],"s":"31","c":"force2","size":22,"parte":"q"},{"t":"text","p":[258,40],"s":"3⁴","c":"force2","size":18,"parte":"q"},{"t":"text","p":[258,134],"s":"1","c":"force","size":22,"parte":"b"},{"t":"arrow","p":[293,78,321,78],"c":"ax","w":2,"parte":"q"},{"t":"text","p":[306,68],"s":"( )²","c":"ax","size":13,"parte":"q"},{"t":"arrow","p":[258,144,223.7,178],"c":"force3","w":1.8,"parte":"r"},{"t":"poly","pts":[[324,54],[388,54],[388,102],[324,102]],"close":true,"c":"force2","w":2.6,"parte":"q"},{"t":"text","p":[356,86],"s":"11","c":"force2","size":22,"parte":"q"},{"t":"text","p":[356,40],"s":"3⁸","c":"force2","size":18,"parte":"q"},{"t":"text","p":[356,134],"s":"1","c":"force","size":22,"parte":"b"},{"t":"arrow","p":[356,144,253.1,178],"c":"force3","w":1.8,"parte":"r"},{"t":"text","p":[209,204],"s":"3 · 31 · 11  →  23","c":"force3","size":20,"parte":"r"}]}
---
$$3^{\parte{b}{13}}=3^{\parte{b}{8+4+1}}=\parte{q}{3^8}\cdot\parte{q}{3^4}\cdot\parte{q}{3^1}\equiv11\cdot31\cdot3\equiv\parte{r}{23}$$

[b] $1101$ : l'esponente in binario, letto da destra: quali quadrati si usano
[q] $3^{2^j}$ : i quadrati successivi, ridotti ogni volta modulo $50$
[r] $23$ : il prodotto di quelli accesi, ridotto. E infatti $3^{13}=1\,594\,323$
:::

La seconda idea riguarda la lunghezza del ciclo.

::: legge Piccolo teorema di Fermat
Se $p$ è primo e $p$ non divide $a$, allora $a^{p-1}\equiv1\pmod p$. Per ogni $a$ vale $a^p\equiv a\pmod p$.
:::

Quindi gli esponenti si possono ridurre modulo $p-1$. L'**ordine** di $a$, cioè il numero di passi dopo cui le potenze tornano a $1$, è un divisore di $p-1$, che a volte è più piccolo.

Per un modulo composto il posto di $p-1$ è preso dalla **funzione di Eulero** $\varphi(n)$, il numero di interi fra $1$ e $n$ che sono primi con $n$.

::: legge Teorema di Eulero
Se $a$ e $n$ sono primi fra loro, $a^{\varphi(n)}\equiv1\pmod n$. Inoltre $\varphi(p)=p-1$, $\varphi(pq)=(p-1)(q-1)$ per primi diversi, e in generale $\varphi(n)=n\prod_{p\mid n}\left(1-\tfrac1p\right)$.
:::

La terza idea permette di spezzare un modulo grande in moduli piccoli.

::: legge Teorema cinese dei resti
Se $m$ e $n$ sono primi fra loro, per ogni coppia di resti $r,s$ esiste un solo $x$ modulo $mn$ con $x\equiv r\pmod m$ e $x\equiv s\pmod n$. Lo stesso vale con più moduli, a due a due primi fra loro.
:::

Per trovare $x$ si parte dalla prima condizione, $x=r+mk$, e la si mette nella seconda: $mk\equiv s-r\pmod n$, una congruenza che si risolve con l'inverso di $m$. Un numero diventa così un elenco di resti piccoli, e somme e prodotti si fanno su ciascun resto separatamente, anche su macchine diverse.

::: approfondimento Test di primalità di Fermat
Il teorema di Fermat, letto al contrario, è un rivelatore. Se $2^{n-1}$ è diverso da $1$ modulo $n$, allora $n$ è composto, e lo si sa senza conoscerne alcun divisore. Se il risultato è $1$, $n$ è sospettato di essere primo, senza certezza: $341=11\cdot31$ supera la prova con base $2$ e la fallisce con base $3$. Esistono numeri che ingannano tutte le basi prime con essi, i numeri di Carmichael, il più piccolo dei quali è $561=3\cdot11\cdot17$. Una versione rafforzata della prova, dovuta a Gary Miller e Michael Rabin, elimina il difetto: per ogni $n$ composto almeno tre quarti delle basi lo smascherano. Dopo quaranta basi scelte a caso la probabilità di essere ingannati è minore di $4^{-40}$, molto più piccola di quella di un guasto del calcolatore. I numeri primi della crittografia si trovano così, provando numeri a caso. Nel 2002 tre ricercatori indiani, Agrawal, Kayal e Saxena, trovarono anche un metodo rapido e privo di qualunque incertezza.
:::

## Le dimostrazioni {#dimostrazione}

**Il teorema di Eulero, che contiene quello di Fermat.** Siano $u_1,\dots,u_k$ gli elementi invertibili modulo $n$, con $k=\varphi(n)$. Moltiplicarli tutti per $a$, che è invertibile, li rimescola: i prodotti $au_i$ sono ancora invertibili e tutti diversi. Quindi $\prod au_i\equiv\prod u_i$, cioè $a^k\prod u_i\equiv\prod u_i$. Il prodotto degli $u_i$ è invertibile e si semplifica: $a^k\equiv1$. Se $n=p$ è primo, $k=p-1$. $\square$

**Il teorema cinese.** La funzione che a $x$ modulo $mn$ associa la coppia dei suoi resti va da un insieme di $mn$ elementi a uno di $mn$. È iniettiva: se $x$ e $x'$ hanno gli stessi resti, $x-x'$ è multiplo di $m$ e di $n$, e quindi di $mn$. Fra insiemi finiti ugualmente numerosi è allora biunivoca. $\square$

**Il prodotto per $\varphi$.** Nella stessa corrispondenza $x$ è primo con $mn$ se e solo se lo sono i due resti con $m$ e con $n$: $\varphi(mn)=\varphi(m)\varphi(n)$. $\square$

## Esempi svolti {#esempi}

::: esempio Ultime due cifre di una potenza
Trovare le ultime due cifre di $7^{222}$.

**Il modulo.** $100$, con $\varphi(100)=100\cdot\tfrac12\cdot\tfrac45=40$. Quindi $7^{40}\equiv1$ e $7^{222}\equiv7^{22}$.

**L'ordine è più piccolo.** $7^2=49$, $7^4=2401\equiv1$. L'esponente si riduce modulo $4$: $222\equiv2$.

**Il risultato.** $49$.
:::

::: esempio Problema di Sunzi
Un testo cinese di circa sedici secoli fa chiede un numero che diviso per $3$ dia resto $2$, per $5$ resto $3$, per $7$ resto $2$.

**Primo e terzo insieme.** Resto $2$ sia per $3$ sia per $7$: $x=2+21k$.

**Il secondo.** $2+21k\equiv2+k\equiv3\pmod5$: $k\equiv1$.

**La soluzione.** $x=23$, e tutte le altre a distanza $105$: $128,233,\dots$
:::

::: esempio Composto rivelato dal test di Fermat
$91$ è primo?

**La prova.** Si calcola $2^{90}$ modulo $91$. In binario $90=1011010$.

**I quadrati.** $2^2=4$, $2^4=16$, $2^8=256\equiv74$, $2^{16}\equiv5476\equiv16$, $2^{32}\equiv74$, $2^{64}\equiv16$.

**Il prodotto.** $2^{64}\cdot2^{16}\cdot2^8\cdot2^2\equiv16\cdot16\cdot74\cdot4\equiv64$. È diverso da $1$, quindi $91$ è composto. I fattori, $7$ e $13$, la prova li tace.
:::

Il programma mostra i passi della potenza, cerca i numeri che ingannano la prova di Fermat, e ricostruisce un numero dai suoi resti.

```python Quadrati, inganni, resti
from math import isqrt

def potenza(a, e, n):
    r, passi = 1, []
    while e:
        if e & 1:
            r = r * a % n
        passi.append((e & 1, a))
        a, e = a * a % n, e >> 1
    return r, passi

print(potenza(3, 13, 50))
primo = lambda n: n > 1 and all(n % d for d in range(2, isqrt(n) + 1))
for basi in ([2], [2, 3], [2, 3, 5]):
    ingannano = [n for n in range(7, 10**4, 2)
                 if all(pow(b, n - 1, n) == 1 for b in basi) and not primo(n)]
    print(basi, len(ingannano), ingannano[:4])

def cinese(resti, moduli):
    x, M = 0, 1
    for r, m in zip(resti, moduli):
        x += M * ((r - x) * pow(M, -1, m) % m)
        M *= m
    return x, M

print(cinese([2, 3, 2], [3, 5, 7]), cinese([2, 3, 4], [7, 11, 13]))
>>> uscita
(23, [(1, 3), (0, 9), (1, 31), (1, 11)])
[2] 22 [341, 561, 645, 1105]
[2, 3] 7 [1105, 1729, 2465, 2701]
[2, 3, 5] 4 [1729, 2821, 6601, 8911]
(23, 105) (212, 1001)
```

Fra i numeri sotto diecimila la base $2$ si lascia ingannare ventidue volte, e tre basi insieme pochissime. Per numeri grandi e scelti a caso gli inganni sono ancora più rari.

## Gli errori tipici {#errori}

::: errore Esponente ridotto modulo $n$
Modulo $7$ l'esponente si riduce modulo $6$. Con $3^{1000}$, usare $1000\equiv6\pmod7$ darebbe $3^6\equiv1$ al posto di $4$.
:::

::: errore Teorema di Eulero senza coprimalità
$6^{\varphi(20)}=6^8\equiv16\pmod{20}$, e il teorema prometterebbe $1$. L'ipotesi è che base e modulo siano primi fra loro.
:::

::: errore Certezza attribuita al test di Fermat
Un risultato diverso da $1$ dimostra che il numero è composto. Un risultato uguale a $1$ è un indizio, che si rafforza cambiando base.
:::

## Esercizi {#esercizi}

::: esercizio Esponenziazione per quadrati [base]
Calcola $5^{11}$ modulo $13$ con i quadrati, e $2^{100}$ modulo $11$ con il teorema di Fermat.
>>> soluzione
**I quadrati.** $5^2=25\equiv12$, $5^4\equiv144\equiv1$, $5^8\equiv1$.
---
**Il prodotto.** $11=8+2+1$: $1\cdot12\cdot5=60\equiv8$.
---
**La seconda.** $2^{10}\equiv1$, quindi $2^{100}\equiv1$.
:::

::: esercizio Valori della funzione di Eulero [base]
Calcola $\varphi(12)$, $\varphi(35)$ e $\varphi(1000)$. Per $12$ elenca i numeri contati.
>>> soluzione
**Dodici.** $1,5,7,11$: $4$. Con la formula $12\cdot\tfrac12\cdot\tfrac23=4$.
---
**Gli altri.** $\varphi(35)=4\cdot6=24$; $\varphi(1000)=1000\cdot\tfrac12\cdot\tfrac45=400$.
:::

::: esercizio Sistema di tre congruenze [medio]
Prendendo le uova a $3$ a $3$ ne avanza $1$, a $4$ a $4$ ne avanzano $2$, a $5$ a $5$ ne avanzano $3$. Quante sono, se sono meno di $100$?
>>> soluzione
**Un'osservazione.** In tutti i casi ne mancano $2$: $x+2$ è multiplo di $3$, di $4$ e di $5$.
---
**La soluzione.** $x+2$ è multiplo di $60$: $x=58$, unica sotto $100$.
---
**Il controllo.** $58=19\cdot3+1=14\cdot4+2=11\cdot5+3$.
:::

::: esercizio Inverso con il teorema di Fermat [medio]
Dimostra che per $p$ primo e $a\not\equiv0$ l'inverso di $a$ è $a^{p-2}$. Usalo per trovare l'inverso di $3$ modulo $17$, e confronta con Euclide.
>>> soluzione
**La ragione.** $a\cdot a^{p-2}=a^{p-1}\equiv1$. $\square$
---
**Il calcolo.** $3^{15}$: $3^2=9$, $3^4=81\equiv13$, $3^8\equiv169\equiv16$. $15=8+4+2+1$: $16\cdot13\cdot9\cdot3\equiv6$.
---
**Euclide.** $17=5\cdot3+2$, $3=1\cdot2+1$: $1=3-2=3-(17-5\cdot3)=6\cdot3-17$. Ancora $6$.
:::

::: esercizio Teorema di Wilson [avanzato]
Dimostra che per $p$ primo $(p-1)!\equiv-1\pmod p$. Che cosa accade se $n>4$ è composto?
>>> soluzione
**Le coppie.** Fra $1$ e $p-1$ ogni numero ha il suo inverso. Se i due sono diversi, nel prodotto si cancellano.
---
**Chi resta solo.** $x^2\equiv1$ significa $p\mid(x-1)(x+1)$, quindi $x\equiv\pm1$: restano $1$ e $p-1$.
---
**Il prodotto.** $1\cdot(p-1)\equiv-1$. $\square$
---
**Se $n$ è composto.** $n=ab$ con $1<a\le b<n$. Se $a\neq b$ entrambi compaiono in $(n-1)!$; se $n=a^2$ con $a>2$ compaiono $a$ e $2a$. In ogni caso $(n-1)!\equiv0$. Wilson è dunque un criterio esatto di primalità, e troppo lento per essere usato.
:::

## Hai capito? {#domande}

::: domanda Riduzione di un esponente grande
$10^{602}$ modulo $7$ è uguale a:
( ) $10^0$, perché $602=86\cdot7$. | Gli esponenti si riducono modulo $6$.
(x) $10^2\equiv2$, perché $602\equiv2\pmod6$. | Per il teorema di Fermat $10^6\equiv1$.
( ) $3$, perché $10\equiv3$. | La base si riduce così, e l'esponente resta da trattare.
:::

::: domanda Interpretazione di un test di Fermat
Per un certo $n$ si trova $2^{n-1}\equiv5\pmod n$. Allora:
( ) $n$ è primo. | Per un primo dispari il risultato sarebbe $1$.
( ) $n$ è divisibile per $5$. | La prova tace sui divisori.
(x) $n$ è composto. | È la contronominale del teorema di Fermat.
:::

::: domanda Moduli non coprimi
Di un numero si conoscono i resti modulo $4$ e modulo $6$. Il teorema cinese garantisce che sia individuato modulo $24$?
( ) Sì, $4\cdot6=24$. | Il teorema chiede moduli primi fra loro.
(x) No, $4$ e $6$ hanno un divisore comune. | I resti $1$ e $1$ vanno bene sia per $1$ sia per $13$; altri resti, come $0$ e $1$, sono impossibili.
( ) No, servono almeno tre resti. | Con moduli primi fra loro due bastano.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $a^e$ modulo $n$ costa circa $2\log_2e$ moltiplicazioni, con i quadrati successivi.
- Fermat: $a^{p-1}\equiv1\pmod p$. Eulero: $a^{\varphi(n)}\equiv1\pmod n$, se $a$ e $n$ sono primi fra loro.
- Gli esponenti si riducono modulo $\varphi(n)$, le basi modulo $n$.
- Con moduli primi fra loro i resti individuano il numero modulo il prodotto.
:::

**Prima di questa lezione**: [Congruenze e inversi](unit:aritmetica-modulare-2).

**Dopo questa lezione**: [Codici di controllo e sistema RSA](unit:aritmetica-modulare-4), [Gruppi, anelli, campi](unit:gruppi-anelli-e-campi-finiti-2).

**Per approfondire**: H. Davenport, *Aritmetica superiore*; V. Shoup, *A Computational Introduction to Number Theory and Algebra*.
