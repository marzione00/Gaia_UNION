---
unit: serie-di-potenze-e-di-fourier-4
titolo: Identità di Parseval e campionamento
sottotitolo: Energia, campioni, compressione: la ricetta di un'onda messa al lavoro
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Aliasing nelle riprese cinematografiche
Nei film le ruote di una diligenza sembrano a volte ferme, a volte girano al contrario, mentre i cavalli corrono in avanti. Un registratore musicale, se il suono contiene frequenze troppo alte, ne inventa di basse che nessuno ha suonato. Sono lo stesso errore. Che cosa si perde quando si guarda un fenomeno continuo soltanto a istanti separati, e quando invece si perde niente?
:::

La ricetta di Fourier, nata per il calore, regge oggi quasi tutto ciò che viaggia su un cavo o si salva in un archivio. Dice quanta energia sta in ogni frequenza, e quindi che cosa si può buttare via. Dice quanto fitti devono essere i campioni di un suono. Trasforma equazioni difficili in moltiplicazioni. In questa lezione vediamo questi usi uno per uno, con i loro limiti.

## L'idea in parole {#idea}

::: idea Due descrizioni dello stesso oggetto
Un segnale si può descrivere istante per istante, oppure frequenza per frequenza. Le due descrizioni contengono la stessa informazione. Certe domande sono facili nella prima e difficili nella seconda, altre il contrario: il mestiere è passare dall'una all'altra.
:::

È la differenza fra una registrazione e uno spartito. La registrazione dice com'era la pressione dell'aria a ogni istante; lo spartito dice quali note suonano. Per abbassare i bassi di una registrazione servono conti lunghi, sullo spartito basta una gomma. Un equalizzatore passa allo spartito, corregge, e torna alla registrazione.

Il passaggio conserva l'energia. La media del quadrato di un'onda, che per un suono è la potenza, è la somma dei contributi delle singole armoniche. Se quasi tutta l'energia sta in poche di esse, si possono tenere quelle e dimenticare le altre.

L'analogia ha due limiti.

- Uno spartito dice anche quando suona ogni nota. La serie di Fourier descrive l'intero periodo in blocco; per seguire una melodia il suono si taglia in finestre brevi, e ciascuna ha la sua ricetta.
- Uno spartito è un riassunto. La ricetta completa è reversibile, senza alcuna perdita.

## L'esperimento guidato {#esperimento}

::: previsione Fenomeno di Gibbs
Con molte armoniche la somma copia quasi ovunque l'onda quadra, che vale al massimo $1$. Accanto al salto la somma supera $1$ di un poco. Con cento armoniche quel superamento:
( ) è cento volte più piccolo che con una
( ) sparisce del tutto
(x) è alto uguale, circa $0{,}18$, e più stretto
( ) cresce
>>> esito
Il picco si avvicina al salto, si assottiglia e resta alto $1{,}179$. Si chiama fenomeno di Gibbs. L'energia dell'errore va a zero, perché il ricciolo diventa sottilissimo; l'errore massimo no. È lo stesso contrasto fra convergenza in media e convergenza uniforme.
:::

::: laboratorio fourier
{"onda":"quadra","n":9,"singole":false,"scelte":["quadra","triangolo","impulso","dente"]}
---
Segui tre numeri mentre aggiungi armoniche: l'energia raccolta, lo scarto quadratico medio, il valore più alto della somma. Quali migliorano sempre e quale si ferma? Per ogni onda, quante armoniche bastano per il $95\%$ dell'energia?
:::

All'onda triangolare basta la prima armonica, alla quadra ne servono nove, di cui quattro nulle; il dente di sega e l'impulso ne chiedono una dozzina o quasi. Chi trasmette un segnale digitale, cioè una fila di onde quadre, sceglie proprio così la banda del canale: quanto basta perché zeri e uni restino distinguibili.

## Il formalismo {#formalismo}

::: legge Identità di Parseval
Se $f$ ha periodo $2\pi$ e quadrato integrabile,

$$\frac1{2\pi}\int_{-\pi}^\pi f(x)^2\,dx=\frac{a_0^2}4+\frac12\sum_{n=1}^\infty\big(a_n^2+b_n^2\big).$$
:::

