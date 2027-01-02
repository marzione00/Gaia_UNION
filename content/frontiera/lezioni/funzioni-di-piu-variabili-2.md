---
unit: funzioni-di-piu-variabili-2
titolo: Differenziabilità e piano tangente
sottotitolo: Quando le derivate parziali bastano a descrivere una funzione da vicino
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Errore su un volume cilindrico
Un serbatoio cilindrico ha raggio $5$ metri e altezza $10$. Il raggio è misurato con un errore fino a $5$ centimetri, l'altezza con uno fino a $10$. Di quanto può sbagliare il volume? Per una variabile la risposta è la retta tangente. Con due serve un piano, e prima di usarlo occorre sapere quando una superficie ne possiede uno.
:::

Nella lezione precedente una funzione aveva entrambe le derivate parziali in un punto ed era discontinua proprio lì. Le parziali guardano soltanto lungo due strade; una superficie si può avvicinare da infinite altre. Per poter dire «da vicino è un piano» serve una richiesta più forte, che si chiama differenziabilità. Fortunatamente quasi tutte le funzioni che si incontrano la soddisfano, e riconoscerlo è facile.

## L'idea in parole {#idea}

::: idea Ingrandire finché la superficie si appiattisce
Si ingrandisca una superficie attorno a un punto. Se con l'ingrandimento diventa indistinguibile da un piano, qualunque sia la direzione da cui la si guarda, la funzione è **differenziabile**. Se resta uno spigolo, una punta o una piega, nessun ingrandimento la spianerà.
:::

Le piastrelle di un pavimento sono piane e la Terra è curva: nessuno se ne accorge, perché su un metro lo scarto è circa un millesimo dello spessore di un capello. Il piano tangente è la piastrella. Le due derivate parziali ne fissano l'inclinazione: una verso est, una verso nord, e un piano è determinato da queste due.

La punta di un cono fa eccezione. $\sqrt{x^2+y^2}$ vicino all'origine è un cono comunque la si ingrandisca, e nessun piano le somiglia. Qui le parziali mancano. In altri casi le parziali ci sono e il piano che descrivono è sbagliato: è la situazione più insidiosa.

L'analogia della piastrella ha due limiti.

- Una piastrella ha una misura. Il piano tangente è tanto migliore quanto più ci si avvicina, e la domanda giusta è quanto in fretta migliora.
- Un pavimento si posa quasi in piano. Il piano tangente può essere ripidissimo, e lo si misura sempre in verticale, sulla quota.

## L'esperimento guidato {#esperimento}

::: previsione Ordine dell'errore del piano tangente
Per una superficie liscia il piano tangente a distanza $0{,}1$ dal punto sbaglia di $0{,}02$. A distanza $0{,}01$ sbaglia di circa:
( ) $0{,}002$
(x) $0{,}0002$
( ) $0{,}01$
>>> esito
Il primo termine lasciato fuori è di secondo grado: la distanza si divide per $10$ e l'errore per $100$. Se si dividesse soltanto per $10$ il piano sarebbe quello sbagliato, oppure la superficie avrebbe una punta.
:::

::: laboratorio livelli
{"vista":"gradiente","f":"sqrt(x^2+y^2)","x":[-3,3],"x0":1,"y0":0.8,"angolo":40,"scelte":[{"nome":"cono","f":"sqrt(x^2+y^2)","x":[-3,3],"x0":1,"y0":0.8,"angolo":40},{"nome":"cupola","f":"sqrt(16-x^2-y^2)","x":[-3,3],"x0":1,"y0":0.8,"angolo":40},{"nome":"x²y/(x² + y²)","f":"x^2*y/(x^2+y^2)","x":[-3,3],"x0":1,"y0":0.8,"angolo":40}]}
---
Nel profilo la retta verde ha la pendenza prevista dal gradiente. Avvicina il punto all'origine nei tre casi e ruota la direzione: la retta accompagna ancora la curva? Per il cono, quanto resta lungo il gradiente vicino alla punta?
:::

Sulla cupola la retta e la curva si toccano sempre bene. Sul cono il gradiente ha lunghezza $1$ in ogni punto, anche a un millimetro dalla punta, e nell'origine la sua direzione è indecisa. Nella terza funzione le curve di livello arrivano tutte nell'origine da angoli diversi: lì il disegno resta uguale a sé stesso a ogni ingrandimento.

## Il formalismo {#formalismo}

