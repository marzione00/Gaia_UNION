---
unit: equazioni-differenziali-2
titolo: Esistenza e unicità della soluzione
sottotitolo: Quando il futuro è determinato, quando si biforca, quando finisce prima del tempo
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Svuotamento di un secchio e unicità
Trovate un secchio con un foro sul fondo, vuoto. Da quanto tempo ha finito di perdere acqua? Può essersi svuotato un minuto fa oppure ieri: dal presente è impossibile saperlo. La legge dello svuotamento è un'equazione differenziale, $y'=-\sqrt y$, e guardata all'indietro ha molte soluzioni che passano per lo stesso punto. Quando possiamo essere certi che una legge e uno stato iniziale fissino un solo destino?
:::

La domanda ha un peso pratico. Un programma che simula un ponte o un'orbita calcola una soluzione passo dopo passo; se ne esistessero due con lo stesso inizio, il numero sullo schermo sarebbe arbitrario. Serve un teorema che dica quando la soluzione esiste, quando è unica e fino a dove si può prolungare. Poi guarderemo la famiglia più importante, le equazioni lineari, in cui l'insieme di tutte le soluzioni ha una struttura che si conosce prima di calcolarle.

## L'idea in parole {#idea}

::: idea Se le pendenze cambiano con gradualità, le strade non si toccano
Due soluzioni vicine hanno pendenze vicine. Se la pendenza varia in modo controllato al variare di $y$, la distanza fra le due può restringersi in fretta, ma soltanto in proporzione a sé stessa: un decimo, un centesimo, un millesimo, senza mai arrivare a zero. Due strade distinte restano distinte.
:::

È la situazione del caffè. Due tazze, una a $90$ e una a $50$ gradi, si avvicinano entrambe a $20$ e la loro differenza si dimezza a intervalli regolari. Dopo ore è impercettibile, e in linea di principio un termometro perfetto saprebbe ancora dire quale era più calda.

Nel secchio la pendenza $-\sqrt y$ cambia invece con velocità infinita vicino a $y=0$: la derivata di $\sqrt y$ esplode lì. Le soluzioni fanno in tempo a chiudere la distanza, e più strade diverse confluiscono nella stessa.

Il paragone con le strade ha due limiti.

- Due strade possono incrociarsi a un ponte. Per un'equazione del secondo ordine i grafici di due moti si incrociano senza violare nulla: hanno la stessa posizione con velocità diverse. A restare separate sono le coppie posizione e velocità.
- Una strada prosegue finché c'è terreno. Una soluzione può andare all'infinito in un tempo finito, e lì la strada termina.

## L'esperimento guidato {#esperimento}

::: previsione Esplosione in tempo finito
$y'=y$ e $y'=y^2$, entrambe con $y(0)=1$. La prima dà $e^x$. Che cosa fa la seconda in $x=1$?
( ) vale $e^2$
( ) vale $2$
(x) è già andata all'infinito
( ) dipende dal passo di calcolo
>>> esito
La soluzione è $y=\tfrac1{1-x}$: in $x=0{,}9$ vale $10$, in $x=0{,}99$ vale $100$, e per $x\to1$ esplode. La legge è liscia ovunque; è la crescita che si autoalimenta a consumare in un tempo finito tutto lo spazio disponibile.
:::

::: laboratorio pendenze
{"vista":"campo","f":"y^2","x":[0,2],"y":[0,6],"x0":0,"y0":1,"scelte":[{"nome":"y′ = y²","f":"y^2","x":[0,2],"y":[0,6],"x0":0,"y0":1},{"nome":"y′ = y","f":"y","x":[0,2],"y":[0,6],"x0":0,"y0":1},{"nome":"y′ = 2√y","f":"2*sqrt(abs(y))","x":[0,4],"y":[-0.5,6],"x0":0,"y0":0.05}]}
---
Con $y'=y^2$ abbassa il punto di partenza e osserva dove la soluzione esce dal disegno: a quale $x$ esplode partendo da $\tfrac12$? Poi scegli $y'=2\sqrt y$: parti da valori sempre più vicini a zero, e infine esattamente da zero. Che cosa calcola il laboratorio, e che cosa ti saresti aspettato?
:::