È il teorema di Pitagora nello spazio delle funzioni: il quadrato della lunghezza è la somma dei quadrati delle componenti perpendicolari. Fermandosi a $N$ armoniche, l'energia che manca è esattamente quella dei termini lasciati fuori.

::: legge Teorema del campionamento
Un segnale le cui frequenze stanno tutte sotto $B$ è determinato dai suoi campioni, se questi sono presi a una frequenza $f_s>2B$. Con campioni più radi, una frequenza $f$ diventa indistinguibile da $|f-f_s|$.
:::

::: lettura Due onde, gli stessi campioni
{"w":412,"h":196,"items":[{"t":"line","p":[18.8,96,400.4,96],"c":"muted","w":1.4},{"t":"poly","pts":[[26.0,38.0],[26.7,38.4],[27.4,39.5],[28.2,41.3],[28.9,43.8],[29.6,47.0],[30.3,50.8],[31.0,55.2],[31.8,60.2],[32.5,65.5],[33.2,71.3],[33.9,77.4],[34.6,83.7],[35.4,90.2],[36.1,96.7],[36.8,103.3],[37.5,109.7],[38.2,116.0],[39.0,122.0],[39.7,127.7],[40.4,133.0],[41.1,137.8],[41.8,142.1],[42.6,145.7],[43.3,148.8],[44.0,151.2],[44.7,152.8],[45.4,153.8],[46.2,154.0],[46.9,153.4],[47.6,152.2],[48.3,150.2],[49.0,147.5],[49.8,144.2],[50.5,140.2],[51.2,135.7],[51.9,130.7],[52.6,125.2],[53.4,119.4],[54.1,113.2],[54.8,106.9],[55.5,100.4],[56.2,93.8],[57.0,87.3],[57.7,80.9],[58.4,74.6],[59.1,68.7],[59.8,63.1],[60.6,57.9],[61.3,53.2],[62.0,49.1],[62.7,45.5],[63.4,42.6],[64.2,40.4],[64.9,38.9],[65.6,38.1],[66.3,38.1],[67.0,38.8],[67.8,40.2],[68.5,42.3],[69.2,45.2],[69.9,48.7],[70.6,52.7],[71.4,57.4],[72.1,62.5],[72.8,68.1],[73.5,74.0],[74.2,80.2],[75.0,86.6],[75.7,93.1],[76.4,99.6],[77.1,106.2],[77.8,112.5],[78.6,118.7],[79.3,124.6],[80.0,130.1],[80.7,135.2],[81.4,139.7],[82.2,143.8],[82.9,147.2],[83.6,149.9],[84.3,152.0],[85.0,153.3],[85.8,154.0],[86.5,153.8],[87.2,153.0],[87.9,151.4],[88.6,149.1],[89.4,146.1],[90.1,142.5],[90.8,138.3],[91.5,133.5],[92.2,128.3],[93.0,122.7],[93.7,116.7],[94.4,110.4],[95.1,104.0],[95.8,97.5],[96.6,90.9],[97.3,84.4],[98.0,78.1],[98.7,72.0],[99.4,66.2],[100.2,60.7],[100.9,55.8],[101.6,51.3],[102.3,47.4],[103.0,44.2],[103.8,41.6],[104.5,39.6],[105.2,38.5],[105.9,38.0],[106.6,38.3],[107.4,39.3],[108.1,41.1],[108.8,43.5],[109.5,46.6],[110.2,50.4],[111.0,54.7],[111.7,59.6],[112.4,64.9],[113.1,70.6],[113.8,76.7],[114.6,83.0],[115.3,89.5],[116.0,96.0],[116.7,102.5],[117.4,109.0],[118.2,115.3],[118.9,121.4],[119.6,127.1],[120.3,132.4],[121.0,137.3],[121.8,141.6],[122.5,145.4],[123.2,148.5],[123.9,150.9],[124.6,152.7],[125.4,153.7],[126.1,154.0],[126.8,153.5],[127.5,152.4],[128.2,150.4],[129.0,147.8],[129.7,144.6],[130.4,140.7],[131.1,136.2],[131.8,131.3],[132.6,125.8],[133.3,120.0],[134.0,113.9],[134.7,107.6],[135.4,101.1],[136.2,94.5],[136.9,88.0],[137.6,81.6],[138.3,75.3],[139.0,69.3],[139.8,63.7],[140.5,58.5],[141.2,53.7],[141.9,49.5],[142.6,45.9],[143.4,42.9],[144.1,40.6],[144.8,39.0],[145.5,38.2],[146.2,38.0],[147.0,38.7],[147.7,40.0],[148.4,42.1],[149.1,44.8],[149.8,48.2],[150.6,52.3],[151.3,56.8],[152.0,61.9],[152.7,67.4],[153.4,73.3],[154.2,79.5],[154.9,85.8],[155.6,92.4],[156.3,98.9],[157.0,105.4],[157.8,111.8],[158.5,118.0],[159.2,123.9],[159.9,129.5],[160.6,134.6],[161.4,139.3],[162.1,143.3],[162.8,146.8],[163.5,149.7],[164.2,151.8],[165.0,153.2],[165.7,153.9],[166.4,153.9],[167.1,153.1],[167.8,151.6],[168.6,149.4],[169.3,146.5],[170.0,142.9],[170.7,138.8],[171.4,134.1],[172.2,128.9],[172.9,123.3],[173.6,117.4],[174.3,111.1],[175.0,104.7],[175.8,98.2],[176.5,91.6],[177.2,85.1],[177.9,78.8],[178.6,72.6],[179.4,66.8],[180.1,61.3],[180.8,56.3],[181.5,51.8],[182.2,47.8],[183.0,44.5],[183.7,41.8],[184.4,39.8],[185.1,38.6],[185.8,38.0],[186.6,38.2],[187.3,39.2],[188.0,40.8],[188.7,43.2],[189.4,46.3],[190.2,49.9],[190.9,54.2],[191.6,59.0],[192.3,64.3],[193.0,70.0],[193.8,76.0],[194.5,82.3],[195.2,88.7],[195.9,95.3],[196.6,101.8],[197.4,108.3],[198.1,114.6],[198.8,120.7],[199.5,126.5],[200.2,131.8],[201.0,136.8],[201.7,141.2],[202.4,145.0],[203.1,148.2],[203.8,150.7],[204.6,152.5],[205.3,153.6],[206.0,154.0],[206.7,153.6],[207.4,152.5],[208.2,150.7],[208.9,148.2],[209.6,145.0],[210.3,141.2],[211.0,136.8],[211.8,131.8],[212.5,126.5],[213.2,120.7],[213.9,114.6],[214.6,108.3],[215.4,101.8],[216.1,95.3],[216.8,88.7],[217.5,82.3],[218.2,76.0],[219.0,70.0],[219.7,64.3],[220.4,59.0],[221.1,54.2],[221.8,49.9],[222.6,46.3],[223.3,43.2],[224.0,40.8],[224.7,39.2],[225.4,38.2],[226.2,38.0],[226.9,38.6],[227.6,39.8],[228.3,41.8],[229.0,44.5],[229.8,47.8],[230.5,51.8],[231.2,56.3],[231.9,61.3],[232.6,66.8],[233.4,72.6],[234.1,78.8],[234.8,85.1],[235.5,91.6],[236.2,98.2],[237.0,104.7],[237.7,111.1],[238.4,117.4],[239.1,123.3],[239.8,128.9],[240.6,134.1],[241.3,138.8],[242.0,142.9],[242.7,146.5],[243.4,149.4],[244.2,151.6],[244.9,153.1],[245.6,153.9],[246.3,153.9],[247.0,153.2],[247.8,151.8],[248.5,149.7],[249.2,146.8],[249.9,143.3],[250.6,139.3],[251.4,134.6],[252.1,129.5],[252.8,123.9],[253.5,118.0],[254.2,111.8],[255.0,105.4],[255.7,98.9],[256.4,92.4],[257.1,85.8],[257.8,79.5],[258.6,73.3],[259.3,67.4],[260.0,61.9],[260.7,56.8],[261.4,52.3],[262.2,48.2],[262.9,44.8],[263.6,42.1],[264.3,40.0],[265.0,38.7],[265.8,38.0],[266.5,38.2],[267.2,39.0],[267.9,40.6],[268.6,42.9],[269.4,45.9],[270.1,49.5],[270.8,53.7],[271.5,58.5],[272.2,63.7],[273.0,69.3],[273.7,75.3],[274.4,81.6],[275.1,88.0],[275.8,94.5],[276.6,101.1],[277.3,107.6],[278.0,113.9],[278.7,120.0],[279.4,125.8],[280.2,131.3],[280.9,136.2],[281.6,140.7],[282.3,144.6],[283.0,147.8],[283.8,150.4],[284.5,152.4],[285.2,153.5],[285.9,154.0],[286.6,153.7],[287.4,152.7],[288.1,150.9],[288.8,148.5],[289.5,145.4],[290.2,141.6],[291.0,137.3],[291.7,132.4],[292.4,127.1],[293.1,121.4],[293.8,115.3],[294.6,109.0],[295.3,102.5],[296.0,96.0],[296.7,89.5],[297.4,83.0],[298.2,76.7],[298.9,70.6],[299.6,64.9],[300.3,59.6],[301.0,54.7],[301.8,50.4],[302.5,46.6],[303.2,43.5],[303.9,41.1],[304.6,39.3],[305.4,38.3],[306.1,38.0],[306.8,38.5],[307.5,39.6],[308.2,41.6],[309.0,44.2],[309.7,47.4],[310.4,51.3],[311.1,55.8],[311.8,60.7],[312.6,66.2],[313.3,72.0],[314.0,78.1],[314.7,84.4],[315.4,90.9],[316.2,97.5],[316.9,104.0],[317.6,110.4],[318.3,116.7],[319.0,122.7],[319.8,128.3],[320.5,133.5],[321.2,138.3],[321.9,142.5],[322.6,146.1],[323.4,149.1],[324.1,151.4],[324.8,153.0],[325.5,153.8],[326.2,154.0],[327.0,153.3],[327.7,152.0],[328.4,149.9],[329.1,147.2],[329.8,143.8],[330.6,139.7],[331.3,135.2],[332.0,130.1],[332.7,124.6],[333.4,118.7],[334.2,112.5],[334.9,106.2],[335.6,99.6],[336.3,93.1],[337.0,86.6],[337.8,80.2],[338.5,74.0],[339.2,68.1],[339.9,62.5],[340.6,57.4],[341.4,52.7],[342.1,48.7],[342.8,45.2],[343.5,42.3],[344.2,40.2],[345.0,38.8],[345.7,38.1],[346.4,38.1],[347.1,38.9],[347.8,40.4],[348.6,42.6],[349.3,45.5],[350.0,49.1],[350.7,53.2],[351.4,57.9],[352.2,63.1],[352.9,68.7],[353.6,74.6],[354.3,80.9],[355.0,87.3],[355.8,93.8],[356.5,100.4],[357.2,106.9],[357.9,113.2],[358.6,119.4],[359.4,125.2],[360.1,130.7],[360.8,135.7],[361.5,140.2],[362.2,144.2],[363.0,147.5],[363.7,150.2],[364.4,152.2],[365.1,153.4],[365.8,154.0],[366.6,153.8],[367.3,152.8],[368.0,151.2],[368.7,148.8],[369.4,145.7],[370.2,142.1],[370.9,137.8],[371.6,133.0],[372.3,127.7],[373.0,122.0],[373.8,116.0],[374.5,109.7],[375.2,103.3],[375.9,96.7],[376.6,90.2],[377.4,83.7],[378.1,77.4],[378.8,71.3],[379.5,65.5],[380.2,60.2],[381.0,55.2],[381.7,50.8],[382.4,47.0],[383.1,43.8],[383.8,41.3],[384.6,39.5],[385.3,38.4],[386.0,38.0]],"c":"muted","w":1.8,"parte":"a"},{"t":"poly","pts":[[26.0,38.0],[29.6,38.1],[33.2,38.5],[36.8,39.0],[40.4,39.8],[44.0,40.8],[47.6,42.1],[51.2,43.5],[54.8,45.2],[58.4,47.0],[62.0,49.1],[65.6,51.3],[69.2,53.7],[72.8,56.3],[76.4,59.0],[80.0,61.9],[83.6,64.9],[87.2,68.1],[90.8,71.3],[94.4,74.6],[98.0,78.1],[101.6,81.6],[105.2,85.1],[108.8,88.7],[112.4,92.4],[116.0,96.0],[119.6,99.6],[123.2,103.3],[126.8,106.9],[130.4,110.4],[134.0,113.9],[137.6,117.4],[141.2,120.7],[144.8,123.9],[148.4,127.1],[152.0,130.1],[155.6,133.0],[159.2,135.7],[162.8,138.3],[166.4,140.7],[170.0,142.9],[173.6,145.0],[177.2,146.8],[180.8,148.5],[184.4,149.9],[188.0,151.2],[191.6,152.2],[195.2,153.0],[198.8,153.5],[202.4,153.9],[206.0,154.0],[209.6,153.9],[213.2,153.5],[216.8,153.0],[220.4,152.2],[224.0,151.2],[227.6,149.9],[231.2,148.5],[234.8,146.8],[238.4,145.0],[242.0,142.9],[245.6,140.7],[249.2,138.3],[252.8,135.7],[256.4,133.0],[260.0,130.1],[263.6,127.1],[267.2,123.9],[270.8,120.7],[274.4,117.4],[278.0,113.9],[281.6,110.4],[285.2,106.9],[288.8,103.3],[292.4,99.6],[296.0,96.0],[299.6,92.4],[303.2,88.7],[306.8,85.1],[310.4,81.6],[314.0,78.1],[317.6,74.6],[321.2,71.3],[324.8,68.1],[328.4,64.9],[332.0,61.9],[335.6,59.0],[339.2,56.3],[342.8,53.7],[346.4,51.3],[350.0,49.1],[353.6,47.0],[357.2,45.2],[360.8,43.5],[364.4,42.1],[368.0,40.8],[371.6,39.8],[375.2,39.0],[378.8,38.5],[382.4,38.1],[386.0,38.0]],"c":"force2","w":3.2,"parte":"b"},{"t":"circle","p":[26.0,38.0,5.5],"c":"force","parte":"c"},{"t":"circle","p":[62.0,49.1,5.5],"c":"force","parte":"c"},{"t":"circle","p":[98.0,78.1,5.5],"c":"force","parte":"c"},{"t":"circle","p":[134.0,113.9,5.5],"c":"force","parte":"c"},{"t":"circle","p":[170.0,142.9,5.5],"c":"force","parte":"c"},{"t":"circle","p":[206.0,154.0,5.5],"c":"force","parte":"c"},{"t":"circle","p":[242.0,142.9,5.5],"c":"force","parte":"c"},{"t":"circle","p":[278.0,113.9,5.5],"c":"force","parte":"c"},{"t":"circle","p":[314.0,78.1,5.5],"c":"force","parte":"c"},{"t":"circle","p":[350.0,49.1,5.5],"c":"force","parte":"c"},{"t":"circle","p":[386.0,38.0,5.5],"c":"force","parte":"c"},{"t":"text","p":[78,184],"s":"onda vera","c":"muted","size":15,"parte":"a"},{"t":"text","p":[196,184],"s":"campioni","c":"force","size":15,"parte":"c"},{"t":"text","p":[322,184],"s":"onda apparente","c":"force2","size":15,"parte":"b"}]}
---
$$\parte{a}{f=9}\qquad\parte{c}{f_s=10}\qquad\parte{b}{|f-f_s|=1}$$

