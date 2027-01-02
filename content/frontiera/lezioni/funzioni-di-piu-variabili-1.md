---
unit: funzioni-di-piu-variabili-1
titolo: Derivate parziali e gradiente
sottotitolo: Una grandezza che dipende da due altre, le sue curve di livello, la salita più ripida
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Pendenza massima da misure locali
Siete su un pendio e la nebbia nasconde tutto oltre un metro. Volete salire in vetta. Con un passo di prova verso est sentite che il terreno sale di $30$ centimetri per metro, con uno verso nord che sale di $40$. In quale direzione conviene andare, e quanto è ripida? Due sole prove bastano per rispondere?
:::

La quota di un terreno dipende da due numeri, quanto si va a est e quanto a nord. Allo stesso modo la temperatura di una piastra dipende dal punto, il costo di un prodotto dalle ore e dai materiali, l'errore di una rete neurale da milioni di pesi. Una funzione di due variabili si può ancora disegnare, e ciò che impariamo guardandola vale quando le variabili sono un milione. In questa lezione la leggiamo come una carta topografica.

## L'idea in parole {#idea}

::: idea Una freccia che riassume tutte le pendenze
In un punto di una superficie liscia la pendenza è diversa in ogni direzione. Eppure bastano due numeri, la pendenza verso est e quella verso nord, per ricavarle tutte. Messi insieme formano una freccia, il **gradiente**: indica la salita più ripida, ed è lunga quanto quella pendenza.
:::

Il motivo è che da molto vicino una superficie liscia sembra piana, come il pavimento di casa sembra piatto anche se la Terra è curva. Su un piano inclinato la pendenza in una direzione qualunque è un miscuglio delle due pendenze di base. Per il problema iniziale: $0{,}3$ verso est e $0{,}4$ verso nord danno una freccia lunga $\sqrt{0{,}09+0{,}16}=0{,}5$, inclinata di $53°$ rispetto all'est. Andando in quella direzione si sale di mezzo metro per metro.

Su una carta topografica le **curve di livello** uniscono i punti alla stessa quota. Camminando lungo una di esse si resta in piano. La salita più ripida è perpendicolare: è il modo più breve di raggiungere la curva successiva. Dove le curve sono fitte il gradiente è lungo.

L'analogia della montagna ha due limiti.

- Il gradiente è un'indicazione locale. Seguendolo si arriva a una cima, che può essere una collinetta lontana dalla vetta.
- Una freccia di salita vive sulla carta, nel piano delle variabili. Il gradiente dice dove andare con est e nord; la quota è il risultato.

## L'esperimento guidato {#esperimento}

::: previsione Direzione di derivata nulla
In un punto il gradiente è $(3,4)$. In quale di queste direzioni la quota, sul momento, resta ferma?
( ) $(3,4)$
( ) $(1,0)$
(x) $(4,-3)$
( ) in nessuna, perché il gradiente è diverso da zero
>>> esito
La pendenza lungo $(4,-3)$ è proporzionale a $3\cdot4+4\cdot(-3)=0$. È la direzione perpendicolare al gradiente, cioè quella della curva di livello. Ce ne sono sempre due, opposte, a meno che il gradiente sia nullo.
:::

::: laboratorio livelli
{"vista":"gradiente","f":"x^2/2+y^2","x":[-3,3],"x0":1.5,"y0":1,"angolo":0,"scelte":[{"nome":"conca","f":"x^2/2+y^2","x":[-3,3],"x0":1.5,"y0":1,"angolo":0},{"nome":"sella","f":"x^2-y^2","x":[-3,3],"x0":1.5,"y0":1,"angolo":0},{"nome":"due cime","f":"2*exp(-(x-1)^2-y^2)+3*exp(-(x+1)^2-y^2)","x":[-3,3],"x0":0.3,"y0":0.8,"angolo":0},{"nome":"piano inclinato","f":"x+2*y","x":[-3,3],"x0":0,"y0":0,"angolo":0}]}
---
La freccia blu è il gradiente, quella arancione la direzione che scegli; sotto c'è il profilo del terreno in quella direzione. Ruota la direzione finché la pendenza è massima: dove punta? E quando è zero? Poi tocca altri punti della mappa e cerca quelli in cui la freccia blu sparisce.
:::

