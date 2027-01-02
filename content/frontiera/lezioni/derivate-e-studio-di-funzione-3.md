---
unit: derivate-e-studio-di-funzione-3
titolo: Studio di funzione
sottotitolo: Ricostruire l'intero grafico da pochi segni: crescita, punti stazionari, curvatura, comportamento lontano
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Informazioni ricavabili dalle derivate
Un programma disegna un grafico calcolando mille punti. Una persona può fare di meglio con cinque. Quali cinque informazioni bastano per disegnare a mano $f(x)=\tfrac x{x^2+1}$, e per essere certi che niente di importante sia rimasto fuori dallo schermo?
:::

I mille punti dicono dove passa la curva nella finestra scelta. Uno studio di funzione dice **perché** ha quella forma, e che cosa fa dove nessuno ha guardato. Il segno della derivata prima racconta dove si sale e dove si scende, quello della seconda come si piega la strada, i limiti che cosa accade agli estremi. L'obiettivo è una lettura: dalla formula alla storia che racconta.

## L'idea in parole {#idea}

::: idea Un viaggio raccontato con tre parole
In ogni tratto una curva sale oppure scende, e piega verso l'alto oppure verso il basso. Le combinazioni sono quattro, e ogni grafico è una sequenza di questi pezzi. I punti in cui si passa da un tipo all'altro sono pochi: basta trovarli e unirli.
:::

Si pensi a guidare lungo il grafico visto dall'alto, come su una mappa. La derivata prima dice se si va verso nord o verso sud. La derivata seconda dice da che parte è girato il volante. Il punto in cui il volante passa per la posizione diritta, per girare dall'altra parte, è un **flesso**.

L'analogia ha due limiti.

- Un'auto può fare inversione. Il grafico di una funzione avanza sempre verso destra, e a ogni $x$ corrisponde un punto solo.
- Il volante diritto per un istante può tornare dalla stessa parte. $f''(c)=0$ indica un candidato; serve il cambio di segno.

## L'esperimento guidato {#esperimento}

::: previsione Significato di una derivata nulla
In un punto interno la derivata vale zero. Che cosa si può concludere?
( ) C'è un massimo.
( ) C'è un massimo oppure un minimo.
(x) La tangente è orizzontale; può anche essere un flesso.
( ) La funzione è costante lì vicino.
>>> esito
$x^3$ in zero ha tangente orizzontale e continua a salire. I punti con derivata nulla si chiamano **stazionari** e sono candidati: tutti i massimi e i minimi interni di una funzione derivabile stanno fra loro, e per sapere chi è chi si guarda il segno della derivata prima e dopo.
:::

::: laboratorio funzioni
{"vista":"studio","f":"x/(x^2+1)","x":[-5,5],"c":-2,"scelte":[{"nome":"x/(x² + 1)","f":"x/(x^2+1)","x":[-5,5],"c":-2},{"nome":"x⁴ − 2x²","f":"x^4-2*x^2","x":[-1.8,1.8],"c":-1.2},{"nome":"x³","f":"x^3","x":[-1.5,1.5],"c":-0.5},{"nome":"e^(−x²)","f":"exp(-x^2)","x":[-2.5,2.5],"c":-1}]}
---
Percorri ogni curva da sinistra a destra e fermati dove la derivata si annulla. Dopo ciascuna fermata la curva cambia verso? Trova i flessi guardando quando la derivata, sotto, raggiunge un massimo o un minimo.
:::

La prima ha un minimo in $-1$ e un massimo in $1$. La seconda ha due minimi e un massimo in mezzo: la forma di una W. In $x^3$ la derivata tocca lo zero e risale: nessun cambio di verso, un flesso orizzontale. Nella campana i flessi stanno in $\pm\tfrac1{\sqrt2}$, dove la salita è più ripida. Un flesso della funzione è un estremo della derivata.

## Il formalismo {#formalismo}

::: definizione Estremi, convessità, flessi
$c$ è un **massimo locale** se $f(c)\ge f(x)$ per tutti gli $x$ abbastanza vicini. $f$ è **convessa** su un intervallo se il segmento fra due punti del grafico sta sempre sopra la curva, **concava** se sta sotto. Un **flesso** è un punto in cui si passa dall'una all'altra.
:::

