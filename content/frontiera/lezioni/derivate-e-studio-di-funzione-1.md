---
unit: derivate-e-studio-di-funzione-1
titolo: Derivata in un punto
sottotitolo: Ingrandire una curva finché diventa una retta, e leggere quanto è inclinata
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Velocità media e velocità istantanea
Un'auto percorre $150$ km in due ore. La media è $75$ km/h, e il tachimetro ha segnato $30$ in città e $130$ in autostrada. Che cosa misura il tachimetro, se in un istante l'auto percorre zero chilometri?
:::

Misura una media su un tempo brevissimo, così breve che accorciarlo ancora lascerebbe il numero quasi uguale. Quel numero è una **derivata**: la rapidità con cui una grandezza cambia rispetto a un'altra, in un punto preciso. La velocità è la derivata della posizione, la corrente è la derivata della carica, il gradino di una strada è la derivata dell'altitudine. Con un solo concetto si descrive tutto ciò che varia.

## L'idea in parole {#idea}

::: idea Da vicino le curve sono dritte
Ingrandisci il grafico attorno a un punto. La curva si raddrizza, e a un certo ingrandimento è indistinguibile da una retta. La derivata è la pendenza di quella retta: di quanto si sale per ogni unità di spostamento a destra.
:::

La Terra è rotonda e il pavimento di casa sembra piatto. Chi vive in una stanza sola, piccolissima rispetto al pianeta, descrive il proprio mondo con un piano e sbaglia di pochissimo. La derivata è la descrizione piatta che va bene nella stanza.

L'analogia ha due limiti.

- La descrizione piatta vale vicino al punto scelto. Spostandosi, la pendenza cambia, e la nuova pendenza è un'altra derivata.
- Alcune curve restano storte a ogni ingrandimento. Uno spigolo rimane uno spigolo: nella punta di $|x|$ la derivata manca.

## L'esperimento guidato {#esperimento}

::: previsione Secanti e tangente
Per $f(x)=x^2$ la retta che passa per i punti di ascissa $1$ e $1+h$ ha pendenza $2+h$. Quale pendenza ha la retta che sfiora la curva in $x=1$?
( ) $1$
(x) $2$
( ) $0$
( ) Dipende da $h$.
>>> esito
Con $h$ sempre più piccolo la pendenza $2+h$ tende a $2$. In un punto qualunque $x$ lo stesso conto dà $2x+h\to2x$: la pendenza della parabola cresce in proporzione a $x$, è zero nel vertice e negativa a sinistra.
:::

::: laboratorio funzioni
{"vista":"tangente","f":"x^2","x":[-3,3],"c":1,"h":1.5,"scelte":[{"nome":"x²","f":"x^2","x":[-3,3],"c":1,"h":1.5},{"nome":"sin x","f":"sin(x)","x":[-4,4],"c":0,"h":1.5},{"nome":"|x|","f":"abs(x)","x":[-3,3],"c":0,"h":1.5}]}
---
Riduci $h$ e guarda la secante avvicinarsi alla tangente. Sposta poi il punto con $h$ piccolo e leggi la derivata in $x=0$, $1$, $2$: che regola vedi? Per $|x|$ prova il punto $0$, poi $0{,}1$ e $-0{,}1$.
:::

Per la parabola la derivata raddoppia l'ascissa. Per il seno, in zero, la pendenza è $1$, e a mezza strada verso la cima si riduce fino ad annullarsi in $\tfrac\pi2$: segue il coseno. Per $|x|$ la pendenza è $1$ a destra e $-1$ a sinistra. Nella punta le secanti da destra danno $1$ e quelle da sinistra $-1$: i due lati discordano, e il limite manca.

## Il formalismo {#formalismo}

::: definizione Derivata
$f'(c)=\lim_{h\to0}\dfrac{f(c+h)-f(c)}h$, se il limite esiste ed è un numero. La frazione si chiama **rapporto incrementale**. Se la derivata esiste in ogni punto, $f'$ è una nuova funzione. Si scrive anche $\dfrac{df}{dx}$.
:::