La pendenza massima si ha quando le due frecce coincidono, e vale quanto la lunghezza del gradiente; a $90°$ è zero, a $180°$ è la discesa più ripida. La freccia sparisce nel fondo della conca, al centro della sella e su ciascuna delle due cime. Sul piano inclinato è uguale ovunque.

## Il formalismo {#formalismo}

::: definizione Derivate parziali e gradiente
La **derivata parziale** di $f$ rispetto a $x$ è la derivata ordinaria tenendo ferma $y$:

$$\frac{\partial f}{\partial x}(x,y)=\lim_{h\to0}\frac{f(x+h,y)-f(x,y)}h.$$

Si scrive anche $f_x$; in modo analogo si definisce $f_y$. Il **gradiente** è il vettore $\nabla f=(f_x,f_y)$.
:::

Il calcolo non chiede regole nuove. Per $f=x^2y+3y$, derivando in $x$ la $y$ è una costante: $f_x=2xy$. Derivando in $y$ è la $x$ a stare ferma: $f_y=x^2+3$.

::: legge Derivata direzionale
Per $f$ liscia e $\mathbf u$ di lunghezza $1$, la pendenza nella direzione $\mathbf u$ è $D_{\mathbf u}f=\nabla f\cdot\mathbf u=|\nabla f|\cos\theta$, dove $\theta$ è l'angolo fra $\mathbf u$ e il gradiente.
:::

