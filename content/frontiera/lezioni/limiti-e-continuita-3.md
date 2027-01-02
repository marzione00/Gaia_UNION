---
unit: limiti-e-continuita-3
titolo: Calcolo dei limiti
sottotitolo: Semplificare, confrontare le velocità, sostituire con qualcosa di più semplice
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Gerarchia degli infiniti
Per $x$ grande, chi è più grande fra $x^{100}$ e $2^x$? Con $x=10$ la potenza vince di larghissima misura. Con $x=100$ vince ancora. Vincerà per sempre?
:::

Le regole sui limiti risolvono i casi facili. Restano quelli in cui due tendenze si oppongono: un numeratore che spinge verso zero e un denominatore che lo segue, due quantità enormi che si sottraggono, una base che tende a uno elevata a un esponente che cresce. Il risultato dipende da chi è più veloce. Questa lezione mette in ordine gli attrezzi: poche trasformazioni algebriche, quattro limiti da ricordare, una scala di velocità e un modo di sostituire funzioni complicate con funzioni semplici.

## L'idea in parole {#idea}

::: idea Tenere chi comanda
In una somma, vicino a un punto o verso l'infinito, un termine pesa più di tutti gli altri. Il limite dipende da quello. In $3x^2+100x+7$, per $x$ grande comanda $3x^2$, per $x$ piccolo comanda $7$. Calcolare un limite significa quasi sempre trovare chi comanda sopra, chi comanda sotto, e confrontarli.
:::

Chi stima il peso di un camion carico ignora il panino dell'autista. Chi stima il peso del pranzo ignora il camion parcheggiato fuori. Ciò che si può trascurare dipende dalla scala a cui si guarda.

L'analogia ha due limiti.

- Il panino pesa sempre poco rispetto al camion. In un limite i ruoli possono scambiarsi: $x^{100}$ domina $2^x$ per tutti gli $x$ fra $2$ e circa $996$, e da lì in poi perde.
- Trascurare è lecito nelle somme e nei quozienti. Se i termini dominanti si cancellano fra loro, quelli trascurati diventano i protagonisti.

## L'esperimento guidato {#esperimento}

::: previsione Ordine di infinitesimo di $1-\cos x$
Per $x$ piccolo $1-\cos x$ è piccolissimo. Quanto vale il limite di $\tfrac{1-\cos x}{x^2}$ per $x\to0$?
( ) $0$
(x) $\tfrac12$
( ) $1$
( ) $+\infty$
>>> esito
Con $x=0{,}1$ si trova $0{,}4996$. Vicino a zero $\cos x\approx1-\tfrac{x^2}2$: il coseno si allontana da $1$ come il quadrato dell'angolo. Diviso per $x$ darebbe $0$, diviso per $x^3$ darebbe infinito. Il quadrato è l'esponente giusto, e trovarlo è la vera informazione.
:::

::: laboratorio funzioni
{"vista":"limite","f":"(1-cos(x))/x^2","x":[-6,6],"y":[-0.1,0.8],"c":0,"L":0.5,"eps":0.1,"scelte":[{"nome":"(1 − cos x)/x²","f":"(1-cos(x))/x^2","x":[-6,6],"y":[-0.1,0.8],"c":0,"L":0.5,"eps":0.1},{"nome":"(eˣ − 1)/x","f":"(exp(x)-1)/x","x":[-3,3],"y":[-0.2,5],"c":0,"L":1,"eps":0.5},{"nome":"ln(1 + x)/x","f":"ln(1+x)/x","x":[-0.9,3],"y":[0,3],"c":0,"L":1,"eps":0.3}]}
---
Le tre curve hanno un buco in zero e un'altezza ben riconoscibile. Prova a proporre un limite sbagliato di un decimo: con quale $\varepsilon$ viene smascherato? Quale delle tre arriva al limite con pendenza zero?
:::

Un limite sbagliato di un decimo resiste finché $\varepsilon$ supera $0{,}1$. La prima curva arriva in orizzontale, quindi già a una certa distanza il valore è quasi quello finale; le altre due arrivano con pendenza $\tfrac12$ e $-\tfrac12$, e per la stessa precisione serve avvicinarsi molto di più. Il limite dice dove si va, la pendenza dice quanto in fretta.

