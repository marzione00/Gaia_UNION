---
id: m07
titolo: Il rendimento dimostrato
sottotitolo: Dimostrazione, all'ombra di un arco di roccia, della legge delle adiabatiche a partire dal primo principio e del rendimento del ciclo di Carnot per un gas ideale, seguita dall'argomento con cui si prova che ogni motore reversibile fra le stesse temperature ha lo stesso rendimento, qualunque sia la sostanza che lo fa girare
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:arco
concetti: trasformazioni adiabatiche; ciclo di Carnot; motori termici e rendimento; secondo principio; entropia di Clausius; trasformazioni isoterme
fonti: Libro della galassia, capitolo «Termodinamica e rendimento», paragrafi «Quattro processi ideali letti sul piano $p$–$V$» e «Cicli, motori, frigoriferi e pompe di calore»
c-ec: (1-340/993)*100
c-rv: (993/340)^(1/(1.4-1))
---
## Sotto l'arco {#arco}

L'Arco di Bemi è un ponte di roccia rossa, alto una trentina di metri, scavato dal vento in un costone di arenaria a un'ora di rover da {{colonia}}. Sotto la sua volta c'è l'unica ombra della piana, e i coloni che passano di lì vi si fermano. Tendai Moyo vi si ferma con Fatou Ndiaye, che gli ha chiesto di dimostrarle la formula del rendimento di Carnot invece di raccontarla. Tendai prende il taccuino e procede in tre passi.

## Primo passo: l'adiabatica {#adiabatica}

Il primo passo è ricavare la legge delle trasformazioni adiabatiche di un gas ideale. In una piccola trasformazione adiabatica quasi statica il gas non scambia calore, e il primo principio dice che la variazione di energia interna è uguale al lavoro con il segno cambiato:

$$dU = -p\,dV.$$

Per $n$ moli di gas ideale $dU = nC_{V,m}\,dT$, e la pressione vale $p = nRT/V$. Sostituendo e dividendo per $nT$:

$$C_{V,m}\,\frac{dT}{T} = -R\,\frac{dV}{V}.$$

Integrando fra due stati:

$$C_{V,m}\ln\frac{T_2}{T_1} = -R\ln\frac{V_2}{V_1},$$

cioè $TV^{R/C_{V,m}} = \text{costante}$. Poiché $C_{P,m} - C_{V,m} = R$, l'esponente vale $R/C_{V,m} = \gamma - 1$, e la legge diventa

$$T\,V^{\gamma-1} = \text{costante}.$$

Sostituendo $T = pV/(nR)$ si ottiene la forma più nota, $pV^\gamma = \text{costante}$.

## Secondo passo: il ciclo di Carnot {#ciclo}

Il secondo passo è il ciclo. Un gas ideale percorre quattro trasformazioni reversibili, partendo dal volume $V_1$ alla temperatura $T_h$.

Nella prima si espande in modo isotermo fino a $V_2$, a contatto con la sorgente calda. L'energia interna resta la stessa, e il calore ricevuto è uguale al lavoro compiuto:

$$Q_h = nRT_h\ln\frac{V_2}{V_1}.$$

Nella seconda si espande in modo adiabatico da $V_2$ a $V_3$, e la sua temperatura scende da $T_h$ a $T_c$. Per la legge del primo passo, $T_h V_2^{\gamma-1} = T_c V_3^{\gamma-1}$.

Nella terza viene compresso in modo isotermo da $V_3$ a $V_4$, a contatto con la sorgente fredda, e cede il calore

$$Q_c = nRT_c\ln\frac{V_3}{V_4}.$$

Nella quarta viene compresso in modo adiabatico da $V_4$ fino al volume iniziale $V_1$, e torna alla temperatura $T_h$: $T_c V_4^{\gamma-1} = T_h V_1^{\gamma-1}$.

Dividendo membro a membro le due relazioni delle adiabatiche, le temperature si semplificano:

$$\left(\frac{V_2}{V_1}\right)^{\gamma-1} = \left(\frac{V_3}{V_4}\right)^{\gamma-1}, \qquad \text{cioè} \qquad \frac{V_2}{V_1} = \frac{V_3}{V_4}.$$