::: definizione Limite e continuità in due variabili
$f(x,y)\to L$ per $(x,y)\to(a,b)$ se per ogni $\varepsilon>0$ esiste un disco di raggio $\delta$ attorno ad $(a,b)$ in cui, escluso il centro, $|f-L|<\varepsilon$. La funzione è continua in $(a,b)$ se $L=f(a,b)$.
:::

Il disco contiene tutte le strade, dritte e curve. Per **negare** un limite bastano due strade con valori diversi. Per **dimostrarlo** le strade sono troppe, e si maggiora: con $x=r\cos\theta$, $y=r\sin\theta$ si cerca un tetto che dipenda soltanto da $r$ e tenda a zero.

::: definizione Differenziabilità
$f$ è **differenziabile** in $(a,b)$ se le parziali esistono e

$$f(a+h,b+k)=f(a,b)+f_x\,h+f_y\,k+o\left(\sqrt{h^2+k^2}\right).$$

La parte $f_xh+f_yk$ si chiama **differenziale**.
:::

::: lettura Due rette che fanno un piano
{"w":412,"h":262,"items":[{"t":"poly","pts":[[154.0,89.0],[159.6,85.6],[165.1,82.4],[170.7,79.6],[176.2,77.0],[181.8,74.7],[187.3,72.6],[192.8,70.8],[198.4,69.3],[203.9,68.0],[209.5,67.0],[215.1,66.3],[220.6,65.8],[226.2,65.6],[231.7,65.7],[237.2,66.0],[242.8,66.6],[248.3,67.5],[253.9,68.6],[259.4,70.0],[265.0,71.7],[270.6,73.6],[276.1,75.8],[281.6,78.3],[287.2,81.0],[292.8,84.0],[298.3,87.3],[303.9,90.8],[309.4,94.6],[314.9,98.7],[320.5,103.0],[326.1,107.6],[331.6,112.5],[337.1,117.6],[342.7,123.0],[348.2,128.7],[353.8,134.6],[359.4,140.8],[364.9,147.2],[370.4,154.0],[376.0,161.0]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[154.0,89.0],[150.6,87.0],[147.1,85.2],[143.7,83.7],[140.2,82.4],[136.8,81.3],[133.3,80.4],[129.8,79.7],[126.4,79.3],[123.0,79.0],[119.5,79.0],[116.0,79.2],[112.6,79.6],[109.1,80.2],[105.7,81.1],[102.2,82.1],[98.8,83.4],[95.3,84.9],[91.9,86.6],[88.5,88.5],[85.0,90.7],[81.5,93.0],[78.1,95.6],[74.7,98.4],[71.2,101.4],[67.8,104.6],[64.3,108.1],[60.9,111.7],[57.4,115.6],[54.0,119.7],[50.5,124.0],[47.0,128.5],[43.6,133.3],[40.1,138.2],[36.7,143.4],[33.2,148.8],[29.8,154.4],[26.4,160.2],[22.9,166.2],[19.5,172.5],[16.0,179.0]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[131.0,79.9],[136.6,76.5],[142.1,73.4],[147.7,70.5],[153.2,67.9],[158.8,65.6],[164.3,63.5],[169.8,61.8],[175.4,60.2],[180.9,59.0],[186.5,58.0],[192.1,57.2],[197.6,56.8],[203.2,56.6],[208.7,56.6],[214.2,57.0],[219.8,57.6],[225.3,58.4],[230.9,59.6],[236.4,61.0],[242.0,62.6],[247.6,64.6],[253.1,66.8],[258.6,69.2],[264.2,72.0],[269.8,75.0],[275.3,78.2],[280.9,81.8],[286.4,85.6],[291.9,89.6],[297.5,94.0],[303.1,98.6],[308.6,103.4],[314.1,108.6],[319.7,113.9],[325.2,119.6],[330.8,125.5],[336.4,131.7],[341.9,138.2],[347.4,144.9],[353.0,151.9]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[191.0,71.4],[187.6,69.4],[184.1,67.6],[180.7,66.1],[177.2,64.8],[173.8,63.7],[170.3,62.8],[166.8,62.1],[163.4,61.7],[159.9,61.4],[156.5,61.4],[153.1,61.6],[149.6,62.0],[146.2,62.6],[142.7,63.5],[139.2,64.5],[135.8,65.8],[132.3,67.3],[128.9,69.0],[125.5,70.9],[122.0,73.1],[118.5,75.4],[115.1,78.0],[111.7,80.8],[108.2,83.8],[104.8,87.0],[101.3,90.5],[97.9,94.1],[94.4,98.0],[91.0,102.1],[87.5,106.4],[84.0,110.9],[80.6,115.7],[77.2,120.6],[73.7,125.8],[70.2,131.2],[66.8,136.8],[63.4,142.6],[59.9,148.6],[56.5,154.9],[53.0,161.4]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[108.0,80.5],[113.6,77.1],[119.1,74.0],[124.7,71.1],[130.2,68.5],[135.8,66.2],[141.3,64.1],[146.8,62.3],[152.4,60.8],[157.9,59.5],[163.5,58.5],[169.1,57.8],[174.6,57.3],[180.2,57.1],[185.7,57.2],[191.2,57.5],[196.8,58.1],[202.3,59.0],[207.9,60.1],[213.4,61.5],[219.0,63.2],[224.6,65.1],[230.1,67.3],[235.7,69.8],[241.2,72.5],[246.8,75.5],[252.3,78.8],[257.9,82.3],[263.4,86.1],[268.9,90.2],[274.5,94.5],[280.1,99.1],[285.6,104.0],[291.1,109.1],[296.7,114.5],[302.2,120.2],[307.8,126.1],[313.4,132.3],[318.9,138.8],[324.4,145.5],[330.0,152.5]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[228.0,65.6],[224.6,63.6],[221.1,61.9],[217.7,60.3],[214.2,59.0],[210.8,57.9],[207.3,57.0],[203.8,56.4],[200.4,55.9],[196.9,55.7],[193.5,55.6],[190.1,55.8],[186.6,56.2],[183.2,56.9],[179.7,57.7],[176.2,58.8],[172.8,60.1],[169.3,61.5],[165.9,63.3],[162.4,65.2],[159.0,67.3],[155.6,69.7],[152.1,72.3],[148.7,75.0],[145.2,78.1],[141.8,81.3],[138.3,84.7],[134.8,88.4],[131.4,92.2],[128.0,96.3],[124.5,100.6],[121.0,105.2],[117.6,109.9],[114.2,114.9],[110.7,120.0],[107.2,125.4],[103.8,131.0],[100.3,136.8],[96.9,142.9],[93.5,149.1],[90.0,155.6]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[85.0,90.7],[90.6,87.3],[96.1,84.2],[101.7,81.3],[107.2,78.7],[112.8,76.4],[118.3,74.3],[123.8,72.5],[129.4,71.0],[134.9,69.7],[140.5,68.7],[146.1,68.0],[151.6,67.5],[157.2,67.3],[162.7,67.4],[168.2,67.7],[173.8,68.3],[179.3,69.2],[184.9,70.3],[190.4,71.7],[196.0,73.4],[201.6,75.3],[207.1,77.5],[212.7,80.0],[218.2,82.7],[223.8,85.7],[229.3,89.0],[234.8,92.5],[240.4,96.3],[245.9,100.4],[251.5,104.7],[257.1,109.3],[262.6,114.2],[268.1,119.3],[273.7,124.7],[279.2,130.4],[284.8,136.3],[290.4,142.5],[295.9,149.0],[301.4,155.7],[307.0,162.7]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[265.0,71.7],[261.6,69.7],[258.1,68.0],[254.7,66.4],[251.2,65.1],[247.8,64.0],[244.3,63.1],[240.8,62.4],[237.4,62.0],[233.9,61.7],[230.5,61.7],[227.1,61.9],[223.6,62.3],[220.2,63.0],[216.7,63.8],[213.2,64.9],[209.8,66.1],[206.3,67.6],[202.9,69.3],[199.4,71.3],[196.0,73.4],[192.6,75.8],[189.1,78.3],[185.7,81.1],[182.2,84.1],[178.8,87.4],[175.3,90.8],[171.8,94.5],[168.4,98.3],[164.9,102.4],[161.5,106.7],[158.1,111.2],[154.6,116.0],[151.2,120.9],[147.7,126.1],[144.2,131.5],[140.8,137.1],[137.3,142.9],[133.9,149.0],[130.4,155.2],[127.0,161.7]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[62.0,110.5],[67.6,107.1],[73.1,104.0],[78.7,101.1],[84.2,98.5],[89.8,96.2],[95.3,94.1],[100.8,92.3],[106.4,90.8],[111.9,89.5],[117.5,88.5],[123.1,87.8],[128.6,87.3],[134.2,87.1],[139.7,87.2],[145.2,87.5],[150.8,88.1],[156.3,89.0],[161.9,90.1],[167.4,91.5],[173.0,93.2],[178.6,95.1],[184.1,97.3],[189.7,99.8],[195.2,102.5],[200.8,105.5],[206.3,108.8],[211.8,112.3],[217.4,116.1],[222.9,120.2],[228.5,124.5],[234.1,129.1],[239.6,134.0],[245.1,139.1],[250.7,144.5],[256.2,150.2],[261.8,156.1],[267.4,162.3],[272.9,168.8],[278.4,175.5],[284.0,182.5]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[302.0,89.6],[298.6,87.6],[295.1,85.9],[291.6,84.3],[288.2,83.0],[284.8,81.9],[281.3,81.0],[277.9,80.4],[274.4,79.9],[270.9,79.7],[267.5,79.6],[264.1,79.8],[260.6,80.2],[257.1,80.9],[253.7,81.7],[250.2,82.8],[246.8,84.1],[243.3,85.5],[239.9,87.3],[236.4,89.2],[233.0,91.3],[229.6,93.7],[226.1,96.3],[222.7,99.0],[219.2,102.1],[215.8,105.3],[212.3,108.7],[208.8,112.4],[205.4,116.2],[201.9,120.3],[198.5,124.6],[195.1,129.2],[191.6,133.9],[188.2,138.9],[184.7,144.0],[181.2,149.4],[177.8,155.0],[174.3,160.8],[170.9,166.9],[167.4,173.1],[164.0,179.6]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[39.0,139.9],[44.6,136.5],[50.1,133.4],[55.7,130.5],[61.2,127.9],[66.8,125.6],[72.3,123.5],[77.8,121.8],[83.4,120.2],[88.9,119.0],[94.5,118.0],[100.1,117.2],[105.6,116.8],[111.2,116.6],[116.7,116.6],[122.2,117.0],[127.8,117.6],[133.3,118.4],[138.9,119.6],[144.4,121.0],[150.0,122.6],[155.6,124.6],[161.1,126.8],[166.7,129.2],[172.2,132.0],[177.8,135.0],[183.3,138.2],[188.8,141.8],[194.4,145.6],[199.9,149.6],[205.5,154.0],[211.1,158.6],[216.6,163.4],[222.1,168.6],[227.7,173.9],[233.2,179.6],[238.8,185.5],[244.4,191.7],[249.9,198.2],[255.4,204.9],[261.0,211.9]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[339.0,119.4],[335.6,117.4],[332.1,115.6],[328.6,114.1],[325.2,112.8],[321.8,111.7],[318.3,110.8],[314.9,110.1],[311.4,109.7],[307.9,109.4],[304.5,109.4],[301.1,109.6],[297.6,110.0],[294.1,110.6],[290.7,111.5],[287.2,112.5],[283.8,113.8],[280.4,115.3],[276.9,117.0],[273.4,118.9],[270.0,121.1],[266.6,123.4],[263.1,126.0],[259.6,128.8],[256.2,131.8],[252.8,135.0],[249.3,138.5],[245.8,142.1],[242.4,146.0],[238.9,150.1],[235.5,154.4],[232.1,158.9],[228.6,163.7],[225.2,168.6],[221.7,173.8],[218.2,179.2],[214.8,184.8],[211.3,190.6],[207.9,196.6],[204.4,202.9],[201.0,209.4]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[16.0,179.0],[21.6,175.6],[27.1,172.4],[32.7,169.6],[38.2,167.0],[43.8,164.7],[49.3,162.6],[54.8,160.8],[60.4,159.3],[65.9,158.0],[71.5,157.0],[77.1,156.3],[82.6,155.8],[88.2,155.6],[93.7,155.7],[99.2,156.0],[104.8,156.6],[110.3,157.5],[115.9,158.6],[121.4,160.0],[127.0,161.7],[132.6,163.6],[138.1,165.8],[143.7,168.3],[149.2,171.0],[154.8,174.0],[160.3,177.3],[165.8,180.8],[171.4,184.6],[176.9,188.7],[182.5,193.0],[188.1,197.6],[193.6,202.5],[199.1,207.6],[204.7,213.0],[210.2,218.7],[215.8,224.6],[221.4,230.8],[226.9,237.2],[232.4,244.0],[238.0,251.0]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[376.0,161.0],[372.6,159.0],[369.1,157.2],[365.6,155.7],[362.2,154.4],[358.8,153.3],[355.3,152.4],[351.9,151.7],[348.4,151.3],[344.9,151.0],[341.5,151.0],[338.1,151.2],[334.6,151.6],[331.1,152.2],[327.7,153.1],[324.2,154.1],[320.8,155.4],[317.4,156.9],[313.9,158.6],[310.4,160.5],[307.0,162.7],[303.6,165.0],[300.1,167.6],[296.6,170.4],[293.2,173.4],[289.8,176.6],[286.3,180.1],[282.9,183.7],[279.4,187.6],[275.9,191.7],[272.5,196.0],[269.1,200.5],[265.6,205.3],[262.1,210.2],[258.7,215.4],[255.2,220.8],[251.8,226.4],[248.3,232.2],[244.9,238.2],[241.4,244.5],[238.0,251.0]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[64.3,108.1],[69.9,104.7],[75.4,101.6],[81.0,98.7],[86.5,96.1],[92.0,93.8],[97.6,91.7],[103.1,89.9],[108.7,88.4],[114.2,87.1],[119.8,86.1],[125.4,85.4],[130.9,84.9],[136.5,84.7],[142.0,84.8],[147.6,85.1],[153.1,85.7],[158.7,86.6],[164.2,87.7],[169.8,89.1],[175.3,90.8],[180.9,92.7],[186.4,94.9],[192.0,97.4],[197.5,100.1],[203.1,103.1],[208.6,106.4],[214.2,109.9],[219.7,113.7],[225.2,117.8],[230.8,122.1],[236.4,126.7],[241.9,131.6],[247.4,136.7],[253.0,142.1],[258.6,147.8],[264.1,153.7],[269.7,159.9],[275.2,166.4],[280.8,173.1],[286.3,180.1]],"c":"force","w":3,"parte":"x"},{"t":"poly","pts":[[305.7,92.1],[302.2,90.1],[298.8,88.3],[295.3,86.8],[291.9,85.5],[288.4,84.4],[285.0,83.5],[281.6,82.8],[278.1,82.3],[274.6,82.1],[271.2,82.1],[267.8,82.3],[264.3,82.7],[260.8,83.3],[257.4,84.2],[253.9,85.2],[250.5,86.5],[247.0,88.0],[243.6,89.7],[240.1,91.6],[236.7,93.8],[233.2,96.1],[229.8,98.7],[226.3,101.5],[222.9,104.5],[219.4,107.7],[216.0,111.2],[212.5,114.8],[209.1,118.7],[205.6,122.8],[202.2,127.1],[198.8,131.6],[195.3,136.3],[191.8,141.3],[188.4,146.5],[184.9,151.9],[181.5,157.5],[178.0,163.3],[174.6,169.3],[171.1,175.6],[167.7,182.1]],"c":"force2","w":3,"parte":"y"},{"t":"poly","pts":[[189.4,18.7],[330.0,113.8],[242.6,203.7],[102.0,108.6]],"close":true,"c":"force3","w":2.6,"parte":"p"},{"t":"line","p":[145.7,63.6,286.3,158.7],"c":"force","w":2,"dash":true,"parte":"x"},{"t":"line","p":[259.7,66.2,172.3,156.1],"c":"force2","w":2,"dash":true,"parte":"y"},{"t":"circle","p":[216.0,111.2,6],"c":"accent"},{"t":"text","p":[356,92],"s":"piano","c":"force3","size":16,"parte":"p"},{"t":"text","p":[310,198],"s":"f","sub":"x","c":"force","size":19,"parte":"x"},{"t":"text","p":[146,200],"s":"f","sub":"y","c":"force2","size":19,"parte":"y"}]}
---
$$\parte{p}{z}=f(a,b)+\parte{x}{f_x}\,(x-a)+\parte{y}{f_y}\,(y-b)$$