::: legge Segno delle derivate e andamento
Su un intervallo: $f'>0$, cresce; $f'<0$, decresce; $f''>0$, convessa; $f''<0$, concava. In un punto stazionario $c$: se $f''(c)>0$ è un minimo locale, se $f''(c)<0$ un massimo locale, se $f''(c)=0$ il criterio tace.
:::

::: lettura Quattro forme per ogni strada
{"w":412,"h":250,"items":[{"t":"line","p":[20,100,186,100],"c":"muted","w":1.4},{"t":"poly","pts":[[26.0,92.0],[32.2,92.0],[38.5,91.8],[44.8,91.5],[51.0,91.1],[57.2,90.4],[63.5,89.5],[69.8,88.4],[76.0,87.0],[82.2,85.4],[88.5,83.4],[94.8,81.2],[101.0,78.7],[107.2,75.9],[113.5,72.8],[119.8,69.3],[126.0,65.5],[132.2,61.4],[138.5,56.9],[144.8,52.0],[151.0,46.8],[157.2,41.2],[163.5,35.2],[169.8,28.8],[176.0,22.0]],"c":"force","w":3.4,"parte":"a"},{"t":"text","p":[102,120],"s":"sale, accelera","size":14.5,"c":"force","parte":"a"},{"t":"line","p":[220,100,386,100],"c":"muted","w":1.4},{"t":"poly","pts":[[226.0,92.0],[232.2,85.2],[238.5,78.8],[244.8,72.8],[251.0,67.2],[257.2,62.0],[263.5,57.1],[269.8,52.6],[276.0,48.5],[282.2,44.7],[288.5,41.2],[294.8,38.1],[301.0,35.3],[307.2,32.8],[313.5,30.6],[319.8,28.6],[326.0,27.0],[332.2,25.6],[338.5,24.5],[344.8,23.6],[351.0,22.9],[357.2,22.5],[363.5,22.2],[369.8,22.0],[376.0,22.0]],"c":"force2","w":3.4,"parte":"b"},{"t":"text","p":[302,120],"s":"sale, rallenta","size":14.5,"c":"force2","parte":"b"},{"t":"line","p":[20,222,186,222],"c":"muted","w":1.4},{"t":"poly","pts":[[26.0,144.0],[32.2,144.0],[38.5,144.2],[44.8,144.5],[51.0,144.9],[57.2,145.6],[63.5,146.5],[69.8,147.6],[76.0,149.0],[82.2,150.6],[88.5,152.6],[94.8,154.8],[101.0,157.3],[107.2,160.1],[113.5,163.2],[119.8,166.7],[126.0,170.5],[132.2,174.6],[138.5,179.1],[144.8,184.0],[151.0,189.2],[157.2,194.8],[163.5,200.8],[169.8,207.2],[176.0,214.0]],"c":"force3","w":3.4,"parte":"c"},{"t":"text","p":[102,242],"s":"scende, accelera","size":14.5,"c":"force3","parte":"c"},{"t":"line","p":[220,222,386,222],"c":"muted","w":1.4},{"t":"poly","pts":[[226.0,144.0],[232.2,150.8],[238.5,157.2],[244.8,163.2],[251.0,168.8],[257.2,174.0],[263.5,178.9],[269.8,183.4],[276.0,187.5],[282.2,191.3],[288.5,194.8],[294.8,197.9],[301.0,200.7],[307.2,203.2],[313.5,205.4],[319.8,207.4],[326.0,209.0],[332.2,210.4],[338.5,211.5],[344.8,212.4],[351.0,213.1],[357.2,213.5],[363.5,213.8],[369.8,214.0],[376.0,214.0]],"c":"accent","w":3.4,"parte":"d"},{"t":"text","p":[302,242],"s":"scende, rallenta","size":14.5,"c":"accent","parte":"d"}]}
---
$$\parte{a}{f'>0,\,f''>0}\qquad\parte{b}{f'>0,\,f''<0}\qquad\parte{c}{f'<0,\,f''<0}\qquad\parte{d}{f'<0,\,f''>0}$$

[a] $f'>0,\,f''>0$ : sale sempre più in fretta: un contagio all'inizio
[b] $f'>0,\,f''<0$ : sale e rallenta: un contagio che si esaurisce
[c] $f'<0,\,f''<0$ : scende sempre più in fretta: un sasso che cade
[d] $f'<0,\,f''>0$ : scende e rallenta: un caffè che si raffredda
:::

