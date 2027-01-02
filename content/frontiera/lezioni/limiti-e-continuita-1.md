---
unit: limiti-e-continuita-1
titolo: Nozione di limite e di continuità
sottotitolo: Che cosa fa una funzione dove smette di essere calcolabile, e perché la risposta a volte è un numero
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Velocità istantanea
Un sasso cade, e dopo $t$ secondi ha percorso $4{,}9\,t^2$ metri. A che velocità va nell'istante $t=1$? Per misurare una velocità serve uno spazio diviso per un tempo, e in un istante lo spazio è zero e il tempo è zero.
:::

La via d'uscita è chiedere altro. Fra $1$ e $1+h$ secondi la velocità media è $9{,}8+4{,}9\,h$ metri al secondo. Con $h=0{,}1$ vale $10{,}29$, con $h=0{,}001$ vale $9{,}8049$. In $h=0$ la frazione di partenza è $\tfrac00$ e tace; vicino a zero parla chiaramente, e indica $9{,}8$. Il limite è lo strumento che ascolta una funzione **vicino** a un punto, senza interrogarla **nel** punto. Su di esso poggiano derivate e integrali.

## L'idea in parole {#idea}

::: idea Il valore che tutti si aspettano
Copri con un dito un punto del grafico. Se la curva a sinistra e quella a destra puntano alla stessa altezza, chiunque indovina che cosa c'è sotto il dito. Quell'altezza è il **limite**. Alzando il dito possono succedere tre cose: il punto è dove ci si aspettava, e la funzione è **continua**; il punto è altrove; il punto manca. Il limite è lo stesso nei tre casi.
:::

In un filmato manca un fotogramma. Guardando quello prima e quello dopo si capisce dove si trovava la palla. Se fra i due la palla ha cambiato di colpo posizione, il fotogramma mancante resta un mistero.

L'analogia ha due limiti.

- Un filmato ha un fotogramma prima e uno dopo. In una funzione fra il punto e qualunque vicino ce ne sono altri infiniti, e contano tutti quelli abbastanza vicini.
- La palla ha una traiettoria regolare. Una funzione può oscillare sempre più in fretta avvicinandosi al punto, senza mai decidersi.

## L'esperimento guidato {#esperimento}

::: previsione Limite di $\tfrac{\sin x}{x}$
La funzione $\tfrac{\sin x}{x}$ in $x=0$ è priva di valore. Con $x$ in radianti, che cosa fa quando $x$ si avvicina a $0$?
( ) Tende a $0$, perché $\sin0=0$.
( ) Cresce senza limite, perché si divide per numeri minuscoli.
(x) Tende a $1$.
( ) Oscilla fra $-1$ e $1$.
>>> esito
Numeratore e denominatore vanno a zero insieme e alla stessa velocità: per $x=0{,}1$ il quoziente è $0{,}9983$. Il seno di un angolo piccolo è quasi uguale all'angolo. È il motivo per cui un pendolo che oscilla poco ha un periodo quasi indipendente dall'ampiezza.
:::

::: laboratorio funzioni
{"vista":"limite","f":"sin(x)/x","x":[-6,6],"y":[-0.5,1.5],"c":0,"L":1,"eps":0.3,"scelte":[{"nome":"sin x / x","f":"sin(x)/x","x":[-6,6],"y":[-0.5,1.5],"c":0,"L":1,"eps":0.3},{"nome":"(x² − 1)/(x − 1)","f":"(x^2-1)/(x-1)","x":[-2,4],"y":[-1.5,5.5],"c":1,"L":2,"eps":0.5},{"nome":"sgn x","f":"sgn(x)","x":[-3,3],"y":[-2,2],"c":0,"L":0,"eps":0.5},{"nome":"sin(1/x)","f":"sin(1/x)","x":[-1,1],"y":[-1.5,1.5],"c":0,"L":0,"eps":0.5}]}
---
La fascia azzurra è l'altezza permessa, quella ambrata la zona in cui la curva la rispetta. Stringi $\varepsilon$ nelle prime due funzioni: la zona ambrata sopravvive sempre? Passa alla terza e alla quarta e cerca un'altezza $L$ che funzioni.
:::

