---
unit: logica-digitale-2
titolo: Tavole di verità e sintesi dei circuiti
sottotitolo: Un metodo per passare da ciò che si vuole a un disegno di porte, e un circuito che sa sommare
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Addizione con porte logiche
Una porta logica conosce due valori e ignora che cosa sia un numero. Eppure un processore somma due interi di sessantaquattro cifre in una frazione di miliardesimo di secondo. Come si insegna l'addizione a un mucchio di interruttori?
:::

Allo stesso modo in cui l'abbiamo imparata noi: una colonna alla volta. In ogni colonna il conto è così piccolo che si può scrivere in una tavola di otto righe. E una tavola, qualunque cosa dica, si trasforma in un circuito con un procedimento che non richiede inventiva.

## L'idea in parole {#idea}

::: idea Una lista di casi, poi un po' di pulizia
Si scrive la tavola di ciò che si vuole. Per ogni riga in cui l'uscita è accesa si costruisce un «riconoscitore», che si accende per quella combinazione soltanto. Poi si uniscono i riconoscitori con una «o»: l'uscita è accesa se ne scatta almeno uno. Il circuito è già corretto. Resta da renderlo più piccolo, cercando righe che si possono riconoscere insieme.
:::

È come il portiere di un circolo con l'elenco degli ammessi. All'inizio l'elenco ha un nome per riga. Se nota che ci sono tutti i Rossi, quelli con la barba e quelli senza, scrive «tutti i Rossi» e cancella due righe.

L'analogia ha due limiti.

- Il portiere scorre l'elenco dall'alto. I riconoscitori lavorano tutti nello stesso momento, e il tempo dipende da quante porte stanno **in fila**.
- Un elenco di persone cresce poco. Con $n$ ingressi le righe sono $2^n$: per sommare due numeri di trentadue cifre la tavola intera avrebbe $2^{64}$ righe, e bisogna spezzare il problema.

## L'esperimento guidato {#esperimento}

::: previsione Ritardo della propagazione del riporto
Un sommatore a sessantaquattro cifre è fatto di sessantaquattro pezzi uguali, ognuno dei quali aspetta il riporto da quello alla sua destra. Per sommare $111\dots1$ e $000\dots01$, quante porte attraversa una dopo l'altra il segnale prima che l'ultima cifra sia giusta?
( ) Tre, come in un pezzo solo, perché lavorano insieme.
( ) Sei, il logaritmo di sessantaquattro.
(x) Quasi centotrenta.
( ) Dipende dalla temperatura.
>>> esito
Il riporto nasce a destra e deve attraversare tutta la fila, due porte per pezzo. I pezzi lavorano insieme, e però quelli di sinistra producono risposte provvisorie finché il riporto non li raggiunge. In un circuito conta il cammino più lungo, perché l'orologio deve aspettare il caso peggiore.
:::

::: laboratorio porte
{"vista":"rete","ritardi":true,"scelte":[{"nome":"due cifre","rete":"mezzo","valori":[1,1]},{"nome":"due cifre e un riporto","rete":"sommatore","valori":[1,0,1]}]}
---
Nel primo circuito prova i quattro casi e leggi le due uscite come un numero in base due. Nel secondo si aggiunge $c$, il riporto che arriva da destra. Segui il filo del riporto: da $c$ all'uscita quante porte incontra? E da $a$?
:::

Il primo circuito è un **semisommatore**: la somma è un $\oplus$, il riporto una «e». Il secondo è un **sommatore completo**, e mette insieme due semisommatori. Il riporto incontra due porte arrivando da $c$ e tre arrivando da $a$: la prima, la più lunga, si percorre una volta sola.

## Il formalismo {#formalismo}

::: legge Procedimento di sintesi
- **Tavola.** Si elencano tutte le combinazioni degli ingressi con l'uscita desiderata.
- **Riconoscitori.** Per ogni riga con uscita $1$ si scrive la «e» degli ingressi, negando quelli che lì valgono $0$.
- **Unione.** Si uniscono con una «o».
- **Pulizia.** Due riconoscitori che differiscono in un solo ingresso si fondono: $(x\land b)\lor(x\land\bar b)=x$.
:::

