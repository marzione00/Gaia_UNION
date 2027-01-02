---
unit: ottimizzazione-libera-e-vincolata-4
titolo: Discesa del gradiente e condizionamento
sottotitolo: Perché le valli strette rallentano, come si accelera, che cosa si sta davvero ottimizzando
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Convergenza lenta e scale diverse
Un modello con due soli parametri viene addestrato con la discesa lungo il gradiente. Nei primi dieci passi l'errore crolla, poi per settecento passi si riduce appena. I due parametri hanno unità diverse: uno misura l'età in anni, l'altro il reddito in euro. Riscalando i dati lo stesso programma finisce in venti passi. Che cosa è cambiato nel paesaggio?
:::

Trovare un minimo sulla carta e trovarlo in un tempo ragionevole sono due problemi diversi. Il secondo dipende dalla forma della valle. In questa lezione misuriamo quella forma con un numero, vediamo come i metodi più usati la aggirano, e poi facciamo un passo indietro: ogni ottimizzazione comincia da una scelta su che cosa rendere piccolo, e una scelta frettolosa produce ottimi di cui nessuno ha bisogno.

## L'idea in parole {#idea}

::: idea In un canalone la via più ripida va di traverso
In una conca rotonda il gradiente punta al fondo. In una valle lunga e stretta punta quasi soltanto verso la parete opposta. La discesa rimbalza da un fianco all'altro, e il cammino utile, quello lungo l'asse, procede a passettini.
:::

Il passo è il punto debole. Per non sbattere contro le pareti deve essere corto quanto vuole la direzione più ripida; ma la direzione dolce, con un passo così corto, impiega un'eternità. Il rapporto fra le due curvature decide tutto.

Due rimedi vengono dalla fisica e dalla geometria. Una pallina pesante, a differenza di un escursionista, ha memoria del moto: i rimbalzi laterali si annullano fra loro, la velocità lungo la valle si accumula. È l'idea dell'**inerzia**. L'altro rimedio è cambiare unità di misura finché la valle diventa rotonda: è ciò che fanno, in modi diversi, la normalizzazione dei dati e il metodo di Newton.

L'analogia della pallina ha due limiti.

- Una pallina vera perde energia per attrito e si ferma. Qui l'attrito va dosato: troppo poco e si oscilla a lungo attorno al fondo, troppo e l'inerzia svanisce.
- Sentire il terreno costa. Con un miliardo di dati calcolare il gradiente esatto a ogni passo è uno spreco, e si usa una stima fatta su pochi esempi scelti a caso.

## L'esperimento guidato {#esperimento}

::: previsione Effetto del numero di condizionamento
Su una conca con curvature $1$ e $10$ la discesa ben regolata impiega circa $70$ passi per una certa precisione. Con curvature $1$ e $100$ ne impiega circa:
( ) $70$, perché il passo si adatta
( ) $140$
(x) $700$
>>> esito
Il numero di passi cresce come il rapporto fra le curvature. Con l'inerzia ben dosata cresce come la sua **radice**: da circa $27$ a circa $95$ passi. Con mille il confronto diventa $7000$ contro $320$ circa.
:::

::: laboratorio livelli
{"vista":"discesa","f":"x^2/2+10*y^2","x":[-3,3],"x0":-2.6,"y0":0.8,"eta":0.09,"passi":25,"scelte":[{"nome":"valle stretta","f":"x^2/2+10*y^2","x":[-3,3],"x0":-2.6,"y0":0.8,"eta":0.09,"passi":25},{"nome":"la stessa, riscalata","f":"x^2/2+y^2/2","x":[-3,3],"x0":-2.6,"y0":0.8,"eta":0.9,"passi":4},{"nome":"valle curva","f":"(1-x)^2/4+5*(y-x^2/2)^2","x":[-2.4,2.6],"cy":0.8,"x0":-1.8,"y0":1.6,"eta":0.03,"passi":60}]}
---
Nella valle stretta porta $\eta$ appena sotto $0{,}1$ e guarda i rimbalzi; poi dimezzalo: spariscono, e quanto manca al fondo dopo $25$ passi? Nella versione riscalata bastano pochi passi lunghi. Nella valle curva bastano cento passi per arrivare al minimo in $(1;\,0{,}5)$?
:::