I due logaritmi nelle espressioni di $Q_h$ e di $Q_c$ sono quindi uguali, e il rapporto fra i calori è il rapporto fra le temperature:

$$\frac{Q_c}{Q_h} = \frac{T_c}{T_h}.$$

Il rendimento del ciclo è

$$\eta_C = 1 - \frac{Q_c}{Q_h} = 1 - \frac{T_c}{T_h}.$$

La stessa relazione si può scrivere come $Q_h/T_h = Q_c/T_c$: nel ciclo reversibile l'entropia che il gas riceve dalla sorgente calda è uguale a quella che cede alla sorgente fredda.

## Un numero sul ciclo {#numero}

Per i motori della centrale, fra 993 e 340 K, il rendimento ideale è di circa {{ec|0}} per cento. Il primo passo dice anche quanto devono espandersi le adiabatiche per passare da una temperatura all'altra. Con $\gamma = 1{,}4$, il rapporto dei volumi lungo un'adiabatica che porta il gas da 993 a 340 K vale $(993/340)^{1/(\gamma-1)} \approx {{rv|0}}$. Un ciclo di Carnot vero fra quelle temperature richiederebbe espansioni enormi, ed è una delle ragioni per cui i motori reali usano cicli diversi, come quello di Stirling, che con un buon rigeneratore raggiunge lo stesso rendimento ideale con variazioni di volume molto più piccole.

## Terzo passo: l'universalità {#universale}

Fatou obietta che la dimostrazione vale per un gas ideale. Che cosa accade con il vapore d'acqua, o con l'idrogeno dei motori Stirling, che a pressioni alte non è ideale?

Tendai risponde con l'argomento che Carnot stesso aveva intuito e che Clausius e Kelvin resero rigoroso. Supponiamo che esista un motore reversibile $X$, fatto con una sostanza qualunque, con un rendimento maggiore di quello di un motore di Carnot $C$ a gas ideale fra le stesse sorgenti. Facciamo girare $C$ al contrario, come frigorifero, usando una parte del lavoro prodotto da $X$, in modo che $C$ restituisca alla sorgente calda esattamente il calore che $X$ vi preleva.

La sorgente calda non cambia. Poiché $X$ è più efficiente, produce più lavoro di quanto $C$ ne consumi, e il lavoro in eccesso viene tutto dal calore preso alla sorgente fredda. La coppia di macchine trasforma in lavoro il calore di una sola sorgente, contro il secondo principio nella forma di Kelvin. Il motore $X$ non può esistere.

Lo stesso ragionamento, con i ruoli scambiati, esclude un motore reversibile meno efficiente di $C$. Tutti i motori reversibili fra le stesse due temperature hanno quindi lo stesso rendimento, $1 - T_c/T_h$, e nessun motore irreversibile può superarlo. La formula ricavata per il gas ideale vale per ogni sostanza.

## Il ciclo di Stirling {#stirling}

Fatou chiede di vedere anche il ciclo dei motori della centrale. Tendai lo ricava con gli stessi strumenti. Il ciclo ideale di Stirling è fatto di due isoterme, a $T_h$ e a $T_c$, fra i volumi $V_1$ e $V_2$, e di due isocore che le collegano. Nell'isoterma calda il gas riceve $Q_h = nRT_h\ln(V_2/V_1)$; in quella fredda cede $Q_c = nRT_c\ln(V_2/V_1)$, con lo stesso logaritmo perché i volumi estremi sono gli stessi.

Nelle due isocore il gas scambia calore senza compiere lavoro: in quella che lo raffredda da $T_h$ a $T_c$ cede $nC_{V,m}(T_h - T_c)$, in quella che lo riscalda ne riceve altrettanto. Se quel calore venisse preso e restituito alle sorgenti, il rendimento sarebbe minore di quello di Carnot. Il rigeneratore lo conserva: lo assorbe durante il raffreddamento e lo restituisce durante il riscaldamento, a temperature che variano con continuità da un capo all'altro della spugna metallica. Con un rigeneratore perfetto, le sorgenti scambiano soltanto $Q_h$ e $Q_c$, e il rendimento vale