Applichiamolo a una colonna dell'addizione. Entrano le due cifre $a$, $b$ e il riporto $c$. Escono la cifra della somma, $s$, e il riporto nuovo, $r$, con $a+b+c=2r+s$.

| $a\,b\,c$ | $000$ | $001$ | $010$ | $011$ | $100$ | $101$ | $110$ | $111$ |
|---|---|---|---|---|---|---|---|---|
| $s$ | $0$ | $1$ | $1$ | $0$ | $1$ | $0$ | $0$ | $1$ |
| $r$ | $0$ | $0$ | $0$ | $1$ | $0$ | $1$ | $1$ | $1$ |

Il riporto è acceso in quattro righe. Il riconoscitore di $111$ si può usare più volte, e si fonde con ciascuno degli altri tre: $011$ e $111$ danno $b\land c$, $101$ e $111$ danno $a\land c$, $110$ e $111$ danno $a\land b$. Quindi $r=(a\land b)\lor(a\land c)\lor(b\land c)$: c'è riporto quando almeno due ingressi sono accesi. La somma ha uno $0$ e un $1$ alternati a ogni passo, nessuna fusione è possibile, e si riconosce $s=a\oplus b\oplus c$.

::: lettura Undici più sei, colonna per colonna
{"w":420,"h":186,"items":[{"t":"poly","pts":[[84,70],[138,70],[138,118],[84,118]],"close":true,"c":"ax","w":2},{"t":"text","p":[111,101],"s":"+","c":"ax","size":24},{"t":"text","p":[98,30],"s":"1","c":"force","size":20,"parte":"a"},{"t":"arrow","p":[98,38,98,68],"c":"force","w":2,"parte":"a"},{"t":"text","p":[124,30],"s":"0","c":"force","size":20,"parte":"a"},{"t":"arrow","p":[124,38,124,68],"c":"force","w":2,"parte":"a"},{"t":"arrow","p":[111,120,111,150],"c":"force2","w":2,"parte":"s"},{"t":"text","p":[111,172],"s":"0","c":"force2","size":20,"parte":"s"},{"t":"arrow","p":[82,94,55,94],"c":"force4","w":2.4,"parte":"c"},{"t":"text","p":[69,84],"s":"1","c":"force4","size":17,"parte":"c"},{"t":"poly","pts":[[168,70],[222,70],[222,118],[168,118]],"close":true,"c":"ax","w":2},{"t":"text","p":[195,101],"s":"+","c":"ax","size":24},{"t":"text","p":[182,30],"s":"0","c":"force","size":20,"parte":"a"},{"t":"arrow","p":[182,38,182,68],"c":"force","w":2,"parte":"a"},{"t":"text","p":[208,30],"s":"1","c":"force","size":20,"parte":"a"},{"t":"arrow","p":[208,38,208,68],"c":"force","w":2,"parte":"a"},{"t":"arrow","p":[195,120,195,150],"c":"force2","w":2,"parte":"s"},{"t":"text","p":[195,172],"s":"0","c":"force2","size":20,"parte":"s"},{"t":"arrow","p":[166,94,139,94],"c":"force4","w":2.4,"parte":"c"},{"t":"text","p":[153,84],"s":"1","c":"force4","size":17,"parte":"c"},{"t":"poly","pts":[[252,70],[306,70],[306,118],[252,118]],"close":true,"c":"ax","w":2},{"t":"text","p":[279,101],"s":"+","c":"ax","size":24},{"t":"text","p":[266,30],"s":"1","c":"force","size":20,"parte":"a"},{"t":"arrow","p":[266,38,266,68],"c":"force","w":2,"parte":"a"},{"t":"text","p":[292,30],"s":"1","c":"force","size":20,"parte":"a"},{"t":"arrow","p":[292,38,292,68],"c":"force","w":2,"parte":"a"},{"t":"arrow","p":[279,120,279,150],"c":"force2","w":2,"parte":"s"},{"t":"text","p":[279,172],"s":"0","c":"force2","size":20,"parte":"s"},{"t":"arrow","p":[250,94,223,94],"c":"force4","w":2.4,"parte":"c"},{"t":"text","p":[237,84],"s":"1","c":"force4","size":17,"parte":"c"},{"t":"poly","pts":[[336,70],[390,70],[390,118],[336,118]],"close":true,"c":"ax","w":2},{"t":"text","p":[363,101],"s":"+","c":"ax","size":24},{"t":"text","p":[350,30],"s":"1","c":"force","size":20,"parte":"a"},{"t":"arrow","p":[350,38,350,68],"c":"force","w":2,"parte":"a"},{"t":"text","p":[376,30],"s":"0","c":"force","size":20,"parte":"a"},{"t":"arrow","p":[376,38,376,68],"c":"force","w":2,"parte":"a"},{"t":"arrow","p":[363,120,363,150],"c":"force2","w":2,"parte":"s"},{"t":"text","p":[363,172],"s":"1","c":"force2","size":20,"parte":"s"},{"t":"arrow","p":[334,94,307,94],"c":"force4","w":2.4,"parte":"c"},{"t":"text","p":[321,84],"s":"0","c":"force4","size":17,"parte":"c"},{"t":"arrow","p":[417,94,392,94],"c":"force4","w":2.4,"parte":"c"},{"t":"text","p":[404,84],"s":"0","c":"force4","size":17,"parte":"c"},{"t":"text","p":[40,101],"s":"1","c":"force2","size":20,"parte":"s"},{"t":"text","p":[26,30],"s":"11","c":"muted","size":15},{"t":"text","p":[26,50],"s":"+ 6","c":"muted","size":15},{"t":"text","p":[30,172],"s":"= 17","c":"muted","size":15}]}
---
$$\parte{a}{1011_2+0110_2}=\parte{s}{10001_2}\qquad\parte{c}{r_{i+1}=(a_i\land b_i)\lor\big(r_i\land(a_i\oplus b_i)\big)}$$

