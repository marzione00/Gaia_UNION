---
unit: equazioni-differenziali-3
titolo: Metodi risolutivi
sottotitolo: Separare, moltiplicare per il fattore giusto, provare un esponenziale, calcolare a passi
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Molla e ammortizzatore di una porta
Una porta ha una molla che la richiama e un ammortizzatore che la frena. Con poco freno sbatte e rimbalza, con troppo freno impiega un minuto a chiudersi. Esiste una regolazione che la chiude nel minor tempo senza rimbalzi. L'equazione è $x''+2\gamma x'+\omega^2x=0$: come si passa da qui alla posizione della porta in ogni istante?
:::

Un metodo generale che risolva ogni equazione differenziale manca, e per la maggior parte una formula manca davvero. Quattro famiglie però coprono una grandissima parte delle applicazioni, e ciascuna si riconosce a vista: le equazioni a variabili separabili, le lineari del primo ordine, le lineari a coefficienti costanti, e tutte le altre, per le quali c'è il calcolo a passi. Questa lezione è un ricettario: come riconoscere la famiglia, che cosa fare, come controllare.

## L'idea in parole {#idea}

::: idea Riportare tutto a un integrale o a un'equazione algebrica
Integrare e risolvere equazioni di secondo grado sono cose che sappiamo fare. Ogni metodo di questa lezione è un trucco per arrivare lì: separare le variabili porta a due integrali, un fattore ben scelto trasforma il primo membro in una derivata, un esponenziale trasforma le derivate in potenze.
:::

L'ultimo trucco merita uno sguardo in più. Derivare $e^{rx}$ equivale a moltiplicarlo per $r$, e per nessun'altra funzione la derivata è così obbediente. In un'equazione che mescola $y$, $y'$ e $y''$ con coefficienti costanti, mettendo $y=e^{rx}$ la derivata diventa un numero, e resta un polinomio in $r$. È lo stesso ruolo degli autovettori per una matrice: le direzioni in cui un'operazione complicata si riduce a un prodotto.

Il ricettario è come la borsa di un idraulico: pochi attrezzi, ognuno per un tipo di giunto.

- L'analogia regge finché il giunto è di un tipo noto. Un'equazione si può spesso trasformare da un tipo all'altro con un cambio di variabile, e questo un tubo non lo permette.
- Un idraulico vede subito se perde. Una soluzione sbagliata sembra giusta finché qualcuno la sostituisce nell'equazione: la verifica fa parte del metodo.

## L'esperimento guidato {#esperimento}

::: previsione Aumento dello smorzamento
Un oscillatore con $\omega=1$ parte da $1$. Si aumenta lo smorzamento $\gamma$ da $0{,}5$ a $1$ e poi a $2$. Quando torna più in fretta vicino a zero?
( ) con $\gamma=0{,}5$, perché è più libero
(x) con $\gamma=1$
( ) con $\gamma=2$, perché frena di più
>>> esito
Con $\gamma=0{,}5$ supera lo zero e torna indietro. Con $\gamma=2$ il freno rallenta anche il rientro: il termine più lento cala come $e^{-0{,}27t}$. A $\gamma=\omega$ si ha il compromesso migliore, e si chiama smorzamento critico.
:::

::: laboratorio pendenze
{"vista":"oscillatore","omega":1,"gamma":0.2,"t":20,"scelte":[{"nome":"ω = 1","omega":1,"gamma":0.2,"t":20},{"nome":"ω = 2","omega":2,"gamma":0.2,"t":20}]}
---
Muovi lo smorzamento da $0$ a $2$ e segui la frase: quando le oscillazioni spariscono? Confronta la posizione alla fine per $\gamma=1$ e per $\gamma=2$. Poi scegli $\omega=2$: a quale smorzamento si arriva adesso al caso critico?
:::

Le oscillazioni spariscono esattamente quando $\gamma$ raggiunge $\omega$. Con poco smorzamento anche il periodo cambia, di pochissimo. Tre comportamenti così diversi escono da un'equazione sola: fra poco li leggeremo nel segno di un discriminante.

## Il formalismo {#formalismo}

::: legge Equazioni a variabili separabili
Se $y'=g(x)\,h(y)$, dove $h(y)\neq0$ si scrive $\displaystyle\int\frac{dy}{h(y)}=\int g(x)\,dx+C$ e si ricava $y$. Gli zeri di $h$ danno le soluzioni costanti, da elencare a parte.
:::