::: lettura Salita divisa per spostamento
{"w":412,"h":238,"items":[{"t":"line","p":[24,210,392,210],"c":"muted","w":1.4},{"t":"poly","pts":[[40.0,195.3],[49.2,195.1],[58.4,194.6],[67.6,193.7],[76.8,192.5],[86.0,190.9],[95.2,188.9],[104.4,186.7],[113.6,184.0],[122.8,181.0],[132.0,177.7],[141.2,174.0],[150.4,169.9],[159.6,165.5],[168.8,160.7],[178.0,155.6],[187.2,150.1],[196.4,144.3],[205.6,138.1],[214.8,131.6],[224.0,124.7],[233.2,117.5],[242.4,109.9],[251.6,102.0],[260.8,93.7],[270.0,85.0],[279.2,76.1],[288.4,66.7],[297.6,57.0],[306.8,46.9],[316.0,36.5],[325.2,25.8],[334.4,14.7],[343.6,3.2]],"c":"ax","w":3},{"t":"line","p":[72.2,203.1,371.2,76.9],"c":"force3","w":2.2},{"t":"line","p":[95.2,210.1,348.2,11.2],"c":"accent","w":1.7,"dash":false},{"t":"line","p":[95.2,203.1,274.6,89.5],"c":"accent","w":1.7,"dash":true},{"t":"arrow","p":[141.2,174.0,314.0,174.0],"c":"force","w":2.8,"parte":"h"},{"t":"arrow","p":[316.0,174.0,316.0,42.5],"c":"force2","w":2.8,"parte":"s"},{"t":"text","p":[228.6,194.0],"s":"h","size":18,"i":true,"c":"force","parte":"h"},{"t":"text","p":[326.0,127.2],"s":"salita","size":15,"c":"force2","a":"start","parte":"s"},{"t":"circle","p":[141.2,174.0,5.5],"c":"ax"},{"t":"circle","p":[316.0,36.5,5.5],"c":"ax"},{"t":"line","p":[141.2,174.0,141.2,210],"c":"muted","w":1.4,"dash":true},{"t":"text","p":[141.2,230],"s":"c","size":17,"i":true,"c":"muted"},{"t":"text","p":[393.2,67.9],"s":"tangente","size":14,"c":"force3","a":"end"}]}
---
$$f'(c)=\lim_{\parte{h}{h}\to0}\frac{\parte{s}{f(c+h)-f(c)}}{\parte{h}{h}}$$

[s] $f(c+h)-f(c)$ : la salita: di quanto cambia la funzione
[h] $h$ : lo spostamento orizzontale, che diventa sempre più corto
:::

La **retta tangente** in $c$ è $y=f(c)+f'(c)(x-c)$. È la retta che approssima meglio la funzione vicino al punto, nel senso che l'errore è trascurabile rispetto alla distanza: $f(x)=f(c)+f'(c)(x-c)+o(x-c)$.

Poche derivate vanno sapute a memoria, e quasi tutte le altre si ricavano da queste con le regole della prossima lezione. Conviene leggere ogni riga come un fatto sul grafico: il seno è ripido dove attraversa l'asse, e lì il coseno vale $1$ o $-1$; l'esponenziale ha in ogni punto una pendenza uguale alla propria altezza.

| Funzione | Derivata | Come ricordarla |
|---|---|---|
| costante | $0$ | ciò che resta fermo ha rapidità zero |
| $x^n$ | $n\,x^{n-1}$ | un quadrato che cresce si allunga su due lati |
| $e^x$ | $e^x$ | cresce tanto più in fretta quanto più è grande |
| $\ln x$ | $\tfrac1x$ | sempre più lenta |
| $\sin x$ | $\cos x$ | ripida dove attraversa lo zero |
| $\cos x$ | $-\sin x$ | parte in piano e scende |

::: legge Continuità delle funzioni derivabili
Se $f$ ha derivata in $c$, è continua in $c$. Il contrario è falso: $|x|$ è continua in $0$ e lì la derivata manca.
:::

