---
unit: gradiente-e-retropropagazione-3
titolo: Algoritmi di addestramento
sottotitolo: Pochi esempi alla volta, un po' di memoria, un passo su misura per ogni peso
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Costo del gradiente su tutti i dati
Hai un milione di fotografie. Il gradiente dell'errore è una media su tutte: per calcolarlo la rete deve guardarle una per una, e ci mette un'ora. Poi fai **un** passo di discesa. Ne servono decine di migliaia. Che cosa cambieresti?
:::

C'è un secondo guaio. L'errore di una rete, come funzione dei pesi, somiglia spesso a una valle lunga e stretta: ripidissima di lato, quasi piana lungo il fondo. Un passo adatto alle pareti è minuscolo per il fondo.

## L'idea in parole {#idea}

::: idea Un sondaggio e una palla pesante
Per sapere come vota un paese basta intervistare mille persone. La risposta è imprecisa e arriva subito. Allo stesso modo si stima il gradiente su cento foto scelte a caso: diecimila passi imprecisi, al prezzo di uno esatto, portano molto più lontano.

Per la valle stretta serve una palla pesante. Una palla leggera rimbalza da una parete all'altra. Una pesante conserva la velocità: gli urti laterali si annullano fra loro, la spinta lungo il fondo si accumula.
:::

L'analogia ha due limiti.

- Un sondaggio si fa una volta. Qui a ogni passo si estrae un gruppo nuovo, e gli errori di stima si compensano lungo il cammino.
- La palla obbedisce alla fisica. L'inerzia di un addestramento si regola a piacere, e troppa memoria fa oltrepassare il fondo molte volte.

## L'esperimento guidato {#esperimento}

::: previsione Effetto dell'inerzia in una valle stretta
In una valle $64$ volte più ripida di lato che lungo il fondo, con passo $0{,}02$, servono $223$ passi semplici perché l'altezza scenda sotto un millesimo e ci resti. Con lo stesso passo e un'inerzia che conserva l'$80\%$ della velocità, quanti ne servono?
( ) Circa $180$: si risparmia un quinto.
(x) Meno di $50$.
( ) Di più: la palla oltrepassa il fondo e deve tornare.
( ) Lo stesso numero, perché il passo è uguale.
>>> esito
Ne bastano $45$. Lungo il fondo le spinte vanno tutte nello stesso verso e si sommano: con memoria $\beta$ la velocità arriva a $\tfrac1{1-\beta}$ volte quella semplice, qui cinque volte. Sulle pareti le spinte cambiano segno e si compensano.
:::

::: laboratorio neuroni
{"vista":"discesa","scelte":[{"nome":"passo semplice","moto":"semplice","passo":0.02},{"nome":"inerzia","moto":"inerzia","passo":0.02,"memoria":0.8},{"nome":"Adam","moto":"adam","passo":0.1}]}
---
Con il passo semplice cerca il valore oltre il quale tutto esplode. Poi aggiungi il disturbo, che imita la stima su pochi esempi, e guarda quale metodo si calma prima.
:::

Il passo semplice esplode oltre $\tfrac{2}{64}\approx 0{,}031$: a decidere è la direzione più ripida, anche se lì c'è poco da guadagnare.

## Il formalismo {#formalismo}

**Il gradiente su un lotto.** La perdita è una media su $n$ esempi. A ogni passo si estrae un **lotto** di $m$ esempi e si usa la media dei loro gradienti:

$$g=\frac1m\sum_{i\in\text{lotto}}\nabla\ell_i(w),\qquad w\leftarrow w-\eta\,g.$$

In media $g$ è il gradiente vero, con un errore che si riduce come $\tfrac1{\sqrt m}$. Un **giro** è una passata completa sui dati, cioè $\tfrac nm$ passi. Il numero $\eta$ è il **passo**.