Uno studio ordinato segue questa traccia.

| Passo | Domanda |
|---|---|
| dominio e simmetrie | dove esiste? è pari, dispari, periodica? |
| limiti agli estremi | asintoti, fughe |
| zeri e segno | dove taglia l'asse, dove sta sopra |
| segno di $f'$ | dove sale, punti stazionari |
| segno di $f''$ | come piega, flessi |

Per il massimo assoluto su un intervallo chiuso si confrontano pochi valori: quelli nei punti stazionari, quelli dove la derivata manca, quelli agli estremi. Il più grande vince.

La derivata seconda serve anche per stimare quanto conta un errore attorno a un minimo: vicino a $c$ si ha $f(x)\approx f(c)+\tfrac12f''(c)(x-c)^2$. Un minimo con $f''$ grande è una valle stretta, dove sbagliare costa; con $f''$ piccola è un fondo largo, dove molte scelte sono quasi equivalenti.

::: approfondimento Derivata seconda nel linguaggio comune
«L'aumento dei prezzi rallenta» è una frase sulla derivata seconda, e viene spesso letta come se i prezzi calassero. Se $P(t)$ è il livello dei prezzi, l'inflazione è legata a $P'$. Un'inflazione che scende dal $5\%$ al $3\%$ significa $P''<0$ con $P'>0$: i prezzi salgono ancora, meno in fretta. Lo stesso equivoco accompagna le notizie su debiti, contagi e consumi di energia. Durante un'epidemia il flesso della curva dei casi totali è il momento in cui i nuovi casi giornalieri raggiungono il massimo: chi guarda il totale vede ancora una salita ripida, chi guarda la pendenza sa che il peggio, in termini di velocità, è lì. Distinguere una grandezza dalla sua variazione, e la variazione dalla sua variazione, è uno degli usi più quotidiani di questa lezione.
:::

## Le dimostrazioni {#dimostrazione}

**Il criterio della derivata seconda.** Sia $f'(c)=0$ e $f''(c)>0$. Allora $\tfrac{f'(x)}{x-c}\to f''(c)>0$: vicino a $c$ la derivata ha lo stesso segno di $x-c$, cioè è negativa prima e positiva dopo. La funzione scende e poi sale: un minimo. $\square$

**Convessa e sopra le tangenti.** Se $f''>0$ su un intervallo, sia $g(x)=f(x)-f(c)-f'(c)(x-c)$. $g(c)=0$ e $g'(x)=f'(x)-f'(c)$, negativa a sinistra di $c$ e positiva a destra, perché $f'$ cresce. Quindi $g\ge0$: la curva sta sopra ogni sua tangente. $\square$

**Un punto stazionario di una funzione convessa è il minimo assoluto.** La tangente in quel punto è orizzontale, e la curva le sta sopra ovunque. $\square$

## Esempi svolti {#esempi}

::: esempio Studio di una funzione razionale
Studiare $f(x)=\dfrac x{x^2+1}$.

**Dominio, simmetria, limiti.** Esiste ovunque, è dispari, $f\to0$ per $x\to\pm\infty$: l'asse orizzontale è un asintoto.

**Derivata prima.** $\dfrac{1-x^2}{(x^2+1)^2}$: positiva fra $-1$ e $1$. Minimo $-\tfrac12$ in $-1$, massimo $\tfrac12$ in $1$.

**Derivata seconda.** $\dfrac{2x(x^2-3)}{(x^2+1)^3}$: tre cambi di segno, flessi in $0$ e $\pm\sqrt3$, dove $f=\pm\tfrac{\sqrt3}4\approx\pm0{,}433$.

**Il disegno.** Arriva da sotto l'asse, scende a $-\tfrac12$, attraversa l'origine con pendenza $1$, sale a $\tfrac12$ e si riavvicina all'asse. Cinque punti, nessuna sorpresa fuori dallo schermo.
:::

::: esempio Numero di soluzioni al variare di un parametro
Quante soluzioni ha $x\,e^{-x}=k$, al variare di $k$?