Derivando $f'$ si ottiene la **derivata seconda** $f''$, che misura quanto in fretta cambia la pendenza. Se $f$ è la posizione, $f'$ è la velocità e $f''$ l'accelerazione: è ciò che si sente contro il sedile, mentre a velocità costante la spinta sparisce. Il segno di $f''$ dice da che parte piega la curva, e la terza lezione della stazione lo userà per disegnare grafici.

La derivata ha un'unità di misura: quella di $f$ divisa per quella di $x$. Metri al secondo, euro per chilogrammo, gradi per chilometro. Controllarla scopre molti errori prima di fare i conti.

::: approfondimento Notazioni di Newton e di Leibniz
Newton scriveva $\dot x$ e pensava a grandezze che scorrono nel tempo. Leibniz scriveva $\tfrac{dy}{dx}$ e pensava a differenze piccolissime fra termini vicini. Le due scuole litigarono per decenni sulla priorità dell'invenzione, che oggi si attribuisce a entrambi in modo indipendente. La notazione di Leibniz vinse nel continente, perché suggerisce da sola le regole: nella derivata di una funzione composta, $\tfrac{dy}{dx}=\tfrac{dy}{du}\cdot\tfrac{du}{dx}$ sembra una semplificazione fra frazioni. La somiglianza aiuta a ricordare e ha bisogno di una dimostrazione, che arriva nella prossima lezione. I matematici inglesi, fedeli al punto di Newton, restarono indietro per un secolo: anche una buona scrittura fa parte della matematica.
:::

## Le dimostrazioni {#dimostrazione}

**La potenza.** $(x+h)^n=x^n+n\,x^{n-1}h+h^2(\dots)$: ci sono $n$ modi di prendere un solo $h$ fra gli $n$ fattori. Quindi $\dfrac{(x+h)^n-x^n}h=n\,x^{n-1}+h(\dots)\to n\,x^{n-1}$. $\square$

**L'esponenziale.** $\dfrac{e^{x+h}-e^x}h=e^x\,\dfrac{e^h-1}h\to e^x$, per il limite notevole. $\square$

**Il seno.** $\dfrac{\sin(x+h)-\sin x}h=\sin x\,\dfrac{\cos h-1}h+\cos x\,\dfrac{\sin h}h\to\cos x$, perché $\tfrac{\cos h-1}h\to0$. $\square$

**Continuità delle funzioni derivabili.** $f(c+h)-f(c)=\dfrac{f(c+h)-f(c)}h\cdot h\to f'(c)\cdot0=0$. $\square$

## Esempi svolti {#esempi}

::: esempio Retta tangente e approssimazione lineare
Trovare la tangente a $f(x)=x^3$ in $x=2$ e usarla per stimare $2{,}01^3$.

**La derivata.** $f'(x)=3x^2$, $f'(2)=12$.

**La retta.** $y=8+12(x-2)$.

**La stima.** $8+12\cdot0{,}01=8{,}12$. Il valore vero è $8{,}120601$: lo scarto è seicento milionesimi.
:::

::: esempio Unità di misura di una derivata
Il costo di produrre $q$ chilogrammi è $C(q)=500+12q-0{,}01q^2$ euro. Quanto vale $C'(100)$ e che cosa dice?

**La derivata.** $C'(q)=12-0{,}02q$, quindi $C'(100)=10$ euro per chilogrammo.

**Il significato.** Producendo cento chilogrammi, il prossimo costa circa $10$ euro. Il conto esatto è $C(101)-C(100)=9{,}99$.

**La differenza dalla media.** Il costo medio è $\tfrac{1600}{100}=16$ euro. Per decidere se produrre di più conta il costo del prossimo, che è la derivata.
:::

::: esempio Legge di raffreddamento
La temperatura di una tazza è $T(t)=20+70\,e^{-t/20}$ gradi, con $t$ in minuti. A che velocità si raffredda all'inizio e dopo $20$ minuti?

