---
unit: ottimizzazione-libera-e-vincolata-3
titolo: Moltiplicatori di Lagrange
sottotitolo: Cercare il punto più alto restando su una strada, e il significato del moltiplicatore
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Scelta ottima con un vincolo di bilancio
Avete $60$ euro per due beni, a $3$ e a $2$ euro l'uno. Il piacere che ne ricavate cresce con entrambi, e senza un limite di spesa vorreste comprarne all'infinito. Il gradiente non si annulla mai. Eppure la scelta migliore esiste, e sta dove il denaro finisce. Come la si trova, e quanto varrebbe un euro in più?
:::

La maggior parte dei problemi reali ha dei limiti: un bilancio, un peso massimo, una lunghezza di recinto, una somma di probabilità che deve fare uno. Il punto migliore sta spesso proprio sul limite, dove la condizione $\nabla f=\mathbf0$ è inutile. Joseph-Louis Lagrange trovò un modo di trattare questi casi quasi come quelli liberi, aggiungendo un'incognita per ogni vincolo. Quell'incognita ha un significato concreto: è il prezzo del vincolo.

## L'idea in parole {#idea}

::: idea Dove la strada è in piano
Si cammini su un sentiero che attraversa una collina senza passare per la cima. Finché il sentiero taglia le curve di livello si sale o si scende. Nel punto più alto del percorso il sentiero **sfiora** una curva di livello e per un attimo va in piano. Lì il gradiente è perpendicolare al sentiero.
:::

Se il sentiero è descritto da $g(x,y)=0$, anche $\nabla g$ gli è perpendicolare, perché il sentiero è una curva di livello di $g$. Due vettori perpendicolari alla stessa direzione, nel piano, stanno sulla stessa retta: $\nabla f=\lambda\,\nabla g$. È tutto qui.

Un'immagine meccanica aiuta con il segno e con $\lambda$. Una pallina scivola in una conca, trattenuta da una rotaia. Si ferma dove la spinta del pendio è bilanciata dalla rotaia, che può premere soltanto di traverso. La forza della rotaia è $\lambda\nabla g$: quanto più il vincolo contrasta la discesa, tanto più $\lambda$ è grande.

L'analogia ha due limiti.

- La pallina si ferma nei minimi. I gradienti sono allineati anche nei massimi e in certi punti di passaggio: la condizione produce candidati.
- Una rotaia trattiene da entrambi i lati. Molti vincoli reali, come «spendere al massimo $60$», trattengono da una parte sola, e possono restare senza effetto.

## L'esperimento guidato {#esperimento}

::: previsione Massimo di una funzione lineare su un cerchio
$f=x+2y$ è un piano inclinato. Fra i punti del cerchio di raggio $1$, dove $f$ è più grande?
( ) in $(0,1)$, perché $y$ conta di più
( ) a $45°$, in $(0{,}71;\,0{,}71)$
(x) nella direzione $(1,2)$
>>> esito
Il gradiente del cerchio è radiale, quello di $f$ è $(1,2)$ ovunque. Sono allineati quando il raggio punta come $(1,2)$: $(0{,}447;\,0{,}894)$, con $f=\sqrt5=2{,}24$. In $(0,1)$ si avrebbe $2$, a $45°$ $2{,}12$.
:::

::: laboratorio livelli
{"vista":"vincolo","f":"x+2*y","g":"x^2+y^2-1","curva":["cos(t)","sin(t)"],"t":[0,6.283185307],"x":[-1.9,1.9],"da":0.3,"scelte":[{"nome":"piano e cerchio","f":"x+2*y","g":"x^2+y^2-1","curva":["cos(t)","sin(t)"],"t":[0,6.283185307],"x":[-1.9,1.9],"da":0.3},{"nome":"rettangolo in un'ellisse","f":"4*x*y","g":"x^2/4+y^2-1","curva":["2*cos(t)","sin(t)"],"t":[0,1.5707963],"x":[-0.3,2.5],"cy":0.7,"da":0.3},{"nome":"conca e retta","f":"x^2+y^2","g":"x+2*y-3","curva":["t","(3-t)/2"],"t":[-1.5,3],"x":[-2,3.4],"cy":0.9,"da":2.6}]}
---
La curva arancione è il vincolo, quella verde il livello di $f$ che passa per il punto. Muoviti lungo il vincolo: che cosa fanno le due curve nel punto più alto? Quanto vale l'angolo fra le frecce lì? Nel cerchio i punti con gradienti allineati sono due: quale altro è?
:::