::: legge Equazione lineare del primo ordine
Per $y'+p(x)\,y=q(x)$ si prende $P(x)=\int p$ e si moltiplica tutto per $e^{P}$. Il primo membro diventa $\big(e^{P}y\big)'$, e quindi $\displaystyle y=e^{-P(x)}\left(\int e^{P(x)}q(x)\,dx+C\right)$.
:::

::: legge Equazione del secondo ordine a coefficienti costanti
Per $y''+by'+cy=0$ si prova $y=e^{rx}$ e si trova l'**equazione caratteristica** $r^2+br+c=0$. Con radici $r_1,r_2$:
:::

| Radici | Soluzione generale |
|---|---|
| reali e distinte | $c_1e^{r_1x}+c_2e^{r_2x}$ |
| una doppia $r$ | $(c_1+c_2x)\,e^{rx}$ |
| complesse $\alpha\pm i\beta$ | $e^{\alpha x}(c_1\cos\beta x+c_2\sin\beta x)$ |

::: lettura Tre modi di tornare a zero
{"w":412,"h":232,"items":[{"t":"line","p":[34.0,128,404.0,128],"c":"muted","w":1.4},{"t":"line","p":[40,219.2,40,17.6],"c":"muted","w":1.4},{"t":"poly","pts":[[40.0,32.0],[46.0,35.5],[52.0,38.9],[58.0,42.2],[64.0,45.4],[70.0,48.4],[76.0,51.3],[82.0,54.2],[88.0,56.9],[94.0,59.5],[100.0,62.0],[106.0,64.4],[112.0,66.8],[118.0,69.0],[124.0,71.2],[130.0,73.3],[136.0,75.3],[142.0,77.3],[148.0,79.1],[154.0,80.9],[160.0,82.7],[166.0,84.3],[172.0,85.9],[178.0,87.5],[184.0,89.0],[190.0,90.4],[196.0,91.8],[202.0,93.1],[208.0,94.4],[214.0,95.6],[220.0,96.8],[226.0,98.0],[232.0,99.1],[238.0,100.1],[244.0,101.2],[250.0,102.2],[256.0,103.1],[262.0,104.0],[268.0,104.9],[274.0,105.8],[280.0,106.6],[286.0,107.4],[292.0,108.1],[298.0,108.9],[304.0,109.6],[310.0,110.2],[316.0,110.9],[322.0,111.5],[328.0,112.1],[334.0,112.7],[340.0,113.3],[346.0,113.8],[352.0,114.3],[358.0,114.8],[364.0,115.3],[370.0,115.8],[376.0,116.2],[382.0,116.7],[388.0,117.1],[394.0,117.5],[400.0,117.9]],"c":"muted","w":1.5,"dash":true,"parte":"a"},{"t":"poly","pts":[[40.0,224.0],[43.6,221.9],[47.2,219.8],[50.8,217.7],[54.4,215.7],[58.0,213.8],[61.6,211.9],[65.2,210.0],[68.8,208.2],[72.4,206.4],[76.0,204.7],[79.6,203.0],[83.2,201.3],[86.8,199.7],[90.4,198.1],[94.0,196.5],[97.6,195.0],[101.2,193.5],[104.8,192.0],[108.4,190.6],[112.0,189.2],[115.6,187.9],[119.2,186.5],[122.8,185.2],[126.4,183.9],[130.0,182.7],[133.6,181.5],[137.2,180.3],[140.8,179.1],[144.4,178.0],[148.0,176.9],[151.6,175.8],[155.2,174.7],[158.8,173.7],[162.4,172.7],[166.0,171.7],[169.6,170.7],[173.2,169.8],[176.8,168.8],[180.4,167.9],[184.0,167.0],[187.6,166.2],[191.2,165.3],[194.8,164.5],[198.4,163.7],[202.0,162.9],[205.6,162.1],[209.2,161.3],[212.8,160.6],[216.4,159.9],[220.0,159.2],[223.6,158.5],[227.2,157.8],[230.8,157.1],[234.4,156.5],[238.0,155.9],[241.6,155.2],[245.2,154.6],[248.8,154.0],[252.4,153.5],[256.0,152.9]],"c":"muted","w":1.5,"dash":true,"parte":"a"},{"t":"poly","pts":[[40.0,32.0],[42.2,32.2],[44.5,32.6],[46.8,33.3],[49.0,34.3],[51.2,35.6],[53.5,37.1],[55.8,38.9],[58.0,40.9],[60.2,43.1],[62.5,45.5],[64.8,48.1],[67.0,50.9],[69.2,53.8],[71.5,56.9],[73.8,60.2],[76.0,63.5],[78.2,67.0],[80.5,70.5],[82.8,74.2],[85.0,77.9],[87.2,81.6],[89.5,85.4],[91.8,89.2],[94.0,93.1],[96.2,96.9],[98.5,100.7],[100.8,104.5],[103.0,108.3],[105.2,112.1],[107.5,115.7],[109.8,119.3],[112.0,122.9],[114.2,126.4],[116.5,129.7],[118.8,133.0],[121.0,136.2],[123.2,139.2],[125.5,142.1],[127.8,144.9],[130.0,147.6],[132.2,150.2],[134.5,152.6],[136.8,154.8],[139.0,156.9],[141.2,158.9],[143.5,160.7],[145.8,162.4],[148.0,163.9],[150.2,165.2],[152.5,166.4],[154.8,167.5],[157.0,168.4],[159.2,169.1],[161.5,169.7],[163.8,170.1],[166.0,170.5],[168.2,170.6],[170.5,170.6],[172.8,170.5],[175.0,170.3],[177.2,169.9],[179.5,169.5],[181.8,168.9],[184.0,168.1],[186.2,167.3],[188.5,166.4],[190.8,165.4],[193.0,164.3],[195.2,163.1],[197.5,161.9],[199.8,160.5],[202.0,159.1],[204.2,157.7],[206.5,156.2],[208.8,154.6],[211.0,153.0],[213.2,151.4],[215.5,149.8],[217.8,148.1],[220.0,146.4],[222.2,144.7],[224.5,143.0],[226.8,141.3],[229.0,139.6],[231.2,137.9],[233.5,136.2],[235.8,134.6],[238.0,133.0],[240.2,131.4],[242.5,129.8],[244.8,128.3],[247.0,126.8],[249.2,125.4],[251.5,124.0],[253.8,122.6],[256.0,121.3],[258.2,120.1],[260.5,118.9],[262.8,117.8],[265.0,116.8],[267.2,115.8],[269.5,114.9],[271.8,114.0],[274.0,113.2],[276.2,112.5],[278.5,111.9],[280.8,111.3],[283.0,110.8],[285.2,110.3],[287.5,110.0],[289.8,109.7],[292.0,109.4],[294.2,109.2],[296.5,109.1],[298.8,109.1],[301.0,109.1],[303.2,109.1],[305.5,109.3],[307.8,109.4],[310.0,109.7],[312.2,109.9],[314.5,110.3],[316.8,110.6],[319.0,111.1],[321.2,111.5],[323.5,112.0],[325.8,112.6],[328.0,113.1],[330.2,113.7],[332.5,114.4],[334.8,115.0],[337.0,115.7],[339.2,116.4],[341.5,117.1],[343.8,117.8],[346.0,118.6],[348.2,119.3],[350.5,120.1],[352.8,120.8],[355.0,121.6],[357.2,122.3],[359.5,123.1],[361.8,123.8],[364.0,124.6],[366.2,125.3],[368.5,126.0],[370.8,126.7],[373.0,127.4],[375.2,128.1],[377.5,128.7],[379.8,129.4],[382.0,130.0],[384.2,130.6],[386.5,131.1],[388.8,131.7],[391.0,132.2],[393.2,132.7],[395.5,133.1],[397.8,133.5],[400.0,133.9]],"c":"force","w":3,"parte":"a"},{"t":"poly","pts":[[40.0,32.0],[46.0,32.9],[52.0,35.0],[58.0,37.7],[64.0,40.7],[70.0,43.9],[76.0,47.0],[82.0,50.1],[88.0,53.1],[94.0,56.0],[100.0,58.8],[106.0,61.5],[112.0,64.2],[118.0,66.7],[124.0,69.1],[130.0,71.4],[136.0,73.6],[142.0,75.8],[148.0,77.8],[154.0,79.8],[160.0,81.7],[166.0,83.5],[172.0,85.3],[178.0,87.0],[184.0,88.6],[190.0,90.1],[196.0,91.6],[202.0,93.1],[208.0,94.4],[214.0,95.8],[220.0,97.0],[226.0,98.2],[232.0,99.4],[238.0,100.5],[244.0,101.6],[250.0,102.7],[256.0,103.7],[262.0,104.6],[268.0,105.5],[274.0,106.4],[280.0,107.3],[286.0,108.1],[292.0,108.9],[298.0,109.6],[304.0,110.4],[310.0,111.0],[316.0,111.7],[322.0,112.4],[328.0,113.0],[334.0,113.6],[340.0,114.1],[346.0,114.7],[352.0,115.2],[358.0,115.7],[364.0,116.2],[370.0,116.7],[376.0,117.1],[382.0,117.5],[388.0,117.9],[394.0,118.3],[400.0,118.7]],"c":"force3","w":3,"parte":"c"},{"t":"poly","pts":[[40.0,32.0],[46.0,33.0],[52.0,35.5],[58.0,39.2],[64.0,43.7],[70.0,48.6],[76.0,53.8],[82.0,59.1],[88.0,64.4],[94.0,69.5],[100.0,74.4],[106.0,79.1],[112.0,83.6],[118.0,87.7],[124.0,91.6],[130.0,95.1],[136.0,98.4],[142.0,101.4],[148.0,104.1],[154.0,106.6],[160.0,108.9],[166.0,110.9],[172.0,112.8],[178.0,114.4],[184.0,115.9],[190.0,117.3],[196.0,118.5],[202.0,119.6],[208.0,120.5],[214.0,121.4],[220.0,122.1],[226.0,122.8],[232.0,123.4],[238.0,124.0],[244.0,124.4],[250.0,124.9],[256.0,125.2],[262.0,125.6],[268.0,125.8],[274.0,126.1],[280.0,126.3],[286.0,126.5],[292.0,126.7],[298.0,126.9],[304.0,127.0],[310.0,127.1],[316.0,127.2],[322.0,127.3],[328.0,127.4],[334.0,127.5],[340.0,127.5],[346.0,127.6],[352.0,127.7],[358.0,127.7],[364.0,127.7],[370.0,127.8],[376.0,127.8],[382.0,127.8],[388.0,127.8],[394.0,127.9],[400.0,127.9]],"c":"force2","w":3,"parte":"b"},{"t":"circle","p":[40,32,5.5],"c":"accent"},{"t":"text","p":[168.0,194.2],"s":"γ < ω","size":16,"c":"force","parte":"a"},{"t":"text","p":[220.0,83.4],"s":"γ > ω","size":16,"c":"force3","parte":"c"},{"t":"text","p":[300.0,152],"s":"γ = ω","size":16,"c":"force2","parte":"b"},{"t":"text","p":[400.0,148],"s":"t","size":16,"c":"muted","i":true}]}
---
$$r=-\gamma\pm\sqrt{\gamma^2-\omega^2}\qquad\parte{a}{\gamma<\omega}\qquad\parte{b}{\gamma=\omega}\qquad\parte{c}{\gamma>\omega}$$