[a] $f=9$ : l'onda vera: nove oscillazioni al secondo
[c] $f_s=10$ : dieci fotografie al secondo, troppo poche per seguirla
[b] $|f-f_s|=1$ : l'onda lenta che passa per gli stessi punti, ed è quella che si vede
:::

Le ruote del film sono questo. Con ventiquattro fotogrammi al secondo, una ruota i cui raggi tornano in posizione poco meno di ventiquattro volte al secondo appare ruotare lentamente all'indietro. Nell'audio digitale si campiona a $44{,}1$ kHz perché l'orecchio arriva a circa $20$, e prima di campionare un filtro elimina tutto ciò che sta più in alto: dopo, l'inganno sarebbe irreparabile.

Con $N$ campioni la ricetta ha $N$ ingredienti, e si chiama **trasformata discreta di Fourier**: $X_k=\sum_{j=0}^{N-1}s_j\,e^{-2\pi ijk/N}$. È un prodotto fra una matrice e un vettore, e costa $N^2$ moltiplicazioni. La **trasformata veloce** arriva allo stesso risultato con circa $N\log_2N$: per un milione di campioni, venti milioni di operazioni invece di mille miliardi.

| Uso | Che cosa si fa alle armoniche |
|---|---|
| filtro | si moltiplica ciascuna per un fattore |
| compressione | si tengono le più grandi, si arrotondano |
| derivata | l'armonica $n$ si moltiplica per $n$ |
| calore in un anello | l'armonica $n$ si smorza come $e^{-n^2kt}$ |

