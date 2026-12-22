---
id: m03
titolo: La bassa marea della miniera Paca
sottotitolo: Capitolo di approfondimento sulla miniera costiera che lavora soltanto con la bassa marea, dove due componenti misurate si fondono in una sola sinusoide, per imparare le formule di addizione, di duplicazione e di bisezione, le equazioni goniometriche con le loro famiglie di soluzioni, la selezione in un intervallo e le disequazioni
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:miniera
concetti: formule di addizione; duplicazione e bisezione; equazioni goniometriche; selezione delle soluzioni in un intervallo; disequazioni goniometriche; sinusoidi, ampiezza, periodo e fase
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «Le identità come conseguenze delle rotazioni», con il sottoparagrafo «Duplicazione e bisezione», «Equazioni e famiglie di soluzioni», con i sottoparagrafi «Ricondurre un'equazione a un rapporto noto» e «Selezione degli angoli in un intervallo», «Disequazioni goniometriche» e «Dal cerchio al tempo: costruire una sinusoide»; i dati del mareografo sono di fantasia
---
## Il lavoro con la marea {#marea}

Nella Fodina Paca dodici persone estraggono minerale dai fondali costieri vicino a {{colonia}}. I fondali emergono soltanto con la bassa marea, e i rover possono lavorarci quando l'acqua sopra il punto di scavo scende sotto un metro. Il capo della miniera vuole sapere in anticipo quando si aprono le finestre di lavoro, e chiede aiuto a Corrado Pallavicini, che gestisce il mareografo del porto. Ottavia Lanzoni porta la classe alla miniera, perché la risposta richiede quasi tutta la trigonometria.

Il mareografo registra l'altezza dell'acqua sul punto di scavo. Le registrazioni mostrano un ciclo che si ripete ogni 17,4 ore circa: poco più di metà del giorno del pianeta, che dura {{dayH|1}} ore, perché mentre il pianeta ruota anche la luna si sposta lungo la sua orbita. Con il tempo $t$ in ore e la pulsazione $\omega=2\pi/17{,}4\approx0{,}361$ radianti all'ora, Corrado ha adattato ai dati la funzione
$$h(t)=2+0{,}9\cos(\omega t)+1{,}2\sin(\omega t),$$
con l'altezza in metri e $t=0$ all'inizio della registrazione. Le maree reali sommano molte componenti, legate alla luna, alla stella e alla forma della costa; il modello di Corrado ne conserva una sola, la più ampia.

## Due componenti, una sola onda {#componenti}

Nicolò Fabbriani chiede quale sia l'altezza massima e quando cada la bassa marea, perché con due termini la funzione è difficile da leggere. Ottavia mostra che la somma di un coseno e di un seno con la stessa pulsazione è ancora una sinusoide, con un'ampiezza e una fase da trovare. Si cerca di scrivere
$$0{,}9\cos(\omega t)+1{,}2\sin(\omega t)=R\cos(\omega t-\varphi).$$

Per sviluppare il secondo membro serve la formula di addizione del coseno: $\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$. Con $\alpha=\omega t$ e $\beta=\varphi$ il secondo membro diventa $R\cos\varphi\cos(\omega t)+R\sin\varphi\sin(\omega t)$, e confrontando i coefficienti:
$$R\cos\varphi=0{,}9,\qquad R\sin\varphi=1{,}2.$$
Elevando al quadrato e sommando, per la relazione fondamentale, $R^2=0{,}81+1{,}44=2{,}25$, quindi $R=1{,}5$. Il coseno e il seno di $\varphi$ sono positivi, $0{,}6$ e $0{,}8$, quindi $\varphi$ sta nel primo quadrante, e $\tan\varphi=1{,}2/0{,}9=\tfrac43$ dà $\varphi\approx0{,}927$ radianti, circa $53{,}1°$. La marea è
$$h(t)=2+1{,}5\cos(\omega t-\varphi).$$
Il livello medio è 2 metri, l'ampiezza 1,5. L'acqua oscilla fra 0,5 e 3,5 metri, e l'alta marea cade quando $\omega t=\varphi$, cioè a $t=\varphi/\omega\approx2{,}57$ ore; la bassa marea mezzo periodo dopo, a circa 11,27 ore.