**La derivata.** $T'(t)=-3{,}5\,e^{-t/20}$: il fattore $-\tfrac1{20}$ esce dall'esponente, come spiegherà la regola della catena.

**I valori.** All'inizio $-3{,}5$ gradi al minuto; dopo venti minuti $-1{,}29$. Il segno negativo dice che la temperatura cala.

**Una regola nascosta.** $T'=-\tfrac1{20}(T-20)$: la rapidità è proporzionale alla differenza con la stanza. Molte leggi della natura si scrivono così, come legami fra una grandezza e la sua derivata.
:::

::: esempio Punti privi di derivata
Studiare la derivata di $f(x)=\sqrt[3]x$ e di $g(x)=|x|$ in zero.

**La radice cubica.** $\dfrac{\sqrt[3]h}h=\dfrac1{\sqrt[3]{h^2}}\to+\infty$: la tangente è verticale, e la derivata come numero manca.

**Il valore assoluto.** $\tfrac{|h|}h$ vale $1$ o $-1$: due pendenze, uno spigolo.

**In pratica.** La funzione $\max(0,x)$ delle reti neurali ha lo stesso spigolo. I programmi assegnano una pendenza per convenzione, di solito $0$, e funziona perché quel punto esatto capita di rado.
:::

Il programma confronta due modi di stimare una derivata: guardare soltanto in avanti, oppure in avanti e indietro.

```python Avanti, oppure ai due lati
from math import cos, sin

x, vera = 1.0, cos(1.0)
for h in (0.1, 0.01, 0.001):
    avanti = (sin(x + h) - sin(x)) / h
    centrale = (sin(x + h) - sin(x - h)) / (2 * h)
    print(f"h = {h:<6} errore in avanti {abs(avanti - vera):.1e}   errore centrale {abs(centrale - vera):.1e}")
>>> uscita
h = 0.1    errore in avanti 4.3e-02   errore centrale 9.0e-04
h = 0.01   errore in avanti 4.2e-03   errore centrale 9.0e-06
h = 0.001  errore in avanti 4.2e-04   errore centrale 9.0e-08
```

Riducendo $h$ di dieci volte il primo errore si divide per dieci, il secondo per cento. La formula simmetrica costa lo stesso numero di calcoli e rende molto di più.

## Gli errori tipici {#errori}

::: errore Confusione fra valore e pendenza
Una funzione può essere altissima e piatta, oppure valere zero ed essere ripidissima. $f(c)$ dice dove si è, $f'(c)$ dice come si sta andando.
:::

::: errore Sostituzione prematura di $h=0$
Si ottiene $\tfrac00$. Prima si semplifica, con $h$ diverso da zero, poi si passa al limite.
:::

::: errore Regola della potenza sull'esponenziale
La derivata di $x^3$ è $3x^2$; quella di $3^x$ è $3^x\ln3$. Nel primo caso varia la base, nel secondo l'esponente.
:::

## Esercizi {#esercizi}

::: esercizio Derivata dalla definizione [base]
Calcola con il rapporto incrementale la derivata di $f(x)=\tfrac1x$ e di $g(x)=5x-3$.
>>> soluzione
**La prima.** $\dfrac1h\left(\dfrac1{x+h}-\dfrac1x\right)=\dfrac{-1}{x(x+h)}\to-\dfrac1{x^2}$.
---
**La seconda.** $\dfrac{5h}h=5$: una retta coincide con la propria tangente.
:::

::: esercizio Equazioni di rette tangenti [base]
Scrivi la tangente a $e^x$ in $0$ e a $\sin x$ in $\pi$. Usa la prima per stimare $e^{0{,}03}$.
>>> soluzione
**Le rette.** $y=1+x$; $y=-(x-\pi)$, perché $\cos\pi=-1$.
---
**La stima.** $1{,}03$, contro $1{,}030455$.
:::