Nella valle stretta nessun passo soddisfa entrambe le direzioni. Riscalando $y$ le curve diventano cerchi e il gradiente punta dritto al centro. La valle curva è una versione gentile di un caso di prova famoso, proposto da Howard Rosenbrock nel 1960: si scende in fretta sul fondo del canalone, e poi si procede lentamente lungo la curva. Con $\eta=0{,}03$ ci vogliono circa cinquecento passi.

## Il formalismo {#formalismo}

::: definizione Numero di condizionamento
Per una funzione con hessiana $H$ ad autovalori fra $m>0$ e $M$, il **numero di condizionamento** è $\kappa=\tfrac Mm$: quante volte la direzione più ripida è più curva di quella più dolce.
:::

::: legge Velocità di convergenza della discesa
Su una funzione quadratica la discesa converge se e solo se $0<\eta<\tfrac2M$. Il passo migliore è $\eta=\tfrac2{m+M}$, e ogni passo moltiplica l'errore per al massimo $\dfrac{\kappa-1}{\kappa+1}$.
:::

::: lettura Due modi di percorrere una valle
{"w":412,"h":212,"items":[{"t":"poly","pts":[[166.3,110.7],[172.9,113.6],[173.7,113.9],[179.5,115.2],[186.2,116.3],[192.8,117.1],[199.4,117.5],[206.0,117.7],[212.6,117.5],[219.2,117.1],[225.8,116.3],[232.5,115.2],[238.3,113.9],[239.1,113.6],[245.7,110.7],[247.2,109.9],[249.7,106.0],[247.2,102.1],[245.7,101.3],[239.1,98.4],[238.3,98.1],[232.5,96.8],[225.8,95.7],[219.2,94.9],[212.6,94.5],[206.0,94.3],[199.4,94.5],[192.8,94.9],[186.2,95.7],[179.5,96.8],[173.7,98.1],[172.9,98.4],[166.3,101.3],[164.8,102.1],[162.3,106.0],[164.8,109.9],[166.3,110.7]],"c":"muted","w":1.5},{"t":"poly","pts":[[120.0,110.4],[123.5,113.9],[126.6,115.8],[130.4,117.8],[133.3,119.0],[139.9,121.3],[141.2,121.8],[146.5,123.1],[153.1,124.6],[158.7,125.7],[159.7,125.9],[166.3,126.8],[172.9,127.6],[179.5,128.3],[186.2,128.8],[192.8,129.1],[199.4,129.3],[206.0,129.4],[212.6,129.3],[219.2,129.1],[225.8,128.8],[232.5,128.3],[239.1,127.6],[245.7,126.8],[252.3,125.9],[253.3,125.7],[258.9,124.6],[265.5,123.1],[270.8,121.8],[272.1,121.3],[278.7,119.0],[281.6,117.8],[285.4,115.8],[288.5,113.9],[292.0,110.4],[292.4,109.9],[293.6,106.0],[292.4,102.1],[292.0,101.6],[288.5,98.1],[285.4,96.2],[281.6,94.2],[278.7,93.0],[272.1,90.7],[270.8,90.2],[265.5,88.9],[258.9,87.4],[253.3,86.3],[252.3,86.1],[245.7,85.2],[239.1,84.4],[232.5,83.7],[225.8,83.2],[219.2,82.9],[212.6,82.7],[206.0,82.6],[199.4,82.7],[192.8,82.9],[186.2,83.2],[179.5,83.7],[172.9,84.4],[166.3,85.2],[159.7,86.1],[158.7,86.3],[153.1,87.4],[146.5,88.9],[141.2,90.2],[139.9,90.7],[133.3,93.0],[130.4,94.2],[126.6,96.2],[123.5,98.1],[120.0,101.6],[119.6,102.1],[118.4,106.0],[119.6,109.9],[120.0,110.4]],"c":"muted","w":1.5},{"t":"poly","pts":[[73.7,114.2],[77.6,117.8],[80.3,119.6],[83.7,121.8],[87.0,123.4],[92.0,125.7],[93.6,126.3],[100.2,128.7],[103.1,129.7],[106.8,130.7],[113.4,132.5],[117.9,133.6],[120.0,134.1],[126.6,135.4],[133.3,136.6],[138.9,137.6],[139.9,137.7],[146.5,138.6],[153.1,139.4],[159.7,140.1],[166.3,140.7],[172.9,141.2],[177.9,141.5],[179.5,141.6],[186.2,141.9],[192.8,142.1],[199.4,142.2],[206.0,142.3],[212.6,142.2],[219.2,142.1],[225.8,141.9],[232.5,141.6],[234.1,141.5],[239.1,141.2],[245.7,140.7],[252.3,140.1],[258.9,139.4],[265.5,138.6],[272.1,137.7],[273.1,137.6],[278.7,136.6],[285.4,135.4],[292.0,134.1],[294.1,133.6],[298.6,132.5],[305.2,130.7],[308.9,129.7],[311.8,128.7],[318.4,126.3],[320.0,125.7],[325.0,123.4],[328.3,121.8],[331.7,119.6],[334.4,117.8],[338.3,114.2],[338.6,113.9],[341.0,109.9],[341.8,106.0],[341.0,102.1],[338.6,98.1],[338.3,97.8],[334.4,94.2],[331.7,92.4],[328.3,90.2],[325.0,88.6],[320.0,86.3],[318.4,85.7],[311.8,83.3],[308.9,82.3],[305.2,81.3],[298.6,79.5],[294.1,78.4],[292.0,77.9],[285.4,76.6],[278.7,75.4],[273.1,74.4],[272.1,74.3],[265.5,73.4],[258.9,72.6],[252.3,71.9],[245.7,71.3],[239.1,70.8],[234.1,70.5],[232.5,70.4],[225.8,70.1],[219.2,69.9],[212.6,69.8],[206.0,69.7],[199.4,69.8],[192.8,69.9],[186.2,70.1],[179.5,70.4],[177.9,70.5],[172.9,70.8],[166.3,71.3],[159.7,71.9],[153.1,72.6],[146.5,73.4],[139.9,74.3],[138.9,74.4],[133.3,75.4],[126.6,76.6],[120.0,77.9],[117.9,78.4],[113.4,79.5],[106.8,81.3],[103.1,82.3],[100.2,83.3],[93.6,85.7],[92.0,86.3],[87.0,88.6],[83.7,90.2],[80.3,92.4],[77.6,94.2],[73.7,97.8],[73.4,98.1],[71.0,102.1],[70.2,106.0],[71.0,109.9],[73.4,113.9],[73.7,114.2]],"c":"muted","w":1.5},{"t":"poly","pts":[[27.4,117.8],[27.5,117.8],[31.8,121.8],[34.1,123.3],[37.6,125.7],[40.7,127.4],[44.8,129.7],[47.3,130.8],[53.9,133.6],[53.9,133.6],[60.5,136.0],[65.0,137.6],[67.1,138.2],[73.7,140.1],[78.9,141.5],[80.3,141.9],[87.0,143.4],[93.6,144.9],[96.3,145.5],[100.2,146.2],[106.8,147.3],[113.4,148.4],[119.7,149.4],[120.0,149.5],[126.6,150.3],[133.3,151.1],[139.9,151.8],[146.5,152.5],[153.1,153.1],[156.7,153.3],[159.7,153.6],[166.3,154.0],[172.9,154.3],[179.5,154.6],[186.2,154.8],[192.8,155.0],[199.4,155.1],[206.0,155.1],[212.6,155.1],[219.2,155.0],[225.8,154.8],[232.5,154.6],[239.1,154.3],[245.7,154.0],[252.3,153.6],[255.3,153.3],[258.9,153.1],[265.5,152.5],[272.1,151.8],[278.7,151.1],[285.4,150.3],[292.0,149.5],[292.3,149.4],[298.6,148.4],[305.2,147.3],[311.8,146.2],[315.7,145.5],[318.4,144.9],[325.0,143.4],[331.7,141.9],[333.1,141.5],[338.3,140.1],[344.9,138.2],[347.0,137.6],[351.5,136.0],[358.1,133.6],[358.1,133.6],[364.7,130.8],[367.2,129.7],[371.3,127.4],[374.4,125.7],[377.9,123.3],[380.2,121.8],[384.5,117.8],[384.6,117.8],[387.5,113.9],[389.3,109.9],[389.9,106.0],[389.3,102.1],[387.5,98.1],[384.6,94.2],[384.5,94.2],[380.2,90.2],[377.9,88.7],[374.4,86.3],[371.3,84.6],[367.2,82.3],[364.7,81.2],[358.1,78.4],[358.1,78.4],[351.5,76.0],[347.0,74.4],[344.9,73.8],[338.3,71.9],[333.1,70.5],[331.7,70.1],[325.0,68.6],[318.4,67.1],[315.7,66.5],[311.8,65.8],[305.2,64.7],[298.6,63.6],[292.3,62.6],[292.0,62.5],[285.4,61.7],[278.7,60.9],[272.1,60.2],[265.5,59.5],[258.9,58.9],[255.3,58.7],[252.3,58.4],[245.7,58.0],[239.1,57.7],[232.5,57.4],[225.8,57.2],[219.2,57.0],[212.6,56.9],[206.0,56.9],[199.4,56.9],[192.8,57.0],[186.2,57.2],[179.5,57.4],[172.9,57.7],[166.3,58.0],[159.7,58.4],[156.7,58.7],[153.1,58.9],[146.5,59.5],[139.9,60.2],[133.3,60.9],[126.6,61.7],[120.0,62.5],[119.7,62.6],[113.4,63.6],[106.8,64.7],[100.2,65.8],[96.3,66.5],[93.6,67.1],[87.0,68.6],[80.3,70.1],[78.9,70.5],[73.7,71.9],[67.1,73.8],[65.0,74.4],[60.5,76.0],[53.9,78.4],[53.9,78.4],[47.3,81.2],[44.8,82.3],[40.7,84.6],[37.6,86.3],[34.1,88.7],[31.8,90.2],[27.5,94.2],[27.4,94.2],[24.5,98.1],[22.7,102.1],[22.1,106.0],[22.7,109.9],[24.5,113.9],[27.4,117.8]],"c":"muted","w":1.5},{"t":"poly","pts":[[7.6,138.1],[14.2,140.9],[15.9,141.5],[20.8,143.3],[27.1,145.5],[27.4,145.6],[34.1,147.6],[40.3,149.4],[40.7,149.5],[47.3,151.2],[53.9,152.8],[56.3,153.3],[60.5,154.3],[67.1,155.6],[73.7,156.9],[75.7,157.3],[80.3,158.1],[87.0,159.2],[93.6,160.2],[100.2,161.2],[100.7,161.2],[106.8,162.0],[113.4,162.8],[120.0,163.6],[126.6,164.2],[133.3,164.9],[136.9,165.2],[139.9,165.4],[146.5,165.9],[153.1,166.3],[159.7,166.7],[166.3,167.1],[172.9,167.3],[179.5,167.6],[186.2,167.7],[192.8,167.9],[199.4,167.9],[206.0,168.0],[212.6,167.9],[219.2,167.9],[225.8,167.7],[232.5,167.6],[239.1,167.3],[245.7,167.1],[252.3,166.7],[258.9,166.3],[265.5,165.9],[272.1,165.4],[275.1,165.2],[278.7,164.9],[285.4,164.2],[292.0,163.6],[298.6,162.8],[305.2,162.0],[311.3,161.2],[311.8,161.2],[318.4,160.2],[325.0,159.2],[331.7,158.1],[336.3,157.3],[338.3,156.9],[344.9,155.6],[351.5,154.3],[355.7,153.3],[358.1,152.8],[364.7,151.2],[371.3,149.5],[371.7,149.4],[377.9,147.6],[384.6,145.6],[384.9,145.5],[391.2,143.3],[396.1,141.5],[397.8,140.9],[404.4,138.1]],"c":"muted","w":1.5},{"t":"poly","pts":[[7.6,73.9],[14.2,71.1],[15.9,70.5],[20.8,68.7],[27.1,66.5],[27.4,66.4],[34.1,64.4],[40.3,62.6],[40.7,62.5],[47.3,60.8],[53.9,59.2],[56.3,58.7],[60.5,57.7],[67.1,56.4],[73.7,55.1],[75.7,54.7],[80.3,53.9],[87.0,52.8],[93.6,51.8],[100.2,50.8],[100.7,50.8],[106.8,50.0],[113.4,49.2],[120.0,48.4],[126.6,47.8],[133.3,47.1],[136.9,46.8],[139.9,46.6],[146.5,46.1],[153.1,45.7],[159.7,45.3],[166.3,44.9],[172.9,44.7],[179.5,44.4],[186.2,44.3],[192.8,44.1],[199.4,44.1],[206.0,44.0],[212.6,44.1],[219.2,44.1],[225.8,44.3],[232.5,44.4],[239.1,44.7],[245.7,44.9],[252.3,45.3],[258.9,45.7],[265.5,46.1],[272.1,46.6],[275.1,46.8],[278.7,47.1],[285.4,47.8],[292.0,48.4],[298.6,49.2],[305.2,50.0],[311.3,50.8],[311.8,50.8],[318.4,51.8],[325.0,52.8],[331.7,53.9],[336.3,54.7],[338.3,55.1],[344.9,56.4],[351.5,57.7],[355.7,58.7],[358.1,59.2],[364.7,60.8],[371.3,62.5],[371.7,62.6],[377.9,64.4],[384.6,66.4],[384.9,66.5],[391.2,68.7],[396.1,70.5],[397.8,71.1],[404.4,73.9]],"c":"muted","w":1.5},{"t":"poly","pts":[[20.0,47.1],[44.4,155.1],[65.5,65.0],[83.9,140.2],[99.9,77.5],[113.8,129.8],[125.9,86.2],[136.4,122.5],[145.5,92.2],[153.4,117.5],[160.3,96.4],[166.3,114.0],[171.5,99.3]],"c":"force","w":2.4,"parte":"g"},{"t":"circle","p":[44.4,155.1,3],"c":"force","parte":"g"},{"t":"circle","p":[65.5,65.0,3],"c":"force","parte":"g"},{"t":"circle","p":[83.9,140.2,3],"c":"force","parte":"g"},{"t":"circle","p":[99.9,77.5,3],"c":"force","parte":"g"},{"t":"circle","p":[113.8,129.8,3],"c":"force","parte":"g"},{"t":"circle","p":[125.9,86.2,3],"c":"force","parte":"g"},{"t":"circle","p":[136.4,122.5,3],"c":"force","parte":"g"},{"t":"circle","p":[145.5,92.2,3],"c":"force","parte":"g"},{"t":"circle","p":[153.4,117.5,3],"c":"force","parte":"g"},{"t":"circle","p":[160.3,96.4,3],"c":"force","parte":"g"},{"t":"circle","p":[166.3,114.0,3],"c":"force","parte":"g"},{"t":"circle","p":[171.5,99.3,3],"c":"force","parte":"g"},{"t":"poly","pts":[[20.0,47.1],[47.9,170.8],[81.1,76.8],[111.1,106.2],[135.6,115.8],[154.4,98.5],[168.6,108.4],[179.0,106.7],[186.6,104.6],[192.1,106.8],[196.0,105.9],[198.9,105.8],[200.9,106.2]],"c":"force2","w":3,"parte":"i"},{"t":"circle","p":[47.9,170.8,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[81.1,76.8,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[111.1,106.2,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[135.6,115.8,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[154.4,98.5,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[168.6,108.4,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[179.0,106.7,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[186.6,104.6,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[192.1,106.8,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[196.0,105.9,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[198.9,105.8,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[200.9,106.2,3.4],"c":"force2","parte":"i"},{"t":"circle","p":[20.0,47.1,5.5],"c":"ax"},{"t":"circle","p":[206,106,5],"c":"accent"},{"t":"text","p":[113.0,203.7],"s":"semplice","size":16,"c":"force","parte":"g"},{"t":"text","p":[261.8,203.7],"s":"con inerzia","size":16,"c":"force2","parte":"i"}]}
---
$$\parte{g}{\mathbf x\leftarrow\mathbf x-\eta\nabla f}\qquad\parte{i}{\mathbf v\leftarrow\beta\mathbf v-\eta\nabla f,\;\;\mathbf x\leftarrow\mathbf x+\mathbf v}$$

[g] $-\eta\nabla f$ : la discesa semplice rimbalza fra le pareti
[i] $\beta\mathbf v$ : con l'inerzia ogni passo ricorda una parte $\beta$ del precedente
:::

Il quadro dei metodi si ordina secondo quante informazioni usano.

| Metodo | Usa | Adatto a |
|---|---|---|
| discesa stocastica | il gradiente stimato su pochi dati | milioni di parametri, dati a fiumi |
| con inerzia, o con passo per ogni parametro | anche la storia dei gradienti | reti neurali |
| Newton: $\mathbf x\leftarrow\mathbf x-H^{-1}\nabla f$ | la curvatura | poche variabili, grande precisione |

Newton rende rotonda qualunque valle quadratica e arriva in un passo. Il prezzo è un sistema lineare a ogni giro, proibitivo con un milione di variabili. Attorno a una sella, inoltre, punta alla sella: va usato vicino a un minimo.

**Che cosa rendere piccolo.** La funzione da minimizzare è una dichiarazione di intenti. Nei modelli che imparano dai dati si aggiunge spesso un termine che penalizza i parametri grandi, $E+\alpha\sum w_i^2$: si rinuncia a un po' di precisione sui dati conosciuti in cambio di risposte più stabili su quelli nuovi. Il termine migliora anche il condizionamento, perché aggiunge $2\alpha$ a ogni autovalore dell'hessiana.

::: approfondimento Legge di Goodhart
Una celebre fabbrica di chiodi delle vignette sovietiche, premiata per il numero di pezzi, produceva spilli minuscoli; premiata per il peso, un solo chiodo enorme. L'economista Charles Goodhart formulò nel 1975 l'osservazione che porta il suo nome: una regolarità statistica tende a crollare quando la si usa per controllare. Chi ottimizza sa perché. Il minimo di una funzione si trova sfruttando tutto ciò che la funzione ha dimenticato di dire. Un algoritmo che massimizza i minuti passati su un'applicazione trova i minuti, e tace sul resto. Prima di scegliere il metodo conviene quindi chiedersi: se questa grandezza diventasse perfetta, sarei contento? Che cosa peggiorerebbe intanto? Le risposte diventano vincoli, e i vincoli hanno un moltiplicatore che dice quanto costano.
:::

## Le dimostrazioni {#dimostrazione}

**Il limite sul passo.** Nelle direzioni degli autovettori di $H$ una quadratica è $\tfrac12\sum\mu_iz_i^2$, e la discesa le tratta separatamente: $z_i\leftarrow(1-\eta\mu_i)\,z_i$. Si converge se $|1-\eta\mu_i|<1$ per ogni $i$, cioè $\eta<\tfrac2{\mu_i}$; la condizione più severa è quella di $M$. $\square$

**Il passo migliore.** Il fattore peggiore è $\max(|1-\eta m|,|1-\eta M|)$. Crescendo $\eta$ il primo cala e il secondo, oltre $\tfrac1M$, cresce: il massimo è più piccolo quando sono uguali, $1-\eta m=\eta M-1$, cioè $\eta=\tfrac2{m+M}$. Il fattore diventa $\tfrac{M-m}{M+m}=\tfrac{\kappa-1}{\kappa+1}$. $\square$

## Esempi svolti {#esempi}

::: esempio Stima del numero di passi
Con $\kappa=100$, quanti passi di discesa ben regolata riducono l'errore di un milione di volte?

**Il fattore.** $\tfrac{99}{101}=0{,}9802$ per passo.

**I passi.** $\tfrac{\ln10^6}{-\ln0{,}9802}=\tfrac{13{,}8}{0{,}0200}\approx691$.

**La regola.** Per $\kappa$ grande il numero di passi è circa $\tfrac\kappa2\ln\tfrac1\varepsilon$. Riscalare i dati, che può portare $\kappa$ da $100$ a $2$, vale più di un calcolatore cinquanta volte più veloce.
:::

::: esempio Dose ottimale di un fertilizzante
Un campo rende $R=40+0{,}8x-0{,}004x^2$ quintali con $x$ chili di concime. Il grano vale $25$ euro al quintale, il concime $2$ euro al chilo, e oltre $80$ chili l'acqua di falda ne risente. Quanto metterne?

**Massimizzare la resa.** $0{,}8-0{,}008x=0$: $100$ chili. È la risposta alla domanda sbagliata.

**Massimizzare il guadagno.** $25(0{,}8-0{,}008x)=2$: $x=90$.

**Con il vincolo.** $x\le80$ è attivo: si mettono $80$ chili, e $\lambda=25(0{,}8-0{,}64)-2=2$ euro al chilo è ciò a cui si rinuncia per proteggere la falda. Con quel numero si può discutere: è il prezzo implicito della tutela.
:::

Il programma conta i passi della discesa semplice e di quella con inerzia, entrambe con i parametri migliori, al crescere di $\kappa$.

```python La radice che fa risparmiare
from math import hypot, sqrt

def passi(k, eta, beta):
    x, y, vx, vy, n = 1.0, 1.0, 0.0, 0.0, 0
    while hypot(x, y) > 1e-6:
        vx, vy = beta * vx - eta * x, beta * vy - eta * k * y
        x, y, n = x + vx, y + vy, n + 1
    return n

print("kappa  semplice  inerzia")
for k in (10, 100, 1000, 10000):
    r = sqrt(k)
    semplice = passi(k, 2 / (1 + k), 0)
    inerzia = passi(k, (2 / (1 + r)) ** 2, ((r - 1) / (r + 1)) ** 2)
    print(f"{k:5}  {semplice:8}  {inerzia:7}")
>>> uscita
kappa  semplice  inerzia
   10        71       27
  100       709       95
 1000      7082      321
10000     70811     1074
```

Moltiplicando $\kappa$ per dieci la prima colonna si moltiplica per dieci, la seconda per circa tre.

## Gli errori tipici {#errori}

::: errore Lentezza attribuita al modello
Se una variabile va da $0$ a $1$ e un'altra da $0$ a $100\,000$, la valle è strettissima. Prima di cambiare algoritmo si portano le variabili alla stessa scala.
:::

::: errore Arresto basato sul solo valore
Un altopiano somiglia a un arrivo. Si controlla la lunghezza del gradiente, e quando si può si riparte da altri punti.
:::

::: errore Precisione superiore a quella dei dati
Se i dati hanno un errore del $5\%$, trovare il minimo con sei cifre è fatica sprecata. Vicino al fondo la funzione è piatta: soluzioni un po' diverse valgono quasi lo stesso, e si può scegliere fra loro con altri criteri.
:::

## Esercizi {#esercizi}

::: esercizio Passo massimo ammissibile [base]
Per $f=3x^2+\tfrac12y^2$ trova l'hessiana, $\kappa$, il passo massimo e quello migliore.
>>> soluzione
**L'hessiana.** Diagonale, con $6$ e $1$: $\kappa=6$.
---
**I passi.** Convergenza per $\eta<\tfrac13$. Il migliore è $\tfrac27=0{,}286$, con fattore $\tfrac57$ a ogni passo.
:::

::: esercizio Passo di Newton in due variabili [base]
Per $f=x^2+xy+2y^2-7y$ fai un passo di Newton da $(0,0)$. Perché è l'ultimo?
>>> soluzione
**I dati.** $\nabla f(0,0)=(0,-7)$, $H=\begin{pmatrix}2&1\\1&4\end{pmatrix}$, $\det H=7$.
---
**Il passo.** Si risolve $H\mathbf d=(0,7)$: $\mathbf d=\tfrac17(-7,14)=(-1,2)$.
---
**L'arrivo.** In $(-1,2)$: $f_x=-2+2=0$, $f_y=-1+8-7=0$. $f$ è quadratica, e il suo sviluppo al secondo ordine è lei stessa.
:::

::: esercizio Precondizionamento per cambio di scala [medio]
$f(x,y)=\tfrac12x^2+\tfrac12\cdot10\,000\,y^2$. Quale cambio di variabile la rende rotonda? Quanti passi si risparmiano, circa, per ridurre l'errore di mille volte?
>>> soluzione
**Il cambio.** $u=100y$: $f=\tfrac12(x^2+u^2)$, con $\kappa=1$.
---
**I passi prima.** Circa $\tfrac{10\,000}2\ln1000\approx34\,500$.
---
**I passi dopo.** Con $\eta=1$ uno solo. In pratica le direzioni strette raramente coincidono con gli assi, e serve una rotazione: è l'analisi delle componenti principali.
:::

::: esercizio Regolarizzazione quadratica [medio]
Per due dati quasi uguali l'errore è $E=(w_1+w_2-2)^2+(w_1+1{,}01w_2-2{,}02)^2$. Trova il minimo senza penalità, e spiega perché $E+0{,}1(w_1^2+w_2^2)$ dà una risposta più affidabile.
>>> soluzione
**Senza penalità.** I due quadrati si annullano insieme: $0{,}01w_2=0{,}02$, $w_2=2$, $w_1=0$. Se il secondo dato fosse $2{,}00$ si avrebbe $w_2=0$, $w_1=2$: un errore dell'$1\%$ capovolge la soluzione.
---
**Il motivo.** Lungo $w_1=-w_2$ la funzione è quasi piatta: un autovalore dell'hessiana è circa $8$, l'altro circa $5\cdot10^{-5}$, e $\kappa$ supera centomila.
---
**Con la penalità.** Gli autovalori diventano circa $8{,}2$ e $0{,}2$, $\kappa\approx41$. La soluzione è vicina a $w_1\approx w_2\approx0{,}98$, e cambia di poco se i dati cambiano di poco.
:::

::: esercizio Gradiente stocastico [avanzato]
$f(x)=\tfrac1n\sum_{i=1}^n\tfrac12(x-a_i)^2$. A ogni passo si sceglie un $a_i$ a caso e si fa $x\leftarrow x-\eta(x-a_i)$. Mostra che in media il passo è quello giusto e trova quanto oscilla $x$ a regime, se gli $a_i$ hanno varianza $\sigma^2$.
>>> soluzione
**La media.** La media di $x-a_i$ è $x-\bar a=f'(x)$: la stima è priva di distorsione.
---
**La varianza.** Posto $x'=(1-\eta)x+\eta a_i$, con $a_i$ indipendente da $x$: $V'=(1-\eta)^2V+\eta^2\sigma^2$.
---
**A regime.** $V=\tfrac{\eta}{2-\eta}\sigma^2\approx\tfrac\eta2\sigma^2$. Il punto continua a tremare attorno al minimo, tanto meno quanto più il passo è corto. Per questo il passo si riduce man mano che l'addestramento procede.
:::

## Hai capito? {#domande}

::: domanda Interpretazione del condizionamento
Due problemi hanno $\kappa=2$ e $\kappa=2000$. Che cosa si prevede?
( ) Il secondo ha molti minimi locali. | $\kappa$ descrive la forma della conca, che qui è una sola.
(x) La discesa semplice sul secondo è circa mille volte più lenta. | Il numero di passi cresce in proporzione a $\kappa$.
( ) Il secondo ha più variabili. | Con due variabili sole $\kappa$ può essere grande quanto si vuole.
:::

::: domanda Funzione del termine di inerzia
In una valle stretta l'inerzia aiuta perché:
( ) Trova la direzione dell'autovettore. | Usa soltanto i gradienti passati, senza calcolare autovettori.
( ) Rende più corti i passi. | Lungo l'asse li allunga.
(x) I rimbalzi laterali si compensano e l'avanzamento si accumula. | Sommando i passi recenti resta ciò che hanno in comune.
:::

::: domanda Obiettivo formale e obiettivo reale
Un algoritmo di consegne minimizza i chilometri e trova un piano in cui un autista lavora quattordici ore. Che cosa è andato storto?
( ) L'algoritmo si è fermato in un minimo locale. | Potrebbe avere trovato il migliore in assoluto, secondo ciò che gli è stato chiesto.
(x) Mancava un vincolo sulle ore. | La funzione taceva su ciò che conta, e l'ottimo ne ha approfittato.
( ) Il passo era troppo lungo. | Riguarda come si cerca, e qui è sbagliato che cosa si cerca.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il numero di condizionamento misura quanto è stretta la valle e quanti passi serviranno.
- Il passo deve stare sotto $\tfrac2M$; riscalare le variabili vale più che scegliere un metodo raffinato.
- L'inerzia riduce i passi da $\kappa$ a $\sqrt\kappa$.
- La funzione da minimizzare è una scelta: ciò che dimentica viene sacrificato.
:::

**Prima di questa lezione**: [Moltiplicatori di Lagrange](unit:ottimizzazione-libera-e-vincolata-3). Per la retropropagazione: [Propagazione delle incertezze e retropropagazione](unit:funzioni-di-piu-variabili-4).

**Dopo questa lezione**: [Integrale doppio e teorema di Fubini](unit:integrali-multipli-1).

**Per approfondire**: I. Goodfellow, Y. Bengio e A. Courville, *Deep Learning*, il capitolo 8; G. Goh, *Why Momentum Really Works*, Distill, 2017.