::: lettura Una carta e la sua salita
{"w":412,"h":256,"items":[{"t":"poly","pts":[[172.9,142.7],[174.6,144.5],[179.5,148.3],[182.3,150.0],[186.2,151.8],[192.8,154.0],[199.4,155.3],[201.8,155.5],[206.0,155.7],[210.2,155.5],[212.6,155.3],[219.2,154.0],[225.8,151.8],[229.7,150.0],[232.5,148.3],[237.4,144.5],[239.1,142.7],[241.9,139.0],[244.3,133.5],[245.2,128.0],[244.3,122.5],[241.9,117.0],[239.1,113.3],[237.4,111.5],[232.5,107.7],[229.7,106.0],[225.8,104.2],[219.2,102.0],[212.6,100.7],[210.2,100.5],[206.0,100.3],[201.8,100.5],[199.4,100.7],[192.8,102.0],[186.2,104.2],[182.3,106.0],[179.5,107.7],[174.6,111.5],[172.9,113.3],[170.1,117.0],[167.7,122.5],[166.8,128.0],[167.7,133.5],[170.1,139.0],[172.9,142.7]],"c":"muted","w":1.7,"parte":"l"},{"t":"poly","pts":[[133.3,134.4],[134.3,139.0],[136.5,144.5],[139.6,150.0],[139.9,150.4],[143.9,155.5],[146.5,158.2],[149.5,161.0],[153.1,163.8],[156.9,166.5],[159.7,168.2],[166.3,171.6],[167.1,172.0],[172.9,174.2],[179.5,176.3],[184.1,177.5],[186.2,177.9],[192.8,179.0],[199.4,179.6],[206.0,179.8],[212.6,179.6],[219.2,179.0],[225.8,177.9],[227.9,177.5],[232.5,176.3],[239.1,174.2],[244.9,172.0],[245.7,171.6],[252.3,168.2],[255.1,166.5],[258.9,163.8],[262.5,161.0],[265.5,158.2],[268.1,155.5],[272.1,150.4],[272.4,150.0],[275.5,144.5],[277.7,139.0],[278.7,134.4],[278.9,133.5],[279.3,128.0],[278.9,122.5],[278.7,121.6],[277.7,117.0],[275.5,111.5],[272.4,106.0],[272.1,105.6],[268.1,100.5],[265.5,97.8],[262.5,95.0],[258.9,92.2],[255.1,89.5],[252.3,87.8],[245.7,84.4],[244.9,84.0],[239.1,81.8],[232.5,79.7],[227.9,78.5],[225.8,78.1],[219.2,77.0],[212.6,76.4],[206.0,76.2],[199.4,76.4],[192.8,77.0],[186.2,78.1],[184.1,78.5],[179.5,79.7],[172.9,81.8],[167.1,84.0],[166.3,84.4],[159.7,87.8],[156.9,89.5],[153.1,92.2],[149.5,95.0],[146.5,97.8],[143.9,100.5],[139.9,105.6],[139.6,106.0],[136.5,111.5],[134.3,117.0],[133.3,121.6],[133.1,122.5],[132.7,128.0],[133.1,133.5],[133.3,134.4]],"c":"muted","w":1.7,"parte":"l"},{"t":"poly","pts":[[67.1,146.5],[68.1,150.0],[70.1,155.5],[72.6,161.0],[73.7,163.2],[75.5,166.5],[79.0,172.0],[80.3,173.8],[83.2,177.5],[87.0,181.9],[87.9,183.0],[93.4,188.4],[93.6,188.6],[99.8,193.9],[100.2,194.3],[106.8,199.2],[107.1,199.4],[113.4,203.5],[115.8,204.9],[120.0,207.3],[126.0,210.4],[126.6,210.7],[133.3,213.7],[138.8,215.9],[139.9,216.3],[146.5,218.6],[153.1,220.7],[155.8,221.4],[159.7,222.4],[166.3,223.9],[172.9,225.2],[179.5,226.2],[185.6,226.9],[186.2,227.0],[192.8,227.5],[199.4,227.8],[206.0,227.9],[212.6,227.8],[219.2,227.5],[225.8,227.0],[226.4,226.9],[232.5,226.2],[239.1,225.2],[245.7,223.9],[252.3,222.4],[256.2,221.4],[258.9,220.7],[265.5,218.6],[272.1,216.3],[273.2,215.9],[278.7,213.7],[285.4,210.7],[286.0,210.4],[292.0,207.3],[296.2,204.9],[298.6,203.5],[304.9,199.4],[305.2,199.2],[311.8,194.3],[312.2,193.9],[318.4,188.6],[318.6,188.4],[324.1,183.0],[325.0,181.9],[328.8,177.5],[331.7,173.8],[333.0,172.0],[336.5,166.5],[338.3,163.2],[339.4,161.0],[341.9,155.5],[343.9,150.0],[344.9,146.5],[345.4,144.5],[346.5,139.0],[347.1,133.5],[347.3,128.0],[347.1,122.5],[346.5,117.0],[345.4,111.5],[344.9,109.5],[343.9,106.0],[341.9,100.5],[339.4,95.0],[338.3,92.8],[336.5,89.5],[333.0,84.0],[331.7,82.2],[328.8,78.5],[325.0,74.1],[324.1,73.0],[318.6,67.6],[318.4,67.4],[312.2,62.1],[311.8,61.7],[305.2,56.8],[304.9,56.6],[298.6,52.5],[296.2,51.1],[292.0,48.7],[286.0,45.6],[285.4,45.3],[278.7,42.3],[273.2,40.1],[272.1,39.7],[265.5,37.4],[258.9,35.3],[256.2,34.6],[252.3,33.6],[245.7,32.1],[239.1,30.8],[232.5,29.8],[226.4,29.1],[225.8,29.0],[219.2,28.5],[212.6,28.2],[206.0,28.1],[199.4,28.2],[192.8,28.5],[186.2,29.0],[185.6,29.1],[179.5,29.8],[172.9,30.8],[166.3,32.1],[159.7,33.6],[155.8,34.6],[153.1,35.3],[146.5,37.4],[139.9,39.7],[138.8,40.1],[133.3,42.3],[126.6,45.3],[126.0,45.6],[120.0,48.7],[115.8,51.1],[113.4,52.5],[107.1,56.6],[106.8,56.8],[100.2,61.7],[99.8,62.1],[93.6,67.4],[93.4,67.6],[87.9,73.0],[87.0,74.1],[83.2,78.5],[80.3,82.2],[79.0,84.0],[75.5,89.5],[73.7,92.8],[72.6,95.0],[70.1,100.5],[68.1,106.0],[67.1,109.5],[66.6,111.5],[65.5,117.0],[64.9,122.5],[64.7,128.0],[64.9,133.5],[65.5,139.0],[66.6,144.5],[67.1,146.5]],"c":"muted","w":1.7,"parte":"l"},{"t":"poly","pts":[[40.7,158.5],[41.6,161.0],[44.0,166.5],[46.8,172.0],[47.3,172.8],[50.1,177.5],[53.8,183.0],[53.9,183.1],[58.0,188.4],[60.5,191.4],[62.8,193.9],[67.1,198.4],[68.2,199.4],[73.7,204.5],[74.2,204.9],[80.3,209.9],[81.0,210.4],[87.0,214.7],[88.8,215.9],[93.6,219.0],[97.6,221.4],[100.2,222.9],[106.8,226.4],[107.8,226.9],[113.4,229.6],[119.9,232.4],[120.0,232.5],[126.6,235.0],[133.3,237.4],[135.0,237.9],[139.9,239.4],[146.5,241.3],[153.1,242.9],[155.3,243.4],[159.7,244.3],[166.3,245.5],[172.9,246.5],[179.5,247.4],[186.2,248.0],[192.8,248.5],[199.4,248.8],[206.0,248.9],[212.6,248.8],[219.2,248.5],[225.8,248.0],[232.5,247.4],[239.1,246.5],[245.7,245.5],[252.3,244.3],[256.7,243.4],[258.9,242.9],[265.5,241.3],[272.1,239.4],[277.0,237.9],[278.7,237.4],[285.4,235.0],[292.0,232.5],[292.1,232.4],[298.6,229.6],[304.2,226.9],[305.2,226.4],[311.8,222.9],[314.4,221.4],[318.4,219.0],[323.2,215.9],[325.0,214.7],[331.0,210.4],[331.7,209.9],[337.8,204.9],[338.3,204.5],[343.8,199.4],[344.9,198.4],[349.2,193.9],[351.5,191.4],[354.0,188.4],[358.1,183.1],[358.2,183.0],[361.9,177.5],[364.7,172.8],[365.2,172.0],[368.0,166.5],[370.4,161.0],[371.3,158.5],[372.4,155.5],[374.0,150.0],[375.3,144.5],[376.2,139.0],[376.7,133.5],[376.9,128.0],[376.7,122.5],[376.2,117.0],[375.3,111.5],[374.0,106.0],[372.4,100.5],[371.3,97.5],[370.4,95.0],[368.0,89.5],[365.2,84.0],[364.7,83.2],[361.9,78.5],[358.2,73.0],[358.1,72.9],[354.0,67.6],[351.5,64.6],[349.2,62.1],[344.9,57.6],[343.8,56.6],[338.3,51.5],[337.8,51.1],[331.7,46.1],[331.0,45.6],[325.0,41.3],[323.2,40.1],[318.4,37.0],[314.4,34.6],[311.8,33.1],[305.2,29.6],[304.2,29.1],[298.6,26.4],[292.1,23.6],[292.0,23.5],[285.4,21.0],[278.7,18.6],[277.0,18.1],[272.1,16.6],[265.5,14.7],[258.9,13.1],[256.7,12.6],[252.3,11.7],[245.7,10.5],[239.1,9.5],[232.5,8.6],[225.8,8.0],[219.2,7.5],[212.6,7.2],[206.0,7.1],[199.4,7.2],[192.8,7.5],[186.2,8.0],[179.5,8.6],[172.9,9.5],[166.3,10.5],[159.7,11.7],[155.3,12.6],[153.1,13.1],[146.5,14.7],[139.9,16.6],[135.0,18.1],[133.3,18.6],[126.6,21.0],[120.0,23.5],[119.9,23.6],[113.4,26.4],[107.8,29.1],[106.8,29.6],[100.2,33.1],[97.6,34.6],[93.6,37.0],[88.8,40.1],[87.0,41.3],[81.0,45.6],[80.3,46.1],[74.2,51.1],[73.7,51.5],[68.2,56.6],[67.1,57.6],[62.8,62.1],[60.5,64.6],[58.0,67.6],[53.9,72.9],[53.8,73.0],[50.1,78.5],[47.3,83.2],[46.8,84.0],[44.0,89.5],[41.6,95.0],[40.7,97.5],[39.6,100.5],[38.0,106.0],[36.7,111.5],[35.8,117.0],[35.3,122.5],[35.1,128.0],[35.3,133.5],[35.8,139.0],[36.7,144.5],[38.0,150.0],[39.6,155.5],[40.7,158.5]],"c":"muted","w":1.7,"parte":"l"},{"t":"poly","pts":[[93.6,140.7],[94.5,144.5],[96.5,150.0],[99.0,155.5],[100.2,157.7],[102.1,161.0],[106.0,166.5],[106.8,167.5],[110.6,172.0],[113.4,174.8],[116.2,177.5],[120.0,180.8],[122.8,183.0],[126.6,185.7],[130.8,188.4],[133.3,189.9],[139.9,193.6],[140.6,193.9],[146.5,196.6],[153.1,199.3],[153.4,199.4],[159.7,201.5],[166.3,203.5],[172.4,204.9],[172.9,205.1],[179.5,206.3],[186.2,207.3],[192.8,207.9],[199.4,208.4],[206.0,208.5],[212.6,208.4],[219.2,207.9],[225.8,207.3],[232.5,206.3],[239.1,205.1],[239.6,204.9],[245.7,203.5],[252.3,201.5],[258.6,199.4],[258.9,199.3],[265.5,196.6],[271.4,193.9],[272.1,193.6],[278.7,189.9],[281.2,188.4],[285.4,185.7],[289.2,183.0],[292.0,180.8],[295.8,177.5],[298.6,174.8],[301.4,172.0],[305.2,167.5],[306.0,166.5],[309.9,161.0],[311.8,157.7],[313.0,155.5],[315.5,150.0],[317.5,144.5],[318.4,140.7],[318.8,139.0],[319.6,133.5],[319.9,128.0],[319.6,122.5],[318.8,117.0],[318.4,115.3],[317.5,111.5],[315.5,106.0],[313.0,100.5],[311.8,98.3],[309.9,95.0],[306.0,89.5],[305.2,88.5],[301.4,84.0],[298.6,81.2],[295.8,78.5],[292.0,75.2],[289.2,73.0],[285.4,70.3],[281.2,67.6],[278.7,66.1],[272.1,62.4],[271.4,62.1],[265.5,59.4],[258.9,56.7],[258.6,56.6],[252.3,54.5],[245.7,52.5],[239.6,51.1],[239.1,50.9],[232.5,49.7],[225.8,48.7],[219.2,48.1],[212.6,47.6],[206.0,47.5],[199.4,47.6],[192.8,48.1],[186.2,48.7],[179.5,49.7],[172.9,50.9],[172.4,51.1],[166.3,52.5],[159.7,54.5],[153.4,56.6],[153.1,56.7],[146.5,59.4],[140.6,62.1],[139.9,62.4],[133.3,66.1],[130.8,67.6],[126.6,70.3],[122.8,73.0],[120.0,75.2],[116.2,78.5],[113.4,81.2],[110.6,84.0],[106.8,88.5],[106.0,89.5],[102.1,95.0],[100.2,98.3],[99.0,100.5],[96.5,106.0],[94.5,111.5],[93.6,115.3],[93.2,117.0],[92.4,122.5],[92.1,128.0],[92.4,133.5],[93.2,139.0],[93.6,140.7]],"c":"force3","w":3,"parte":"l"},{"t":"line","p":[347.2,129.7,250.8,33.3],"c":"muted","w":1.5,"dash":true},{"t":"arrow","p":[299.0,81.5,345.0,35.5],"c":"force","w":3.6,"parte":"g"},{"t":"arrow","p":[299.0,81.5,359.8,93.9],"c":"force2","w":3.2,"parte":"u"},{"t":"circle","p":[299.0,81.5,6],"c":"accent"},{"t":"text","p":[359.0,31.5],"s":"∇f","size":19,"c":"force","parte":"g"},{"t":"text","p":[373.8,101.9],"s":"u","size":19,"c":"force2","v":true,"parte":"u"},{"t":"text","p":[206,133],"s":"fondo","size":14,"c":"muted"},{"t":"text","p":[206,42.1],"s":"f = c","size":15,"c":"force3","parte":"l"}]}
---
$$D_{\mathbf u}f=\parte{g}{\nabla f}\cdot\parte{u}{\mathbf u}\qquad\parte{l}{f(x,y)=c}$$