::: approfondimento Trasformata veloce di Fourier
Nel 1965 James Cooley e John Tukey pubblicarono la trasformata veloce. Una delle spinte veniva dalla guerra fredda: per vietare gli esperimenti nucleari sotterranei bisognava riconoscerli dai sismogrammi, e servivano analisi di frequenza rapide su molti strumenti. Il metodo si diffuse in pochi anni in ogni laboratorio. Più tardi si scoprì che Gauss lo aveva usato attorno al 1805 per interpolare l'orbita di un asteroide, due anni prima della memoria di Fourier, in un manoscritto in latino pubblicato dopo la sua morte e rimasto a lungo inosservato. L'idea è dividere i campioni in pari e dispari, trasformare le due metà e ricomporle: la stessa strategia dell'ordinamento per fusione. La versione quantistica di questa trasformata sta al centro dell'algoritmo di Shor.
:::

## Le dimostrazioni {#dimostrazione}

**Parseval, per una somma finita.** Sia $f=\tfrac{a_0}2+\sum_{n\le N}(a_n\cos nx+b_n\sin nx)$. Nel quadrato i prodotti fra armoniche diverse hanno integrale zero su un periodo. Restano i quadrati, con media $\tfrac12$ ciascuno, e la costante $\tfrac{a_0^2}4$. Per le serie infinite si passa al limite. $\square$