[a] $\gamma<\omega$ : radici complesse: oscilla dentro un involucro $e^{-\gamma t}$
[b] $\gamma=\omega$ : radice doppia: il rientro più rapido senza rimbalzi
[c] $\gamma>\omega$ : due radici reali: comanda la meno negativa, e il rientro è pigro
:::

Se a destra c'è una forzante $g(x)$, si cerca una soluzione particolare **della stessa forma**: un polinomio per un polinomio, $Ae^{kx}$ per $e^{kx}$, $A\cos kx+B\sin kx$ per seni e coseni. Si sostituisce, si trovano i coefficienti, si aggiunge la soluzione dell'omogenea. Se la forma proposta risolve già l'omogenea, la si moltiplica per $x$: è il caso della risonanza.

Davanti a un'equazione nuova conviene porsi le domande in quest'ordine.

1. Si può scrivere come funzione di $x$ per funzione di $y$? Allora si separa.
2. L'incognita e le sue derivate compaiono alla prima potenza? È lineare: fattore integrante al primo ordine, radici al secondo se i coefficienti sono costanti.
3. Un cambio di variabile la porta in uno dei casi precedenti? Un rapporto $\tfrac yx$ suggerisce $u=\tfrac yx$; una potenza $y^n$ suggerisce $u=y^{1-n}$.
4. In tutti gli altri casi si studia il disegno delle pendenze, si trovano gli equilibri e si passa al calcolo.