## Le formule di addizione e le loro conseguenze {#formule}

Ottavia riassume le formule di addizione, che saranno dimostrate a parte con una rotazione:
$$\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta,\qquad\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta.$$
Con i valori notevoli si ottengono altri valori esatti: $\sin75°=\sin(45°+30°)=\tfrac{\sqrt2}2\cdot\tfrac{\sqrt3}2+\tfrac{\sqrt2}2\cdot\tfrac12=\tfrac{\sqrt6+\sqrt2}4\approx0{,}966$.

Ponendo $\alpha=\beta=x$ si ottengono le formule di duplicazione:
$$\sin2x=2\sin x\cos x,\qquad\cos2x=\cos^2x-\sin^2x=1-2\sin^2x=2\cos^2x-1.$$
Risolvendo le ultime due rispetto ai quadrati si ottengono le formule di bisezione, $\sin^2(x/2)=(1-\cos x)/2$ e $\cos^2(x/2)=(1+\cos x)/2$. Il segno della radice si sceglie in base al quadrante di $x/2$: per esempio $\cos15°=\sqrt{(1+\cos30°)/2}\approx0{,}966$, con il segno positivo perché $15°$ sta nel primo quadrante. Nicolò nota che $\cos15°$ e $\sin75°$ coincidono, come devono, perché i due angoli sono complementari.

Un'ultima conseguenza permette di esprimere seno e coseno con una sola variabile. Ponendo $t=\tan(x/2)$, le formule di duplicazione e la relazione $1+\tan^2(x/2)=1/\cos^2(x/2)$ danno
$$\sin x=\frac{2t}{1+t^2},\qquad\cos x=\frac{1-t^2}{1+t^2}.$$
La sostituzione trasforma un'equazione in seno e coseno in un'equazione algebrica in $t$. Esclude però gli angoli $x=\pi+2k\pi$, dove la tangente di $x/2$ manca, e quegli angoli vanno controllati a parte nell'equazione di partenza.

## Quando la marea scende a un metro {#equazione}

Il capo della miniera vuole sapere quando l'acqua scende esattamente a un metro. L'equazione è
$$2+1{,}5\cos(\omega t-\varphi)=1\quad\Longleftrightarrow\quad\cos(\omega t-\varphi)=-\tfrac23.$$
Ottavia ricorda il metodo: prima si cercano tutte le soluzioni in un giro, poi si aggiunge la periodicità. Chiamando $u=\omega t-\varphi$, sulla circonferenza goniometrica i punti con ascissa $-\tfrac23$ sono due, simmetrici rispetto all'asse orizzontale, con angoli $\pm\beta$, dove $\beta=\arccos(-\tfrac23)\approx2{,}301$ radianti, circa $131{,}8°$. Tutte le soluzioni sono
$$u=\pm\beta+2k\pi,\qquad k\in\mathbb Z.$$
Tornando al tempo, $\omega t=\varphi\pm\beta+2k\pi$, e dividendo per $\omega$, termine periodico compreso:
$$t=\frac{\varphi+\beta}\omega+k\cdot17{,}4\quad\text{oppure}\quad t=\frac{\varphi-\beta}\omega+k\cdot17{,}4.$$
La prima famiglia parte da circa 8,94 ore, quando l'acqua scende sotto il metro; la seconda, per $k=1$, dà circa 13,60 ore, quando risale. Ottavia fa disegnare alla classe le due successioni di istanti su una retta del tempo: ogni famiglia avanza di 17,4 ore a ogni passo, e le due si alternano.

Se nell'equazione il numero a destra fosse stato minore di $-1$, per esempio se l'acqua dovesse scendere a 0,3 metri, l'equazione $\cos u=-\tfrac{17}{15}$ resterebbe priva di soluzioni reali, perché la marea non scende mai così in basso.

## Le finestre di lavoro {#disequazione}