## Il formalismo {#formalismo}

::: legge Limiti notevoli
Per $x\to0$: $\dfrac{\sin x}x\to1$; $\;\dfrac{1-\cos x}{x^2}\to\dfrac12$; $\;\dfrac{e^x-1}x\to1$; $\;\dfrac{\ln(1+x)}x\to1$. Inoltre $\left(1+\tfrac1x\right)^x\to e$ per $x\to+\infty$.
:::

Il primo, il terzo e il quarto dicono la stessa cosa di tre curve diverse: nell'origine $\sin x$, $e^x-1$ e $\ln(1+x)$ hanno tutte pendenza $1$, e vicino a zero si confondono con la retta $y=x$. Il numero $e$ è scelto apposta perché questo accada: con $2^x-1$ la pendenza sarebbe $\ln2\approx0{,}69$. I radianti sono scelti per lo stesso motivo. In analisi le unità naturali sono quelle che rendono uguale a uno la pendenza di partenza, e tutte le formule che seguono diventano più corte. Il secondo limite descrive una curva che nell'origine è orizzontale, e misura quanto in fretta se ne allontana.

::: definizione Equivalenza asintotica e o piccolo
$f\sim g$ per $x\to c$ se $\tfrac{f(x)}{g(x)}\to1$: le due funzioni sono **asintoticamente equivalenti**. $f=o(g)$, si legge «o piccolo di $g$», se $\tfrac{f(x)}{g(x)}\to0$: $f$ è trascurabile rispetto a $g$.
:::

In un prodotto o in un quoziente si può sostituire ogni fattore con uno equivalente. I quattro limiti diventano quindi $\sin x\sim x$, $1-\cos x\sim\tfrac{x^2}2$, $e^x-1\sim x$, $\ln(1+x)\sim x$ per $x\to0$.

Una stessa equivalenza vale anche dopo un cambio di variabile. Se $u(x)\to0$, allora $\sin u(x)\sim u(x)$: quindi $\sin(x^2)\sim x^2$, $e^{3x}-1\sim3x$, $\ln\left(1+\tfrac2n\right)\sim\tfrac2n$. Conta soltanto che l'argomento vada a zero. Ecco perché conviene imparare i quattro limiti nella forma con $u$ e riconoscerli dentro espressioni più grandi.