[x] $f_x$ : la pendenza della sezione con $y$ fermo
[y] $f_y$ : la pendenza della sezione con $x$ fermo
[p] $z$ : il piano che contiene entrambe le tangenti
[z] $f(x,y)$ : la superficie, che da vicino si confonde con il piano
:::

::: legge Condizione sufficiente di differenziabilità
Se $f_x$ e $f_y$ esistono vicino ad $(a,b)$ e sono continue lì, $f$ è differenziabile in $(a,b)$. Una funzione differenziabile è continua, e vale $D_{\mathbf u}f=\nabla f\cdot\mathbf u$ in ogni direzione.
:::

Polinomi, esponenziali, seni, e tutto ciò che si ottiene componendoli lontano da denominatori nulli e radici di zero, hanno parziali continue: il criterio risolve quasi ogni caso con un'occhiata. Le frecce delle implicazioni vanno in un verso solo.

| Se vale | Allora vale | Il viceversa fallisce per |
|---|---|---|
| parziali continue | differenziabile | $x^2\sin\tfrac1x$, estesa a due variabili |
| differenziabile | continua | $\sqrt{x^2+y^2}$ nell'origine |
| differenziabile | parziali in ogni direzione | $\tfrac{x^2y}{x^2+y^2}$ nell'origine |