**Lo studio.** $f'=(1-x)e^{-x}$: sale fino a $f(1)=\tfrac1e\approx0{,}368$ e poi scende. $f\to-\infty$ a sinistra e $f\to0^+$ a destra.

**Tagliare con una retta orizzontale.** Per $k>\tfrac1e$ nessuna soluzione; per $k=\tfrac1e$ una; per $0<k<\tfrac1e$ due; per $k\le0$ una.

**La lettura.** Il numero di soluzioni si legge sul grafico, anche quando risolvere l'equazione con una formula è impossibile.
:::

::: esempio Estremi assoluti su un intervallo
Trovare massimo e minimo di $f(x)=x^4-2x^2$ su $[-1,2]$.

**I punti stazionari.** $4x^3-4x=4x(x-1)(x+1)$: $-1$, $0$, $1$.

**I valori.** $f(-1)=-1$, $f(0)=0$, $f(1)=-1$, e all'estremo $f(2)=8$.

**Il risultato.** Minimo $-1$, raggiunto due volte. Massimo $8$, all'estremo, dove la derivata vale $24$ ed è lontana da zero.
:::

Il programma ricava la storia di una curva dai segni delle differenze, senza formule per le derivate.

```python Raccontare una curva
def racconta(f, a, b, n=4000):
    h = (b - a) / n
    y = [f(a + k * h) for k in range(n + 1)]
    for k in range(1, n):
        prima, dopo = y[k] - y[k - 1], y[k + 1] - y[k]
        if prima > 0 >= dopo or prima < 0 <= dopo:
            tipo = "massimo" if prima > 0 else "minimo"
            print(f"  {tipo:8} x = {a + k * h:6.3f}  y = {y[k]:7.4f}")

print("x / (x^2 + 1)")
racconta(lambda x: x / (x * x + 1), -5, 5)
print("x^4 - 2 x^2")
racconta(lambda x: x ** 4 - 2 * x * x, -1.8, 1.8)
>>> uscita
x / (x^2 + 1)
  minimo   x = -1.000  y = -0.5000
  massimo  x =  1.000  y =  0.5000
x^4 - 2 x^2
  minimo   x = -1.000  y = -1.0000
  massimo  x =  0.000  y =  0.0000
  minimo   x =  1.000  y = -1.0000
```

## Gli errori tipici {#errori}

::: errore Punto stazionario scambiato per estremo
In $x^3$ la derivata si annulla e la funzione continua a salire. Decide il cambio di segno di $f'$.
:::

::: errore Punti angolosi ed estremi del dominio trascurati
Il minimo di $|x|$ è in $0$, dove la derivata manca. Il massimo di $x$ su $[0,1]$ è in $1$, dove vale $1$. Entrambi sfuggono a chi risolve soltanto $f'=0$.
:::

::: errore Affidamento alla scala del grafico
Il grafico di $x+\tfrac{\sin(50x)}{100}$ su $[-10,10]$ sembra una retta. Ingrandito mostra oscillazioni con pendenza che va da $0{,}5$ a $1{,}5$. La derivata le vede subito.
:::

## Esercizi {#esercizi}

::: esercizio Crescita e concavità di un polinomio [base]
Studia crescita e curvatura di $f(x)=x^3-3x^2+2$: estremi locali, flesso, disegno.
>>> soluzione
**Prima.** $3x(x-2)$: massimo locale in $0$, $f=2$; minimo locale in $2$, $f=-2$.
---
**Seconda.** $6x-6$: concava prima di $1$, convessa dopo. Flesso in $(1,0)$, che è anche uno zero.
:::

::: esercizio Estremi di $x+\tfrac4x$ su un intervallo [base]
Trova massimo e minimo di $f(x)=x+\tfrac4x$ su $[1,5]$.
>>> soluzione
**Il punto stazionario.** $1-\tfrac4{x^2}=0$ dà $x=2$, $f=4$.
---
**Gli estremi.** $f(1)=5$, $f(5)=5{,}8$. Minimo $4$, massimo $5{,}8$.
:::