::: lettura Sostituire i fattori
{"w":406,"h":210,"items":[{"t":"line","p":[8,122,126,122],"c":"muted","w":1.4},{"t":"poly","pts":[[47.3,172.0],[49.7,165.8],[52.0,159.5],[54.3,153.2],[56.7,147.0],[59.0,140.8],[61.3,134.5],[63.7,128.2],[66.0,122.0],[68.3,115.7],[70.7,109.5],[73.0,103.2],[75.3,97.0],[77.7,90.8],[80.0,84.5],[82.3,78.2],[84.7,72.0],[87.0,65.8],[89.3,59.5],[91.7,53.3],[94.0,47.0],[96.3,40.7],[98.7,34.5],[101.0,28.2],[103.3,22.0]],"c":"ax","w":1.8,"dash":true,"parte":"a"},{"t":"poly","pts":[[10.0,129.1],[12.3,135.2],[14.7,141.1],[17.0,146.7],[19.3,151.9],[21.7,156.7],[24.0,160.9],[26.3,164.5],[28.7,167.5],[31.0,169.7],[33.3,171.2],[35.7,171.9],[38.0,171.9],[40.3,171.0],[42.7,169.4],[45.0,167.1],[47.3,164.1],[49.7,160.4],[52.0,156.1],[54.3,151.3],[56.7,146.0],[59.0,140.3],[61.3,134.4],[63.7,128.2],[66.0,122.0],[68.3,115.8],[70.7,109.6],[73.0,103.7],[75.3,98.0],[77.7,92.7],[80.0,87.9],[82.3,83.6],[84.7,79.9],[87.0,76.9],[89.3,74.6],[91.7,73.0],[94.0,72.1],[96.3,72.1],[98.7,72.8],[101.0,74.3],[103.3,76.5],[105.7,79.5],[108.0,83.1],[110.3,87.3],[112.7,92.1],[115.0,97.3],[117.3,102.9],[119.7,108.8],[122.0,114.9]],"c":"force","w":3,"parte":"a"},{"t":"circle","p":[66,122,4],"c":"force","parte":"a"},{"t":"text","p":[66,196],"s":"sin 3x ~ 3x","size":14,"c":"force","parte":"a"},{"t":"line","p":[144,122,262,122],"c":"muted","w":1.4},{"t":"poly","pts":[[146.0,162.0],[148.3,160.3],[150.7,158.7],[153.0,157.0],[155.3,155.3],[157.7,153.7],[160.0,152.0],[162.3,150.3],[164.7,148.7],[167.0,147.0],[169.3,145.3],[171.7,143.7],[174.0,142.0],[176.3,140.3],[178.7,138.7],[181.0,137.0],[183.3,135.3],[185.7,133.7],[188.0,132.0],[190.3,130.3],[192.7,128.7],[195.0,127.0],[197.3,125.3],[199.7,123.7],[202.0,122.0],[204.3,120.3],[206.7,118.7],[209.0,117.0],[211.3,115.3],[213.7,113.7],[216.0,112.0],[218.3,110.3],[220.7,108.7],[223.0,107.0],[225.3,105.3],[227.7,103.7],[230.0,102.0],[232.3,100.3],[234.7,98.7],[237.0,97.0],[239.3,95.3],[241.7,93.7],[244.0,92.0],[246.3,90.3],[248.7,88.7],[251.0,87.0],[253.3,85.3],[255.7,83.7],[258.0,82.0]],"c":"ax","w":1.8,"dash":true,"parte":"b"},{"t":"poly","pts":[[146.0,139.3],[148.3,139.1],[150.7,138.8],[153.0,138.5],[155.3,138.2],[157.7,137.9],[160.0,137.5],[162.3,137.1],[164.7,136.7],[167.0,136.3],[169.3,135.8],[171.7,135.2],[174.0,134.6],[176.3,134.0],[178.7,133.3],[181.0,132.6],[183.3,131.7],[185.7,130.8],[188.0,129.9],[190.3,128.8],[192.7,127.7],[195.0,126.4],[197.3,125.1],[199.7,123.6],[202.0,122.0],[204.3,120.3],[206.7,118.4],[209.0,116.3],[211.3,114.1],[213.7,111.7],[216.0,109.0],[218.3,106.2],[220.7,103.0],[223.0,99.7],[225.3,96.0],[227.7,92.0],[230.0,87.6],[232.3,82.9],[234.7,77.8],[237.0,72.2],[239.3,66.1],[241.7,59.5],[244.0,52.4],[246.3,44.6],[248.7,36.1],[251.0,26.9]],"c":"force2","w":3,"parte":"b"},{"t":"circle","p":[202,122,4],"c":"force2","parte":"b"},{"t":"text","p":[202,196],"s":"e²ˣ − 1 ~ 2x","size":14,"c":"force2","parte":"b"},{"t":"line","p":[280,122,398,122],"c":"muted","w":1.4},{"t":"poly","pts":[[293.7,28.0],[296.0,37.6],[298.3,46.7],[300.7,55.3],[303.0,63.4],[305.3,70.9],[307.7,78.0],[310.0,84.5],[312.3,90.5],[314.7,96.0],[317.0,100.9],[319.3,105.3],[321.7,109.2],[324.0,112.6],[326.3,115.5],[328.7,117.8],[331.0,119.7],[333.3,121.0],[335.7,121.7],[338.0,122.0],[340.3,121.7],[342.7,121.0],[345.0,119.7],[347.3,117.8],[349.7,115.5],[352.0,112.6],[354.3,109.2],[356.7,105.3],[359.0,100.9],[361.3,96.0],[363.7,90.5],[366.0,84.5],[368.3,78.0],[370.7,70.9],[373.0,63.4],[375.3,55.3],[377.7,46.7],[380.0,37.6],[382.3,28.0]],"c":"ax","w":1.8,"dash":true,"parte":"c"},{"t":"poly","pts":[[282.0,23.5],[284.3,28.3],[286.7,33.3],[289.0,38.5],[291.3,43.9],[293.7,49.5],[296.0,55.1],[298.3,60.8],[300.7,66.4],[303.0,72.1],[305.3,77.6],[307.7,82.9],[310.0,88.1],[312.3,93.1],[314.7,97.7],[317.0,102.1],[319.3,106.1],[321.7,109.7],[324.0,112.9],[326.3,115.6],[328.7,117.9],[331.0,119.7],[333.3,121.0],[335.7,121.7],[338.0,122.0],[340.3,121.7],[342.7,121.0],[345.0,119.7],[347.3,117.9],[349.7,115.6],[352.0,112.9],[354.3,109.7],[356.7,106.1],[359.0,102.1],[361.3,97.7],[363.7,93.1],[366.0,88.1],[368.3,82.9],[370.7,77.6],[373.0,72.1],[375.3,66.4],[377.7,60.8],[380.0,55.1],[382.3,49.5],[384.7,43.9],[387.0,38.5],[389.3,33.3],[391.7,28.3],[394.0,23.5]],"c":"force3","w":3,"parte":"c"},{"t":"circle","p":[338,122,4],"c":"force3","parte":"c"},{"t":"text","p":[338,196],"s":"1 − cos x ~ x²/2","size":14,"c":"force3","parte":"c"}]}
---
$$\frac{\parte{a}{\sin3x}\cdot\parte{b}{(e^{2x}-1)}}{\parte{c}{1-\cos x}}\;\sim\;\frac{\parte{a}{3x}\cdot\parte{b}{2x}}{\parte{c}{x^2/2}}=12$$