[l] $f(x,y)=c$ : le curve di livello: lungo ciascuna la quota è ferma
[g] $\nabla f$ : perpendicolare alla curva, verso le quote più alte
[u] $\mathbf u$ : una direzione qualunque: conta quanto somiglia al gradiente
:::

Dalla formula si legge tutto ciò che il laboratorio ha mostrato.

| Direzione | $\cos\theta$ | Pendenza |
|---|---|---|
| quella del gradiente | $1$ | $\lvert\nabla f\rvert$, la massima |
| perpendicolare | $0$ | $0$: si segue la curva di livello |
| opposta | $-1$ | $-\lvert\nabla f\rvert$, la discesa più ripida |

Con $n$ variabili nulla cambia: il gradiente ha $n$ componenti, le curve di livello diventano superfici di livello, il prodotto scalare resta. Le isobare di una carta del tempo sono curve di livello della pressione; le superfici di uguale temperatura attorno a un termosifone sono livelli di una funzione di tre variabili.

Le unità di misura restano una guida sicura. Se $f$ è una temperatura in gradi e $x$, $y$ sono metri, $\nabla f$ è in gradi al metro. Se le due variabili hanno unità diverse, per esempio ore e chilogrammi, le componenti sono confrontabili solo dopo avere scelto una scala.