Nel massimo le due curve si toccano senza attraversarsi e l'angolo fra le frecce è zero. Il secondo punto del cerchio è quello opposto, il minimo, con $\lambda$ negativo. Nell'ellisse il rettangolo migliore ha il vertice in $(1{,}41;\,0{,}71)$; sulla retta il punto più vicino all'origine è $(0{,}6;\,1{,}2)$.

## Il formalismo {#formalismo}

::: legge Moltiplicatori di Lagrange
Siano $f$ e $g$ lisce. Se $P$ è un massimo o un minimo di $f$ sull'insieme $g=0$ e $\nabla g(P)\neq\mathbf0$, esiste un numero $\lambda$ con

$$\nabla f(P)=\lambda\,\nabla g(P),\qquad g(P)=0.$$
:::

::: lettura Due gradienti sulla stessa retta
{"w":412,"h":224,"items":[{"t":"poly","pts":[[14.4,79.1],[17.5,81.5],[20.8,84.1],[23.4,86.1],[27.2,89.0],[29.4,90.7],[33.5,93.8],[35.5,95.2],[39.9,98.5],[41.7,99.8],[46.3,103.2],[48.0,104.4],[52.7,107.7],[54.5,109.0],[59.1,112.2],[61.1,113.6],[65.4,116.6],[67.8,118.1],[71.8,120.8],[74.6,122.7],[78.2,125.0],[81.7,127.3],[84.6,129.2],[88.9,131.9],[91.0,133.2],[96.2,136.4],[97.3,137.1],[103.7,141.0],[103.8,141.0],[110.1,144.7],[111.6,145.6],[116.5,148.4],[119.6,150.1],[122.9,152.0],[127.9,154.7],[129.2,155.4],[135.6,158.8],[136.5,159.3],[142.0,162.2],[145.4,163.9],[148.4,165.4],[154.6,168.4],[154.8,168.5],[161.1,171.6],[164.3,173.0],[167.5,174.5],[173.9,177.4],[174.4,177.6],[180.3,180.2],[185.1,182.2],[186.7,182.8],[193.0,185.4],[196.4,186.8],[199.4,188.0],[205.8,190.4],[208.4,191.3],[212.2,192.7],[218.6,195.0],[221.4,195.9],[224.9,197.1],[231.3,199.2],[235.5,200.5],[237.7,201.2],[244.1,203.0],[250.5,204.9],[251.2,205.1],[256.8,206.6],[263.2,208.2],[269.2,209.6],[269.6,209.7],[276.0,211.2],[282.4,212.5],[288.7,213.8],[290.9,214.2]],"c":"muted","w":1.6,"parte":"l"},{"t":"poly","pts":[[14.4,36.8],[18.9,40.3],[20.8,41.8],[24.8,44.9],[27.2,46.7],[30.8,49.5],[33.5,51.5],[36.9,54.1],[39.9,56.3],[43.2,58.7],[46.3,60.9],[49.5,63.2],[52.7,65.5],[56.0,67.8],[59.1,69.9],[62.6,72.4],[65.4,74.3],[69.4,77.0],[71.8,78.6],[76.3,81.5],[78.2,82.8],[83.3,86.1],[84.6,86.9],[90.5,90.7],[91.0,90.9],[97.3,94.9],[98.0,95.2],[103.7,98.7],[105.6,99.8],[110.1,102.5],[113.5,104.4],[116.5,106.1],[121.5,109.0],[122.9,109.7],[129.2,113.2],[129.9,113.6],[135.6,116.6],[138.6,118.1],[142.0,119.9],[147.5,122.7],[148.4,123.1],[154.8,126.3],[156.9,127.3],[161.1,129.3],[166.6,131.9],[167.5,132.3],[173.9,135.1],[176.9,136.4],[180.3,137.9],[186.7,140.6],[187.6,141.0],[193.0,143.2],[199.1,145.6],[199.4,145.7],[205.8,148.1],[211.3,150.1],[212.2,150.5],[218.6,152.7],[224.5,154.7],[224.9,154.9],[231.3,156.9],[237.7,158.9],[239.0,159.3],[244.1,160.8],[250.5,162.6],[255.2,163.9],[256.8,164.3],[263.2,165.9],[269.6,167.5],[273.9,168.4],[276.0,168.9],[282.4,170.3],[288.7,171.6],[295.1,172.7],[296.8,173.0],[301.5,173.8],[307.9,174.8],[314.3,175.7],[320.6,176.6],[327.0,177.3],[330.0,177.6],[333.4,177.9],[339.8,178.5],[346.2,179.0],[352.5,179.4],[358.9,179.6],[365.3,179.8],[371.7,180.0],[378.1,180.0],[384.4,179.9],[390.8,179.8],[397.2,179.5]],"c":"muted","w":1.6,"parte":"l"},{"t":"poly","pts":[[38.4,12.9],[39.9,14.0],[44.6,17.5],[46.3,18.7],[51.0,22.0],[52.7,23.2],[57.5,26.6],[59.1,27.7],[64.2,31.2],[65.4,32.1],[70.9,35.8],[71.8,36.4],[77.9,40.3],[78.2,40.6],[84.6,44.7],[85.0,44.9],[91.0,48.7],[92.3,49.5],[97.3,52.6],[99.7,54.1],[103.7,56.5],[107.4,58.7],[110.1,60.2],[115.3,63.2],[116.5,63.9],[122.9,67.5],[123.5,67.8],[129.2,71.0],[131.9,72.4],[135.6,74.4],[140.6,77.0],[142.0,77.7],[148.4,80.9],[149.7,81.5],[154.8,84.0],[159.1,86.1],[161.1,87.1],[167.5,90.0],[169.0,90.7],[173.9,92.9],[179.3,95.2],[180.3,95.7],[186.7,98.4],[190.2,99.8],[193.0,101.0],[199.4,103.5],[201.9,104.4],[205.8,105.9],[212.2,108.2],[214.3,109.0],[218.6,110.5],[224.9,112.6],[227.8,113.6],[231.3,114.7],[237.7,116.7],[242.6,118.1],[244.1,118.6],[250.5,120.4],[256.8,122.1],[259.3,122.7],[263.2,123.7],[269.6,125.2],[276.0,126.7],[278.7,127.3],[282.4,128.0],[288.7,129.3],[295.1,130.5],[301.5,131.6],[303.2,131.9],[307.9,132.6],[314.3,133.5],[320.6,134.3],[327.0,135.1],[333.4,135.7],[339.8,136.3],[342.0,136.4],[346.2,136.7],[352.5,137.1],[358.9,137.4],[365.3,137.6],[371.7,137.7],[378.1,137.7],[384.4,137.7],[390.8,137.5],[397.2,137.3]],"c":"muted","w":1.6,"parte":"l"},{"t":"poly","pts":[[172.1,12.9],[173.9,13.7],[180.3,16.5],[182.7,17.5],[186.7,19.2],[193.0,21.8],[193.8,22.0],[199.4,24.3],[205.6,26.6],[205.8,26.7],[212.2,29.0],[218.3,31.2],[218.6,31.3],[224.9,33.4],[231.3,35.5],[232.2,35.8],[237.7,37.5],[244.1,39.4],[247.6,40.3],[250.5,41.2],[256.8,42.9],[263.2,44.5],[265.0,44.9],[269.6,46.0],[276.0,47.5],[282.4,48.8],[285.7,49.5],[288.7,50.1],[295.1,51.3],[301.5,52.4],[307.9,53.4],[312.7,54.1],[314.3,54.3],[320.6,55.1],[327.0,55.9],[333.4,56.5],[339.8,57.1],[346.2,57.5],[352.5,57.9],[358.9,58.2],[365.3,58.4],[371.7,58.5],[378.1,58.5],[384.4,58.5],[390.8,58.3],[397.2,58.1]],"c":"muted","w":1.6,"parte":"l"},{"t":"poly","pts":[[101.5,12.9],[103.7,14.2],[109.2,17.5],[110.1,18.0],[116.5,21.7],[117.2,22.0],[122.9,25.2],[125.4,26.6],[129.2,28.7],[133.9,31.2],[135.6,32.1],[142.0,35.4],[142.7,35.8],[148.4,38.7],[151.8,40.3],[154.8,41.8],[161.1,44.8],[161.3,44.9],[167.5,47.8],[171.3,49.5],[173.9,50.7],[180.3,53.4],[181.8,54.1],[186.7,56.1],[192.9,58.7],[193.0,58.7],[199.4,61.2],[204.7,63.2],[205.8,63.7],[212.2,66.0],[217.3,67.8],[218.6,68.2],[224.9,70.4],[231.1,72.4],[231.3,72.5],[237.7,74.4],[244.1,76.3],[246.3,77.0],[250.5,78.1],[256.8,79.8],[263.2,81.5],[263.5,81.5],[269.6,83.0],[276.0,84.4],[282.4,85.8],[283.8,86.1],[288.7,87.1],[295.1,88.3],[301.5,89.3],[307.9,90.3],[310.2,90.7],[314.3,91.3],[320.6,92.1],[327.0,92.8],[333.4,93.5],[339.8,94.0],[346.2,94.5],[352.5,94.9],[358.9,95.2],[361.6,95.2],[365.3,95.4],[371.7,95.5],[378.1,95.5],[384.4,95.4],[390.8,95.3],[391.8,95.2],[397.2,95.0]],"c":"force3","w":3,"parte":"l"},{"t":"poly","pts":[[24.3,194.4],[29.9,186.0],[35.5,177.9],[41.1,170.0],[46.7,162.4],[52.4,155.1],[58.0,148.1],[63.6,141.4],[69.2,134.9],[74.8,128.8],[80.4,122.9],[86.0,117.3],[91.6,112.0],[97.2,107.0],[102.8,102.3],[108.5,97.9],[114.1,93.7],[119.7,89.9],[125.3,86.3],[130.9,83.0],[136.5,80.0],[142.1,77.3],[147.7,74.9],[153.3,72.7],[158.9,70.8],[164.5,69.3],[170.2,68.0],[175.8,67.0],[181.4,66.3],[187.0,65.8],[192.6,65.7],[198.2,65.8],[203.8,66.3],[209.4,67.0],[215.0,68.0],[220.7,69.3],[226.3,70.8],[231.9,72.7],[237.5,74.9],[243.1,77.3],[248.7,80.0],[254.3,83.0],[259.9,86.3],[265.5,89.9],[271.1,93.7],[276.8,97.9],[282.4,102.3],[288.0,107.0],[293.6,112.0],[299.2,117.3],[304.8,122.9],[310.4,128.8],[316.0,134.9],[321.6,141.4],[327.2,148.1],[332.8,155.1],[338.5,162.4],[344.1,170.0],[349.7,177.9],[355.3,186.0],[360.9,194.4]],"c":"force2","w":3.6,"parte":"v"},{"t":"arrow","p":[228.2,71.5,246.9,13.7],"c":"force","w":4,"parte":"f"},{"t":"arrow","p":[228.2,71.5,238.8,38.8],"c":"accent","w":4,"parte":"g"},{"t":"circle","p":[228.2,71.5,6],"c":"accent"},{"t":"text","p":[268.9,19.7],"s":"∇f","size":19,"c":"force","parte":"f"},{"t":"text","p":[212.8,44.8],"s":"∇g","size":19,"c":"accent","parte":"g"},{"t":"text","p":[87.4,169.5],"s":"g = 0","size":16,"c":"force2","parte":"v"}]}
---
$$\parte{f}{\nabla f}=\lambda\,\parte{g}{\nabla g}\qquad\parte{v}{g(x,y)=0}\qquad\parte{l}{f(x,y)=c}$$