Partendo da $y_0$ l'esplosione arriva in $x=\tfrac1{y_0}$: da $\tfrac12$ in $2$. Nell'ultima equazione le curve che partono da valori minuscoli somigliano tutte a $x^2$; da zero esatto il laboratorio resta a zero. Entrambe, $y=x^2$ e $y=0$, soddisfano l'equazione e la condizione $y(0)=0$. Il programma ne ha scelta una senza avvertire.

## Il formalismo {#formalismo}

::: legge Esistenza e unicità
Sia $f(x,y)$ continua vicino a $(x_0,y_0)$, con $\tfrac{\partial f}{\partial y}$ continua. Allora esiste un intervallo attorno a $x_0$ in cui il problema $y'=f(x,y)$, $y(x_0)=y_0$ ha una soluzione, e ne ha una sola. Se $f$ è soltanto continua, l'esistenza resta e l'unicità può mancare.
:::

::: lettura Dove il futuro si biforca
{"w":412,"h":240,"items":[{"t":"line","p":[25.4,206,394.4,206],"c":"muted","w":1.4},{"t":"line","p":[50,214.8,50,16.8],"c":"muted","w":1.4},{"t":"poly","pts":[[50.0,206.0],[52.8,206.0],[55.5,205.8],[58.3,205.6],[61.0,205.2],[63.8,204.8],[66.6,204.2],[69.3,203.6],[72.1,202.8],[74.8,202.0],[77.6,201.0],[80.4,200.0],[83.1,198.8],[85.9,197.6],[88.6,196.2],[91.4,194.8],[94.2,193.2],[96.9,191.6],[99.7,189.8],[102.5,188.0],[105.2,186.1],[108.0,184.0],[110.7,181.9],[113.5,179.6],[116.3,177.3],[119.0,174.8],[121.8,172.3],[124.5,169.6],[127.3,166.9],[130.1,164.1],[132.8,161.1],[135.6,158.1],[138.3,154.9],[141.1,151.7],[143.9,148.3],[146.6,144.9],[149.4,141.4],[152.1,137.7],[154.9,134.0],[157.7,130.1],[160.4,126.2],[163.2,122.2],[165.9,118.0],[168.7,113.8],[171.5,109.4],[174.2,105.0],[177.0,100.5],[179.8,95.8],[182.5,91.1],[185.3,86.3],[188.0,81.3],[190.8,76.3],[193.6,71.1],[196.3,65.9],[199.1,60.6],[201.8,55.1],[204.6,49.6],[207.4,44.0],[210.1,38.2],[212.9,32.4],[215.6,26.5]],"c":"force","w":2.4,"parte":"c"},{"t":"circle","p":[50,206,4.5],"c":"force","parte":"c"},{"t":"poly","pts":[[107.4,206.0],[110.2,206.0],[112.9,205.8],[115.7,205.6],[118.4,205.2],[121.2,204.8],[124.0,204.2],[126.7,203.6],[129.5,202.8],[132.2,202.0],[135.0,201.0],[137.8,200.0],[140.5,198.8],[143.3,197.6],[146.0,196.2],[148.8,194.8],[151.6,193.2],[154.3,191.6],[157.1,189.8],[159.9,188.0],[162.6,186.1],[165.4,184.0],[168.1,181.9],[170.9,179.6],[173.7,177.3],[176.4,174.8],[179.2,172.3],[181.9,169.6],[184.7,166.9],[187.5,164.1],[190.2,161.1],[193.0,158.1],[195.7,154.9],[198.5,151.7],[201.3,148.3],[204.0,144.9],[206.8,141.4],[209.5,137.7],[212.3,134.0],[215.1,130.1],[217.8,126.2],[220.6,122.2],[223.3,118.0],[226.1,113.8],[228.9,109.4],[231.6,105.0],[234.4,100.5],[237.2,95.8],[239.9,91.1],[242.7,86.3],[245.4,81.3],[248.2,76.3],[251.0,71.1],[253.7,65.9],[256.5,60.6],[259.2,55.1],[262.0,49.6],[264.8,44.0],[267.5,38.2],[270.3,32.4],[273.0,26.5]],"c":"force","w":2.4,"parte":"c"},{"t":"circle","p":[107.4,206,4.5],"c":"force","parte":"c"},{"t":"poly","pts":[[164.8,206.0],[167.6,206.0],[170.3,205.8],[173.1,205.6],[175.8,205.2],[178.6,204.8],[181.4,204.2],[184.1,203.6],[186.9,202.8],[189.6,202.0],[192.4,201.0],[195.2,200.0],[197.9,198.8],[200.7,197.6],[203.4,196.2],[206.2,194.8],[209.0,193.2],[211.7,191.6],[214.5,189.8],[217.3,188.0],[220.0,186.1],[222.8,184.0],[225.5,181.9],[228.3,179.6],[231.1,177.3],[233.8,174.8],[236.6,172.3],[239.3,169.6],[242.1,166.9],[244.9,164.1],[247.6,161.1],[250.4,158.1],[253.1,154.9],[255.9,151.7],[258.7,148.3],[261.4,144.9],[264.2,141.4],[266.9,137.7],[269.7,134.0],[272.5,130.1],[275.2,126.2],[278.0,122.2],[280.7,118.0],[283.5,113.8],[286.3,109.4],[289.0,105.0],[291.8,100.5],[294.6,95.8],[297.3,91.1],[300.1,86.3],[302.8,81.3],[305.6,76.3],[308.4,71.1],[311.1,65.9],[313.9,60.6],[316.6,55.1],[319.4,49.6],[322.2,44.0],[324.9,38.2],[327.7,32.4],[330.4,26.5]],"c":"force","w":2.4,"parte":"c"},{"t":"circle","p":[164.8,206,4.5],"c":"force","parte":"c"},{"t":"poly","pts":[[222.2,206.0],[225.0,206.0],[227.7,205.8],[230.5,205.6],[233.2,205.2],[236.0,204.8],[238.8,204.2],[241.5,203.6],[244.3,202.8],[247.0,202.0],[249.8,201.0],[252.6,200.0],[255.3,198.8],[258.1,197.6],[260.8,196.2],[263.6,194.8],[266.4,193.2],[269.1,191.6],[271.9,189.8],[274.7,188.0],[277.4,186.1],[280.2,184.0],[282.9,181.9],[285.7,179.6],[288.5,177.3],[291.2,174.8],[294.0,172.3],[296.7,169.6],[299.5,166.9],[302.3,164.1],[305.0,161.1],[307.8,158.1],[310.5,154.9],[313.3,151.7],[316.1,148.3],[318.8,144.9],[321.6,141.4],[324.3,137.7],[327.1,134.0],[329.9,130.1],[332.6,126.2],[335.4,122.2],[338.1,118.0],[340.9,113.8],[343.7,109.4],[346.4,105.0],[349.2,100.5],[352.0,95.8],[354.7,91.1],[357.5,86.3],[360.2,81.3],[363.0,76.3],[365.8,71.1],[368.5,65.9],[371.3,60.6],[374.0,55.1],[376.8,49.6],[379.6,44.0],[382.3,38.2],[385.1,32.4],[387.8,26.5]],"c":"force","w":2.4,"parte":"c"},{"t":"circle","p":[222.2,206,4.5],"c":"force","parte":"c"},{"t":"line","p":[25.4,206,386.2,206],"c":"force2","w":3.2,"parte":"z"},{"t":"circle","p":[50,206,6],"c":"accent"},{"t":"text","p":[164.8,230],"s":"c","size":17,"c":"force","i":true,"parte":"c"},{"t":"text","p":[349.3,196],"s":"y = 0","size":15.5,"c":"force2","i":true,"parte":"z"},{"t":"text","p":[330.4,164.2],"s":"(x − c)²","size":16,"c":"force","a":"start","i":true,"parte":"c"},{"t":"text","p":[28,228],"s":"(0, 0)","size":14.5,"c":"accent"}]}
---
$$y'=2\sqrt y\qquad\parte{z}{y=0}\qquad\parte{c}{y=(x-c)^2\;\;\text{per}\;\;x\ge c}$$