[a] $\sin3x\sim3x$ : vicino a zero la curva e la retta si confondono
[b] $e^{2x}-1\sim2x$ : lo stesso, con pendenza $2$
[c] $1-\cos x\sim\tfrac{x^2}2$ : qui la curva somiglia a una parabola
:::

::: legge Gerarchia degli infiniti
Per $x\to+\infty$, con $p>0$ e $a>1$: $\ln x=o(x^p)$ e $x^p=o(a^x)$. Per $x\to0^+$: $x^p\ln x\to0$.
:::

| Forma | Mossa |
|---|---|
| $\tfrac00$ con polinomi | scomporre e semplificare |
| $\tfrac00$ con radici | moltiplicare per la somma delle radici |
| $\tfrac00$ con seni, esponenziali, logaritmi | sostituire con equivalenti |
| $\tfrac\infty\infty$ | dividere per il termine che comanda |
| $\infty-\infty$ | raccogliere o ridurre a una frazione |
| $1^\infty$, $0^0$, $\infty^0$ | scrivere $f^g=e^{g\ln f}$ e studiare l'esponente |

Prima di applicare una mossa conviene fare una stima a occhio. Si sostituisce un valore vicino al punto, per esempio $x=0{,}01$ oppure $x=1000$, e si guarda l'ordine di grandezza del risultato. La stima non dimostra niente, e scopre subito un segno sbagliato, un fattore dimenticato, un esponente fuori posto. Chi programma può farlo in una riga; attenzione però alla cancellazione, che per $x$ troppo piccolo restituisce numeri senza senso.

Gli stessi strumenti trovano gli **asintoti**. Se $f(x)\to L$ per $x\to+\infty$, la retta $y=L$ è un asintoto orizzontale. Se $f(x)-(mx+q)\to0$, la retta $y=mx+q$ è un asintoto obliquo, con $m=\lim\tfrac{f(x)}x$ e $q=\lim\left(f(x)-mx\right)$.

::: approfondimento Notazione O grande
La notazione «O grande», parente stretta dell'«o piccolo», è la lingua con cui gli informatici confrontano gli algoritmi. $T(n)=O(g(n))$ significa che $T(n)\le C\,g(n)$ per qualche costante $C$ e per tutti gli $n$ abbastanza grandi. Si buttano via le costanti e i termini minori, che dipendono dalla macchina e dal programmatore, e si tiene l'andamento. Un ordinamento in $O(n\log n)$ batte uno in $O(n^2)$ per $n$ grande, qualunque sia il calcolatore. «Per $n$ grande» va preso sul serio: per liste di dieci elementi il metodo quadratico è spesso più rapido, e infatti le librerie di sistema passano dall'uno all'altro sotto una certa soglia. Il limite dice chi vince alla fine, e tace su quando.
:::