I rover lavorano quando $h(t)\le1$, cioè quando $\cos u\le-\tfrac23$. Sulla circonferenza, i punti con ascissa minore o uguale a $-\tfrac23$ formano l'arco a sinistra, fra gli angoli $\beta$ e $2\pi-\beta$. In un giro la disequazione vale per $\beta\le u\le2\pi-\beta$, e in generale per
$$\beta+2k\pi\le\omega t-\varphi\le2\pi-\beta+2k\pi.$$
Nel primo ciclo la finestra va da circa 8,94 a circa 13,60 ore: dura circa 4,66 ore ed è centrata sulla bassa marea delle 11,27. Gli estremi sono inclusi, perché la disuguaglianza è larga e in quegli istanti l'acqua vale esattamente un metro.

Nicolò verifica con un istante interno, $t=11$: l'angolo $u=0{,}361\cdot11-0{,}927\approx3{,}05$ è vicino a $\pi$, il coseno vale circa $-1$ e l'altezza circa 0,5 metri, sotto la soglia. Con un istante esterno, $t=6$, si ha $u\approx1{,}24$ e $\cos u\approx0{,}32$: l'altezza è circa 2,5 metri, sopra la soglia.

::: figura calcolo-math-c09
{"w":620,"h":320,"items":[{"t":"arrow","p":[48,280.0,612,280.0],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52.0,284,52.0,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[612,314.0],"s":"t (ore)","c":"ax","size":13,"a":"end"},{"t":"text","p":[61.0,22],"s":"h (m)","c":"ax","size":13,"a":"start"},{"t":"line","p":[154.38,280.0,154.38,285.0],"c":"ax"},{"t":"text","p":[154.38,299.0],"s":"6","c":"muted","size":12,"a":"middle"},{"t":"line","p":[256.75,280.0,256.75,285.0],"c":"ax"},{"t":"text","p":[256.75,299.0],"s":"12","c":"muted","size":12,"a":"middle"},{"t":"line","p":[359.12,280.0,359.12,285.0],"c":"ax"},{"t":"text","p":[359.12,299.0],"s":"18","c":"muted","size":12,"a":"middle"},{"t":"line","p":[461.5,280.0,461.5,285.0],"c":"ax"},{"t":"text","p":[461.5,299.0],"s":"24","c":"muted","size":12,"a":"middle"},{"t":"line","p":[563.88,280.0,563.88,285.0],"c":"ax"},{"t":"text","p":[563.88,299.0],"s":"30","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47.0,215.38,52.0,215.38],"c":"ax"},{"t":"text","p":[43.0,219.38],"s":"1","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,150.77,52.0,150.77],"c":"ax"},{"t":"text","p":[43.0,154.77],"s":"2","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,86.15,52.0,86.15],"c":"ax"},{"t":"text","p":[43.0,90.15],"s":"3","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[52.0,92.59],[55.36,87.23],[58.72,82.19],[62.08,77.5],[65.44,73.18],[68.8,69.25],[72.16,65.73],[75.51,62.64],[78.87,60.0],[82.23,57.82],[85.59,56.1],[88.95,54.86],[92.31,54.11],[95.67,53.85],[99.03,54.07],[102.39,54.79],[105.75,55.99],[109.11,57.66],[112.47,59.81],[115.82,62.42],[119.18,65.47],[122.54,68.96],[125.9,72.86],[129.26,77.15],[132.62,81.81],[135.98,86.82],[139.34,92.16],[142.7,97.79],[146.06,103.69],[149.42,109.83],[152.78,116.17],[156.13,122.69],[159.49,129.35],[162.85,136.12],[166.21,142.96],[169.57,149.84],[172.93,156.73],[176.29,163.58],[179.65,170.38],[183.01,177.07],[186.37,183.63],[189.73,190.02],[193.09,196.22],[196.44,202.18],[199.8,207.89],[203.16,213.31],[206.52,218.41],[209.88,223.17],[213.24,227.56],[216.6,231.57],[219.96,235.17],[223.32,238.34],[226.68,241.07],[230.04,243.34],[233.4,245.15],[236.75,246.48],[240.11,247.32],[243.47,247.68],[246.83,247.55],[250.19,246.93],[253.55,245.82],[256.91,244.23],[260.27,242.17],[263.63,239.65],[266.99,236.68],[270.35,233.28],[273.71,229.46],[277.07,225.24],[280.42,220.64],[283.78,215.7],[287.14,210.42],[290.5,204.84],[293.86,198.99],[297.22,192.9],[300.58,186.59],[303.94,180.1],[307.3,173.47],[310.66,166.72],[314.02,159.89],[317.38,153.01],[320.73,146.12],[324.09,139.26],[327.45,132.45],[330.81,125.73],[334.17,119.15],[337.53,112.72],[340.89,106.48],[344.25,100.47],[347.61,94.71],[350.97,89.24],[354.33,84.07],[357.69,79.25],[361.04,74.78],[364.4,70.7],[367.76,67.02],[371.12,63.77],[374.48,60.95],[377.84,58.59],[381.2,56.7],[384.56,55.28],[387.92,54.34],[391.28,53.89],[394.64,53.93],[398.0,54.46],[401.35,55.47],[404.71,56.97],[408.07,58.94],[411.43,61.37],[414.79,64.26],[418.15,67.58],[421.51,71.32],[424.87,75.47],[428.23,79.99],[431.59,84.87],[434.95,90.09],[438.31,95.61],[441.66,101.41],[445.02,107.46],[448.38,113.73],[451.74,120.19],[455.1,126.8],[458.46,133.53],[461.82,140.35],[465.18,147.22],[468.54,154.11],[471.9,160.98],[475.26,167.8],[478.62,174.53],[481.97,181.15],[485.33,187.61],[488.69,193.88],[492.05,199.94],[495.41,205.75],[498.77,211.28],[502.13,216.51],[505.49,221.4],[508.85,225.94],[512.21,230.09],[515.57,233.85],[518.93,237.18],[522.29,240.08],[525.64,242.53],[529.0,244.52],[532.36,246.03],[535.72,247.06],[539.08,247.6],[542.44,247.66],[545.8,247.22],[549.16,246.3],[552.52,244.89],[555.88,243.01],[559.24,240.67],[562.6,237.86],[565.95,234.62],[569.31,230.96],[572.67,226.89],[576.03,222.44],[579.39,217.62],[582.75,212.47],[586.11,207.0],[589.47,201.25]],"c":"force2","w":2.4},{"t":"poly","pts":[[52.0,215.38],[589.47,215.38]],"c":"force","w":1.6,"dash":1},{"t":"poly","pts":[[204.5,215.38],[204.5,280.0]],"c":"force3","w":1.6,"dash":1},{"t":"poly","pts":[[283.99,215.38],[283.99,280.0]],"c":"force3","w":1.6,"dash":1},{"t":"line","p":[204.5,280.0,283.99,280.0],"c":"force3","w":5},{"t":"circle","p":[204.5,215.38,4],"c":"force3"},{"t":"circle","p":[283.99,215.38,4],"c":"force3"},{"t":"poly","pts":[[501.39,215.38],[501.39,280.0]],"c":"force3","w":1.6,"dash":1},{"t":"poly","pts":[[580.87,215.38],[580.87,280.0]],"c":"force3","w":1.6,"dash":1},{"t":"line","p":[501.39,280.0,580.87,280.0],"c":"force3","w":5},{"t":"circle","p":[501.39,215.38,4],"c":"force3"},{"t":"circle","p":[580.87,215.38,4],"c":"force3"},{"t":"text","p":[198.5,272.0],"s":"8,94","c":"force3","size":12,"a":"end"},{"t":"text","p":[289.99,272.0],"s":"13,60","c":"force3","size":12,"a":"start"},{"t":"text","p":[352.3,207.38],"s":"un metro","c":"force","size":12,"a":"middle"}]}
---
L'altezza dell'acqua $h(t)=2+1{,}5\cos(\omega t-\varphi)$ in un ciclo di 17,4 ore. Le barre verdi sull'asse segnano le due finestre in cui $h\le1$: la prima va da circa 8,94 a circa 13,60 ore, attorno alla bassa marea.
:::