[z] $y=0$ : una soluzione ferma, valida per sempre
[c] $(x-c)^2$ : si può restare a zero fino a un istante $c$ qualunque e poi partire
:::

Il teorema garantisce un intervallo, senza dire quanto è lungo. La soluzione si prolunga finché $(x,y)$ resta dove $f$ è regolare: può terminare soltanto uscendo da quella zona o andando all'infinito. Se la pendenza cresce al più in proporzione a $|y|$, l'esplosione è esclusa e la soluzione vive per ogni $x$. È il caso delle equazioni lineari.

Un'equazione di ordine $n$ diventa un **sistema** del primo ordine chiamando per nome le derivate. $x''=-x$ diventa $x'=v$, $v'=-x$: lo stato è la coppia $(x,v)$, e il teorema vale per le coppie. Per questo servono due dati iniziali, posizione e velocità.

::: definizione Equazione lineare
$a_n(x)\,y^{(n)}+\dots+a_1(x)\,y'+a_0(x)\,y=g(x)$ è **lineare**; è **omogenea** se $g=0$. L'incognita e le sue derivate compaiono alla prima potenza, senza prodotti fra loro.
:::

::: legge Struttura delle soluzioni
Le soluzioni di un'equazione lineare omogenea di ordine $n$, con coefficienti continui e $a_n\neq0$, formano uno spazio vettoriale di dimensione $n$. Le soluzioni della completa sono $y=y_p+y_o$: una soluzione particolare più tutte le soluzioni dell'omogenea.
:::

