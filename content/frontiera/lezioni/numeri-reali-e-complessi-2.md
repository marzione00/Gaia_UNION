---
unit: numeri-reali-e-complessi-2
titolo: Estremo superiore e assioma di completezza
sottotitolo: Che cosa distingue i reali dalle frazioni, e quattro conseguenze che si usano ogni giorno
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Insieme limitato privo di massimo
Un'auto accelera e a ogni secondo la sua velocità è $\tfrac{n}{n+1}$ della velocità massima dichiarata. Qual è la velocità più alta che raggiunge? Se la risposta «nessuna» sembra scomoda, come si può descrivere il tetto che la frena?
:::

I valori $\tfrac12,\tfrac23,\tfrac34,\dots$ hanno tutti un successore più grande: il massimo manca. Eppure un tetto c'è, ed è $1$. Serve una parola per il tetto che si sfiora senza toccarlo. Quella parola, estremo superiore, permette di dire con precisione che cosa distingue i reali dalle frazioni, e da lì si ricavano gli strumenti di tutta l'analisi.

## L'idea in parole {#idea}

::: idea Abbassare il soffitto finché tocca
Un **maggiorante** è un soffitto sotto cui sta tutto l'insieme. Di soffitti ce ne sono infiniti: se va bene $5$, va bene anche $6$. L'**estremo superiore** è il soffitto più basso possibile. Abbassandolo anche di poco, qualcuno sporge.
:::

In un ascensore pieno di persone, il soffitto più basso possibile sta all'altezza della più alta. Se le persone sono infinite, può succedere che ognuna abbia qualcuno più alto accanto, e che tutte stiano sotto i due metri. Il soffitto si può mettere a due metri, senza che nessuno lo sfiori con i capelli.

L'analogia ha due limiti.

- Le persone sono sempre un numero finito, e fra un numero finito c'è sempre la più alta. La distinzione fra massimo ed estremo superiore nasce con gli insiemi infiniti.
- Un soffitto vero si ferma quando tocca. Quello matematico esiste per assioma, e con le sole frazioni può mancare.

## L'esperimento guidato {#esperimento}

::: previsione Estremo superiore irrazionale
Si considerano tutte le frazioni positive il cui quadrato è minore di $2$. Qual è il loro soffitto più basso, cercandolo fra le frazioni?
( ) $1{,}41$
( ) $1{,}5$
( ) $\tfrac{17}{12}$
(x) Manca: ogni soffitto razionale si può abbassare.
>>> esito
$1{,}41$ è troppo basso, perché $1{,}414$ ha ancora il quadrato minore di $2$. $1{,}5$ e $\tfrac{17}{12}$ sono soffitti, e sotto ciascuno ce n'è un altro, per esempio $\tfrac{577}{408}$. Il soffitto più basso è $\sqrt2$, che fra le frazioni è assente. Nei reali il problema sparisce.
:::

::: laboratorio successioni
{"termine":"n/(n+1)","limite":1,"eps":0.1,"quanti":40}
---
La linea verde è il soffitto. Prova ad abbassarlo a $0{,}9$: da quale termine in poi i punti sporgono? Rimettilo a $1$ e stringi $\varepsilon$: c'è sempre un punto a distanza minore di $\varepsilon$ dal soffitto?
:::

Con il soffitto a $0{,}9$ sporgono tutti i termini dal decimo in poi. Con il soffitto a $1$ nessuno sporge, e a ogni distanza $\varepsilon$, per quanto piccola, qualche termine arriva più vicino. Queste due osservazioni insieme sono la definizione che segue.

## Il formalismo {#formalismo}

::: definizione Estremo superiore
Un insieme $A$ è **limitato superiormente** se ha un maggiorante. L'**estremo superiore** $s=\sup A$ è il più piccolo dei maggioranti: nessun elemento di $A$ supera $s$, e per ogni $\varepsilon>0$ esiste $a\in A$ con $a>s-\varepsilon$. Se $s$ appartiene ad $A$ è il **massimo**. L'**estremo inferiore** $\inf A$ è il più grande dei minoranti.
:::