**L'inganno dei campioni.** Agli istanti $t_j=\tfrac j{f_s}$ si ha $\cos(2\pi ft_j)=\cos\left(2\pi\tfrac{f}{f_s}j\right)$. Togliere $2\pi j$ all'angolo, che è un numero intero di giri, lascia il valore uguale: $\cos\left(2\pi\tfrac{f-f_s}{f_s}j\right)$. Quindi $f$ e $|f-f_s|$ danno gli stessi numeri, e nessun calcolo successivo può separarle. $\square$

## Esempi svolti {#esempi}

::: esempio Energia delle prime armoniche
Che parte dell'energia dell'onda quadra sta nelle prime tre armoniche diverse da zero?

**Il totale.** La media di $f^2$ è $1$.

**I contributi.** $\tfrac12b_n^2=\tfrac8{\pi^2n^2}$: per $n=1,3,5$ valgono $0{,}8106$, $0{,}0901$, $0{,}0324$.

**Il risultato.** Il $93{,}3\%$ dell'energia in tre numeri. Il restante $6{,}7\%$ è sparso su infinite frequenze, e tiene dritti gli spigoli.
:::

::: esempio Equazione del calore su un anello
In un anello di metallo la temperatura $u(x,t)$ obbedisce a $u_t=k\,u_{xx}$. All'inizio $u=10\sin x+4\sin5x$. Come evolve?