[v] $g(x,y)=0$ : il vincolo: la strada su cui si può stare
[l] $f(x,y)=c$ : il livello più alto che la strada riesce a toccare
[f] $\nabla f$ : dove $f$ vorrebbe andare
[g] $\nabla g$ : perpendicolare alla strada: allineato con $\nabla f$ soltanto nei punti candidati
:::

Con due variabili sono tre equazioni in tre incognite, $x$, $y$, $\lambda$. Un modo compatto di ricordarle: si costruisce la **lagrangiana** $\mathcal L(x,y,\lambda)=f-\lambda g$ e se ne cercano i punti critici liberi. Con più vincoli si aggiunge un moltiplicatore per ciascuno: $\nabla f=\lambda_1\nabla g_1+\lambda_2\nabla g_2$.

La procedura è breve.

1. Scrivere il vincolo come $g=0$ e calcolare i due gradienti.
2. Eliminare $\lambda$, di solito dividendo o uguagliando le due espressioni che lo danno.
3. Risolvere insieme al vincolo. Aggiungere i punti con $\nabla g=\mathbf0$ e gli eventuali estremi della curva.
4. Confrontare i valori di $f$. Se l'insieme $g=0$ è chiuso e limitato, Weierstrass garantisce che il più grande è il massimo.

::: legge Interpretazione del moltiplicatore
Se il vincolo è $g(x,y)=c$ e $V(c)$ è il valore ottimo, allora $V'(c)=\lambda$: allentando il vincolo di un'unità il risultato migliora di circa $\lambda$.
:::