::: legge Assioma di completezza
Ogni insieme di numeri reali non vuoto e limitato superiormente ha un estremo superiore reale.
:::

::: lettura Le due metà della definizione
{"w":412,"h":232,"items":[{"t":"line","p":[30,214,392,214],"c":"muted","w":1.4},{"t":"line","p":[30,38,392,38],"c":"force","w":3,"parte":"m"},{"t":"text","p":[44,29],"s":"s","size":18,"i":true,"c":"force","parte":"m"},{"t":"line","p":[30,73.2,392,73.2],"c":"force2","w":2.2,"dash":true,"parte":"e"},{"t":"text","p":[34,66.2],"s":"s − ε","size":16,"i":true,"c":"force2","a":"start","parte":"e"},{"t":"circle","p":[104,126.0,4.6],"c":"ax","parte":"m"},{"t":"circle","p":[128,96.7,4.6],"c":"ax","parte":"m"},{"t":"circle","p":[152,82.0,4.6],"c":"ax","parte":"m"},{"t":"circle","p":[176,73.2,4.6],"c":"ax","parte":"m"},{"t":"circle","p":[200,67.3,4.6],"c":"force3","parte":"e"},{"t":"circle","p":[224,63.1,4.6],"c":"force3","parte":"e"},{"t":"circle","p":[248,60.0,4.6],"c":"force3","parte":"e"},{"t":"circle","p":[272,57.6,4.6],"c":"force3","parte":"e"},{"t":"circle","p":[296,55.6,4.6],"c":"force3","parte":"e"},{"t":"circle","p":[320,54.0,4.6],"c":"force3","parte":"e"},{"t":"circle","p":[344,52.7,4.6],"c":"force3","parte":"e"},{"t":"circle","p":[368,51.5,4.6],"c":"force3","parte":"e"}]}
---
$$\parte{m}{a\le s}\;\text{per ogni }a\in A,\qquad \parte{e}{s-\varepsilon<a}\;\text{per qualche }a\in A$$

[m] $a\le s$ : nessuno sporge: $s$ è un soffitto
[e] $s-\varepsilon<a$ : abbassando il soffitto di $\varepsilon$, qualcuno sporge
:::

Se un insieme è illimitato si scrive $\sup A=+\infty$. È un modo di dire «nessun numero fa da soffitto»: $+\infty$ indica un comportamento e resta fuori dai numeri.

| Insieme | Estremo superiore | Massimo | Estremo inferiore | Minimo |
|---|---|---|---|---|
| $[0,1)$ | $1$ | manca | $0$ | $0$ |
| $\left\{\tfrac1n\right\}$ | $1$ | $1$ | $0$ | manca |
| $\{x: x^2<2\}$ | $\sqrt2$ | manca | $-\sqrt2$ | manca |
| $\mathbb N$ | $+\infty$ | manca | $0$ | $0$ |

Dall'assioma discendono quattro fatti di uso continuo.

1. **Archimede.** Per ogni reale $x$ esiste un intero più grande. Quindi $\tfrac1n$ scende sotto qualunque $\varepsilon>0$.
2. **Densità.** Fra due reali diversi c'è un razionale, e anche un irrazionale.
3. **Radici.** Ogni reale positivo ha una radice $n$-esima.
4. **Intervalli incastrati.** Intervalli chiusi, ciascuno dentro il precedente, hanno un punto in comune.

::: approfondimento Sezioni di Dedekind
L'assioma si può anche dimostrare, a patto di costruire i numeri reali partendo dalle frazioni. Richard Dedekind lo fece nel 1872 con un'idea semplice: tagliare la retta delle frazioni in due parti, una tutta a sinistra dell'altra. Se il taglio cade su una frazione, indica quella frazione. Se cade in un buco, il taglio stesso viene promosso a numero. $\sqrt2$ diventa la coppia di insiemi «frazioni negative o con quadrato minore di $2$» e «tutte le altre». Le operazioni si definiscono sui tagli, e l'estremo superiore di un insieme di numeri è l'unione delle loro parti sinistre. Dedekind scrisse che ciò che lo aveva spinto era il disagio di insegnare il calcolo differenziale appoggiandosi, nei punti decisivi, su un disegno.
:::