Nelle prime due il punto manca e il limite c'è: a ogni fascia, anche sottilissima, corrisponde una zona attorno al punto. Nella terza la curva arriva a $-1$ da sinistra e a $1$ da destra, e nessuna altezza accontenta entrambe. Nella quarta la curva attraversa tutta la striscia fra $-1$ e $1$ infinite volte in ogni vicinanza dello zero. Sono due modi diversi di mancare un limite: il salto e l'oscillazione.

## Il formalismo {#formalismo}

Si scrive $\lim_{x\to c}f(x)=L$ quando i valori $f(x)$ si avvicinano a $L$ quanto si vuole, purché $x$ sia abbastanza vicino a $c$ e diverso da $c$. La prossima lezione darà a queste parole una forma precisa.

::: definizione Limite da un lato, limite all'infinito
$\lim_{x\to c^-}f(x)$ considera soltanto gli $x<c$, $\lim_{x\to c^+}f(x)$ soltanto gli $x>c$. Il limite in $c$ esiste se e soltanto se i due esistono e coincidono. $\lim_{x\to+\infty}f(x)=L$ descrive i valori per $x$ sempre più grande, e $\lim_{x\to c}f(x)=+\infty$ dice che vicino a $c$ i valori superano ogni numero.
:::

::: definizione Funzione continua
$f$ è **continua** in $c$ se $\lim_{x\to c}f(x)=f(c)$. Sono tre richieste in una: il limite esiste, il valore esiste, e sono uguali.
:::

::: lettura Tre modi di rompere una curva
{"w":410,"h":208,"items":[{"t":"line","p":[12,150,130,150],"c":"muted","w":1.4},{"t":"line","p":[71,146,71,155],"c":"muted","w":1.6},{"t":"text","p":[71,171],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[146,150,264,150],"c":"muted","w":1.4},{"t":"line","p":[205,146,205,155],"c":"muted","w":1.6},{"t":"text","p":[205,171],"s":"1","size":14.5,"c":"muted"},{"t":"line","p":[280,150,398,150],"c":"muted","w":1.4},{"t":"line","p":[339,146,339,155],"c":"muted","w":1.6},{"t":"text","p":[339,171],"s":"1","size":14.5,"c":"muted"},{"t":"poly","pts":[[16.0,120.0],[21.5,113.9],[27.0,108.1],[32.5,102.9],[38.0,98.5],[43.5,95.0],[49.0,92.5],[54.5,90.8],[60.0,90.0],[65.5,89.8],[71.0,89.8],[76.5,89.9],[82.0,89.7],[87.5,89.0],[93.0,87.4],[98.5,85.0],[104.0,81.6],[109.5,77.3],[115.0,72.1],[120.5,66.4],[126.0,60.3]],"c":"force","w":2.8,"parte":"a"},{"t":"circle","p":[71,89.8,5],"c":"force","vuoto":true,"parte":"a"},{"t":"circle","p":[71,44,5],"c":"force","parte":"a"},{"t":"poly","pts":[[150,118],[176,112],[202,100]],"c":"force2","w":2.8,"parte":"b"},{"t":"poly","pts":[[208,52],[234,46],[260,34]],"c":"force2","w":2.8,"parte":"b"},{"t":"circle","p":[205,99,5],"c":"force2","vuoto":true,"parte":"b"},{"t":"circle","p":[205,53,5],"c":"force2","parte":"b"},{"t":"poly","pts":[[334.7,15.6],[334.3,35.9],[333.8,54.9],[333.2,71.6],[332.4,87.2],[331.4,100.2],[330,111.6],[328,121.0],[325,128.3],[321,132.9],[315,136.0],[307,137.8],[297,138.7],[285,139.2]],"c":"force3","w":2.8,"parte":"c"},{"t":"poly","pts":[[343.3,15.6],[343.7,35.9],[344.2,54.9],[344.8,71.6],[345.6,87.2],[346.6,100.2],[348,111.6],[350,121.0],[353,128.3],[357,132.9],[363,136.0],[371,137.8],[381,138.7],[393,139.2]],"c":"force3","w":2.8,"parte":"c"},{"t":"line","p":[339,14,339,150],"c":"force3","w":1.4,"dash":true,"parte":"c"},{"t":"text","p":[71,194],"s":"un punto fuori posto","size":13,"c":"force","parte":"a"},{"t":"text","p":[205,194],"s":"un salto","size":13,"c":"force2","parte":"b"},{"t":"text","p":[339,194],"s":"una fuga","size":13,"c":"force3","parte":"c"}]}
---
$$\parte{a}{\lim_{x\to1}f(x)=2\neq f(1)}\qquad\parte{b}{\lim_{x\to1^-}f\neq\lim_{x\to1^+}f}\qquad\parte{c}{\lim_{x\to1}f(x)=+\infty}$$