**Quando nessuna ricetta si adatta** si calcola a passi. Eulero usa la pendenza all'inizio del tratto. Il metodo di **Runge e Kutta** ne legge quattro, una all'inizio, due a metà, una alla fine, e ne fa la media con pesi $1,2,2,1$. L'errore passa dall'ordine $h$ all'ordine $h^4$: dimezzando il passo si divide per sedici. Per sapere quanto fidarsi si rifà il calcolo con metà passo: le cifre che restano uguali nelle due versioni sono, con buona probabilità, giuste. I programmi seri accorciano il passo da soli dove la soluzione cambia in fretta.

::: approfondimento Calcolo orbitale di Katherine Johnson
Nel 1962 John Glenn doveva compiere tre orbite attorno alla Terra e ammarare in un punto preciso. La traiettoria di rientro passa da un'orbita ellittica a una parabolica, e in mezzo nessuna formula funziona. Alla NASA il problema fu affrontato con metodi a passi come quello di Eulero, vecchi di due secoli, perché servivano numeri e una stima dell'errore, più che formule eleganti. I conti li facevano i nuovi calcolatori elettronici e persone come Katherine Johnson, matematica del centro di Langley, alla quale Glenn chiese di ricontrollare a mano i risultati della macchina prima di partire. Carl Runge e Martin Kutta avevano migliorato il metodo attorno al 1900, quando «calcolatore» era ancora il nome di un mestiere.
:::