Il differenziale è lo strumento delle stime. Per piccole variazioni $\Delta f\approx f_x\,\Delta x+f_y\,\Delta y$: ogni variabile contribuisce per conto suo, e i contributi si sommano. L'errore dell'approssimazione è di secondo ordine.

::: approfondimento Matrice jacobiana
Una funzione che manda il piano nel piano, $(x,y)\mapsto(u,v)$, ha quattro derivate parziali, che stanno in una matrice: la **jacobiana**. Da molto vicino la trasformazione somiglia a quella matrice, e tutto ciò che si sa delle applicazioni lineari diventa utile per quelle curve: il determinante dice di quanto si dilatano le aree, gli autovalori se un punto fisso attrae o respinge. Le carte geografiche ne sono un esempio antico. Quella di Mercatore, del 1569, stira le regioni lontane dall'equatore, e in ogni punto la sua jacobiana è un multiplo di una rotazione: le forme piccole e gli angoli della bussola si conservano, le aree no. Gauss dimostrò nel 1827 che una carta senza alcuna deformazione è impossibile, perché la curvatura della sfera si misura restando sulla superficie, e un foglio ne è privo.
:::

## Le dimostrazioni {#dimostrazione}

**Parziali continue danno il piano tangente.** Si va da $(a,b)$ ad $(a+h,b+k)$ con due passi paralleli agli assi:

$$f(a+h,b+k)-f(a,b)=\big[f(a+h,b+k)-f(a,b+k)\big]+\big[f(a,b+k)-f(a,b)\big].$$

A ogni parentesi si applica il teorema del valor medio per una variabile: la prima è $f_x(\xi,b+k)\,h$, la seconda $f_y(a,\eta)\,k$, con $\xi$ fra $a$ e $a+h$ ed $\eta$ fra $b$ e $b+k$. Per $(h,k)\to0$ i due punti tendono ad $(a,b)$, e per la continuità $f_x(\xi,b+k)=f_x(a,b)+o(1)$, $f_y(a,\eta)=f_y(a,b)+o(1)$. Lo scarto dal piano è quindi $o(1)\,h+o(1)\,k=o\left(\sqrt{h^2+k^2}\right)$. $\square$

## Esempi svolti {#esempi}

::: esempio Differenziale del volume di un cilindro
$V=\pi r^2h$ con $r=5$, $h=10$, errori $\Delta r=0{,}05$ e $\Delta h=0{,}1$.

**Le parziali.** $V_r=2\pi rh=314$, $V_h=\pi r^2=78{,}5$.

**L'errore.** $\Delta V\approx314\cdot0{,}05+78{,}5\cdot0{,}1=15{,}7+7{,}9=23{,}6$ metri cubi, su un volume di $785$: il $3\%$.