**Vincoli con la disuguaglianza.** Per $g\le c$ i casi sono due. Il minimo libero cade nella zona permessa: il vincolo è inattivo, $\lambda=0$, e si procede come se mancasse. Oppure cade fuori: il minimo vincolato sta sul bordo, e si usa Lagrange. Si riassume con $\lambda\,(g-c)=0$: o il vincolo è attivo, o il suo prezzo è zero.

| Situazione | $\lambda$ | Che cosa fare |
|---|---|---|
| vincolo attivo | diverso da zero | allentarlo migliora il risultato |
| vincolo inattivo | zero | allentarlo è inutile |

::: approfondimento Moltiplicatori e forze vincolari
Lagrange introdusse i moltiplicatori nella *Meccanica analitica* del 1788, un libro che si vantava di essere senza figure: la meccanica ridotta ad algebra. Il problema era un corpo costretto a muoversi su una superficie o legato a un filo. Le equazioni del moto libero vanno corrette con una forza che nessuno conosce in anticipo, la reazione del vincolo. Lagrange la inserì come incognita moltiplicata per il gradiente del vincolo, e risolvendo trovò insieme il moto e la forza. Il moltiplicatore di un pendolo è la tensione del filo. Un secolo e mezzo dopo, negli anni della seconda guerra mondiale, Leonid Kantorovič in Unione Sovietica e Tjalling Koopmans negli Stati Uniti ritrovarono gli stessi numeri organizzando fabbriche di compensato e carichi di navi: dicevano quanto vale un'ora di macchina o una stiva in più. Nel 1975 ebbero insieme il premio Nobel per l'economia.
:::