## Le dimostrazioni {#dimostrazione}

**Archimede.** Supponiamo che $\mathbb N$ sia limitato superiormente, e sia $s=\sup\mathbb N$. Allora $s-1$ è troppo basso, quindi esiste un intero $n>s-1$. Segue $n+1>s$, e $n+1$ è un intero sopra il soffitto: assurdo. $\square$

**Densità dei razionali.** Siano $a<b$. Per Archimede esiste $n$ con $\tfrac1n<b-a$. I multipli di $\tfrac1n$ avanzano a passi più corti dell'intervallo $(a,b)$, quindi il primo che supera $a$ cade prima di $b$. $\square$

**Intervalli incastrati.** Siano $[a_n,b_n]$ gli intervalli. Ogni $b_m$ è un maggiorante di tutti gli $a_n$. Sia $s=\sup\{a_n\}$: allora $a_n\le s$ per ogni $n$, e $s\le b_m$ per ogni $m$, perché $s$ è il più piccolo dei maggioranti. Dunque $s$ sta in tutti gli intervalli. $\square$

**La radice di due esiste.** Sia $s=\sup\{x:x^2<2\}$. Se fosse $s^2<2$, un piccolo aumento $h<1$ con $h<\tfrac{2-s^2}{2s+1}$ darebbe $(s+h)^2=s^2+h(2s+h)<2$, e $s$ smetterebbe di essere un soffitto. Se fosse $s^2>2$, una piccola diminuzione darebbe un soffitto più basso. Resta $s^2=2$. $\square$

## Esempi svolti {#esempi}

::: esempio Calcolo e dimostrazione di un estremo
Trovare $\sup$ e $\inf$ di $A=\left\{\tfrac{3n+1}{n+2}: n\ge 1\right\}$.

**Riscrivere.** $\tfrac{3n+1}{n+2}=3-\tfrac5{n+2}$: cresce con $n$, e resta sotto $3$.

**L'estremo inferiore.** Il primo termine, $\tfrac43$, è il minimo.

**L'estremo superiore.** $3$ è un maggiorante. Dato $\varepsilon$, serve $\tfrac5{n+2}<\varepsilon$, cioè $n>\tfrac5\varepsilon-2$, e un tale $n$ esiste per Archimede. Quindi $\sup A=3$, e il massimo manca.
:::

::: esempio Metodo di bisezione
Trovare una soluzione di $x^3=x+1$ con tre decimali.

**L'intervallo di partenza.** $f(x)=x^3-x-1$: $f(1)=-1$, $f(2)=5$. La curva passa da sotto a sopra lo zero.

**Il passo.** Si guarda il punto medio e si tiene la metà in cui il segno cambia: $[1;\,1{,}5]$, $[1{,}25;\,1{,}5]$, $[1{,}25;\,1{,}375]$ e così via.

**Quanti passi.** Dopo $n$ passi l'intervallo è lungo $2^{-n}$. Con $n=11$ è minore di $0{,}0005$, e si trova $1{,}325$.

**Che cosa garantisce il risultato.** Gli intervalli sono incastrati: la completezza assicura che stringono un numero vero.
:::

::: esempio Stima asintotica di un tempo di calcolo
Un algoritmo su $n$ dati impiega $T(n)=5n+20\sqrt n$ operazioni. Qual è la costante più piccola $C$ per cui $T(n)\le C\,n$ per ogni $n\ge 1$? E per $n\ge 100$?

**Un estremo superiore.** La costante migliore è $\sup\tfrac{T(n)}n=\sup\left(5+\tfrac{20}{\sqrt n}\right)$.

**I valori.** La quantità decresce: il massimo si ha al primo valore. $C=25$ da $n=1$, $C=7$ da $n=100$.