**Dove investire.** Il raggio pesa il doppio, pur essendo misurato meglio. In termini relativi $\tfrac{\Delta V}V\approx2\tfrac{\Delta r}r+\tfrac{\Delta h}h=2\%+1\%$: l'esponente diventa un moltiplicatore.
:::

::: esempio Stima di una radice con il differenziale
Stimare $\sqrt{3{,}02^2+3{,}97^2}$ senza calcolatrice.

**Il punto comodo.** $f=\sqrt{x^2+y^2}$ in $(3,4)$ vale $5$; $f_x=\tfrac x f=0{,}6$, $f_y=\tfrac y f=0{,}8$.

**Il differenziale.** $0{,}6\cdot0{,}02+0{,}8\cdot(-0{,}03)=-0{,}012$.

**La stima.** $4{,}988$. Il valore vero è $4{,}98812$, con uno scarto di un decimillesimo.
:::

::: esempio Esistenza di limiti in due variabili
Studiare in $(0,0)$ le funzioni $f=\tfrac{x^2y}{x^4+y^2}$ e $g=\tfrac{x^2y}{x^2+y^2}$.

**La prima, lungo le rette.** Con $y=mx$ si ha $\tfrac{mx}{x^2+m^2}\to0$: ogni retta dà zero.

**La prima, lungo una parabola.** Con $y=x^2$ vale $\tfrac12$. Due strade, due valori: il limite non esiste, benché tutte le rette siano d'accordo.