**Un'armonica alla volta.** Si prova $u=c(t)\sin nx$: l'equazione diventa $c'=-n^2k\,c$, con soluzione $c(t)=c(0)e^{-n^2kt}$.

**La somma.** $u=10e^{-kt}\sin x+4e^{-25kt}\sin5x$. Un'equazione alle derivate parziali è diventata una lista di equazioni indipendenti.

**La lettura.** Quando la prima armonica si è dimezzata, la quinta è ridotta di $2^{25}$ volte. Le asperità fini spariscono quasi subito, e per questo è impossibile risalire dal presente freddo al dettaglio di partenza.
:::

Il programma nasconde due note in un segnale rumoroso, calcola la trasformata discreta e le ritrova.

```python Due note nel rumore
import cmath
import random
from math import pi, sin

random.seed(3)
N = 64
segnale = [
    sin(2 * pi * 5 * j / N) + 0.5 * sin(2 * pi * 12 * j / N) + random.gauss(0, 0.4) for j in range(N)
]

ampiezza = {}
for k in range(1, N // 2):
    X = sum(s * cmath.exp(-2j * pi * j * k / N) for j, s in enumerate(segnale))
    ampiezza[k] = 2 * abs(X) / N

prime = sorted(ampiezza, key=ampiezza.get, reverse=True)[:4]
for k in prime:
    print(f"frequenza {k:2}: {ampiezza[k]:.2f}", "#" * round(20 * ampiezza[k]))
>>> uscita
frequenza  5: 0.93 ###################
frequenza 12: 0.44 #########
frequenza 28: 0.19 ####
frequenza  4: 0.19 ####
```