**L'altro lato.** L'estremo inferiore è $5$, mai raggiunto: nessuna costante minore di $5$, e nemmeno $5$, può bastare.
:::

Il programma esegue la bisezione con numeri decimali e conta i passi.

```python Bisezione
def bisezione(f, a, b, tolleranza):
    passi = 0
    while b - a > tolleranza:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
        passi += 1
    return (a + b) / 2, passi

for tolleranza in (1e-3, 1e-6, 1e-12):
    x, n = bisezione(lambda x: x ** 3 - x - 1, 1, 2, tolleranza)
    print(f"{tolleranza:.0e}  {n:2} passi  {x:.12f}")
>>> uscita
1e-03  10 passi  1.324707031250
1e-06  20 passi  1.324717998505
1e-12  40 passi  1.324717957245
```

Dieci passi per ogni tre cifre: è lento e sicuro. Il metodo antico della lezione precedente è molto più rapido e chiede di partire vicino.

## Gli errori tipici {#errori}

::: errore Estremo superiore scambiato per massimo
$[0,1)$ ha estremo superiore $1$ e nessun massimo. In un problema di ottimo la differenza conta: può darsi che il valore migliore si avvicini senza che nessuna scelta lo realizzi.
:::

::: errore Verifica parziale della definizione
«$3$ è un maggiorante» lo rende un soffitto, uno fra infiniti. Per dire che è il più basso bisogna mostrare che sotto, a distanza $\varepsilon$, qualcuno sporge.
:::

::: errore Intervalli aperti incastrati
Gli intervalli $\left(0,\tfrac1n\right)$ sono incastrati e sempre più corti, e nessun numero sta in tutti. Il punto che manca è proprio l'estremo, $0$, che gli intervalli aperti escludono.
:::

## Esercizi {#esercizi}

::: esercizio Estremi, massimo e minimo di quattro insiemi [base]
Trova estremo superiore, estremo inferiore, massimo e minimo di $(2,5]$, $\left\{(-1)^n\right\}$, $\left\{1-\tfrac1n\right\}$ e $\{x:|x-1|<3\}$.
>>> soluzione
**I primi due.** $(2,5]$: $\sup=\max=5$, $\inf=2$, minimo assente. $\{(-1)^n\}$: massimo $1$, minimo $-1$.
---
**Gli altri.** $\left\{1-\tfrac1n\right\}$: minimo $0$, $\sup=1$, massimo assente. L'ultimo è $(-2,4)$: $\sup=4$, $\inf=-2$, niente massimo né minimo.
:::

::: esercizio Termine oltre il quale vale una tolleranza [base]
Per $\tfrac n{n+1}$ trova il primo $n$ che arriva a meno di $0{,}001$ da $1$.
>>> soluzione
**La distanza.** $1-\tfrac n{n+1}=\tfrac1{n+1}$.
---
**La condizione.** $\tfrac1{n+1}<0{,}001$ dà $n>999$, quindi $n=1000$.
:::

::: esercizio Estremo superiore di una somma di insiemi [medio]
Dimostra che $\sup(A+B)=\sup A+\sup B$, dove $A+B$ contiene tutte le somme $a+b$. Vale la stessa cosa per $\sup(f+g)$ di due funzioni?
>>> soluzione
**È un soffitto.** $a\le\sup A$ e $b\le\sup B$ danno $a+b\le\sup A+\sup B$.
---
**È il più basso.** Dato $\varepsilon$, si scelgono $a>\sup A-\tfrac\varepsilon2$ e $b>\sup B-\tfrac\varepsilon2$: la somma supera $\sup A+\sup B-\varepsilon$.
---
**Per le funzioni.** Vale soltanto $\sup(f+g)\le\sup f+\sup g$, perché $x$ è lo stesso per entrambe. Con $f=\sin x$ e $g=-\sin x$: $0$ contro $2$.
:::