## Le finestre di un giorno {#selezione}

Un giorno del pianeta dura circa {{dayH|1}} ore, e il capo della miniera vuole le finestre comprese fra $t=0$ e $t=33{,}85$. Le finestre si ripetono ogni 17,4 ore: la prima va da 8,94 a 13,60, la seconda da 26,34 a 31,00. Una terza comincerebbe a 43,74 ore, fuori dal giorno. Ottavia mostra il procedimento generale: si impongono i vincoli all'espressione completa di $t$ e si ricavano gli interi ammessi. Per l'inizio delle finestre, $0\le8{,}94+17{,}4\,k\le33{,}85$ dà $-0{,}51\le k\le1{,}43$, cioè $k=0$ oppure $k=1$.

Ogni giorno la miniera dispone quindi di due finestre di circa quattro ore e quaranta minuti. Poiché il periodo della marea supera di poco la metà del giorno, le finestre si spostano un poco più tardi ogni giorno, e il calendario della miniera va rifatto con la stessa formula.

## Altre equazioni con seno e coseno {#altre}

Prima di lasciare la miniera, Ottavia mostra alla classe due tipi di equazioni che si risolvono con le stesse idee. Il primo combina seno e coseno con coefficienti diversi, come $\sin x+\cos x=1$. Con il metodo dell'ampiezza e della fase, $R=\sqrt2$ e $\varphi=\pi/4$, l'equazione diventa $\sqrt2\sin(x+\pi/4)=1$, cioè $\sin(x+\pi/4)=\sqrt2/2$. Gli angoli di un giro con quel seno sono $\pi/4$ e $3\pi/4$, quindi $x=2k\pi$ oppure $x=\pi/2+2k\pi$. Nicolò controlla: $\sin0+\cos0=1$ e $\sin\tfrac\pi2+\cos\tfrac\pi2=1$.