## Le dimostrazioni {#dimostrazione}

**Il fattore integrante.** $\big(e^{P}y\big)'=e^{P}y'+P'e^{P}y=e^{P}(y'+p\,y)$, perché $P'=p$. Se $y$ risolve l'equazione, questa quantità è $e^{P}q$; integrando si ha $e^{P}y=\int e^{P}q+C$. I passaggi si possono percorrere al contrario, quindi la formula dà tutte le soluzioni. $\square$

**La radice doppia.** Se $r^2+br+c=0$ ha una sola radice, $b=-2r$ e $c=r^2$. Si provi $y=u(x)e^{rx}$: $y'=(u'+ru)e^{rx}$, $y''=(u''+2ru'+r^2u)e^{rx}$. Sostituendo, tutti i termini in $u$ e $u'$ si cancellano e resta $u''=0$, cioè $u=c_1+c_2x$. $\square$

## Esempi svolti {#esempi}

::: esempio Soluzione dell'equazione logistica
Risolvere $y'=y(1-y)$ con $y(0)=y_0$ fra $0$ e $1$.

**Separare.** $\int\tfrac{dy}{y(1-y)}=\int dx$. Le soluzioni costanti $y=0$ e $y=1$ si annotano a parte.

**Integrare.** $\ln\tfrac y{1-y}=x+C$, già incontrato fra le primitive. Quindi $\tfrac y{1-y}=Ae^x$, con $A=\tfrac{y_0}{1-y_0}$.

**Ricavare.** $y=\tfrac{Ae^x}{1+Ae^x}$. Per $x$ grande tende a $1$; all'inizio cresce come $y_0e^x$. Una crescita che sembra esponenziale può essere la prima parte di una curva che si ferma.
:::

::: esempio Fattore integrante
$y'+2xy=x$, $y(0)=3$.

**Il fattore.** $P=x^2$: moltiplicando per $e^{x^2}$ si ha $\big(e^{x^2}y\big)'=x\,e^{x^2}$.

**L'integrale.** $e^{x^2}y=\tfrac12e^{x^2}+C$, cioè $y=\tfrac12+Ce^{-x^2}$.

**La condizione.** $C=\tfrac52$. La struttura è quella attesa: una particolare, $\tfrac12$, più l'omogenea.
:::

::: esempio Oscillazioni smorzate
$x''+2x'+5x=0$, $x(0)=1$, $x'(0)=0$.

**Le radici.** $r^2+2r+5=0$ dà $r=-1\pm2i$: $x=e^{-t}(c_1\cos2t+c_2\sin2t)$.

**Le condizioni.** $x(0)=c_1=1$. $x'(0)=-c_1+2c_2=0$, quindi $c_2=\tfrac12$.

**La regolazione.** Qui $\gamma=1$ e $\omega=\sqrt5$: per eliminare i rimbalzi il freno va portato a $\gamma=2{,}24$, cioè $x''+4{,}47x'+5x=0$.
:::

::: esempio Risposta a una forzante sinusoidale
Trovare una soluzione particolare di $x''+2x'+5x=10\cos t$, la porta di prima mossa da un vento regolare.

**La forma.** Si prova $x_p=A\cos t+B\sin t$: servono entrambi, perché la derivata prima scambia seno e coseno.

**La sostituzione.** Raccogliendo, $(4A+2B)\cos t+(4B-2A)\sin t=10\cos t$.

**I coefficienti.** $4B=2A$ e $4A+2B=10$ danno $B=1$, $A=2$. Quindi $x_p=2\cos t+\sin t$, ampia $\sqrt5$ e in ritardo sulla spinta. L'omogenea aggiunge un termine con $e^{-t}$, che dopo pochi secondi è sparito: a regime resta soltanto $x_p$, da qualunque posizione si parta.
:::

Il programma mette a confronto Eulero e Runge e Kutta su $y'=x-y$, $y(0)=2$, dove conosciamo la risposta in $x=1$.

```python Una pendenza o quattro
from math import exp

f = lambda x, y: x - y

def eulero(x, y, h):
    return y + h * f(x, y)

def runge_kutta(x, y, h):
    a = f(x, y)
    b = f(x + h / 2, y + h / 2 * a)
    c = f(x + h / 2, y + h / 2 * b)
    d = f(x + h, y + h * c)
    return y + h / 6 * (a + 2 * b + 2 * c + d)

print("passi   Eulero    Runge-Kutta")
for n in (2, 4, 8, 16):
    errori = []
    for metodo in (eulero, runge_kutta):
        y = 2.0
        for k in range(n):
            y = metodo(k / n, y, 1 / n)
        errori.append(y - 3 * exp(-1))
    print(f"{n:5}  {errori[0]:+.1e}   {errori[1]:+.1e}")
>>> uscita
passi   Eulero    Runge-Kutta
    2  -3.5e-01   +8.7e-04
    4  -1.5e-01   +4.4e-05
    8  -7.3e-02   +2.5e-06
   16  -3.5e-02   +1.5e-07
```

Con due soli passi Runge e Kutta batte già Eulero con sedici, pur leggendo otto pendenze contro sedici.

## Gli errori tipici {#errori}

::: errore Soluzione costante persa nella separazione
In $y'=y^2$ dividere per $y^2$ fa sparire la soluzione $y=0$. Prima di separare si cercano gli zeri di $h$ e si scrivono.
:::

::: errore Costante aggiunta alla fine del calcolo
$C$ nasce insieme all'integrale. In $y'=y$: $\ln|y|=x+C$ dà $y=Ae^x$. Scrivere $\ln|y|=x$ e poi $y=e^x+C$ produce funzioni che sono soluzioni soltanto per $C=0$.
:::

::: errore Condizioni iniziali sulla sola omogenea
Le costanti $c_1$ e $c_2$ si trovano sulla soluzione completa, quando la particolare è già stata aggiunta.
:::

## Esercizi {#esercizi}

::: esercizio Equazioni a variabili separabili [base]
Risolvi $y'=2xy$ con $y(0)=3$ e $y'=\tfrac xy$ con $y(0)=2$.
>>> soluzione
**La prima.** $\ln|y|=x^2+C$: $y=3e^{x^2}$.
---
**La seconda.** $\tfrac{y^2}2=\tfrac{x^2}2+C$ con $C=2$: $y=\sqrt{x^2+4}$. Verifica: $y'=\tfrac x{\sqrt{x^2+4}}$.
:::

::: esercizio Equazioni caratteristiche [base]
Scrivi la soluzione generale di $y''-5y'+6y=0$, $y''+6y'+9y=0$, $y''+4y=0$.
>>> soluzione
**Radici $2$ e $3$.** $c_1e^{2x}+c_2e^{3x}$.
---
**Radice doppia $-3$.** $(c_1+c_2x)e^{-3x}$.
---
**Radici $\pm2i$.** $c_1\cos2x+c_2\sin2x$: oscillazione senza smorzamento.
:::

::: esercizio Equazione con termine noto lineare [medio]
Risolvi $y''+y'-2y=4x$ con $y(0)=0$, $y'(0)=0$.
>>> soluzione
**L'omogenea.** Radici $1$ e $-2$: $c_1e^x+c_2e^{-2x}$.
---
**La particolare.** Si prova $Ax+B$: $A-2Ax-2B=4x$ dà $A=-2$, $B=-1$.
---
**Le condizioni.** $c_1+c_2=1$, $c_1-2c_2=2$: $c_1=\tfrac43$, $c_2=-\tfrac13$. Quindi $y=\tfrac43e^x-\tfrac13e^{-2x}-2x-1$.
:::

::: esercizio Transitorio di un circuito RL [medio]
In un circuito con $R=10\ \Omega$ e $L=2$ H si accende una tensione di $20$ V: $2i'+10i=20$, $i(0)=0$. Trova $i(t)$ e l'istante in cui raggiunge il $95\%$ del valore finale.
>>> soluzione
**La forma.** $i'+5i=10$: equilibrio $2$ A, omogenea $Ce^{-5t}$.
---
**La soluzione.** $i=2(1-e^{-5t})$.
---
**Il tempo.** $e^{-5t}=0{,}05$ dà $t=\tfrac{\ln20}5=0{,}60$ s, tre costanti di tempo.
:::

::: esercizio Equazione di Bernoulli [avanzato]
Risolvi $y'=y-y^2e^x$ con $y(0)=1$ ponendo $u=\tfrac1y$.
>>> soluzione
**La nuova equazione.** $u'=-\tfrac{y'}{y^2}=-\tfrac1y+e^x=-u+e^x$: è lineare.
---
**La soluzione.** Fattore $e^x$: $(e^xu)'=e^{2x}$, quindi $u=\tfrac12e^x+Ce^{-x}$. Da $u(0)=1$ segue $C=\tfrac12$.
---
**Il ritorno.** $y=\tfrac2{e^x+e^{-x}}$. Le equazioni con un termine $y^n$ si trattano tutte così: portano il nome di Bernoulli.
:::