[a] $\lim=2\neq f(1)$ : discontinuità **eliminabile**: basta spostare un punto
[b] $\lim_{x\to1^-}f\neq\lim_{x\to1^+}f$ : **salto**: i due lati vogliono altezze diverse
[c] $\lim=+\infty$ : **asintoto verticale**: la curva scappa
:::

| Funzione | Vicino a $0$ | In $0$ | Continua? |
|---|---|---|---|
| $\tfrac{\sin x}x$ | tende a $1$ | manca | si può completare con $1$ |
| $\operatorname{sgn}x$ | $-1$ e $1$ | $0$ | no, c'è un salto |
| $\tfrac1{x^2}$ | $+\infty$ | manca | no |
| $\sin\tfrac1x$ | oscilla | manca | no, qualunque valore si scelga |
| $x\sin\tfrac1x$ | tende a $0$ | manca | si può completare con $0$ |

Polinomi, esponenziali, logaritmi, seni e coseni sono continui dove sono definiti, e lo restano sommandoli, moltiplicandoli, componendoli e dividendoli dove il denominatore è diverso da zero. Per queste funzioni calcolare un limite in un punto del dominio è sostituire.

Anche i limiti all'infinito si leggono sul grafico. $\tfrac{3x+1}{x}=3+\tfrac1x$ tende a $3$ per $x\to+\infty$ e per $x\to-\infty$: allontanandosi, la curva si appoggia alla retta $y=3$. L'arcotangente ha due comportamenti diversi, $\tfrac\pi2$ da una parte e $-\tfrac\pi2$ dall'altra. Il seno continua a oscillare, e all'infinito è privo di limite. In questo caso «vicino al punto» significa «per tutti gli $x$ oltre una certa soglia», come per gli indici di una successione.

::: approfondimento Funzione continua e mai derivabile
L'idea scolastica di funzione continua è «si disegna senza staccare la matita». Funziona bene, e nasconde sorprese. Nel 1872 Karl Weierstrass costruì una funzione continua in ogni punto e così frastagliata da restare ovunque priva di tangente. Ingrandendola, compaiono sempre nuovi spigoli. Charles Hermite scrisse di distogliersi «con spavento e orrore» da simili oggetti. Oggi si incontrano ovunque: il prezzo di un titolo in borsa, il cammino di un granello di polline nell'acqua e il profilo di una costa somigliano molto più a quella funzione che a una parabola. La continuità è una richiesta più debole di quanto suggerisca il disegno.
:::

## Le dimostrazioni {#dimostrazione}

**Il seno di un angolo piccolo.** In un cerchio di raggio $1$ si prenda un angolo $x$ fra $0$ e $\tfrac\pi2$. Il triangolo inscritto ha area $\tfrac12\sin x$, il settore $\tfrac12x$, il triangolo che tocca il cerchio $\tfrac12\tan x$. Sono uno dentro l'altro: $\sin x<x<\tan x$. Dividendo per $\sin x$ e rovesciando, $\cos x<\tfrac{\sin x}x<1$. Per $x\to0$ i due estremi tendono a $1$, e il termine in mezzo è costretto a seguirli. $\square$

## Esempi svolti {#esempi}

::: esempio Velocità di caduta in un istante
Calcolare la velocità in $t=1$ per $s(t)=4{,}9\,t^2$.

**La velocità media.** $\dfrac{4{,}9(1+h)^2-4{,}9}h=\dfrac{9{,}8h+4{,}9h^2}h$.

**La semplificazione.** Per $h\neq0$ è lecito dividere: $9{,}8+4{,}9h$.

**Il limite.** Per $h\to0$: $9{,}8$ m/s. La divisione per $h$ è avvenuta quando $h$ era diverso da zero, e il limite ha fatto il resto.
:::