[a] $1011_2,\;0110_2$ : le cifre dei due numeri entrano dall'alto, una coppia per colonna
[c] $r_{i+1}$ : il riporto passa da destra a sinistra: nasce se $a_i$ e $b_i$ sono accesi, si trasmette se lo è uno solo
[s] $10001_2$ : le cifre della somma escono in basso, e l'ultimo riporto fa la quinta: $17$
:::

Collegando $n$ sommatori completi in fila si ottiene il **sommatore a propagazione di riporto**. Con lo stesso circuito si sottrae: basta un segnale $m$ che entra in un $\oplus$ con ogni $b_i$ e fa anche da primo riporto. Con $m=1$ si calcola $a+\bar b+1$, cioè $a-b$ in complemento a due.

Un circuito si giudica con due numeri: la **grandezza**, quante porte ha, e la **profondità**, quante ne incontra il segnale sul cammino più lungo. La prima si paga in superficie e in energia, la seconda in tempo.

::: approfondimento Argomento di conteggio di Shannon
Le tavole con $n$ ingressi hanno $2^n$ righe, e in ogni riga l'uscita può essere $0$ o $1$: le funzioni possibili sono $2^{2^n}$. Con sei ingressi sono già $2^{64}$, circa diciotto miliardi di miliardi. I circuiti con poche porte sono molti di meno, perché per descriverne uno basta dire per ogni porta il tipo e da dove arrivano i due ingressi. Confrontando i due numeri, Shannon dimostrò nel 1949 che **quasi tutte** le funzioni di $n$ ingressi richiedono circa $2^n/n$ porte. Il conto dice che le funzioni difficili abbondano, e lascia senza un esempio: di nessuna funzione interessante si sa dimostrare che richiede un numero enorme di porte. Colmare questa distanza è uno dei grandi problemi aperti dell'informatica teorica.
:::

## Le dimostrazioni {#dimostrazione}