$$\eta = 1 - \frac{Q_c}{Q_h} = 1 - \frac{T_c}{T_h},$$

lo stesso di Carnot. Il rigeneratore reale non è perfetto, e una parte del calore delle isocore passa comunque per le sorgenti: è una delle ragioni per cui i motori della centrale si fermano poco sotto il sessanta per cento del limite.

## La disuguaglianza di Clausius {#disuguaglianza}

L'argomento dell'universalità ha un corollario che Clausius scrisse in forma generale. Per un motore qualunque che lavora fra due sorgenti, reversibile o irreversibile, il rendimento resta al massimo quello di Carnot, $1 - Q_c/Q_h \le 1 - T_c/T_h$, cioè

$$\frac{Q_h}{T_h} - \frac{Q_c}{T_c} \le 0.$$

Contando come positivi i calori ricevuti e negativi quelli ceduti, la relazione si estende a un ciclo che scambia calore con molte sorgenti, a temperature diverse: la somma dei calori scambiati divisi per le temperature delle sorgenti è sempre minore o uguale a zero, e vale zero soltanto per i cicli reversibili. È la disuguaglianza di Clausius.

Da essa nasce l'entropia. Per i cicli reversibili la somma è nulla, e questo significa che la somma dei $\delta Q/T$ lungo una trasformazione reversibile fra due stati dipende soltanto dagli stati, e definisce una funzione di stato. Per i cicli reali la somma è negativa: il motore cede all'ambiente più entropia di quanta ne riceva, e la differenza è l'entropia prodotta dalle sue irreversibilità. Un motore reale, a ogni giro, lascia nel mondo un po' più di disordine di quanto ne trovi.

## Riassunto {#riassunto}

Dal primo principio, per una trasformazione adiabatica quasi statica di un gas ideale, si ricava $TV^{\gamma-1} = \text{costante}$, e quindi $pV^\gamma = \text{costante}$. Nel ciclo di Carnot a gas ideale le due adiabatiche impongono che i rapporti dei volumi delle due isoterme siano uguali; ne segue $Q_c/Q_h = T_c/T_h$ e il rendimento $1 - T_c/T_h$. La stessa uguaglianza dice che l'entropia ricevuta dalla sorgente calda è uguale a quella ceduta alla fredda. Combinando un ipotetico motore reversibile più efficiente con un ciclo di Carnot invertito si otterrebbe una macchina che viola il secondo principio: tutti i motori reversibili fra le stesse temperature hanno lo stesso rendimento, qualunque sia la sostanza.

## Domande di controllo {#controllo}

::: esercizio L'adiabatica dell'elio [base]
Per l'elio $\gamma = 5/3$. Se un'adiabatica ne dimezza il volume, di quanto cresce la temperatura assoluta?
>>> soluzione
$T_2/T_1 = (V_1/V_2)^{\gamma-1} = 2^{2/3} \approx 1{,}59$.
:::

::: esercizio Il lavoro del ciclo [medio]
In un ciclo di Carnot fra 600 e 300 K il gas riceve 1000 J nell'espansione isoterma calda. Quanto calore cede, quanto lavoro produce, quanta entropia trasporta?
>>> soluzione
$Q_c = 1000 \times 300/600 = 500$ J; $W = 500$ J; l'entropia vale $1000/600 \approx 1{,}67$ J/K, uguale a $500/300$.
:::

::: esercizio Il motore impossibile [avanzato]
Un inventore dichiara un motore che, fra 500 e 300 K, riceve 1000 J e produce 450 J di lavoro. Mostra che l'invenzione viola il secondo principio.
>>> soluzione
Il rendimento dichiarato è 0,45, maggiore di quello di Carnot, $1 - 300/500 = 0{,}40$. In termini di entropia, il motore riceverebbe $1000/500 = 2$ J/K e cederebbe $550/300 \approx 1{,}83$ J/K: l'entropia totale diminuirebbe a ogni ciclo.
:::