::: esempio Discontinuità di una tariffa
Un parcheggio costa $2$ euro per ogni ora iniziata. Che cosa accade al costo attorno alle tre ore?

**Da sinistra.** Poco prima delle tre ore si pagano $6$ euro.

**Da destra.** Poco dopo, $8$.

**La lettura.** Limiti diversi, quindi un salto di $2$ euro. Un secondo di ritardo cambia il conto: vicino a una discontinuità un errore minuscolo nei dati produce un effetto grande.
:::

::: esempio Andamento asintotico di una temperatura
La temperatura di un componente dopo $t$ minuti è $T(t)=80-60\,e^{-t/5}$ gradi. A che temperatura parte? Dove arriva? Quando è a meno di un grado dal valore finale?

**Gli estremi.** $T(0)=20$; per $t\to+\infty$ l'esponenziale si annulla e $T\to80$.

**La soglia.** $60\,e^{-t/5}<1$ dà $t>5\ln60\approx20{,}5$ minuti. Esattamente a $80$ gradi il componente non arriva mai; per ogni strumento di misura ci arriva presto.
:::

::: esempio Prolungamento per continuità
Per quale valore di $k$ la funzione $f(x)=\tfrac{x^2-9}{x-3}$ per $x\neq3$, $f(3)=k$, è continua?

**La semplificazione.** $\tfrac{(x-3)(x+3)}{x-3}=x+3$ per $x\neq3$.

**Il limite.** $6$, quindi $k=6$. Con qualunque altro valore la curva avrebbe un punto fuori posto.
:::

Il programma si avvicina a un punto da entrambi i lati e stampa i valori.

```python Avvicinarsi dai due lati
from math import sin

funzioni = {
    "sin(x)/x": lambda x: sin(x) / x,
    "|x|/x": lambda x: abs(x) / x,
    "sin(1/x)": lambda x: sin(1 / x),
    "x sin(1/x)": lambda x: x * sin(1 / x),
}
for nome, f in funzioni.items():
    s = [f(-10.0 ** -k) for k in (1, 3, 5)]
    d = [f(10.0 ** -k) for k in (1, 3, 5)]
    print(f"{nome:11}", " ".join(f"{v:7.4f}" for v in s), " | ", " ".join(f"{v:7.4f}" for v in d))
>>> uscita
sin(x)/x     0.9983  1.0000  1.0000  |   0.9983  1.0000  1.0000
|x|/x       -1.0000 -1.0000 -1.0000  |   1.0000  1.0000  1.0000
sin(1/x)     0.5440 -0.8269 -0.0357  |  -0.5440  0.8269  0.0357
x sin(1/x)  -0.0544  0.0008  0.0000  |  -0.0544  0.0008  0.0000
```

La prima e l'ultima concordano dai due lati. La seconda vuole due valori. La terza salta da un numero all'altro, e provare altri punti darebbe altri numeri.

## Gli errori tipici {#errori}

::: errore Limite e valore nel punto
Il valore in $c$ può mancare o essere assurdo: il limite lo ignora. Serve soltanto dopo, per decidere se la funzione è continua.
:::

::: errore Limite dedotto da pochi valori
$\sin\tfrac\pi x$ vale zero in $0{,}1$, in $0{,}01$, in $0{,}001$, e una tabella suggerirebbe limite zero. In $\tfrac2{2001}$ vale $1$. Le tabelle propongono, i ragionamenti decidono.
:::

::: errore Limite del seno con angoli in gradi
Se $x$ è in gradi, $\tfrac{\sin x}x\to\tfrac\pi{180}\approx0{,}0175$. Il valore $1$ richiede i radianti, ed è la ragione per cui l'analisi li usa.
:::

## Esercizi {#esercizi}

::: esercizio Limiti con semplificazione algebrica [base]
Calcola $\lim_{x\to2}\tfrac{x^2-4}{x-2}$, $\lim_{x\to0}\tfrac{x^2+3x}{x}$ e $\lim_{x\to1}\tfrac{x^2+1}{x+1}$.
>>> soluzione
**I primi due.** $x+2\to4$; $x+3\to3$.
---
**Il terzo.** Il denominatore vale $2$: si sostituisce, e il risultato è $1$.
:::