::: approfondimento Origine delle curve di livello
Per secoli le montagne sulle carte furono mucchietti in prospettiva. Nel 1774 l'astronomo Nevil Maskelyne andò in Scozia, sul monte Schiehallion, per misurare quanto la massa di una montagna devia un filo a piombo e ricavarne la densità della Terra. Servivano il volume e la forma del monte, e il matematico Charles Hutton si trovò davanti migliaia di misure di quota sparse sulla carta. Ebbe l'idea di unire con una linea i punti alla stessa altezza, e la forma apparve. Curve simili erano state usate per i fondali dei fiumi e per la declinazione della bussola, e da allora diventarono il linguaggio delle carte. La densità media risultò circa quattro volte e mezzo quella dell'acqua; il valore corretto è cinque e mezzo.
:::

## Le dimostrazioni {#dimostrazione}

**La pendenza in una direzione qualunque.** Sia $f$ ben approssimata vicino a $(x,y)$ da un piano, cioè $f(x+h,y+k)=f(x,y)+f_xh+f_yk+$ un resto trascurabile rispetto alla distanza. Muovendosi di $t$ lungo $\mathbf u=(u_1,u_2)$ si ha $h=tu_1$, $k=tu_2$, e

$$\frac{f(x+tu_1,y+tu_2)-f(x,y)}t\longrightarrow f_xu_1+f_yu_2=\nabla f\cdot\mathbf u.$$