È la stessa struttura dei sistemi lineari $A\mathbf x=\mathbf b$: una soluzione qualunque più il nucleo. Per l'omogenea vale il **principio di sovrapposizione**: se $y_1$ e $y_2$ sono soluzioni, lo è anche $c_1y_1+c_2y_2$. Due onde su una corda si attraversano senza disturbarsi per questo motivo; due onde alte sul mare, dove la legge non è lineare, interagiscono.

| Equazione | Lineare | Unica da ogni partenza | Vive per sempre |
|---|---|---|---|
| $y'=x-y$ | sì | sì | sì |
| $y'=y(1-y)$ | no | sì | sì, se $y_0\ge0$ |
| $y'=y^2$ | no | sì | no |
| $y'=2\sqrt y$ | no | no, da $y_0=0$ | sì |

::: approfondimento Determinismo e imprevedibilità
Laplace scrisse nel 1814 che un'intelligenza capace di conoscere le posizioni e le velocità di tutti i corpi avrebbe davanti agli occhi il futuro come il passato. È il teorema di unicità trasformato in filosofia. Manca un dettaglio: due stati quasi uguali restano distinti, e nulla vieta che si allontanino in fretta. Nel 1961 il meteorologo Edward Lorenz fece ripartire una simulazione scrivendo $0{,}506$ al posto di $0{,}506127$; dopo un paio di mesi simulati il tempo era completamente diverso. Il sistema è determinato, e la previsione a lungo termine è impossibile, perché ogni errore si moltiplica a intervalli regolari. Si chiama caos, e convive senza contraddizione con l'unicità.
:::

## Le dimostrazioni {#dimostrazione}

**Unicità.** Siano $y$ e $z$ due soluzioni con lo stesso inizio e $\left|\tfrac{\partial f}{\partial y}\right|\le L$ nella zona in cui stanno. Per il teorema del valor medio $|y'-z'|=|f(x,y)-f(x,z)|\le L|y-z|$. Si ponga $u=(y-z)^2$, che è positiva o nulla e vale $0$ in $x_0$. Allora $u'=2(y-z)(y'-z')\le2Lu$, e quindi

$$\big(u\,e^{-2Lx}\big)'=(u'-2Lu)\,e^{-2Lx}\le0.$$

La funzione $u\,e^{-2Lx}$ parte da zero e può soltanto calare, restando positiva o nulla: è zero per ogni $x\ge x_0$. A sinistra si ragiona allo stesso modo. $\square$

**Esistenza, in breve.** Il problema equivale a $y(x)=y_0+\int_{x_0}^xf(t,y(t))\,dt$. Si parte da una funzione qualunque, per esempio la costante $y_0$, e si applica più volte il secondo membro. Su un intervallo abbastanza corto ogni applicazione avvicina due funzioni di un fattore minore di $1$, e la successione converge a una funzione che il secondo membro lascia ferma: è la soluzione. Sono le **approssimazioni di Picard**.

## Esempi svolti {#esempi}

::: esempio Soluzioni multiple della legge di Torricelli
Il livello segue $y'=-\sqrt y$. Trovare tutte le storie che portano a $y(0)=0$.

**Una famiglia.** Per $c\le0$ si ponga $y=\left(\tfrac{c-x}2\right)^2$ per $x\le c$ e $y=0$ dopo. Derivando, $y'=-\tfrac{c-x}2=-\sqrt y$.

**La lettura.** $c$ è l'istante dello svuotamento, e ogni valore va bene. Il presente $y=0$ ha infiniti passati possibili.