## Le dimostrazioni {#dimostrazione}

**La condizione di Lagrange.** Poiché $\nabla g(P)\neq\mathbf0$, il teorema della funzione implicita dice che vicino a $P$ l'insieme $g=0$ è una curva liscia $\mathbf r(t)$ con $\mathbf r(0)=P$ e $\mathbf r'(0)\neq\mathbf0$. La funzione $f(\mathbf r(t))$ ha un estremo in $t=0$, quindi

$$0=\frac d{dt}f(\mathbf r(t))\Big|_{t=0}=\nabla f(P)\cdot\mathbf r'(0).$$

Anche $g(\mathbf r(t))=0$ per ogni $t$, quindi $\nabla g(P)\cdot\mathbf r'(0)=0$. Nel piano i vettori perpendicolari a $\mathbf r'(0)$ formano una retta, e $\nabla g(P)$ la genera. $\square$

**Il significato di λ.** Sia $\mathbf p(c)$ il punto ottimo con vincolo $g=c$, e $V(c)=f(\mathbf p(c))$. Per la catena $V'=\nabla f\cdot\mathbf p'=\lambda\,\nabla g\cdot\mathbf p'$. Derivando $g(\mathbf p(c))=c$ si ha $\nabla g\cdot\mathbf p'=1$, quindi $V'(c)=\lambda$. $\square$