**La catena somma davvero.** Sia $A_k$ il numero formato dalle ultime $k$ cifre di $a$, $B_k$ lo stesso per $b$, e $S_k$ per la somma. Si dimostra per induzione che $A_k+B_k=2^k\,r_k+S_k$. Per $k=0$ è $0=0$, con $r_0=0$. Passando a $k+1$ si aggiungono $2^ka_k$ e $2^kb_k$. A sinistra si trova $2^k(a_k+b_k+r_k)+S_k$. Il sommatore completo garantisce $a_k+b_k+r_k=2r_{k+1}+s_k$, quindi il totale è $2^{k+1}r_{k+1}+2^ks_k+S_k$, e gli ultimi due addendi sono $S_{k+1}$. $\square$

**I riporti in poco tempo.** Una colonna **genera** un riporto se $g_i=a_i\land b_i$, e lo **trasmette** se $p_i=a_i\oplus b_i$. Per un gruppo di colonne valgono due segnali analoghi. Se il gruppo di sinistra ha $(g,p)$ e quello di destra $(g',p')$, l'unione ha $\big(g\lor(p\land g'),\;p\land p'\big)$: genera se genera la parte sinistra, oppure se genera la destra e la sinistra trasmette. L'operazione è associativa, quindi i gruppi si possono unire a coppie, come in un torneo. Per $n$ colonne bastano $\lceil\log_2n\rceil$ turni di due porte, più una porta all'inizio per $g_i$ e $p_i$ e una alla fine per la somma. $\square$

## Esempi svolti {#esempi}

::: esempio Sintesi di un segmento di display
In un orologio digitale il segmento orizzontale in basso è acceso per le cifre $0,2,3,5,6,8$ e, secondo il disegno, per il $9$. Le cifre arrivano in quattro bit $a\,b\,c\,d$. Trova una formula breve.

**Le righe libere.** Le combinazioni da $10$ a $15$ sono impossibili, e lì l'uscita può valere ciò che conviene. Accendiamo anche il $9$.