Le due note emergono con ampiezze vicine a $1$ e a $0{,}5$. Il rumore, che nel tempo sommergeva la seconda, si distribuisce fra tutte le frequenze e in ciascuna resta basso.

## Gli errori tipici {#errori}

::: errore Campionamento alla frequenza limite
Con $f_s=2f$ si può cadere sempre negli zeri dell'onda e registrare silenzio. La condizione è stretta, $f_s>2B$, e in pratica si lascia un margine.
:::

::: errore Filtro applicato dopo il campionamento
Una frequenza ripiegata cade fra quelle buone, con lo stesso aspetto. Il filtro va messo prima del campionatore.
:::

::: errore Armoniche aggiunte contro il picco di Gibbs
Il picco di Gibbs resta alto $0{,}18$ con qualunque numero di armoniche. Si attenua abbassando gradualmente le ultime invece di troncarle di colpo, e accettando un salto meno ripido.
:::

## Esercizi {#esercizi}

::: esercizio Frequenza apparente di un ultrasuono [base]
Un ultrasuono di $30$ kHz arriva a un convertitore che campiona a $44{,}1$ kHz senza filtro. Quale nota si registra?
>>> soluzione
**Il controllo.** $44{,}1<2\cdot30$: i campioni sono troppo radi.
---
**La frequenza apparente.** $|30-44{,}1|=14{,}1$ kHz, ben udibile. Il filtro d'ingresso serve a questo.
:::

::: esercizio Somma dei reciproci dei quadrati dispari [base]
Applica Parseval all'onda quadra e trova $1+\tfrac1{3^2}+\tfrac1{5^2}+\dots$
>>> soluzione
**L'identità.** $1=\tfrac12\cdot\tfrac{16}{\pi^2}\left(1+\tfrac19+\tfrac1{25}+\dots\right)$.
---
**La somma.** $\tfrac{\pi^2}8\approx1{,}2337$.
:::

::: esercizio Effetto di un filtro sulla regolarità [medio]
Un circuito attenua la frequenza $n$ del fattore $\tfrac1{\sqrt{1+n^2}}$. Riceve l'onda quadra $\tfrac4\pi\sum\tfrac{\sin nx}n$ con $n$ dispari. Confronta la terza armonica con la prima, prima e dopo.
>>> soluzione
**Prima.** Il rapporto è $\tfrac13=33\%$.
---
**I fattori.** $\tfrac1{\sqrt2}=0{,}707$ e $\tfrac1{\sqrt{10}}=0{,}316$.
---
**Dopo.** $\tfrac13\cdot\tfrac{0{,}316}{0{,}707}=15\%$. Le ampiezze calano ora circa come $\tfrac1{n^2}$, e i salti sono diventati rampe: l'uscita somiglia a un'onda triangolare.
:::

::: esercizio Decadimento selettivo delle armoniche [medio]
Nell'anello dell'esempio l'inizio è $u=\sin x+\sin3x$. Dopo quanto tempo la terza armonica è l'$1\%$ della prima?
>>> soluzione
**Il rapporto.** $\tfrac{e^{-9kt}}{e^{-kt}}=e^{-8kt}$.
---
**Il tempo.** $8kt=\ln100$, quindi $kt=0{,}576$. In quel momento la prima vale ancora $e^{-0{,}576}=0{,}56$: ogni distribuzione di temperatura, prima di spegnersi, diventa una sinusoide.
:::