## Le dimostrazioni {#dimostrazione}

**Il coseno.** $\dfrac{1-\cos x}{x^2}=\dfrac{1-\cos^2x}{x^2(1+\cos x)}=\left(\dfrac{\sin x}x\right)^2\dfrac1{1+\cos x}\to1\cdot\dfrac12$. $\square$

**Il logaritmo e l'esponenziale.** Ponendo $x=\tfrac1u$, $\dfrac{\ln(1+x)}x=\ln\left(1+\tfrac1u\right)^u\to\ln e=1$, perché il logaritmo è continuo. Per l'esponenziale si pone $y=e^x-1$: $\dfrac{e^x-1}x=\dfrac y{\ln(1+y)}\to1$. $\square$

**L'esponenziale batte le potenze.** Per $n$ intero e $a=1+b$ con $b>0$, lo sviluppo del binomio contiene il termine $\tfrac{n(n-1)}2b^2$, quindi $\tfrac n{a^n}\le\tfrac2{(n-1)b^2}\to0$. Per $\tfrac{n^p}{a^n}$ si scrive $\left(\tfrac n{(a^{1/p})^n}\right)^p$ e si applica il caso precedente. $\square$

## Esempi svolti {#esempi}

::: esempio Quattro tecniche di calcolo
Calcolare $\lim_{x\to2}\tfrac{x^2-5x+6}{x^2-4}$, $\lim_{x\to0}\tfrac{\sqrt{1+x}-1}x$, $\lim_{x\to+\infty}\tfrac{2x^2-x}{5x^2+3}$ e $\lim_{x\to0}\tfrac{x\sin x}{1-\cos x}$.

**Scomporre.** $\tfrac{(x-2)(x-3)}{(x-2)(x+2)}=\tfrac{x-3}{x+2}\to-\tfrac14$.

**Razionalizzare.** $\tfrac{x}{x(\sqrt{1+x}+1)}\to\tfrac12$.

**Chi comanda.** $\tfrac{2x^2}{5x^2}\to\tfrac25$.

**Equivalenti.** $\tfrac{x\cdot x}{x^2/2}\to2$.
:::

::: esempio Capitalizzazione continua
Un capitale rende il $5\%$ annuo, capitalizzato $n$ volte l'anno: dopo un anno si moltiplica per $\left(1+\tfrac{0{,}05}n\right)^n$. Che cosa accade per $n\to\infty$?

**La forma.** $1^\infty$: si scrive $e^{n\ln(1+0{,}05/n)}$.

**L'esponente.** $\ln\left(1+\tfrac{0{,}05}n\right)\sim\tfrac{0{,}05}n$, quindi l'esponente tende a $0{,}05$.

**Il risultato.** $e^{0{,}05}\approx1{,}05127$. Ogni mese darebbe $1{,}05116$: passare all'istante aggiunge un decimillesimo.
:::

::: esempio Curva dose-risposta
La risposta di un organismo a una concentrazione $x$ si descrive spesso con $R(x)=\dfrac{R_0\,x^2}{K^2+x^2}$. Come si comporta per concentrazioni molto basse e molto alte?

**Concentrazioni basse.** Per $x\to0$ sotto comanda $K^2$: $R\sim\tfrac{R_0}{K^2}x^2$. Raddoppiando la dose la risposta quadruplica.

**Concentrazioni alte.** Per $x\to+\infty$ comanda $x^2$ sopra e sotto: $R\to R_0$, e aumentare la dose cambia ormai poco.

**Il punto di passaggio.** I due comportamenti si scambiano attorno a $x=K$, dove $R=\tfrac{R_0}2$. Due limiti e un valore bastano per disegnare la curva a mano.
:::

::: esempio Asintoto obliquo
Trovare gli asintoti di $f(x)=\sqrt{x^2+4x}$ per $x\to+\infty$.

**La pendenza.** $\tfrac{f(x)}x=\sqrt{1+\tfrac4x}\to1$.

**L'intercetta.** $\sqrt{x^2+4x}-x=\tfrac{4x}{\sqrt{x^2+4x}+x}\to2$.