::: esercizio Flesso della curva logistica [medio]
La diffusione di un prodotto segue $f(t)=\dfrac{1000}{1+9e^{-t}}$, con $t$ in mesi. Quanti utenti all'inizio e alla fine? Quando si cresce più in fretta?
>>> soluzione
**Gli estremi.** $f(0)=100$; $f\to1000$.
---
**La derivata.** Si verifica che $f'=f\left(1-\tfrac f{1000}\right)$. È una parabola in $f$, massima quando $f=500$.
---
**L'istante.** $9e^{-t}=1$, $t=\ln9\approx2{,}2$ mesi, con $250$ utenti in più al mese. È il flesso.
:::

::: esercizio Invertibilità al variare di un parametro [medio]
Per quali $a$ la funzione $f(x)=x^3+ax$ è invertibile su tutta la retta? Che cosa accade ai due estremi quando $a$ sale verso $0$?
>>> soluzione
**La derivata.** $3x^2+a$: positiva o nulla ovunque se $a\ge0$, e la funzione cresce.
---
**Per $a<0$.** Due estremi in $\pm\sqrt{-a/3}$: un'altezza intermedia viene presa tre volte.
---
**Il passaggio.** Per $a\to0^-$ massimo e minimo si avvicinano e si annullano a vicenda nell'origine. Questo incontro si chiama biforcazione, e descrive come un sistema perde due stati di equilibrio in un colpo.
:::

::: esercizio Disuguaglianza delle medie per funzioni convesse [avanzato]
Dimostra che se $f$ è convessa allora $f\left(\tfrac{a+b}2\right)\le\tfrac{f(a)+f(b)}2$. Usalo con $f=-\ln x$ per confrontare media aritmetica e geometrica.
>>> soluzione
**Il punto medio.** Sia $m=\tfrac{a+b}2$. La curva sta sopra la tangente in $m$: $f(a)\ge f(m)+f'(m)(a-m)$, e lo stesso per $b$.
---
**Sommare.** $(a-m)+(b-m)=0$, quindi $f(a)+f(b)\ge2f(m)$.
---
**Il logaritmo.** $-\ln x$ ha derivata seconda $\tfrac1{x^2}>0$: $\ln\tfrac{a+b}2\ge\tfrac{\ln a+\ln b}2=\ln\sqrt{ab}$, cioè $\tfrac{a+b}2\ge\sqrt{ab}$.
---
**Il caso generale.** Con pesi qualsiasi diventa la disuguaglianza di Jensen, usata in tutta la statistica.
:::

## Hai capito? {#domande}

::: domanda Segni delle prime due derivate
«Il debito cresce ancora, sempre più lentamente.» In simboli:
( ) $D'<0$ | Il debito cala: la frase dice il contrario.
(x) $D'>0$ e $D''<0$ | Cresce, con pendenza che diminuisce.
( ) $D'>0$ e $D''>0$ | Crescerebbe sempre più in fretta.
:::

::: domanda Criterio della derivata seconda inconcludente
In $c$ si ha $f'(c)=0$ e $f''(c)=0$. Allora $c$:
( ) È un flesso. | $x^4$ in zero ha entrambe nulle, e un minimo.
( ) È un minimo. | $x^3$ in zero ha entrambe nulle, e un flesso.
(x) Va studiato guardando il segno di $f'$ attorno. | Le due derivate in quel punto lasciano aperte tutte le possibilità.
:::

::: domanda Convessità e minimi globali
Perché in ottimizzazione si cercano funzioni convesse?
(x) Un punto stazionario trovato vicino è anche il minimo di tutta la funzione. | La curva sta sopra la tangente orizzontale ovunque.
( ) Hanno sempre un minimo. | $e^x$ è convessa e si avvicina a zero senza raggiungerlo.
( ) La loro derivata è semplice da calcolare. | La forma della formula è un'altra questione.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $f'$ dice se si sale, $f''$ da che parte si piega.
- I punti stazionari sono candidati; decide il cambio di segno.
- Massimo assoluto su un intervallo chiuso: confrontare punti stazionari, spigoli, estremi.
- Convessa: un minimo locale è assoluto.
:::

**Prima di questa lezione**: [Regole di derivazione e teorema del valor medio](unit:derivate-e-studio-di-funzione-2).

**Dopo questa lezione**: [Problemi di ottimo e propagazione degli errori](unit:derivate-e-studio-di-funzione-4).

**Per approfondire**: M. Spivak, *Calculus*, il capitolo 11 e la sua appendice; M. Bramanti, C. D. Pagani e S. Salsa, *Analisi matematica 1*.