Il secondo tipo è omogeneo: tutti i termini hanno lo stesso grado in seno e coseno, come $2\sin^2x-3\sin x\cos x+\cos^2x=0$. Prima si controllano gli angoli con $\cos x=0$: lì il primo membro vale 2, e quegli angoli restano esclusi. Per gli altri si divide per $\cos^2x$ e si ottiene $2\tan^2x-3\tan x+1=0$, cioè $(2\tan x-1)(\tan x-1)=0$. Le soluzioni sono $x=\pi/4+k\pi$ oppure $x=\arctan\tfrac12+k\pi$, con il periodo della tangente. Ottavia insiste sul controllo iniziale: dividere per una quantità che può annullarsi fa perdere soluzioni, e in altre equazioni gli angoli con coseno nullo potrebbero essere proprio soluzioni.

## Il controllo del modello {#controllo-modello}

Corrado confronta il modello con le registrazioni. All'istante iniziale il modello dà $h(0)=2+0{,}9=2{,}9$ metri, e il mareografo segnava 2,9; all'alta marea, verso le 2,6 ore, il modello dà 3,5 metri e il mareografo 3,45. Gli scarti di qualche centimetro vengono dal vento e dalle onde, che il modello trascura. Corrado aggiunge una regola prudente: le finestre di lavoro si accorciano di un quarto d'ora a ogni estremo, per assorbire gli scarti.

## La corrente sui fondali {#corrente}

La corrente di marea trascina i sedimenti, e la sua forza conta per la sicurezza dei rover. Corrado spiega che la corrente è più forte quando il livello cambia più in fretta, a metà fra l'alta e la bassa marea, e che la sua velocità segue a sua volta una sinusoide, $v(t)=v_0\sin(\omega t-\varphi)$, nulla nei momenti di alta e bassa marea. La spinta dell'acqua sui rover cresce con il quadrato della velocità, e per la formula di duplicazione
$$\sin^2(\omega t-\varphi)=\frac{1-\cos(2\omega t-2\varphi)}2.$$
La spinta oscilla quindi con pulsazione doppia, cioè con periodo 8,7 ore: due massimi per ogni ciclo di marea, uno con l'acqua che sale e uno con l'acqua che scende. Il suo valore medio è la metà del massimo, perché il coseno ha media nulla su un periodo. Il capo della miniera fissa il rientro dei rover prima del massimo di corrente che segue ogni finestra.