## Esempi svolti {#esempi}

::: esempio Ripartizione ottima di una spesa
Rendere massimo $U=x^{0{,}6}y^{0{,}4}$ con $3x+2y=60$.

**I gradienti.** $U_x=0{,}6\,\tfrac Ux=3\lambda$, $U_y=0{,}4\,\tfrac Uy=2\lambda$.

**Eliminare λ.** $3x=0{,}6\,\tfrac U\lambda$ e $2y=0{,}4\,\tfrac U\lambda$: la spesa per i due beni sta come $0{,}6$ a $0{,}4$. Quindi $36$ euro per il primo e $24$ per il secondo: $x=12$, $y=12$.

**L'euro in più.** $\lambda=\tfrac U{60}=\tfrac{12}{60}=0{,}2$. Rifacendo il conto con $61$ euro $U$ passa da $12$ a $12{,}2$: è esattamente ciò che $\lambda$ prometteva.
:::

::: esempio Portafoglio di varianza minima
Due titoli indipendenti hanno varianza $0{,}04$ e $0{,}01$. Come dividere un capitale, $x+y=1$, per avere il rischio minimo?

**La funzione.** $V=0{,}04x^2+0{,}01y^2$.

**Lagrange.** $0{,}08x=\lambda$, $0{,}02y=\lambda$: $y=4x$, quindi $x=0{,}2$, $y=0{,}8$.

**Il risultato.** $V=0{,}008$, meno del titolo più tranquillo da solo. Le quote sono inversamente proporzionali alle varianze, la stessa regola con cui si combinano due misure di precisione diversa.
:::

::: esempio Vincolo attivo e vincolo inattivo
Minimizzare $f=(x-3)^2+(y-2)^2$ con $x+y\le c$, per $c=6$ e per $c=3$.

**$c=6$.** Il minimo libero è $(3,2)$, con somma $5\le6$: permesso. Il vincolo è inattivo.

**$c=3$.** $(3,2)$ è vietato. Sul bordo $2(x-3)=\lambda$, $2(y-2)=\lambda$: $x-3=y-2$, e con $x+y=3$ si ha $(2,1)$, $f=2$, $\lambda=-2$.

**Il segno.** Alzando $c$ di poco il minimo cala di $2$ per unità: allentare un limite può soltanto aiutare.
:::

Il programma verifica il prezzo del vincolo per la prima domanda, risolvendo il problema con bilanci diversi senza usare $\lambda$.