**L'asintoto.** $y=x+2$. Chi avesse trascurato $4x$ dentro la radice avrebbe trovato $y=x$: qui i termini dominanti si cancellano, e quello trascurato decide.
:::

Il programma cerca quando $2^x$ supera $x^{100}$ definitivamente, confrontando i logaritmi.

```python Il sorpasso
from math import log

for p in (2, 10, 100, 1000):
    basso, alto = 3.0, 1e6
    while alto - basso > 1e-6:
        x = (basso + alto) / 2
        if p * log(x) > x * log(2):
            basso = x
        else:
            alto = x
    print(f"2^x supera x^{p:<4} da x = {alto:,.1f}")
>>> uscita
2^x supera x^2    da x = 4.0
2^x supera x^10   da x = 58.8
2^x supera x^100  da x = 996.0
2^x supera x^1000 da x = 13,746.8
```

Lavorare con i logaritmi evita numeri di trecento cifre e trasforma la gara in un confronto fra $p\ln x$ e $x\ln2$.

## Gli errori tipici {#errori}

::: errore Equivalenze asintotiche in una differenza
$\tan x-\sin x$, con $\tan x\sim x$ e $\sin x\sim x$, darebbe $0$. Il valore vero è circa $\tfrac{x^3}2$. Nelle differenze i termini uguali spariscono e serve una precisione maggiore, che darà la formula di Taylor.
:::

::: errore Semplificazione parziale e segno
In $\tfrac{x+\sqrt{x^2+1}}{x}$ per $x\to-\infty$ la radice vale circa $|x|=-x$, e il numeratore tende a zero: il limite è $0$. Chi scrive $\sqrt{x^2}=x$ ottiene $2$, che è il limite dall'altra parte. Con $x$ negativo i segni si controllano due volte.
:::

::: errore Forma indeterminata $1^\infty$
$\left(1+\tfrac1n\right)^n\to e$, $\left(1+\tfrac1{n^2}\right)^n\to1$, $\left(1+\tfrac1{\sqrt n}\right)^n\to+\infty$. Base ed esponente gareggiano.
:::

Queste tre successioni mostrano perché la forma è chiamata indeterminata, come le altre della tabella: conoscere i due limiti separati, $1$ e $\infty$, lascia aperto qualunque risultato fra $1$ e infinito.

::: errore Equivalenza usata nel punto sbagliato
$\sin x\sim x$ vale per $x\to0$. Per $x\to\pi$ il seno tende a zero e $x$ tende a $\pi$. Ogni equivalenza porta con sé il punto in cui è vera.
:::

## Esercizi {#esercizi}

::: esercizio Limiti di funzioni razionali [base]
Calcola $\lim_{x\to3}\tfrac{x^2-9}{x^2-2x-3}$, $\lim_{x\to+\infty}\tfrac{x^3+1}{x^2+x^4}$ e $\lim_{x\to0}\tfrac{e^{4x}-1}{\sin2x}$.
>>> soluzione
**Il primo.** $\tfrac{(x-3)(x+3)}{(x-3)(x+1)}\to\tfrac64=\tfrac32$.
---
**Gli altri.** $\tfrac{x^3}{x^4}\to0$. $\tfrac{4x}{2x}\to2$.
:::

::: esercizio Ordinamento per velocità di crescita [base]
Metti in ordine di crescita, per $x\to+\infty$: $\sqrt x$, $1{,}01^x$, $\ln^5x$, $x^2$, $x\ln x$.
>>> soluzione
**L'ordine.** $\ln^5x$, $\sqrt x$, $x\ln x$, $x^2$, $1{,}01^x$.
---
**Una verifica.** Con $x=1000$ l'esponenziale vale circa $21\,000$ e $x^2$ un milione; con $x=10\,000$ l'esponenziale ha quarantaquattro cifre.
:::

::: esercizio Forme esponenziali indeterminate [medio]
Calcola $\lim_{x\to0}(1+3x)^{2/x}$ e $\lim_{x\to0^+}x^x$.
>>> soluzione
**Il primo.** L'esponente $\tfrac2x\ln(1+3x)\sim\tfrac{2\cdot3x}x=6$: il limite è $e^6\approx403{,}4$.
---
**Il secondo.** $x^x=e^{x\ln x}$ e $x\ln x\to0$: il limite è $1$.
:::