## Hai capito? {#domande}

::: domanda Classificazione di un'equazione
$y'=e^{x+y}$ è:
(x) A variabili separabili. | $e^{x+y}=e^xe^y$: si porta $e^{-y}$ a sinistra.
( ) Lineare del primo ordine. | L'incognita sta in un esponenziale.
( ) Risolvibile soltanto a passi. | Il prodotto si vede scomponendo l'esponente.
:::

::: domanda Interpretazione di radici complesse
Un'equazione caratteristica ha radici $-0{,}1\pm3i$. La soluzione:
( ) Oscilla con ampiezza che cresce. | La parte reale è negativa.
(x) Oscilla in fretta e si smorza lentamente. | La parte immaginaria dà la frequenza, $3$; la reale lo smorzamento, $e^{-0{,}1t}$.
( ) Decade senza oscillare. | Accadrebbe con radici reali.
:::

::: domanda Soluzione particolare in risonanza
Per $y''+4y=\sin2x$ quale forma conviene provare?
( ) $A\cos2x+B\sin2x$ | Risolve già l'omogenea: sostituendo si ottiene zero.
( ) $A\sin2x$ | Ha lo stesso difetto.
(x) $x(A\cos2x+B\sin2x)$ | La forzante è in risonanza, e il fattore $x$ è l'ampiezza che cresce.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Separabili: ogni variabile dalla sua parte, poi due integrali.
- Lineari del primo ordine: si moltiplica per $e^{\int p}$.
- Coefficienti costanti: $e^{rx}$ trasforma l'equazione in un polinomio.
- Le altre: Runge e Kutta, con due passi diversi per stimare l'errore.
:::

**Prima di questa lezione**: [Esistenza e unicità della soluzione](unit:equazioni-differenziali-2) e [Ricerca delle primitive](unit:integrali-propri-e-impropri-3).

**Dopo questa lezione**: [Oscillazioni, epidemie, circuiti](unit:equazioni-differenziali-4).

**Per approfondire**: W. E. Boyce e R. C. DiPrima, *Elementary Differential Equations*, i capitoli 2, 3 e 8; M. L. Shetterly, *Il diritto di contare*.