**La seconda.** In coordinate polari $g=r\cos^2\theta\sin\theta$, quindi $|g|\le r$. Il tetto dipende soltanto da $r$ e tende a zero: il limite è $0$.
:::

Il programma misura lo scarto dal piano tangente, diviso per la distanza, in tre casi. Se il rapporto tende a zero la funzione è differenziabile.

```python Un esame per il piano tangente
from math import cos, exp, hypot, pi, sin

casi = {
    "e^x cos y": (lambda x, y: exp(x) * cos(y), 1, 0),
    "cono": (lambda x, y: hypot(x, y), 0, 0),
    "x²y/(x²+y²)": (lambda x, y: x * x * y / (x * x + y * y) if x or y else 0, 0, 0),
}
print("distanza     0.1     0.01    0.001")
for nome, (f, fx, fy) in casi.items():
    righe = []
    for r in (0.1, 0.01, 0.001):
        scarti = []
        for k in range(360):
            h, l = r * cos(k * pi / 180), r * sin(k * pi / 180)
            scarti.append(abs(f(h, l) - f(0, 0) - fx * h - fy * l) / r)
        righe.append(max(scarti))
    print(f"{nome:12}", *[f"{v:7.4f}" for v in righe])
>>> uscita
distanza     0.1     0.01    0.001
e^x cos y     0.0517  0.0050  0.0005
cono          1.0000  1.0000  1.0000
x²y/(x²+y²)   0.3849  0.3849  0.3849
```

La prima supera l'esame. Il cono no, con qualunque piano. La terza è la più istruttiva: ha entrambe le parziali uguali a zero, è continua, e il piano orizzontale che esse indicano sbaglia sempre della stessa frazione.

## Gli errori tipici {#errori}

::: errore Continuità dedotta dalle derivate parziali
In una variabile derivabile implica continua. In due le parziali possono esistere e la funzione saltare: serve la differenziabilità, o parziali continue.
:::

::: errore Limite verificato soltanto lungo rette
$\tfrac{x^2y}{x^4+y^2}$ dà zero su ogni retta e $\tfrac12$ sulla parabola. Le strade servono a smentire; per confermare serve una maggiorazione.
:::

::: errore Piano tangente usato lontano dal punto
Per il serbatoio con un errore di un metro sul raggio il differenziale dà $314$ metri cubi, il conto esatto $346$. Il secondo ordine cresce con il quadrato.
:::

## Esercizi {#esercizi}

::: esercizio Equazione di un piano tangente [base]
Trova il piano tangente a $z=x^2+3xy$ in $(1,2)$ e usalo per stimare $f(1{,}1;\,1{,}9)$.
>>> soluzione
**Il piano.** $f=7$, $f_x=2x+3y=8$, $f_y=3x=3$: $z=7+8(x-1)+3(y-2)$.
---
**La stima.** $7+0{,}8-0{,}3=7{,}5$. Il valore esatto è $1{,}21+6{,}27=7{,}48$.
:::

::: esercizio Propagazione degli errori relativi [base]
La resistenza si misura come $R=\tfrac VI$, con $V$ incerto del $2\%$ e $I$ del $3\%$. Quanto può essere l'incertezza relativa su $R$?
>>> soluzione
**Il differenziale.** $\Delta R\approx\tfrac{\Delta V}I-\tfrac{V\,\Delta I}{I^2}$.
---
**In relativo.** Dividendo per $R$: $\tfrac{\Delta R}R\approx\tfrac{\Delta V}V-\tfrac{\Delta I}I$. Nel caso peggiore i due errori hanno segno opposto e si sommano: $5\%$.
:::