::: lettura L'inerzia
{"w":424,"h":244,"items":[{"t":"poly","pts":[[314.0,64.0],[313.7,63.3],[312.9,62.5],[311.5,61.8],[309.5,61.2],[307.0,60.5],[304.1,59.9],[300.6,59.3],[296.8,58.8],[292.6,58.3],[288.0,57.9],[283.2,57.6],[278.1,57.3],[272.8,57.2],[267.4,57.0],[262.0,57.0],[256.6,57.0],[251.2,57.2],[245.9,57.3],[240.8,57.6],[236.0,57.9],[231.4,58.3],[227.2,58.8],[223.4,59.3],[219.9,59.9],[217.0,60.5],[214.5,61.2],[212.5,61.8],[211.1,62.5],[210.3,63.3],[210.0,64.0],[210.3,64.7],[211.1,65.5],[212.5,66.2],[214.5,66.8],[217.0,67.5],[219.9,68.1],[223.4,68.7],[227.2,69.2],[231.4,69.7],[236.0,70.1],[240.8,70.4],[245.9,70.7],[251.2,70.8],[256.6,71.0],[262.0,71.0],[267.4,71.0],[272.8,70.8],[278.1,70.7],[283.2,70.4],[288.0,70.1],[292.6,69.7],[296.8,69.2],[300.6,68.7],[304.1,68.1],[307.0,67.5],[309.5,66.8],[311.5,66.2],[312.9,65.5],[313.7,64.7],[314.0,64.0]],"c":"muted","w":1.1},{"t":"poly","pts":[[366.0,64.0],[365.4,62.5],[363.7,61.1],[360.9,59.7],[357.0,58.3],[352.1,57.0],[346.1,55.8],[339.3,54.6],[331.6,53.6],[323.1,52.7],[314.0,51.9],[304.3,51.2],[294.1,50.7],[283.6,50.3],[272.9,50.1],[262.0,50.0],[251.1,50.1],[240.4,50.3],[229.9,50.7],[219.7,51.2],[210.0,51.9],[200.9,52.7],[192.4,53.6],[184.7,54.6],[177.9,55.8],[171.9,57.0],[167.0,58.3],[163.1,59.7],[160.3,61.1],[158.6,62.5],[158.0,64.0],[158.6,65.5],[160.3,66.9],[163.1,68.3],[167.0,69.7],[171.9,71.0],[177.9,72.2],[184.7,73.4],[192.4,74.4],[200.9,75.3],[210.0,76.1],[219.7,76.8],[229.9,77.3],[240.4,77.7],[251.1,77.9],[262.0,78.0],[272.9,77.9],[283.6,77.7],[294.1,77.3],[304.3,76.8],[314.0,76.1],[323.1,75.3],[331.6,74.4],[339.3,73.4],[346.1,72.2],[352.1,71.0],[357.0,69.7],[360.9,68.3],[363.7,66.9],[365.4,65.5],[366.0,64.0]],"c":"muted","w":1.1},{"t":"poly","pts":[[97.6,64.0],[104.0,57.9],[110.4,55.4],[116.8,53.6],[123.2,52.1],[129.6,50.9],[136.0,49.8],[142.4,48.8],[148.8,47.9],[155.2,47.2],[161.6,46.5],[168.1,45.8],[174.5,45.3],[180.9,44.7],[187.3,44.3],[193.7,43.9],[200.1,43.5],[206.5,43.2],[212.9,42.9],[219.3,42.6],[225.7,42.4],[232.1,42.2],[238.6,42.1],[245.0,42.0],[251.4,41.9],[257.8,41.9],[264.2,41.9],[270.6,41.9],[277.0,42.0],[283.4,42.1],[289.8,42.2],[296.2,42.3],[302.6,42.6],[309.1,42.8],[315.5,43.1],[321.9,43.4],[328.3,43.7],[334.7,44.1],[341.1,44.6],[347.5,45.1],[353.9,45.6],[360.3,46.3],[366.7,46.9],[373.1,47.7],[379.5,48.5],[386.0,49.5],[392.4,50.5],[398.8,51.7],[405.2,53.1],[411.6,54.8],[418.0,57.0]],"c":"muted","w":1.1},{"t":"poly","pts":[[97.6,64.0],[104.0,70.1],[110.4,72.6],[116.8,74.4],[123.2,75.9],[129.6,77.1],[136.0,78.2],[142.4,79.2],[148.8,80.1],[155.2,80.8],[161.6,81.5],[168.1,82.2],[174.5,82.7],[180.9,83.3],[187.3,83.7],[193.7,84.1],[200.1,84.5],[206.5,84.8],[212.9,85.1],[219.3,85.4],[225.7,85.6],[232.1,85.8],[238.6,85.9],[245.0,86.0],[251.4,86.1],[257.8,86.1],[264.2,86.1],[270.6,86.1],[277.0,86.0],[283.4,85.9],[289.8,85.8],[296.2,85.7],[302.6,85.4],[309.1,85.2],[315.5,84.9],[321.9,84.6],[328.3,84.3],[334.7,83.9],[341.1,83.4],[347.5,82.9],[353.9,82.4],[360.3,81.7],[366.7,81.1],[373.1,80.3],[379.5,79.5],[386.0,78.5],[392.4,77.5],[398.8,76.3],[405.2,74.9],[411.6,73.2],[418.0,71.0]],"c":"muted","w":1.1},{"t":"poly","pts":[[29.4,64.0],[37.2,56.0],[45.0,52.7],[52.8,50.3],[60.5,48.4],[68.3,46.7],[76.1,45.2],[83.8,43.9],[91.6,42.7],[99.4,41.6],[107.2,40.6],[114.9,39.8],[122.7,38.9],[130.5,38.2],[138.2,37.5],[146.0,36.9],[153.8,36.3],[161.6,35.8],[169.3,35.3],[177.1,34.9],[184.9,34.5],[192.6,34.1],[200.4,33.8],[208.2,33.5],[216.0,33.3],[223.7,33.1],[231.5,33.0],[239.3,32.8],[247.0,32.8],[254.8,32.7],[262.6,32.7],[270.4,32.7],[278.1,32.8],[285.9,32.9],[293.7,33.0],[301.4,33.1],[309.2,33.3],[317.0,33.6],[324.7,33.9],[332.5,34.2],[340.3,34.5],[348.1,34.9],[355.8,35.4],[363.6,35.8],[371.4,36.4],[379.1,37.0],[386.9,37.6],[394.7,38.3],[402.5,39.1],[410.2,39.9],[418.0,40.8]],"c":"muted","w":1.1},{"t":"poly","pts":[[29.4,64.0],[37.2,72.0],[45.0,75.3],[52.8,77.7],[60.5,79.6],[68.3,81.3],[76.1,82.8],[83.8,84.1],[91.6,85.3],[99.4,86.4],[107.2,87.4],[114.9,88.2],[122.7,89.1],[130.5,89.8],[138.2,90.5],[146.0,91.1],[153.8,91.7],[161.6,92.2],[169.3,92.7],[177.1,93.1],[184.9,93.5],[192.6,93.9],[200.4,94.2],[208.2,94.5],[216.0,94.7],[223.7,94.9],[231.5,95.0],[239.3,95.2],[247.0,95.2],[254.8,95.3],[262.6,95.3],[270.4,95.3],[278.1,95.2],[285.9,95.1],[293.7,95.0],[301.4,94.9],[309.2,94.7],[317.0,94.4],[324.7,94.1],[332.5,93.8],[340.3,93.5],[348.1,93.1],[355.8,92.6],[363.6,92.2],[371.4,91.6],[379.1,91.0],[386.9,90.4],[394.7,89.7],[402.5,88.9],[410.2,88.1],[418.0,87.2]],"c":"muted","w":1.1},{"t":"poly","pts":[[17.6,37.9],[25.6,36.6],[33.6,35.4],[41.6,34.3],[49.6,33.2],[57.6,32.3],[65.6,31.4],[73.7,30.5],[81.7,29.7],[89.7,29.0],[97.7,28.3],[105.7,27.7],[113.7,27.0],[121.7,26.5],[129.7,26.0],[137.7,25.5],[145.7,25.0],[153.7,24.6],[161.7,24.2],[169.8,23.9],[177.8,23.6],[185.8,23.3],[193.8,23.0],[201.8,22.8],[209.8,22.6],[217.8,22.4],[225.8,22.3],[233.8,22.2],[241.8,22.1],[249.8,22.0],[257.8,22.0],[265.8,22.0],[273.9,22.0],[281.9,22.1],[289.9,22.2],[297.9,22.3],[305.9,22.4],[313.9,22.6],[321.9,22.8],[329.9,23.0],[337.9,23.3],[345.9,23.5],[353.9,23.9],[361.9,24.2],[370.0,24.6],[378.0,25.0],[386.0,25.5],[394.0,25.9],[402.0,26.5],[410.0,27.0],[418.0,27.6]],"c":"muted","w":1.1},{"t":"poly","pts":[[17.6,90.1],[25.6,91.4],[33.6,92.6],[41.6,93.7],[49.6,94.8],[57.6,95.7],[65.6,96.6],[73.7,97.5],[81.7,98.3],[89.7,99.0],[97.7,99.7],[105.7,100.3],[113.7,101.0],[121.7,101.5],[129.7,102.0],[137.7,102.5],[145.7,103.0],[153.7,103.4],[161.7,103.8],[169.8,104.1],[177.8,104.4],[185.8,104.7],[193.8,105.0],[201.8,105.2],[209.8,105.4],[217.8,105.6],[225.8,105.7],[233.8,105.8],[241.8,105.9],[249.8,106.0],[257.8,106.0],[265.8,106.0],[273.9,106.0],[281.9,105.9],[289.9,105.8],[297.9,105.7],[305.9,105.6],[313.9,105.4],[321.9,105.2],[329.9,105.0],[337.9,104.7],[345.9,104.5],[353.9,104.1],[361.9,103.8],[370.0,103.4],[378.0,103.0],[386.0,102.5],[394.0,102.1],[402.0,101.5],[410.0,101.0],[418.0,100.4]],"c":"muted","w":1.1},{"t":"poly","pts":[[54,30.4],[60.1,93.8],[66.1,37.5],[71.9,87.5],[77.5,43.1],[82.9,82.6],[88.2,47.5],[93.3,78.6],[98.3,51.0],[103.1,75.5],[107.8,53.8],[112.4,73.1],[116.8,55.9],[121.1,71.2],[125.2,57.6],[129.3,69.7],[133.2,59.0],[137.0,68.5],[140.7,60.0],[144.2,67.5],[147.7,60.9],[151.1,66.8],[154.4,61.5],[157.5,66.2],[160.6,62.1],[163.6,65.7],[166.5,62.5],[169.3,65.4],[172.1,62.8],[174.7,65.1],[177.3,63.0]],"c":"force2","w":2.2,"parte":"s"},{"t":"circle","p":[54,30.4,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[60.1,93.8,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[66.1,37.5,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[71.9,87.5,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[77.5,43.1,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[82.9,82.6,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[88.2,47.5,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[93.3,78.6,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[98.3,51.0,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[103.1,75.5,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[107.8,53.8,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[112.4,73.1,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[116.8,55.9,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[121.1,71.2,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[125.2,57.6,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[129.3,69.7,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[133.2,59.0,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[137.0,68.5,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[140.7,60.0,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[144.2,67.5,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[147.7,60.9,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[151.1,66.8,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[154.4,61.5,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[157.5,66.2,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[160.6,62.1,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[163.6,65.7,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[166.5,62.5,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[169.3,65.4,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[172.1,62.8,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[174.7,65.1,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[177.3,63.0,2.8],"c":"force2","parte":"s"},{"t":"circle","p":[262,64,5],"c":"accent"},{"t":"text","p":[410,18],"s":"passo semplice","size":15,"c":"force2","a":"end","parte":"s"},{"t":"poly","pts":[[314.0,182.0],[313.7,181.3],[312.9,180.5],[311.5,179.8],[309.5,179.2],[307.0,178.5],[304.1,177.9],[300.6,177.3],[296.8,176.8],[292.6,176.3],[288.0,175.9],[283.2,175.6],[278.1,175.3],[272.8,175.2],[267.4,175.0],[262.0,175.0],[256.6,175.0],[251.2,175.2],[245.9,175.3],[240.8,175.6],[236.0,175.9],[231.4,176.3],[227.2,176.8],[223.4,177.3],[219.9,177.9],[217.0,178.5],[214.5,179.2],[212.5,179.8],[211.1,180.5],[210.3,181.3],[210.0,182.0],[210.3,182.7],[211.1,183.5],[212.5,184.2],[214.5,184.8],[217.0,185.5],[219.9,186.1],[223.4,186.7],[227.2,187.2],[231.4,187.7],[236.0,188.1],[240.8,188.4],[245.9,188.7],[251.2,188.8],[256.6,189.0],[262.0,189.0],[267.4,189.0],[272.8,188.8],[278.1,188.7],[283.2,188.4],[288.0,188.1],[292.6,187.7],[296.8,187.2],[300.6,186.7],[304.1,186.1],[307.0,185.5],[309.5,184.8],[311.5,184.2],[312.9,183.5],[313.7,182.7],[314.0,182.0]],"c":"muted","w":1.1},{"t":"poly","pts":[[366.0,182.0],[365.4,180.5],[363.7,179.1],[360.9,177.7],[357.0,176.3],[352.1,175.0],[346.1,173.8],[339.3,172.6],[331.6,171.6],[323.1,170.7],[314.0,169.9],[304.3,169.2],[294.1,168.7],[283.6,168.3],[272.9,168.1],[262.0,168.0],[251.1,168.1],[240.4,168.3],[229.9,168.7],[219.7,169.2],[210.0,169.9],[200.9,170.7],[192.4,171.6],[184.7,172.6],[177.9,173.8],[171.9,175.0],[167.0,176.3],[163.1,177.7],[160.3,179.1],[158.6,180.5],[158.0,182.0],[158.6,183.5],[160.3,184.9],[163.1,186.3],[167.0,187.7],[171.9,189.0],[177.9,190.2],[184.7,191.4],[192.4,192.4],[200.9,193.3],[210.0,194.1],[219.7,194.8],[229.9,195.3],[240.4,195.7],[251.1,195.9],[262.0,196.0],[272.9,195.9],[283.6,195.7],[294.1,195.3],[304.3,194.8],[314.0,194.1],[323.1,193.3],[331.6,192.4],[339.3,191.4],[346.1,190.2],[352.1,189.0],[357.0,187.7],[360.9,186.3],[363.7,184.9],[365.4,183.5],[366.0,182.0]],"c":"muted","w":1.1},{"t":"poly","pts":[[97.6,182.0],[104.0,175.9],[110.4,173.4],[116.8,171.6],[123.2,170.1],[129.6,168.9],[136.0,167.8],[142.4,166.8],[148.8,165.9],[155.2,165.2],[161.6,164.5],[168.1,163.8],[174.5,163.3],[180.9,162.7],[187.3,162.3],[193.7,161.9],[200.1,161.5],[206.5,161.2],[212.9,160.9],[219.3,160.6],[225.7,160.4],[232.1,160.2],[238.6,160.1],[245.0,160.0],[251.4,159.9],[257.8,159.9],[264.2,159.9],[270.6,159.9],[277.0,160.0],[283.4,160.1],[289.8,160.2],[296.2,160.3],[302.6,160.6],[309.1,160.8],[315.5,161.1],[321.9,161.4],[328.3,161.7],[334.7,162.1],[341.1,162.6],[347.5,163.1],[353.9,163.6],[360.3,164.3],[366.7,164.9],[373.1,165.7],[379.5,166.5],[386.0,167.5],[392.4,168.5],[398.8,169.7],[405.2,171.1],[411.6,172.8],[418.0,175.0]],"c":"muted","w":1.1},{"t":"poly","pts":[[97.6,182.0],[104.0,188.1],[110.4,190.6],[116.8,192.4],[123.2,193.9],[129.6,195.1],[136.0,196.2],[142.4,197.2],[148.8,198.1],[155.2,198.8],[161.6,199.5],[168.1,200.2],[174.5,200.7],[180.9,201.3],[187.3,201.7],[193.7,202.1],[200.1,202.5],[206.5,202.8],[212.9,203.1],[219.3,203.4],[225.7,203.6],[232.1,203.8],[238.6,203.9],[245.0,204.0],[251.4,204.1],[257.8,204.1],[264.2,204.1],[270.6,204.1],[277.0,204.0],[283.4,203.9],[289.8,203.8],[296.2,203.7],[302.6,203.4],[309.1,203.2],[315.5,202.9],[321.9,202.6],[328.3,202.3],[334.7,201.9],[341.1,201.4],[347.5,200.9],[353.9,200.4],[360.3,199.7],[366.7,199.1],[373.1,198.3],[379.5,197.5],[386.0,196.5],[392.4,195.5],[398.8,194.3],[405.2,192.9],[411.6,191.2],[418.0,189.0]],"c":"muted","w":1.1},{"t":"poly","pts":[[29.4,182.0],[37.2,174.0],[45.0,170.7],[52.8,168.3],[60.5,166.4],[68.3,164.7],[76.1,163.2],[83.8,161.9],[91.6,160.7],[99.4,159.6],[107.2,158.6],[114.9,157.8],[122.7,156.9],[130.5,156.2],[138.2,155.5],[146.0,154.9],[153.8,154.3],[161.6,153.8],[169.3,153.3],[177.1,152.9],[184.9,152.5],[192.6,152.1],[200.4,151.8],[208.2,151.5],[216.0,151.3],[223.7,151.1],[231.5,151.0],[239.3,150.8],[247.0,150.8],[254.8,150.7],[262.6,150.7],[270.4,150.7],[278.1,150.8],[285.9,150.9],[293.7,151.0],[301.4,151.1],[309.2,151.3],[317.0,151.6],[324.7,151.9],[332.5,152.2],[340.3,152.5],[348.1,152.9],[355.8,153.4],[363.6,153.8],[371.4,154.4],[379.1,155.0],[386.9,155.6],[394.7,156.3],[402.5,157.1],[410.2,157.9],[418.0,158.8]],"c":"muted","w":1.1},{"t":"poly","pts":[[29.4,182.0],[37.2,190.0],[45.0,193.3],[52.8,195.7],[60.5,197.6],[68.3,199.3],[76.1,200.8],[83.8,202.1],[91.6,203.3],[99.4,204.4],[107.2,205.4],[114.9,206.2],[122.7,207.1],[130.5,207.8],[138.2,208.5],[146.0,209.1],[153.8,209.7],[161.6,210.2],[169.3,210.7],[177.1,211.1],[184.9,211.5],[192.6,211.9],[200.4,212.2],[208.2,212.5],[216.0,212.7],[223.7,212.9],[231.5,213.0],[239.3,213.2],[247.0,213.2],[254.8,213.3],[262.6,213.3],[270.4,213.3],[278.1,213.2],[285.9,213.1],[293.7,213.0],[301.4,212.9],[309.2,212.7],[317.0,212.4],[324.7,212.1],[332.5,211.8],[340.3,211.5],[348.1,211.1],[355.8,210.6],[363.6,210.2],[371.4,209.6],[379.1,209.0],[386.9,208.4],[394.7,207.7],[402.5,206.9],[410.2,206.1],[418.0,205.2]],"c":"muted","w":1.1},{"t":"poly","pts":[[17.6,155.9],[25.6,154.6],[33.6,153.4],[41.6,152.3],[49.6,151.2],[57.6,150.3],[65.6,149.4],[73.7,148.5],[81.7,147.7],[89.7,147.0],[97.7,146.3],[105.7,145.7],[113.7,145.0],[121.7,144.5],[129.7,144.0],[137.7,143.5],[145.7,143.0],[153.7,142.6],[161.7,142.2],[169.8,141.9],[177.8,141.6],[185.8,141.3],[193.8,141.0],[201.8,140.8],[209.8,140.6],[217.8,140.4],[225.8,140.3],[233.8,140.2],[241.8,140.1],[249.8,140.0],[257.8,140.0],[265.8,140.0],[273.9,140.0],[281.9,140.1],[289.9,140.2],[297.9,140.3],[305.9,140.4],[313.9,140.6],[321.9,140.8],[329.9,141.0],[337.9,141.3],[345.9,141.5],[353.9,141.9],[361.9,142.2],[370.0,142.6],[378.0,143.0],[386.0,143.5],[394.0,143.9],[402.0,144.5],[410.0,145.0],[418.0,145.6]],"c":"muted","w":1.1},{"t":"poly","pts":[[17.6,208.1],[25.6,209.4],[33.6,210.6],[41.6,211.7],[49.6,212.8],[57.6,213.7],[65.6,214.6],[73.7,215.5],[81.7,216.3],[89.7,217.0],[97.7,217.7],[105.7,218.3],[113.7,219.0],[121.7,219.5],[129.7,220.0],[137.7,220.5],[145.7,221.0],[153.7,221.4],[161.7,221.8],[169.8,222.1],[177.8,222.4],[185.8,222.7],[193.8,223.0],[201.8,223.2],[209.8,223.4],[217.8,223.6],[225.8,223.7],[233.8,223.8],[241.8,223.9],[249.8,224.0],[257.8,224.0],[265.8,224.0],[273.9,224.0],[281.9,223.9],[289.9,223.8],[297.9,223.7],[305.9,223.6],[313.9,223.4],[321.9,223.2],[329.9,223.0],[337.9,222.7],[345.9,222.5],[353.9,222.1],[361.9,221.8],[370.0,221.4],[378.0,221.0],[386.0,220.5],[394.0,220.1],[402.0,219.5],[410.0,219.0],[418.0,218.4]],"c":"muted","w":1.1},{"t":"poly","pts":[[54,148.4],[58.2,191.4],[65.6,213.8],[75.4,191.0],[87.0,161.3],[99.8,164.0],[113.3,189.2],[127.1,200.2],[140.8,185.6],[154.1,169.4],[167.0,172.5],[179.2,187.2],[190.6,192.3],[201.2,183.2],[210.8,174.4],[219.6,177.1],[227.4,185.5],[234.4,187.8],[240.5,182.2],[245.9,177.5],[250.5,179.5],[254.4,184.3],[257.6,185.2],[260.3,181.8],[262.5,179.3],[264.3,180.8],[265.6,183.5],[266.6,183.8],[267.4,181.7],[267.8,180.5],[268.1,181.4]],"c":"force","w":2.2,"parte":"i"},{"t":"circle","p":[54,148.4,2.8],"c":"force","parte":"i"},{"t":"circle","p":[58.2,191.4,2.8],"c":"force","parte":"i"},{"t":"circle","p":[65.6,213.8,2.8],"c":"force","parte":"i"},{"t":"circle","p":[75.4,191.0,2.8],"c":"force","parte":"i"},{"t":"circle","p":[87.0,161.3,2.8],"c":"force","parte":"i"},{"t":"circle","p":[99.8,164.0,2.8],"c":"force","parte":"i"},{"t":"circle","p":[113.3,189.2,2.8],"c":"force","parte":"i"},{"t":"circle","p":[127.1,200.2,2.8],"c":"force","parte":"i"},{"t":"circle","p":[140.8,185.6,2.8],"c":"force","parte":"i"},{"t":"circle","p":[154.1,169.4,2.8],"c":"force","parte":"i"},{"t":"circle","p":[167.0,172.5,2.8],"c":"force","parte":"i"},{"t":"circle","p":[179.2,187.2,2.8],"c":"force","parte":"i"},{"t":"circle","p":[190.6,192.3,2.8],"c":"force","parte":"i"},{"t":"circle","p":[201.2,183.2,2.8],"c":"force","parte":"i"},{"t":"circle","p":[210.8,174.4,2.8],"c":"force","parte":"i"},{"t":"circle","p":[219.6,177.1,2.8],"c":"force","parte":"i"},{"t":"circle","p":[227.4,185.5,2.8],"c":"force","parte":"i"},{"t":"circle","p":[234.4,187.8,2.8],"c":"force","parte":"i"},{"t":"circle","p":[240.5,182.2,2.8],"c":"force","parte":"i"},{"t":"circle","p":[245.9,177.5,2.8],"c":"force","parte":"i"},{"t":"circle","p":[250.5,179.5,2.8],"c":"force","parte":"i"},{"t":"circle","p":[254.4,184.3,2.8],"c":"force","parte":"i"},{"t":"circle","p":[257.6,185.2,2.8],"c":"force","parte":"i"},{"t":"circle","p":[260.3,181.8,2.8],"c":"force","parte":"i"},{"t":"circle","p":[262.5,179.3,2.8],"c":"force","parte":"i"},{"t":"circle","p":[264.3,180.8,2.8],"c":"force","parte":"i"},{"t":"circle","p":[265.6,183.5,2.8],"c":"force","parte":"i"},{"t":"circle","p":[266.6,183.8,2.8],"c":"force","parte":"i"},{"t":"circle","p":[267.4,181.7,2.8],"c":"force","parte":"i"},{"t":"circle","p":[267.8,180.5,2.8],"c":"force","parte":"i"},{"t":"circle","p":[268.1,181.4,2.8],"c":"force","parte":"i"},{"t":"circle","p":[262,182,5],"c":"accent"},{"t":"text","p":[410,136],"s":"con l’inerzia","size":15,"c":"force","a":"end","parte":"i"}]}
---
La velocità $v$ raccoglie i gradienti passati, sempre più scontati. Il punto si muove con la velocità.

$$v\leftarrow\parte{b}{\beta}\,v+g,\qquad w\leftarrow w-\parte{h}{\eta}\,v$$

[s] passo semplice : rimbalza fra le pareti e avanza poco lungo il fondo
[i] con l'inerzia : le spinte laterali si compensano, quelle lungo il fondo si sommano
[b] memoria : da $0$ a poco meno di $1$; con $0{,}9$ contano circa gli ultimi dieci gradienti
[h] passo : quanto si dà retta alla velocità
:::

**Adam** tiene due medie scontate per ogni peso, quella dei gradienti e quella dei loro quadrati, e divide la prima per la radice della seconda:

$$m\leftarrow\beta_1m+(1-\beta_1)g,\qquad q\leftarrow\beta_2q+(1-\beta_2)g^2,$$

$$w\leftarrow w-\eta\,\frac{\hat m}{\sqrt{\hat q}+\varepsilon},\qquad \hat m=\frac{m}{1-\beta_1^t},\quad \hat q=\frac{q}{1-\beta_2^t}.$$

Così ogni peso si muove di circa $\eta$ a ogni passo, che i suoi gradienti siano enormi o minuscoli. I valori abituali sono $\beta_1=0{,}9$, $\beta_2=0{,}999$ ed $\varepsilon=10^{-8}$; le due divisioni finali correggono la partenza da zero.

::: legge Convergenza su funzioni quadratiche
Sia $f$ quadratica con curvature fra $\lambda$ e $\kappa\lambda$. Con il passo semplice migliore la distanza dal minimo si moltiplica a ogni passo per $\tfrac{\kappa-1}{\kappa+1}$. Con l'inerzia migliore il fattore diventa, alla lunga, $\tfrac{\sqrt\kappa-1}{\sqrt\kappa+1}$.
:::

Con $\kappa=64$ i due fattori sono $\tfrac{63}{65}\approx 0{,}969$ e $\tfrac79\approx 0{,}778$. Per ridurre la distanza di mille volte servono circa $221$ passi nel primo caso e $28$ nel secondo.

**Ridurre il passo.** Con un passo fisso il disturbo dei lotti tiene i pesi in movimento attorno al minimo. Si parte con un passo lungo, per arrivare in fretta nella zona giusta, e lo si accorcia col tempo.

**Quando fermarsi.** Si segue l'errore su dati tenuti da parte. Finché scende si continua; quando risale, mentre quello sui dati visti scende ancora, la rete ha cominciato a ricordare a memoria. Un freno che accorcia i pesi a ogni passo ritarda quel momento.

::: approfondimento Robbins, Monro e l'approssimazione stocastica
Nel $1951$ Herbert Robbins e Sutton Monro dimostrarono che si può trovare lo zero di una funzione conoscendone soltanto misure disturbate, purché i passi si accorcino né troppo né troppo poco: la loro somma deve essere infinita, quella dei loro quadrati finita. Come $\tfrac1k$, per esempio. L'inerzia è del $1964$, di Boris Poljak, che pensava proprio a una palla pesante. Adam è del $2014$, di Diederik Kingma e Jimmy Ba. Tre idee nate in tre epoche, e ogni addestramento di oggi le usa insieme.
:::

## Le dimostrazioni {#dimostrazione}

**Il lotto non inganna in media.** Ogni esempio del lotto è estratto a caso fra gli $n$, quindi $\mathbb E[\nabla\ell_i]$ è la media su tutti, cioè il gradiente vero; lo stesso vale per la media di $m$ estrazioni. Se le estrazioni sono indipendenti la varianza di ogni componente è $\tfrac{\sigma^2}m$, dove $\sigma^2$ è quella di un esempio solo. $\square$

**Il passo semplice su una valle.** In una direzione di curvatura $\lambda_i$ il passo dà $x_i\leftarrow(1-\eta\lambda_i)x_i$. Si resta limitati se $|1-\eta\lambda_i|<1$ per ogni $i$, cioè se $\eta<\tfrac2{\lambda_{\max}}$. Il fattore peggiore è il più grande fra $|1-\eta\lambda_{\min}|$ e $|1-\eta\lambda_{\max}|$: è minimo quando i due sono uguali, con $\eta=\tfrac2{\lambda_{\min}+\lambda_{\max}}$, e vale $\tfrac{\lambda_{\max}-\lambda_{\min}}{\lambda_{\max}+\lambda_{\min}}=\tfrac{\kappa-1}{\kappa+1}$. $\square$

**L'inerzia.** Eliminando la velocità si trova $x^{+}=(1+\beta-\eta\lambda)x-\beta x^{-}$, una ricorrenza lineare. Le soluzioni sono potenze delle radici di $r^2-(1+\beta-\eta\lambda)r+\beta=0$. Se le radici sono complesse coniugate il loro prodotto è $\beta$, quindi il modulo è $\sqrt\beta$, **qualunque** sia $\lambda$. Accade quando $(1-\sqrt\beta)^2\le\eta\lambda\le(1+\sqrt\beta)^2$. Perché valga da $\lambda_{\min}$ a $\lambda_{\max}$ serve $\tfrac{1+\sqrt\beta}{1-\sqrt\beta}=\sqrt\kappa$, cioè $\sqrt\beta=\tfrac{\sqrt\kappa-1}{\sqrt\kappa+1}$. $\square$

**La nuvola attorno al minimo.** Con un disturbo di varianza $s^2$ sul gradiente, $x\leftarrow(1-\eta\lambda)x-\eta\epsilon$. A regime la varianza $V$ soddisfa $V=(1-\eta\lambda)^2V+\eta^2s^2$, da cui $V=\tfrac{\eta s^2}{\lambda(2-\eta\lambda)}$. Con $\eta$ piccolo è proporzionale a $\eta$: accorciando il passo la nuvola si stringe. $\square$

## Esempi svolti {#esempi}

::: esempio Errore standard del gradiente di un lotto
Una componente del gradiente vero vale $0{,}5$. Fra un esempio e l'altro varia con deviazione $5$. Con lotti di $100$ e di $400$, con quale probabilità la stima ha il segno giusto?

**Gli errori standard.** $\tfrac5{\sqrt{100}}=0{,}5$ e $\tfrac5{\sqrt{400}}=0{,}25$.

**Le probabilità.** Il segno è giusto se lo scarto resta sopra $-1$ oppure $-2$ deviazioni: circa $84\%$ e $98\%$.

**La lettura.** Quattro volte il lavoro per dimezzare l'errore. Quattro passi con lotti piccoli costano lo stesso, e di solito portano più avanti.
:::

::: esempio Due passi con inerzia
Il peso parte da $1$, il gradiente vale $2$ in entrambi i passi, $\eta=0{,}1$ e $\beta=0{,}9$. Dove si arriva? E senza memoria?

**La velocità.** $v=2$, poi $0{,}9\cdot2+2=3{,}8$.

**Il peso.** $1-0{,}2=0{,}8$, poi $0{,}8-0{,}38=0{,}42$. Senza memoria si arriva a $0{,}6$.

**La lettura.** Se il gradiente resta uguale la velocità tende a $\tfrac2{1-0{,}9}=20$: il passo diventa dieci volte più lungo.
:::

::: esempio Primo aggiornamento di Adam
Due pesi hanno gradienti $100$ e $0{,}001$. Quanto si spostano al primo passo, con $\eta=0{,}01$?

**Le medie corrette.** Al passo $1$ si ha $\hat m=g$ e $\hat q=g^2$, quindi il rapporto è $\tfrac{g}{|g|}=1$ per entrambi.

**Lo spostamento.** $0{,}01$ tutti e due.

**La lettura.** Con il passo semplice sarebbero $1$ e $0{,}00001$. Adam cancella le scale: comodo quando gli strati ricevono gradienti molto diversi.
:::

```python Lo stesso lavoro, speso in due modi
from random import Random

caso = Random(3)
dati = []
for _ in range(1000):
    x = caso.gauss(0, 1)
    dati.append((x, 3 * x - 1 + caso.gauss(0, 0.5)))

def perdita(w, b):
    return sum((w * x + b - y) ** 2 for x, y in dati) / len(dati)

def allena(lotto, letti, passo=0.05):
    w = b = 0.0
    for _ in range(letti // lotto):
        g = [caso.choice(dati) for _ in range(lotto)] if lotto < 1000 else dati
        e = [(w * x + b - y, x) for x, y in g]
        w -= passo * 2 * sum(r * x for r, x in e) / len(g)
        b -= passo * 2 * sum(r for r, _ in e) / len(g)
    return w, b

for lotto in (1000, 100, 10, 1):
    w, b = allena(lotto, 10000)
    print(f"{lotto:4} {10000 // lotto:5} {w:6.3f} {b:6.3f} {perdita(w, b):.4f}")
>>> uscita
1000    10  1.892 -0.659 1.5194
 100   100  2.972 -0.984 0.2571
  10  1000  3.061 -1.003 0.2619
   1 10000  2.799 -1.107 0.3025
```

Ogni riga ha letto diecimila esempi. Con il lotto intero si fanno dieci passi e la retta è ancora lontana da pendenza $3$ e quota $-1$. Con lotti di $100$ e di $10$ ci si arriva. Con un esempio alla volta il passo è troppo lungo per il disturbo, e la perdita resta più alta.

## Gli errori tipici {#errori}

::: errore Passo eccessivo attribuito alla rete
Una perdita che cresce o diventa infinita chiede un passo più corto. Una che scende lentissima ne chiede uno più lungo. Prima di cambiare la forma della rete si prova il passo, a salti di tre o dieci volte.
:::

::: errore Lotti non mescolati
Se i dati sono ordinati per classe, un lotto contiene solo gatti e il seguente solo cani: la stima del gradiente è distorta a ogni passo. Prima di ogni giro si rimescolano gli esempi.
:::

::: errore Controllo limitato alla perdita di addestramento
Quella scende quasi sempre. Il momento in cui conviene fermarsi si vede sull'altra curva, quella dei dati tenuti da parte.
:::

## Esercizi {#esercizi}

::: esercizio Numero di passi per epoca [base]
Hai $50\,000$ esempi e lotti di $128$. Quanti passi fa un giro, contando anche l'ultimo lotto incompleto? Quanti ne fanno dieci giri?
>>> soluzione
**Un giro.** $\tfrac{50\,000}{128}=390{,}625$: sono $390$ lotti pieni e uno di $80$ esempi, $391$ passi.
---
**Dieci giri**: $3910$ passi.
:::

::: esercizio Passo massimo stabile [base]
$f(x,y)=\tfrac12(x^2+25y^2)$. Quale passo semplice fa esplodere la discesa? Qual è il migliore, e quale fattore dà?
>>> soluzione
**Il limite.** $\tfrac2{25}=0{,}08$.
---
**Il migliore.** $\tfrac2{1+25}\approx 0{,}077$, con fattore $\tfrac{24}{26}\approx 0{,}923$.
:::

::: esercizio Parametri ottimali dell'inerzia [medio]
Per la valle dell'esercizio precedente trova $\beta$ e il fattore dell'inerzia migliore. Quanti passi servono, circa, per ridurre la distanza di mille volte con i due metodi?
>>> soluzione
**Il fattore.** $\sqrt\kappa=5$, quindi $\tfrac{5-1}{5+1}=\tfrac23$, e $\beta=\tfrac49\approx 0{,}44$.
---
**I passi.** $\tfrac{\ln1000}{-\ln(24/26)}\approx 86$ contro $\tfrac{\ln1000}{-\ln(2/3)}\approx 17$.
:::

::: esercizio Velocità limite con inerzia [medio]
Con memoria $\beta$, a quale velocità si arriva se il gradiente vale sempre $g$? E se alterna $g$, $-g$, $g$, $-g$? Calcola i due valori con $\beta=0{,}9$ e interpretali nella valle.
>>> soluzione
**Sempre uguale.** $v=\beta v+g$ dà $v=\tfrac g{1-\beta}=10g$.
---
**Alterno.** A regime la velocità cambia segno a ogni passo: $v=-\beta v+g$, quindi $v=\tfrac g{1+\beta}\approx 0{,}53g$.
---
**Nella valle.** Lungo il fondo si va dieci volte più in fretta; fra le pareti gli urti si dimezzano.
:::

::: esercizio Dispersione stazionaria attorno al minimo [avanzato]
Nella valle con curvature $1$ e $64$ il gradiente ha un disturbo di deviazione $2$ per componente. Con passo semplice $0{,}02$, quanto vale a regime l'altezza media $\tfrac12(x^2+64y^2)$? Che cosa succede dimezzando il passo?
>>> soluzione
**Le varianze.** $V=\tfrac{\eta s^2}{\lambda(2-\eta\lambda)}$: per $\lambda=1$ si ha $\tfrac{0{,}08}{1{,}98}\approx 0{,}0404$; per $\lambda=64$ si ha $\tfrac{0{,}08}{64\cdot0{,}72}\approx 0{,}00174$.
---
**L'altezza.** $\tfrac12(0{,}0404+64\cdot0{,}00174)\approx 0{,}076$.
---
**Con $0{,}01$**: $\tfrac{0{,}04}{1{,}99}\approx 0{,}0201$ e $\tfrac{0{,}04}{64\cdot1{,}36}\approx 0{,}00046$, altezza circa $0{,}025$. La nuvola è tre volte più bassa, e per arrivarci lungo il fondo serve il doppio dei passi.
:::

## Hai capito? {#domande}

::: domanda Dimensione del lotto e passo
Passi da lotti di $32$ a lotti di $128$ esempi. Che cosa succede all'errore di stima del gradiente?
( ) Sparisce, perché $128$ sono tanti. | Resta finché il lotto è più piccolo dei dati.
(x) Si dimezza. | Quattro volte gli esempi, radice di quattro volte meno errore.
( ) Diventa un quarto. | Un quarto diventa la varianza; l'errore tipico ne è la radice.
:::

::: domanda Diagnosi di una perdita divergente
Dopo pochi passi la perdita diventa enorme. Qual è la prima cosa da provare?
( ) Aspettare: il disturbo dei lotti si calmerà. | Un passo oltre il limite amplifica gli errori a ogni giro.
( ) Aggiungere strati. | La rete più grande avrebbe lo stesso problema di passo.
(x) Accorciare il passo. | Se supera due diviso la curvatura massima, ogni rimbalzo è più alto del precedente.
:::

::: domanda Condizioni favorevoli all'inerzia
In quale situazione l'inerzia porta il vantaggio più grande?
( ) Quando la valle è rotonda. | Lì il passo semplice va già dritto al minimo.
( ) Quando il gradiente è nullo. | Se il gradiente resta nullo la velocità si spegne da sola.
(x) Quando la valle è molto più ripida in una direzione. | Il numero di passi cresce come $\kappa$ senza inerzia e come $\sqrt\kappa$ con l'inerzia.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il gradiente si stima su un lotto di esempi scelti a caso: impreciso, e molto più economico.
- Il passo ha un limite, deciso dalla direzione più ripida.
- L'inerzia somma le spinte concordi e compensa quelle alterne; Adam dà a ogni peso il suo passo.
- Il passo si accorcia col tempo, e ci si ferma guardando dati mai usati per imparare.
:::

**Prima di questa lezione**: [Algoritmo di retropropagazione](unit:gradiente-e-retropropagazione-2); [Discesa del gradiente e condizionamento](unit:ottimizzazione-libera-e-vincolata-4).

**Dopo questa lezione**: [Reti profonde e stabilità del gradiente](unit:gradiente-e-retropropagazione-4).

**Per approfondire**: L. Bottou, F. Curtis, J. Nocedal, «Optimization Methods for Large-Scale Machine Learning», *SIAM Review*, 2018; D. Kingma, J. Ba, «Adam: A Method for Stochastic Optimization», 2014.