::: esercizio Tangenti da un punto esterno [medio]
Trova le tangenti alla parabola $y=x^2$ che passano per $(1,-3)$.
>>> soluzione
**La tangente generica.** In $a$: $y=a^2+2a(x-a)=2ax-a^2$.
---
**Il passaggio.** $-3=2a-a^2$, cioè $a^2-2a-3=0$: $a=3$ oppure $a=-1$.
---
**Le rette.** $y=6x-9$ e $y=-2x-1$.
:::

::: esercizio Raccordo derivabile di due funzioni [medio]
$f(x)=x^2$ per $x\le1$ e $f(x)=ax+b$ per $x>1$. Trova $a$ e $b$ perché la curva sia priva di salti e di spigoli.
>>> soluzione
**Nessun salto.** $a+b=1$.
---
**Nessuno spigolo.** Le pendenze: $2=a$. Quindi $b=-1$.
---
**Il resto.** La curvatura cambia di colpo da $2$ a $0$: chi guida un treno lo sentirebbe, e per questo i raccordi ferroviari sono più elaborati.
:::

::: esercizio Derivata discontinua [avanzato]
$f(x)=x^2\sin\tfrac1x$ per $x\neq0$, $f(0)=0$. Dimostra che è derivabile in $0$, e che $f'$ è priva di limite per $x\to0$. Usa che per $x\neq0$ vale $f'(x)=2x\sin\tfrac1x-\cos\tfrac1x$.
>>> soluzione
**In zero.** $\dfrac{h^2\sin(1/h)}h=h\sin\tfrac1h$, compreso fra $-|h|$ e $|h|$: tende a $0$, quindi $f'(0)=0$.
---
**Vicino a zero.** Il primo termine tende a $0$, il secondo oscilla fra $-1$ e $1$: il limite manca.
---
**La lettura.** La derivata esiste ovunque e in $0$ è discontinua. Una derivata può quindi essere discontinua soltanto oscillando: di salti, come mostrerà il teorema del valor medio, è incapace.
:::

## Hai capito? {#domande}

::: domanda Interpretazione del segno della derivata
In un punto $f(c)=5$ e $f'(c)=-2$. Che cosa accade appena a destra di $c$?
( ) $f$ è negativa. | Vale circa $5$: è la pendenza a essere negativa.
(x) $f$ è un poco minore di $5$. | Scende di circa $2$ per ogni unità.
( ) $f$ vale $3$. | Sarebbe la stima a distanza $1$, lontano dal punto.
:::

::: domanda Continuità senza derivabilità
Quale funzione è continua in $0$ senza essere derivabile lì?
( ) $\operatorname{sgn}x$ | Ha un salto: manca già la continuità.
( ) $x|x|$ | Il rapporto incrementale è $|h|\to0$: è derivabile.
(x) $\sqrt{|x|}$ | Continua, con pendenze che crescono senza limite ai due lati.
:::

::: domanda Significato fisico di una derivata
$T(h)$ è la temperatura in gradi alla quota $h$ in metri. $T'(1000)=-0{,}0065$ significa che:
(x) A mille metri la temperatura scende di circa $6{,}5$ gradi per chilometro. | Unità della derivata: gradi al metro.
( ) A mille metri ci sono $-0{,}0065$ gradi. | Quello sarebbe $T(1000)$.
( ) Fra il livello del mare e mille metri la temperatura cala di $0{,}0065$ gradi. | Sarebbe una differenza totale, con un'altra unità.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La derivata è il limite della salita divisa per lo spostamento.
- Vicino al punto $f(x)\approx f(c)+f'(c)(x-c)$.
- Spigoli, tangenti verticali e salti impediscono la derivata.
- L'unità di misura è quella di $f$ divisa per quella di $x$.
:::

**Prima di questa lezione**: [Nozione di limite e di continuità](unit:limiti-e-continuita-1); [Calcolo dei limiti](unit:limiti-e-continuita-3).

**Dopo questa lezione**: [Regole di derivazione e teorema del valor medio](unit:derivate-e-studio-di-funzione-2).

**Per approfondire**: S. Strogatz, *Infinite Powers*; M. Spivak, *Calculus*, il capitolo 9.