**Il futuro.** In avanti, da $y_0>0$, la soluzione è una sola: finché $y>0$ il teorema vale. L'unicità manca nel punto in cui la derivata di $\sqrt y$ è infinita.
:::

::: esempio Combinazione di soluzioni fondamentali
$y''+y=0$. Trovare la soluzione con $y(0)=2$ e $y'(0)=-3$.

**Due soluzioni.** $\cos x$ e $\sin x$ vanno bene entrambe, e nessuna è multipla dell'altra: formano una base.

**La combinazione.** $y=c_1\cos x+c_2\sin x$ ha $y(0)=c_1$ e $y'(0)=c_2$. Quindi $y=2\cos x-3\sin x$.

**La certezza.** Per l'unicità è quella, e cercarne altre è inutile. Il teorema risparmia lavoro.
:::

Il programma applica le approssimazioni di Picard a $y'=y$, $y(0)=1$, con polinomi a coefficienti esatti.

```python Un esponenziale che si costruisce da solo
from fractions import Fraction as F

def integra(p):
    return [F(0)] + [a / (k + 1) for k, a in enumerate(p)]

def valore(p, x):
    return float(sum(a * F(x) ** k for k, a in enumerate(p)))

y = [F(1)]
for giro in range(1, 6):
    y = integra(y)
    y[0] += 1
    print(giro, *y, f"  y(1) = {valore(y, 1):.4f}")
>>> uscita
1 1 1   y(1) = 2.0000
2 1 1 1/2   y(1) = 2.5000
3 1 1 1/2 1/6   y(1) = 2.6667
4 1 1 1/2 1/6 1/24   y(1) = 2.7083
5 1 1 1/2 1/6 1/24 1/120   y(1) = 2.7167
```

Ogni giro aggiunge un termine della serie di $e^x$. La stessa procedura funziona per equazioni senza soluzione in formula, e lì la successione è la dimostrazione che una soluzione c'è.

## Gli errori tipici {#errori}

::: errore Esistenza confusa con espressione esplicita
$y'=e^{-x^2}+\sin y$ è priva di una soluzione in formula. Il teorema assicura che c'è ed è unica, e un metodo numerico la calcola con la precisione voluta.
:::

::: errore Sovrapposizione per un'equazione completa
Se $y_1$ e $y_2$ risolvono $y'+y=1$, la loro somma risolve $y'+y=2$. La sovrapposizione vale per l'omogenea; nella completa si sommano una particolare e un'omogenea.
:::

::: errore Simulazione oltre l'esplosione
Con passo $h=0{,}1$ Eulero attraversa $x=1$ in $y'=y^2$, $y(0)=1$ e restituisce un numero finito in $x=1{,}1$. È privo di significato: la soluzione è finita prima. Quando i valori crescono molto, si dimezza il passo e si confronta.
:::

## Esercizi {#esercizi}

::: esercizio Verifica delle ipotesi del teorema [base]
Di' se il teorema garantisce esistenza e unicità per $y'=\sqrt[3]{y}$ da $y(0)=0$, per $y'=x\,y^2$ da $y(0)=5$, per $y'=\tfrac yx$ da $y(0)=1$.
>>> soluzione
**La prima.** La funzione è continua e la derivata rispetto a $y$ è infinita in $0$: esistenza sì, unicità senza garanzia.
---
**La seconda.** Tutto è regolare: una soluzione, una sola, vicino a $0$.
---
**La terza.** In $x=0$ la funzione è indefinita, e il teorema tace. In effetti le soluzioni $y=Cx$ passano tutte per l'origine e nessuna per $(0,1)$.
:::

::: esercizio Riduzione a un sistema del primo ordine [base]
Scrivi come sistema $x''+0{,}2x'+4x=\cos t$ e indica lo stato iniziale di un corpo fermo in $x=1$.
>>> soluzione
**Il sistema.** $x'=v$, $v'=\cos t-0{,}2v-4x$.
---
**Lo stato.** $(x,v)=(1,0)$. In questa forma ogni metodo del primo ordine si applica senza modifiche.
:::

::: esercizio Tempo di esplosione [medio]
Verifica che $y=\tfrac{y_0}{1-y_0x}$ risolve $y'=y^2$ con $y(0)=y_0$. Per quali $y_0$ la soluzione vive per ogni $x\ge0$?
>>> soluzione
**La verifica.** $y'=\tfrac{y_0^2}{(1-y_0x)^2}=y^2$, e $y(0)=y_0$.
---
**L'esplosione.** Il denominatore si annulla in $x=\tfrac1{y_0}$, che sta a destra di zero quando $y_0>0$.
---
**La risposta.** Per $y_0\le0$ la soluzione vive per sempre, e tende a zero dal basso.
:::