::: esercizio Ricerca di un valore per soglie [medio]
Un sensore sa dire soltanto se la temperatura supera una soglia che scegli tu. La temperatura è fra $0$ e $100$ gradi. Quante misure servono per conoscerla entro $0{,}1$ gradi? E entro $0{,}01$?
>>> soluzione
**La lunghezza.** Dopo $n$ misure l'intervallo è lungo $\tfrac{100}{2^n}$.
---
**I numeri.** $2^n\ge 1000$ dà $n=10$; $2^n\ge 10\,000$ dà $n=14$.
---
**Un legame.** Ogni misura porta un bit: è lo stesso conto delle domande da sì o no nella stazione sull'entropia.
:::

::: esercizio Punto fisso di una funzione crescente [avanzato]
Una funzione $f$ da $[0,1]$ in $[0,1]$ è crescente, anche con salti: $x\le y$ implica $f(x)\le f(y)$. Dimostra che esiste $c$ con $f(c)=c$.
>>> soluzione
**L'insieme giusto.** Sia $A=\{x:x\le f(x)\}$. Contiene $0$ ed è limitato da $1$: esiste $c=\sup A$.
---
**Prima metà.** Per ogni $x\in A$ si ha $x\le c$, quindi $x\le f(x)\le f(c)$. Allora $f(c)$ è un maggiorante di $A$, e $c\le f(c)$.
---
**Seconda metà.** Da $c\le f(c)$ segue $f(c)\le f(f(c))$, quindi $f(c)\in A$ e $f(c)\le c$. Le due insieme danno $f(c)=c$.
---
**Dove torna.** La stessa idea dà significato ai programmi ricorsivi e ai cicli, come il più piccolo punto fisso di una trasformazione.
:::

## Hai capito? {#domande}

::: domanda Lacune dei numeri razionali
Perché l'insieme delle frazioni con quadrato minore di $2$ è l'esempio tipico?
( ) È illimitato. | Sta tutto sotto $1{,}5$.
(x) È limitato, e fra le frazioni il più piccolo maggiorante manca. | Il suo estremo superiore è $\sqrt2$.
( ) È vuoto. | Contiene $1$, $1{,}4$ e infinite altre frazioni.
:::

::: domanda Maggiorante ed estremo superiore
Nessun elemento di $A$ supera $7$. Che cosa serve ancora per dire $\sup A=7$?
( ) Che $7$ appartenga ad $A$. | Basterebbe, e chiede troppo: allora $7$ sarebbe il massimo.
( ) Che $A$ sia infinito. | $\{7\}$ è finito e ha estremo superiore $7$.
(x) Che per ogni $\varepsilon>0$ ci sia un elemento di $A$ maggiore di $7-\varepsilon$. | Così ogni soffitto più basso fallisce.
:::

::: domanda Proprietà archimedea
Esiste un numero reale positivo minore di $\tfrac1n$ per ogni intero $n$?
(x) No. | Se $x>0$, per Archimede un intero supera $\tfrac1x$, e allora $\tfrac1n<x$.
( ) Sì, $0{,}000\dots1$ con infiniti zeri. | Una cifra dopo infiniti zeri è priva di posto: nella scrittura decimale ogni cifra ha una posizione finita.
( ) Sì, l'estremo inferiore di quei numeri. | L'estremo inferiore è $0$, e zero è fuori dai positivi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'estremo superiore è il soffitto più basso: nessuno lo supera, e ogni $\varepsilon$ sotto di lui qualcuno sporge.
- Il massimo è un estremo superiore che appartiene all'insieme.
- Completezza: insieme non vuoto e limitato, estremo superiore reale.
- Da qui vengono Archimede, le radici, la bisezione.
:::

**Prima di questa lezione**: [Completezza dei numeri reali](unit:numeri-reali-e-complessi-1).

**Dopo questa lezione**: [Potenze, radici, esponenziali complessi](unit:numeri-reali-e-complessi-3).

**Per approfondire**: W. Rudin, *Principi di analisi matematica*, il capitolo 1; M. Spivak, *Calculus*, il capitolo 8.