::: esercizio Determinazione di un parametro [medio]
Per quale $a$ si ha $\lim_{x\to0}\dfrac{\ln(1+ax)-\sin x}{x}=3$? Perché qui sostituire gli equivalenti è lecito?
>>> soluzione
**Separare.** $\dfrac{\ln(1+ax)}x-\dfrac{\sin x}x\to a-1$.
---
**Il valore.** $a=4$.
---
**Il motivo.** I due limiti esistono separatamente, e la regola della differenza si applica. Con $a=1$ si otterrebbe $0$, e per sapere quanto velocemente servirebbe un termine in più.
:::

::: esercizio Infinitesimi di ordine superiore [avanzato]
Calcola $\lim_{x\to0}\dfrac{\tan x-\sin x}{x^3}$ e $\lim_{x\to+\infty}\left(\sqrt[3]{x^3+6x^2}-x\right)$.
>>> soluzione
**Il primo, raccogliere.** $\tan x-\sin x=\sin x\left(\dfrac1{\cos x}-1\right)=\dfrac{\sin x(1-\cos x)}{\cos x}$.
---
**Equivalenti nei fattori.** $\dfrac{x\cdot x^2/2}{x^3}\to\dfrac12$: ora la sostituzione è lecita, perché si lavora con un prodotto.
---
**Il secondo.** $x\left(\sqrt[3]{1+\tfrac6x}-1\right)$. Da $(1+u)^{1/3}=e^{\frac13\ln(1+u)}$ si ha $(1+u)^{1/3}-1\sim\tfrac u3$, quindi $x\cdot\tfrac{6}{3x}=2$.
:::

## Hai capito? {#domande}

::: domanda Termini dominanti di un quoziente
$\lim_{x\to+\infty}\dfrac{x+\sin x}{2x+\ln x}$ vale:
( ) Manca, perché il seno oscilla. | Oscilla fra $-1$ e $1$, e diviso per $x$ sparisce.
(x) $\tfrac12$ | Sopra comanda $x$, sotto $2x$.
( ) $+\infty$ | Numeratore e denominatore crescono alla stessa velocità.
:::

::: domanda Sostituzione illecita di un equivalente
Per $\lim_{x\to0}\tfrac{e^x-1-x}{x^2}$ qualcuno sostituisce $e^x-1$ con $x$ e ottiene $0$. Che cosa non va?
( ) $e^x-1\sim x$ è falsa. | È vera; è usata nel posto sbagliato.
( ) Il denominatore andava semplificato prima. | Il denominatore è già semplice.
(x) L'equivalente è usato in una differenza che cancella tutto. | Resta la parte trascurata, circa $\tfrac{x^2}2$: il limite è $\tfrac12$.
:::

::: domanda Confronto fra logaritmo e radice
Quanto vale $\lim_{x\to+\infty}\dfrac{\ln x}{\sqrt x}$?
(x) $0$ | Ogni potenza positiva, anche con esponente minuscolo, batte il logaritmo.
( ) $+\infty$ | Il logaritmo cresce senza limite, e la radice cresce più in fretta.
( ) $1$ | Servirebbe la stessa velocità.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Riconoscere la forma, poi scegliere la mossa.
- Vicino a zero: $\sin x\sim x$, $e^x-1\sim x$, $\ln(1+x)\sim x$, $1-\cos x\sim\tfrac{x^2}2$.
- All'infinito: logaritmi, poi potenze, poi esponenziali.
- Gli equivalenti si sostituiscono nei prodotti; nelle differenze possono cancellare ciò che conta.
:::

**Prima di questa lezione**: [Epsilon, delta e continuità](unit:limiti-e-continuita-2).

**Dopo questa lezione**: [Teorema degli zeri e teorema di Weierstrass](unit:limiti-e-continuita-4).

**Per approfondire**: G. H. Hardy, *A Course of Pure Mathematics*, il capitolo IV; M. Bramanti, C. D. Pagani e S. Salsa, *Analisi matematica 1*.