**Le fusioni.** Con $a=1$ ci sono $8$, $9$ e righe libere: basta $a$. Le altre: $0$ e $2$ danno $\bar b\land\bar d$ (con l'aiuto di $8$ e $10$); $2$ e $3$ danno $\bar b\land c$; $2$ e $6$ danno $c\land\bar d$; resta $5$, $\;b\land\bar c\land d$.

**La formula.** $y=a\lor(\bar b\land\bar d)\lor(\bar b\land c)\lor(c\land\bar d)\lor(b\land\bar c\land d)$. La prova sulle cifre spente: $1=0001$, $4=0100$ e $7=0111$ danno $0$.
:::

::: esempio Anticipo del riporto
Quanto è profondo un sommatore a $64$ cifre costruito a catena, e quanto uno costruito a torneo?

**A catena.** Il primo riporto arriva dopo tre porte, ogni colonna successiva ne aggiunge due: $3+2\cdot63=129$.

**A torneo.** L'ultimo riporto arriva dopo $1+2\cdot\log_264=13$ porte, e il programma qui sotto conferma che nessuna cifra della somma arriva più tardi. Il prezzo sono più porte: la velocità si compra con la superficie.
:::

Il programma costruisce i due sommatori, porta con ogni segnale la sua profondità, controlla mille somme a caso e conta le porte.

```python Due sommatori a confronto
import random

porte = 0

def porta(f, x, y):
    global porte
    porte += 1
    return f(x[0], y[0]), 1 + max(x[1], y[1])

E, O, DIVERSI = (lambda x, y: x & y), (lambda x, y: x | y), (lambda x, y: x ^ y)

def catena(a, b):
    somma, r = [], (0, 0)
    for x, y in zip(a, b):
        p, g = porta(DIVERSI, x, y), porta(E, x, y)
        somma.append(porta(DIVERSI, p, r))
        r = porta(O, g, porta(E, p, r))
    return somma + [r]

def torneo(a, b):
    p = [porta(DIVERSI, x, y) for x, y in zip(a, b)]
    G, P, d = [porta(E, x, y) for x, y in zip(a, b)], p[:], 1
    while d < len(a):
        G2, P2 = G[:], P[:]
        for i in range(d, len(a)):
            G2[i] = porta(O, G[i], porta(E, P[i], G[i - d]))
            P2[i] = porta(E, P[i], P[i - d])
        G, P, d = G2, P2, 2 * d
    return [p[0]] + [porta(DIVERSI, p[i], G[i - 1]) for i in range(1, len(a))] + [G[-1]]

fili = lambda x, n: [(x >> i & 1, 0) for i in range(n)]
leggi = lambda s: sum(v << i for i, (v, _) in enumerate(s))

for n in (4, 16, 64):
    for circuito in (catena, torneo):
        for _ in range(1000):
            x, y = random.getrandbits(n), random.getrandbits(n)
            assert leggi(circuito(fili(x, n), fili(y, n))) == x + y
        porte = 0
        s = circuito(fili(0, n), fili(0, n))
        print(n, circuito.__name__, "porte", porte, "profondità", max(v[1] for v in s))
>>> uscita
4 catena porte 20 profondità 9
4 torneo porte 26 profondità 5
16 catena porte 80 profondità 33
16 torneo porte 194 profondità 9
64 catena porte 320 profondità 129
64 torneo porte 1154 profondità 13
```

La catena resta la più economica e la profondità cresce insieme alle cifre. Il torneo usa più porte e diventa appena più profondo ogni volta che le cifre raddoppiano. I processori mescolano le due idee secondo lo spazio disponibile.

## Gli errori tipici {#errori}

::: errore Riporto in ingresso omesso
Due cifre sole si sommano con un semisommatore. In mezzo a un numero le cose da sommare sono **tre**, e il riporto è una di loro. Un circuito provato soltanto su addizioni senza riporto sembra giusto e sbaglia alla prima che ne ha uno.
:::

::: errore Numero di porte confuso con ritardo
Un circuito con mille porte affiancate risponde in fretta quanto uno con una porta sola. Il tempo dipende dalla profondità. Aggiungere porte può rendere un circuito **più veloce**, come mostra il torneo.
:::

::: errore Semplificazione di righe non adiacenti
$011$ e $101$ hanno in comune l'ultimo ingresso acceso. Fonderle in «$c$» accenderebbe anche $001$, dove l'uscita doveva restare spenta. La fusione è lecita quando a cambiare è un ingresso solo.
:::

## Esercizi {#esercizi}

::: esercizio Propagazione dei riporti [base]
Somma $0111$ e $0011$ colonna per colonna, scrivendo i riporti. Controlla in base dieci.
>>> soluzione
**Da destra.** $1+1=10$: $0$ e riporto $1$. $\;1+1+1=11$: $1$ e riporto $1$. $\;1+0+1=10$: $0$ e riporto $1$. $\;0+0+1=1$.
---
**Il risultato.** $1010=10$, e infatti $7+3=10$.
:::

::: esercizio Forma minima di una funzione [base]
Un'uscita su tre ingressi $a\,b\,c$ è accesa per $010$, $011$ e $110$. Scrivi i riconoscitori, poi fondili.
>>> soluzione
**I riconoscitori.** $\bar a\land b\land\bar c$, $\;\bar a\land b\land c$, $\;a\land b\land\bar c$.
---
**Le fusioni.** $010$ e $011$ danno $\bar a\land b$; $010$ e $110$ danno $b\land\bar c$. In tutto $y=b\land(\bar a\lor\bar c)=b\land\overline{a\land c}$: due porte, una NAND e una «e».
:::

::: esercizio Comparatore di due numeri [medio]
Due numeri di due cifre, $a_1a_0$ e $b_1b_0$. Trova una formula accesa quando il primo è maggiore del secondo.
>>> soluzione
**Il ragionamento.** Decide la prima cifra in cui differiscono. $a>b$ se $a_1=1$ e $b_1=0$, oppure se $a_1=b_1$ e $a_0=1$, $b_0=0$.
---
**La formula.** $y=(a_1\land\bar b_1)\lor\big(\overline{a_1\oplus b_1}\land a_0\land\bar b_0\big)$. Accende $6$ righe su $16$: le coppie con $a>b$ sono $1+2+3=6$.
:::

::: esercizio Moltiplicazione per costanti [medio]
Come si calcola $3x$ con un solo sommatore? E $10x$ con due spostamenti e un sommatore? Quanti bit servono al risultato se $x$ ne ha otto?
>>> soluzione
**Per tre.** $3x=2x+x$, e $2x$ è $x$ con i fili spostati di un posto: nessuna porta.
---
**Per dieci.** $10x=8x+2x$: spostamenti di tre posti e di uno, poi una somma.
---
**I bit.** $3\cdot255=765<1024$: dieci. $\;10\cdot255=2550<4096$: dodici.
:::

::: esercizio Rilevazione del traboccamento [avanzato]
In un sommatore a catena per numeri con il segno, sia $r_{n-1}$ il riporto che **entra** nell'ultima colonna e $r_n$ quello che ne **esce**. Dimostra che c'è traboccamento esattamente quando $r_{n-1}\oplus r_n=1$.
>>> soluzione
**L'ultima colonna.** Le cifre di segno sono $a$, $b$, e la cifra di segno del risultato è $s=a\oplus b\oplus r_{n-1}$. Il traboccamento vuol dire $a=b$ e $s\neq a$.
---
**Se $a=b$.** Allora $s=r_{n-1}$. Il riporto in uscita è $r_n=a$, perché con due cifre uguali il riporto le copia. Dunque $s\neq a$ equivale a $r_{n-1}\neq r_n$.
---
**Se $a\neq b$.** Il riporto si trasmette, $r_n=r_{n-1}$, e il traboccamento è escluso. Le due condizioni coincidono in ogni caso. $\square$
:::

## Hai capito? {#domande}

::: domanda Dimensione di una tavola di verità
Un circuito ha cinque ingressi e un'uscita. Quante righe ha la sua tavola?
( ) $10$ | Sarebbero due per ingresso, contando ogni ingresso da solo.
( ) $25$ | È il quadrato, che conta le coppie.
(x) $32$ | Ogni ingresso raddoppia le combinazioni: $2^5$.
:::

::: domanda Cammino critico di un circuito
Un circuito ha due parti affiancate: una con dieci porte in fila, una con tre. Come si accelera?
(x) Accorciando la fila di dieci. | Il tempo del circuito è quello del cammino più lungo.
( ) Togliendo porte dalla parte con tre. | Quella parte ha già finito e aspetta l'altra.
( ) Riducendo il numero totale di porte. | Risparmia superficie, e il tempo dipende dalla fila più lunga.
:::

::: domanda Sottrazione con un sommatore
Per calcolare $a-b$ con un sommatore si ribaltano i bit di $b$ e si mette a $1$ il primo riporto. Perché?
( ) Perché così i riporti vanno da sinistra a destra. | Il verso dei riporti resta lo stesso.
(x) Perché $\bar b+1=-b$ in complemento a due. | Il riporto iniziale aggiunge l'uno che manca.
( ) Perché il riporto segnala che il risultato è negativo. | Il segno si legge nella prima cifra del risultato.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Tavola, riconoscitori, unione, fusioni: un metodo che funziona sempre.
- Sommatore completo: $s=a\oplus b\oplus c$, riporto quando almeno due ingressi sono accesi.
- La grandezza si paga in superficie, la profondità in tempo.
- A catena la profondità cresce come $n$, a torneo come $\log n$.
:::

**Prima di questa lezione**: [Porte logiche](unit:logica-digitale-1), [Interi con segno e complemento a due](unit:rappresentazione-dellinformazione-2).

**Dopo questa lezione**: [Memorie sincrone e segnale di orologio](unit:logica-digitale-3).

**Per approfondire**: D. Harris e S. Harris, *Digital Design and Computer Architecture*, capitoli 2 e 5.