Il prodotto scalare fra un vettore fisso e uno di lunghezza $1$ è massimo quando sono paralleli, e allora vale $|\nabla f|$. $\square$

**Il gradiente è perpendicolare ai livelli.** Si cammini lungo una curva di livello $\mathbf r(t)$: la quota $f(\mathbf r(t))$ è costante, quindi ha derivata zero. Quella derivata è $\nabla f\cdot\mathbf r'(t)$, il prodotto con la direzione di marcia. Un prodotto scalare nullo significa perpendicolarità. $\square$

## Esempi svolti {#esempi}

::: esempio Gradiente di una quota
La quota in metri è $q(x,y)=1000-0{,}01x^2-0{,}02y^2$, con $x$ verso est e $y$ verso nord. Siete in $(60,40)$. Dove scende l'acqua, e quanto è ripido?

**Le derivate.** $q_x=-0{,}02x=-1{,}2$, $q_y=-0{,}04y=-1{,}6$.

**Le direzioni.** Il gradiente $(-1{,}2,-1{,}6)$ punta verso sud-ovest, alla cima. L'acqua va all'opposto, verso $(1{,}2,1{,}6)$: più a nord che a est.

**La pendenza.** $|\nabla q|=2$: due metri di dislivello per ogni metro in pianta, un angolo di $63°$. Camminando verso nord-est la pendenza è $-\tfrac{1{,}2+1{,}6}{\sqrt2}=-1{,}98$, quasi la stessa.
:::

::: esempio Produttività marginali
La produzione di un laboratorio è $P=10\,L^{0{,}6}K^{0{,}4}$, con $L$ ore di lavoro e $K$ ore di macchina. Oggi $L=100$ e $K=50$. Conviene aggiungere un'ora di lavoro o una di macchina?