```python Il valore di un euro
def ottimo(bilancio):
    U = lambda x: x**0.6 * ((bilancio - 3 * x) / 2) ** 0.4
    a, b = 0.0, bilancio / 3
    while b - a > 1e-10:
        m, n = a + (b - a) / 3, b - (b - a) / 3
        a, b = (m, b) if U(m) < U(n) else (a, n)
    x = (a + b) / 2
    return x, (bilancio - 3 * x) / 2, U(x)

for bilancio in (30, 60, 90):
    x, y, u = ottimo(bilancio)
    prezzo = (ottimo(bilancio + 0.01)[2] - u) / 0.01
    print(f"{bilancio} €: x = {x:.3f}, y = {y:.3f}, U = {u:.3f}, un euro in più vale {prezzo:.4f}")
>>> uscita
30 €: x = 6.000, y = 6.000, U = 6.000, un euro in più vale 0.2000
60 €: x = 12.000, y = 12.000, U = 12.000, un euro in più vale 0.2000
90 €: x = 18.000, y = 18.000, U = 18.000, un euro in più vale 0.2000
```

Con questa funzione il valore dell'euro in più è lo stesso a ogni bilancio, perché raddoppiando tutto raddoppia anche $U$.

## Gli errori tipici {#errori}

::: errore Vincolo omesso dal sistema
$\nabla f=\lambda\nabla g$ da sola dà una curva di punti. L'equazione $g=0$ ne sceglie alcuni, e fa parte del sistema.
:::

::: errore Divisione per una quantità forse nulla
Da $2x=2\lambda x$ si ricava $\lambda=1$ **oppure** $x=0$. Cancellare $x$ elimina metà dei candidati, spesso quella giusta.
:::

::: errore Hessiana libera applicata al problema vincolato
L'hessiana di $f$ guarda tutte le direzioni, e sul vincolo ne sono permesse alcune soltanto. $xy$ ha una sella nell'origine, e su $x+y=10$ ha un massimo in $(5,5)$. Per decidere si confrontano i valori.
:::

## Esercizi {#esercizi}

::: esercizio Recinto su tre lati con i moltiplicatori [base]
Con $40$ metri di rete si recinta un rettangolo su tre lati, il quarto è il fiume: $x+2y=40$. Trova l'area massima e il valore di un metro di rete in più.
>>> soluzione
**Lagrange.** $A=xy$: $y=\lambda$, $x=2\lambda$.
---
**Il vincolo.** $2\lambda+2\lambda=40$, $\lambda=10$: $x=20$, $y=10$, area $200$.
---
**Il metro in più.** Vale circa $10$ m². Con $41$ metri l'area è $\tfrac{41^2}8=210{,}1$.
:::

::: esercizio Distanza di un punto da un piano [base]
Trova il punto del piano $x+2y+2z=9$ più vicino all'origine.
>>> soluzione
**La funzione.** Conviene minimizzare $f=x^2+y^2+z^2$, il quadrato della distanza.
---
**Lagrange.** $2x=\lambda$, $2y=2\lambda$, $2z=2\lambda$: $(x,y,z)=\tfrac\lambda2(1,2,2)$.
---
**Il punto.** $\tfrac\lambda2\cdot9=9$: $(1,2,2)$, a distanza $3$. La direzione è quella della normale, come ci si aspetta.
:::

::: esercizio Forma quadratica sul cerchio unitario [medio]
Trova massimo e minimo di $f=x^2+4xy+y^2$ sul cerchio $x^2+y^2=1$. Che cosa sono i valori di $\lambda$?
>>> soluzione
**Il sistema.** $2x+4y=2\lambda x$, $4x+2y=2\lambda y$, cioè $\begin{pmatrix}1&2\\2&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\lambda\begin{pmatrix}x\\y\end{pmatrix}$.
---
**La sorpresa.** È l'equazione degli autovettori: $\lambda=3$ con $(1,1)/\sqrt2$, $\lambda=-1$ con $(1,-1)/\sqrt2$.
---
**I valori.** Lì $f=\lambda$: massimo $3$, minimo $-1$. Gli autovalori di una matrice simmetrica sono i valori estremi della sua forma sul cerchio, e così si dimostra che esistono.
:::