::: esercizio Soluzione particolare e soluzione generale [medio]
Verifica che $y_p=x-1$ risolve $y'+y=x$ e scrivi tutte le soluzioni. Che cosa hanno in comune per $x$ grande?
>>> soluzione
**La particolare.** $1+(x-1)=x$.
---
**L'omogenea.** $y'+y=0$ ha soluzioni $Ce^{-x}$. Quindi $y=x-1+Ce^{-x}$.
---
**Per $x$ grande.** Il termine con $C$ svanisce e tutte si appoggiano alla retta $x-1$: la condizione iniziale viene dimenticata.
:::

::: esercizio Disuguaglianza di Grönwall [avanzato]
Due soluzioni di $y'=f(x,y)$ con $\left|\tfrac{\partial f}{\partial y}\right|\le L$ partono a distanza $\delta$. Mostra che dopo un tempo $x$ distano al massimo $\delta\,e^{Lx}$. Se $L=1$ e l'errore iniziale è $10^{-6}$, fino a quando la previsione ha errore sotto $0{,}1$?
>>> soluzione
**La stessa disuguaglianza.** Con $u=(y-z)^2$ si ha $u'\le2Lu$, quindi $u\,e^{-2Lx}$ decresce e $u(x)\le\delta^2e^{2Lx}$.
---
**La radice.** $|y-z|\le\delta\,e^{Lx}$.
---
**Il tempo garantito.** $10^{-6}e^x\le0{,}1$ per $x\le\ln10^5=11{,}5$. Migliorare di mille volte la misura iniziale allunga l'orizzonte soltanto di $\ln1000=6{,}9$: è il problema di chi prevede il tempo.
:::

## Hai capito? {#domande}

::: domanda Intersezione fra curve integrali
Due soluzioni della stessa equazione del primo ordine, con $f$ regolare, hanno i grafici che si incrociano in un punto. Allora:
( ) Una delle due è sbagliata per forza di segno. | Il segno è irrilevante: conta che passino per lo stesso punto.
(x) Sono la stessa soluzione. | Da quel punto ne parte una sola, in avanti e all'indietro.
( ) È normale, come per due moti di un pendolo. | Il pendolo ha un'equazione del secondo ordine: lì conta anche la velocità.
:::

::: domanda Carattere locale del teorema
$f$ è regolare in tutto il piano. Il teorema garantisce che la soluzione da $(0,1)$:
( ) Esiste per ogni $x$. | $y'=y^2$ è regolare ovunque ed esplode in $x=1$.
( ) Si può scrivere con una formula. | Esistenza e formula sono cose diverse.
(x) Esiste ed è unica su un intervallo attorno a $0$. | La lunghezza dell'intervallo dipende dal caso.
:::

::: domanda Linearità e principio di sovrapposizione
Per quale equazione la somma di due soluzioni è ancora una soluzione?
( ) $y'=y^2$ | $(y_1+y_2)^2$ contiene il doppio prodotto: la legge è priva di linearità.
(x) $y''+x\,y=0$ | È lineare e omogenea; il coefficiente $x$ può variare liberamente.
( ) $y'+y=3$ | È lineare e completa: la somma risolverebbe l'equazione con $6$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con $f$ e $\tfrac{\partial f}{\partial y}$ continue, da ogni punto parte una soluzione, una sola.
- La garanzia è locale: una soluzione può esplodere in un tempo finito.
- Un'equazione di ordine $n$ è un sistema del primo ordine con $n$ dati iniziali.
- Nelle lineari la soluzione generale è una particolare più lo spazio delle omogenee.
:::

**Prima di questa lezione**: [Equazioni differenziali e problema di Cauchy](unit:equazioni-differenziali-1). Per la struttura lineare: [Nucleo, immagine e teorema del rango](unit:applicazioni-lineari-2).

**Dopo questa lezione**: [Metodi risolutivi](unit:equazioni-differenziali-3).

**Per approfondire**: M. W. Hirsch, S. Smale e R. L. Devaney, *Differential Equations, Dynamical Systems, and an Introduction to Chaos*, il capitolo 7; J. Gleick, *Caos*.