## Le formule nella pratica {#pratica}

Corrado confessa che al mareografo nessuno risolve le equazioni a mano: il programma del porto calcola le finestre con un metodo numerico. Ottavia ribatte che il metodo numerico ha bisogno di sapere quante soluzioni cercare e dove, e che le formule danno proprio queste informazioni: due istanti per ciclo, simmetrici rispetto alla bassa marea, separati da un periodo nei cicli successivi. Il programma si limita a raffinare gli istanti, e le formule ne controllano i risultati. Un programma che trovasse tre istanti in un ciclo, o finestre non centrate sulla bassa marea, segnalerebbe un errore nei dati o nel codice.

## Che cosa resta {#bilancio}

Le formule di addizione permettono di fondere un coseno e un seno della stessa pulsazione in una sola sinusoide, con ampiezza data dalla relazione fondamentale e fase scelta con il quadrante. Da esse discendono le formule di duplicazione e di bisezione, e la duplicazione mostra che la spinta della corrente oscilla con periodo dimezzato. Un'equazione goniometrica si risolve trovando le soluzioni di un giro e aggiungendo la periodicità; se l'argomento è $\omega t-\varphi$, si risolve per l'argomento e poi si divide tutta la famiglia, termine periodico compreso. Una disequazione si legge come un arco della circonferenza, e la selezione in un intervallo passa dai vincoli sugli interi. Nelle equazioni omogenee si controllano gli angoli con coseno nullo prima di dividere. I programmi numerici del porto raffinano gli istanti, e le formule dicono quante soluzioni cercare e dove. Le finestre della miniera Paca sono ora affisse in bacheca, ricalcolate ogni settimana.

## Domande di controllo {#controllo}

::: esercizio Ampiezza e fase [avanzato]
Scrivi $3\sin x+4\cos x$ nella forma $R\sin(x+\varphi)$.
>>> soluzione
$R\sin(x+\varphi)=R\cos\varphi\sin x+R\sin\varphi\cos x$, quindi $R\cos\varphi=3$ e $R\sin\varphi=4$. $R=\sqrt{9+16}=5$, $\tan\varphi=\tfrac43$ con $\varphi$ nel primo quadrante: $\varphi\approx0{,}927$ radianti. Il massimo vale 5.
:::

::: esercizio Un'equazione con l'argomento doppio [avanzato]
Risolvi $\sin2x=\tfrac12$ nell'intervallo $[0;2\pi)$.
>>> soluzione
$2x=\tfrac\pi6+2k\pi$ oppure $2x=\tfrac{5\pi}6+2k\pi$, quindi $x=\tfrac\pi{12}+k\pi$ oppure $x=\tfrac{5\pi}{12}+k\pi$. In $[0;2\pi)$: $\tfrac\pi{12}$, $\tfrac{5\pi}{12}$, $\tfrac{13\pi}{12}$, $\tfrac{17\pi}{12}$.
:::

::: esercizio Una finestra più larga [avanzato]
Se i rover potessero lavorare con 1,5 metri d'acqua, quanto durerebbe ogni finestra?
>>> soluzione
$2+1{,}5\cos u\le1{,}5$ dà $\cos u\le-\tfrac13$, con $\beta=\arccos(-\tfrac13)\approx1{,}911$. La finestra in $u$ va da $\beta$ a $2\pi-\beta$, larga $2\pi-2\beta\approx2{,}461$ radianti, cioè $2{,}461/0{,}361\approx6{,}8$ ore.
:::

::: esercizio Il periodo della corrente [avanzato]
Se la marea avesse un periodo di 12,4 ore, quale periodo avrebbe la spinta della corrente, proporzionale a $\sin^2(\omega t)$?
>>> soluzione
Per la formula di duplicazione $\sin^2(\omega t)=\tfrac12(1-\cos2\omega t)$: la pulsazione raddoppia e il periodo si dimezza, 6,2 ore.
:::