::: esercizio Pacco di volume massimo [medio]
Un corriere accetta pacchi in cui lunghezza più contorno, $x+2y+2z$, è al massimo $300$ cm. Quale scatola ha il volume maggiore?
>>> soluzione
**Il vincolo è attivo.** Una scatola più grande contiene di più, quindi $x+2y+2z=300$.
---
**Lagrange su $xyz$.** $yz=\lambda$, $xz=2\lambda$, $xy=2\lambda$: $x=2y=2z$.
---
**La forma.** $x=100$, $y=z=50$: $250$ litri. I tre termini del vincolo risultano uguali, come accade sempre quando si massimizza un prodotto con somma fissata.
:::

::: esercizio Principio di massima entropia [avanzato]
Fra le probabilità $p_1,\dots,p_n$ con $\sum p_i=1$ trova quella con entropia $H=-\sum p_i\ln p_i$ massima. Che forma prende se si fissa anche la media $\sum p_ix_i=\mu$?
>>> soluzione
**Un vincolo.** $-\ln p_i-1=\lambda$ per ogni $i$: tutti i $p_i$ sono uguali, $p_i=\tfrac1n$. Senza altre informazioni si distribuisce in parti uguali.
---
**Due vincoli.** $-\ln p_i-1=\lambda+\beta x_i$, quindi $p_i=\tfrac1Ze^{-\beta x_i}$, con $Z$ che normalizza.
---
**Dove si incontra.** Se $x_i$ sono energie è la distribuzione di Boltzmann, e il moltiplicatore $\beta$ è l'inverso della temperatura. La stessa formula è l'ultimo strato di un classificatore, dove si chiama softmax.
:::

## Hai capito? {#domande}

::: domanda Tangenza alle curve di livello
In un punto del vincolo la curva di livello di $f$ lo attraversa con un angolo di $30°$. Quel punto:
( ) È un massimo vincolato. | Attraversando, da una parte $f$ cresce e dall'altra cala.
(x) Può essere scartato. | In un estremo vincolato le due curve sono tangenti.
( ) È un estremo se $\nabla f$ è grande. | Conta la direzione del gradiente rispetto al vincolo.
:::

::: domanda Significato di un moltiplicatore nullo
In un piano di produzione il moltiplicatore del vincolo sulle ore di tornio è zero. Che cosa conviene fare?
( ) Comprare altre ore di tornio. | Il loro valore, sul momento, è nullo.
( ) Smettere di usare il tornio. | Serve quanto serve: è la parte in più a essere superflua.
(x) Cercare un altro collo di bottiglia. | Il tornio avanza già, e a frenare è un vincolo con moltiplicatore diverso da zero.
:::

::: domanda Numero di equazioni del sistema
Si cerca il minimo di una funzione di $5$ variabili con $2$ vincoli di uguaglianza. Il sistema di Lagrange ha:
( ) $5$ equazioni in $5$ incognite. | Mancano i moltiplicatori e i vincoli.
(x) $7$ equazioni in $7$ incognite. | Cinque dal gradiente, due dai vincoli; cinque variabili e due moltiplicatori.
( ) $3$ equazioni in $3$ incognite. | Accadrebbe ricavando due variabili dai vincoli, quando è possibile.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- In un estremo vincolato i gradienti di $f$ e $g$ sono paralleli: $\nabla f=\lambda\nabla g$.
- Il sistema comprende il vincolo; poi si confrontano i valori.
- $\lambda$ è quanto migliora il risultato allentando il vincolo di un'unità.
- Un vincolo di disuguaglianza è attivo, oppure ha prezzo zero.
:::

**Prima di questa lezione**: [Condizioni sufficienti e convessità](unit:ottimizzazione-libera-e-vincolata-2).

**Dopo questa lezione**: [Discesa del gradiente e condizionamento](unit:ottimizzazione-libera-e-vincolata-4).

**Per approfondire**: S. Boyd e L. Vandenberghe, *Convex Optimization*, il capitolo 5; E. T. Jaynes, *Information Theory and Statistical Mechanics*, 1957.