::: esercizio Limiti destro e sinistro [base]
Per $f(x)=\tfrac{|x-2|}{x-2}$ e $g(x)=\tfrac1{x-2}$ trova i limiti da sinistra e da destra in $2$.
>>> soluzione
**La prima.** $-1$ da sinistra, $1$ da destra: un salto.
---
**La seconda.** $-\infty$ da sinistra, $+\infty$ da destra.
:::

::: esercizio Applicazioni del limite fondamentale [medio]
Usando $\tfrac{\sin u}u\to1$ calcola $\lim_{x\to0}\tfrac{\sin3x}{x}$, $\lim_{x\to0}\tfrac{\sin3x}{\sin5x}$ e $\lim_{x\to0}\tfrac{\tan x}x$.
>>> soluzione
**Il primo.** $3\cdot\tfrac{\sin3x}{3x}\to3$.
---
**Il secondo.** Dividendo sopra e sotto per $x$: $\tfrac35$.
---
**Il terzo.** $\tfrac{\sin x}x\cdot\tfrac1{\cos x}\to1$.
:::

::: esercizio Continuità di una funzione a tratti [medio]
$f(x)=x^2+a$ per $x<1$ e $f(x)=3x-1$ per $x\ge1$. Per quale $a$ è continua? Per quel valore la curva ha uno spigolo?
>>> soluzione
**I due lati.** Da sinistra $1+a$, da destra $2$: $a=1$.
---
**Lo spigolo.** A sinistra la curva arriva con pendenza $2$, a destra parte con pendenza $3$: continua, con uno spigolo.
:::

::: esercizio Funzione continua in un solo punto [avanzato]
$f(x)=x$ se $x$ è razionale, $f(x)=0$ se è irrazionale. In quali punti è continua?
>>> soluzione
**In zero.** $|f(x)|\le|x|$: per $x\to0$ il limite è $0=f(0)$. Continua.
---
**Altrove.** Vicino a $c\neq0$ ci sono razionali, dove $f$ è vicina a $c$, e irrazionali, dove vale $0$. Le due altezze sono diverse, e il limite manca.
---
**La lettura.** La continuità è una proprietà di ciascun punto. Il disegno senza staccare la matita richiede che valga in tutti.
:::

## Hai capito? {#domande}

::: domanda Modifica di un singolo valore
Si cambia il valore di una funzione continua in un solo punto. Il limite in quel punto:
( ) Cambia insieme al valore. | Il limite guarda soltanto i punti vicini.
(x) Resta uguale, e la funzione smette di essere continua lì. | Il valore e il limite ora sono diversi.
( ) Smette di esistere. | I punti vicini puntano ancora alla stessa altezza.
:::

::: domanda Classificazione di una discontinuità
La temperatura di un termostato passa da $18$ a $21$ gradi nell'istante in cui si programma il cambio. Il grafico del valore impostato ha:
(x) Un salto. | I limiti dai due lati esistono e sono diversi.
( ) Una discontinuità eliminabile. | Servirebbe che i due lati fossero d'accordo.
( ) Nessuna rottura. | Quella della stanza varia in modo continuo; quella impostata scatta.
:::

::: domanda Prodotto di un infinitesimo e di una funzione limitata
Perché $x\sin\tfrac1x$ ha limite in zero, mentre $\sin\tfrac1x$ no?
( ) Perché moltiplicando per $x$ le oscillazioni spariscono. | Le oscillazioni restano infinite; diventano piccole.
( ) Perché in zero vale zero. | In zero è priva di valore come l'altra.
(x) Perché sta sempre fra $-|x|$ e $|x|$. | Le due guide tendono a zero e la costringono.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il limite descrive i valori vicino al punto e ignora quello nel punto.
- Esiste se i due lati concordano. Può mancare per un salto, per un'oscillazione, per una fuga all'infinito.
- Continua: limite e valore coincidono.
- $\tfrac{\sin x}x\to1$ con $x$ in radianti.
:::

**Prima di questa lezione**: [Serie e somme parziali](unit:successioni-e-serie-numeriche-1).

**Dopo questa lezione**: [Epsilon, delta e continuità](unit:limiti-e-continuita-2).

**Per approfondire**: R. Courant e H. Robbins, *Che cos'è la matematica?*, il capitolo 6; S. Strogatz, *Infinite Powers*.