**Il valore.** $P=10\cdot15{,}85\cdot4{,}78=758$.

**Le parziali.** $P_L=0{,}6\tfrac PL=4{,}5$; $P_K=0{,}4\tfrac PK=6{,}1$.

**La lettura.** Un'ora di macchina rende di più, anche se l'esponente del lavoro è maggiore: conta il punto in cui ci si trova. Il confronto diventa una decisione quando si aggiungono i costi delle due ore.
:::

Il programma sale sulla collina dei due picchi seguendo il gradiente, stimato con due passi di prova.

```python Salire nella nebbia
from math import exp, hypot

def quota(x, y):
    return 2 * exp(-((x - 1) ** 2) - y * y) + 3 * exp(-((x + 1) ** 2) - y * y)

def gradiente(x, y, h=1e-5):
    return (
        (quota(x + h, y) - quota(x - h, y)) / (2 * h),
        (quota(x, y + h) - quota(x, y - h)) / (2 * h),
    )

for x, y in ((0.3, 0.8), (-0.3, 0.8), (2.0, -1.0)):
    inizio = f"({x}, {y})"
    passi = 0
    while hypot(*(g := gradiente(x, y))) > 1e-4:
        x, y, passi = x + 0.1 * g[0], y + 0.1 * g[1], passi + 1
    print(f"da {inizio:12} a ({x:+.2f}, {y:+.2f}), "
          f"quota {quota(x, y):.3f}, {passi} passi")
>>> uscita
da (0.3, 0.8)   a (+0.93, +0.00), quota 2.063, 35 passi
da (-0.3, 0.8)  a (-0.97, +0.00), quota 3.039, 17 passi
da (2.0, -1.0)  a (+0.93, -0.00), quota 2.063, 34 passi
```

Due punti di partenza vicini finiscono su cime diverse, e soltanto una è la più alta. Il gradiente guarda sotto i piedi.

## Gli errori tipici {#errori}

::: errore Gradiente disegnato sulla superficie
$\nabla f$ ha due componenti e sta sulla carta, nel piano $(x,y)$. La freccia che sale lungo il pendio, nello spazio, ha tre componenti: $(f_x,f_y,|\nabla f|^2)$.
:::

::: errore Direzione non normalizzata
Per la pendenza lungo $(3,4)$ si divide per $5$. Con il vettore intero si ottiene un numero cinque volte più grande: è la variazione per un passo lungo $5$.
:::

::: errore Gradiente nullo scambiato per massimo
Il gradiente è zero anche in fondo a una valle e nel mezzo di una sella. Per distinguere si guarda la curvatura, e lo faremo nella stazione sull'ottimizzazione.
:::

## Esercizi {#esercizi}

::: esercizio Calcolo di derivate parziali [base]
Calcola $f_x$ e $f_y$ per $f=x^3y^2-2x$, $g=e^{xy}$, $h=\ln(x^2+y^2)$.
>>> soluzione
**La prima.** $f_x=3x^2y^2-2$, $f_y=2x^3y$.
---
**La seconda.** $g_x=y\,e^{xy}$, $g_y=x\,e^{xy}$.
---
**La terza.** $h_x=\tfrac{2x}{x^2+y^2}$, $h_y=\tfrac{2y}{x^2+y^2}$. Il gradiente punta lontano dall'origine.
:::

::: esercizio Calcolo di una derivata direzionale [base]
Per $f=x^2y$ nel punto $(2,1)$ trova la pendenza nella direzione $(3,4)$ e la pendenza massima.
>>> soluzione
**Il gradiente.** $(2xy,x^2)=(4,4)$.
---
**La direzione.** $\mathbf u=\left(\tfrac35,\tfrac45\right)$: $D_{\mathbf u}f=\tfrac{12+16}5=5{,}6$.
---
**La massima.** $|\nabla f|=4\sqrt2=5{,}66$, a $45°$. La direzione $(3,4)$ è a $8°$ da quella.
:::