::: esercizio Complessità della trasformata veloce [avanzato]
Mostra che la trasformata di $N$ campioni si ottiene da due trasformate di $\tfrac N2$ campioni, e che il costo soddisfa $T(N)=2T\left(\tfrac N2\right)+cN$. Quanto vale $T(N)$ per $N=2^m$?
>>> soluzione
**Pari e dispari.** $X_k=\sum_js_{2j}\,w^{2jk}+w^k\sum_js_{2j+1}\,w^{2jk}$, con $w=e^{-2\pi i/N}$.
---
**Le due metà.** $w^2=e^{-2\pi i/(N/2)}$: le due somme sono trasformate di $\tfrac N2$ campioni, $P_k$ e $D_k$. Poiché $w^{k+N/2}=-w^k$, si ha $X_k=P_k+w^kD_k$ e $X_{k+N/2}=P_k-w^kD_k$.
---
**Il costo.** Ricomporre costa un multiplo di $N$, su ognuno degli $m=\log_2N$ livelli: $T(N)=cN\log_2N+N\,T(1)$.
:::

## Hai capito? {#domande}

::: domanda Errore quadratico e numero di armoniche
Si tengono $N$ armoniche di un'onda. Passando a $N+1$, lo scarto quadratico medio:
( ) Può crescere, se la nuova armonica è sbagliata. | Il coefficiente di Fourier è il migliore possibile, al peggio zero.
(x) Cala o resta uguale. | Si toglie la quantità $\tfrac12(a_{N+1}^2+b_{N+1}^2)$, che è positiva o nulla.
( ) Si dimezza. | Dipende da quanta energia sta nella nuova armonica.
:::

::: domanda Ruota apparentemente ferma
Un film ha $24$ fotogrammi al secondo. Una ruota con $8$ raggi uguali appare ferma. Quale velocità è compatibile?
( ) Soltanto zero. | Una rotazione che riporta un raggio sul vicino è invisibile.
(x) $3$ giri al secondo. | Fra due fotogrammi la ruota fa $\tfrac3{24}=\tfrac18$ di giro, e ogni raggio prende il posto del successivo.
( ) $4$ giri al secondo. | In un fotogramma farebbe un sesto di giro, che con $8$ raggi si vede.
:::

::: domanda Regolarità e compressione
Una fotografia di un cielo sfumato si comprime molto meglio di una pagina di testo stampato, con lo stesso metodo a frequenze. Perché?
( ) Il cielo ha meno pixel. | A parità di dimensioni il numero di pixel è lo stesso.
( ) Il testo ha più colori. | Di solito ne ha due.
(x) Il testo è fatto di salti, e la sua energia è sparsa su molte frequenze. | Le sfumature stanno in poche frequenze basse; i bordi netti ne chiedono molte alte.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'energia di un'onda è la somma delle energie delle sue armoniche.
- Per fedeltà si campiona oltre il doppio della frequenza più alta, dopo avere filtrato.
- Troncare una serie lascia un ricciolo accanto ai salti, alto uguale per sempre.
- Nella descrizione a frequenze derivare è moltiplicare: molte equazioni si separano.
:::

**Prima di questa lezione**: [Serie di Fourier](unit:serie-di-potenze-e-di-fourier-3).

**Dopo questa lezione**: [Equazioni differenziali e problema di Cauchy](unit:equazioni-differenziali-1). Per l'uso delle stesse idee sui dati: [Compressione, raccomandazione, condizionamento](unit:decomposizione-ai-valori-singolari-4). Per la stessa trasformata eseguita sulle ampiezze di uno stato: [Periodicità e trasformata di Fourier](unit:trasformata-di-fourier-quantistica-1); [Ricarica dei dati e serie di Fourier](unit:apprendimento-automatico-quantistico-3).

**Per approfondire**: C. E. Shannon, *Communication in the Presence of Noise*, 1949; T. W. Körner, *Fourier Analysis*, i primi venti capitoli.