::: esercizio Limiti nell'origine [medio]
Studia per $(x,y)\to(0,0)$ le funzioni $\tfrac{x^2-y^2}{x^2+y^2}$ e $\tfrac{x^3+y^3}{x^2+y^2}$.
>>> soluzione
**La prima.** Lungo l'asse $x$ vale $1$, lungo l'asse $y$ vale $-1$: il limite manca.
---
**La seconda.** In polari è $r(\cos^3\theta+\sin^3\theta)$, in valore assoluto al massimo $2r$: tende a $0$.
:::

::: esercizio Vettore normale a una superficie [medio]
La sfera $x^2+y^2+z^2=14$ passa per $(1,2,3)$. Trova un vettore perpendicolare e il piano tangente in quel punto.
>>> soluzione
**L'idea.** La sfera è una superficie di livello di $F=x^2+y^2+z^2$, e il gradiente è perpendicolare ai livelli.
---
**La normale.** $\nabla F=(2,4,6)$, parallela al raggio $(1,2,3)$.
---
**Il piano.** $1(x-1)+2(y-2)+3(z-3)=0$, cioè $x+2y+3z=14$.
:::

::: esercizio Derivate direzionali senza differenziabilità [avanzato]
Per $g=\tfrac{x^2y}{x^2+y^2}$, $g(0,0)=0$, calcola la derivata in ogni direzione nell'origine e mostra che $g$ non è differenziabile lì.
>>> soluzione
**Le direzioni.** Lungo $\mathbf u=(\cos\theta,\sin\theta)$: $g(t\mathbf u)=t\cos^2\theta\sin\theta$, quindi $D_{\mathbf u}g=\cos^2\theta\sin\theta$. Esistono tutte.
---
**Le parziali.** Per $\theta=0$ e $\theta=\tfrac\pi2$ si ottiene $0$: il gradiente è nullo.
---
**La contraddizione.** Se $g$ fosse differenziabile, ogni derivata direzionale sarebbe $\nabla g\cdot\mathbf u=0$. A $45°$ vale invece $\tfrac{\sqrt2}4\approx0{,}354$. Le pendenze esistono e non si combinano come quelle di un piano.
:::

## Hai capito? {#domande}

::: domanda Criterio di differenziabilità
$f_x$ e $f_y$ sono continue in tutto il piano. Allora:
(x) $f$ è differenziabile ovunque, e quindi anche continua. | È il criterio di riconoscimento.
( ) $f$ coincide con il suo piano tangente. | Vale soltanto per le funzioni di primo grado.
( ) $f$ è continua, e per la differenziabilità serve altro. | Le parziali continue bastano per entrambe.
:::

::: domanda Confutazione di un limite
Si trovano due curve per l'origine lungo le quali $f$ tende a $1$ e a $1{,}001$. Si conclude che:
( ) Il limite è circa $1$. | Un limite è un numero solo, e qui i candidati sono due.
(x) Il limite manca. | Due strade con valori diversi bastano, per quanto vicini siano i valori.
( ) Servono altre strade per decidere. | Per smentire ne bastano due.
:::

::: domanda Esponenti ed errore relativo
Il periodo di un pendolo è $T=2\pi\sqrt{\tfrac\ell g}$. Un errore dell'$1\%$ su $\ell$ produce su $T$ un errore di circa:
( ) $1\%$ | Varrebbe per una proporzionalità diretta.
(x) $0{,}5\%$ | L'esponente di $\ell$ è $\tfrac12$, e moltiplica l'errore relativo.
( ) $2\%$ | È ciò che accade nel verso opposto, da $T$ a $\ell$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Differenziabile vuol dire che da vicino la superficie è un piano, con scarto più piccolo della distanza.
- Parziali continue bastano; parziali che esistono soltanto, no.
- Un limite in due variabili riguarda tutte le strade insieme.
- Il differenziale $f_x\,\Delta x+f_y\,\Delta y$ stima gli errori e dice quale misura conta di più.
:::

**Prima di questa lezione**: [Derivate parziali e gradiente](unit:funzioni-di-piu-variabili-1).

**Dopo questa lezione**: [Regola della catena e derivate seconde](unit:funzioni-di-piu-variabili-3).

**Per approfondire**: J. H. Hubbard e B. B. Hubbard, *Vector Calculus, Linear Algebra, and Differential Forms*, il capitolo 1; N. Fusco, P. Marcellini e C. Sbordone, *Lezioni di analisi matematica due*.