::: esercizio Pendenza da una carta a curve di livello [medio]
Su una carta le curve di livello ogni $20$ metri distano fra loro $50$ metri in un punto e $200$ in un altro. Quanto vale $|\nabla q|$ nei due punti? Un sentiero attraversa le curve del primo punto a $30°$: con quale pendenza sale?
>>> soluzione
**I gradienti.** $\tfrac{20}{50}=0{,}4$ e $\tfrac{20}{200}=0{,}1$.
---
**Il sentiero.** Forma $30°$ con la curva, quindi $60°$ con il gradiente: $0{,}4\cos60°=0{,}2$.
---
**L'uso.** È il motivo dei tornanti: tagliando di sbieco la pendenza si sceglie.
:::

::: esercizio Gradiente da due derivate direzionali [medio]
In un punto la pendenza è $0{,}2$ nella direzione $(1,0)$ e $0{,}5$ nella direzione $\left(\tfrac{\sqrt2}2,\tfrac{\sqrt2}2\right)$. Trova il gradiente.
>>> soluzione
**La prima prova.** $f_x=0{,}2$.
---
**La seconda.** $\tfrac{\sqrt2}2(f_x+f_y)=0{,}5$ dà $f_x+f_y=0{,}707$, quindi $f_y=0{,}507$.
---
**La salita migliore.** $|\nabla f|=0{,}545$, a $68°$ dall'est. Bastano due direzioni qualunque, purché diverse e non opposte.
:::

::: esercizio Derivate parziali senza continuità [avanzato]
Sia $f(x,y)=\tfrac{xy}{x^2+y^2}$ con $f(0,0)=0$. Calcola $f_x(0,0)$ e $f_y(0,0)$, poi guarda $f$ lungo la retta $y=x$. Che cosa si conclude?
>>> soluzione
**Le parziali.** Sugli assi $f=0$, quindi entrambe sono zero.
---
**La diagonale.** Per $y=x\neq0$ si ha $f=\tfrac12$: avvicinandosi all'origine il valore resta $\tfrac12$ e nell'origine salta a $0$.
---
**La conclusione.** Le due parziali esistono, e la funzione in quel punto è perfino discontinua. Guardare soltanto lungo gli assi può nascondere un precipizio: la prossima lezione dice quando le parziali bastano.
:::

## Hai capito? {#domande}

::: domanda Densità delle curve di livello
Su una mappa di livello le curve sono fitte in $A$ e rade in $B$, con lo stesso intervallo fra le quote. Allora:
( ) La quota in $A$ è maggiore. | La densità delle curve parla di pendenza, e tace sulla quota.
(x) Il gradiente in $A$ è più lungo. | Lo stesso dislivello si fa in meno strada.
( ) In $A$ c'è una cima. | Vicino a una cima liscia le curve si diradano.
:::

::: domanda Direzione delle curve di livello
$\nabla f=(0,5)$ in un punto. Per restare alla stessa quota si parte:
( ) Verso nord. | È la direzione del gradiente: la salita più ripida.
( ) Verso sud. | È la discesa più ripida.
(x) Verso est oppure verso ovest. | Le due direzioni perpendicolari al gradiente.
:::

::: domanda Significato di una derivata parziale nulla
$f_x(2,3)=0$. Che cosa significa?
(x) Muovendosi da $(2,3)$ parallelamente all'asse $x$, sul momento $f$ resta ferma. | La parziale guarda una direzione sola.
( ) $f$ è costante vicino a $(2,3)$. | Potrebbe variare molto muovendosi in $y$.
( ) $(2,3)$ è un massimo o un minimo. | Servirebbe anche $f_y=0$, e nemmeno quello basterebbe.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una derivata parziale è una derivata ordinaria con le altre variabili ferme.
- Il gradiente indica la salita più ripida, è lungo quanto la sua pendenza e perpendicolare alle curve di livello.
- La pendenza in ogni direzione è $\nabla f\cdot\mathbf u$, con $\mathbf u$ di lunghezza $1$.
- È un'informazione locale: da sola non trova la cima più alta.
:::

**Prima di questa lezione**: [Derivata in un punto](unit:derivate-e-studio-di-funzione-1). Per il prodotto scalare: [Proiezione ortogonale](unit:ortogonalita-e-minimi-quadrati-1).

**Dopo questa lezione**: [Differenziabilità e piano tangente](unit:funzioni-di-piu-variabili-2).

**Per approfondire**: H. M. Schey, *Div, Grad, Curl, and All That*, il capitolo IV; E. Danson, *Weighing the World*.
