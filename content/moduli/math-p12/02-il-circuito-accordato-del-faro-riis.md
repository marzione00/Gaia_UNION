---
id: m02
titolo: Il circuito accordato del faro Riis
sottotitolo: Capitolo sul circuito con un resistore, un induttore e un condensatore, a partire dalla bobina e dal condensatore recuperati fra le macerie del vecchio faro radio; l'equazione della carica e la corrispondenza con l'oscillatore meccanico, il bilancio di energia, i fasori e l'impedenza, la risonanza della corrente, la larghezza del picco e il fattore di qualità
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:faro
concetti: circuito RLC e bilancio di energia; impedenza e fasori; larghezza del picco e fattore di qualità
fonti: Matematica di base, dispensa del corso, argomento avanzato P12 «Oscillazioni, molecole e quantizzazione», paragrafi «Le grandezze elettriche e il bilancio di energia», «L'impedenza e la risonanza della corrente» e «La larghezza del massimo»; i componenti del faro e i loro valori sono di fantasia
---
## Una bobina sotto le macerie {#bobina}

Il faro Riis guidava le navi della prima spedizione verso il luogo dove sarebbe sorta la colonia {{colonia}}. Da quando la colonia ha acceso un faro proprio nessuno lo ha più riparato, e la torre è crollata. Fra i pannelli caduti Giacinta Pittaluga, la tecnica delle comunicazioni, ha ritrovato il cuore del trasmettitore: una grossa bobina avvolta su un supporto di ceramica, un condensatore e un resistore che limitava la corrente. Li ha ricollegati sul banco di misura, in serie con un generatore di tensione sinusoidale di cui si può variare la frequenza, e ha invitato la classe a guardare. Quando la frequenza del generatore si avvicina a 252 chilohertz la corrente cresce bruscamente, e oltre quella frequenza ricade.

Clementina Bertolini riconosce subito il comportamento della piattaforma che dondola nel porto, e chiede di tradurre ogni grandezza elettrica nella sua compagna meccanica. Il circuito diventa così il secondo esempio dello stesso modello, con un vantaggio: i suoi parametri si misurano con precisione, e si possono cambiare girando una manopola.

## Le grandezze del circuito {#grandezze}

Nel circuito in serie la stessa corrente $I$ attraversa i tre componenti, e la carica $q$ sulle armature del condensatore soddisfa $\dot q=I$. Ai capi del resistore la tensione è $RI$, ai capi dell'induttore $L\dot I$, ai capi del condensatore $q/C$. La legge delle maglie impone che la loro somma uguagli la tensione del generatore:
$$L\ddot q+R\dot q+\frac qC=V(t).$$
È l'equazione dell'oscillatore smorzato e forzato. La carica corrisponde allo spostamento, la corrente alla velocità, l'induttanza alla massa, la resistenza al coefficiente di attrito, l'inverso della capacità alla costante elastica, la tensione del generatore alla forza esterna. Ne segue subito la pulsazione naturale
$$\omega_0=\frac1{\sqrt{LC}}.$$
I componenti del faro hanno $L=1{,}0$ millihenry, $C=400$ picofarad e $R=25$ ohm. La pulsazione naturale vale circa $1{,}58\cdot10^6$ radianti al secondo, cioè una frequenza di 251,6 chilohertz, il valore che il generatore ha rivelato.

Senza generatore il circuito oscilla da solo se $R<2\sqrt{L/C}$. La grandezza $\sqrt{L/C}$, che ha le dimensioni di una resistenza, qui vale circa 1580 ohm, e 25 ohm sono molto meno del doppio: il circuito è fortemente sottosmorzato, e la sua pulsazione libera coincide con quella naturale entro pochi decimillesimi.

## Il bilancio di energia {#bilancio}

Nel circuito l'energia è immagazzinata in due forme: nel campo magnetico dell'induttore e nel campo elettrico del condensatore,
$$W=\tfrac12LI^2+\frac{q^2}{2C}.$$
Moltiplicando l'equazione della carica per $I=\dot q$ si ottiene il bilancio
$$\frac{dW}{dt}=V(t)\,I-RI^2.$$
Il primo termine è la potenza che il generatore fornisce, e può avere entrambi i segni, perché in certi istanti il circuito restituisce energia alla sorgente. Il secondo è la potenza dissipata nel resistore, sempre positiva o nulla. Senza generatore resta soltanto la dissipazione, e l'energia del circuito libero decade con il fattore $e^{-Rt/L}$. Per il faro $L/R$ vale 40 microsecondi: in quel tempo il circuito compie circa dieci oscillazioni, e la sua energia si riduce di un fattore $e$.

Giacinta osserva che il bilancio rende visibile la dissipazione senza dover seguire ogni singola oscillazione. Lo scambio fra le due energie immagazzinate avviene due volte per periodo, con l'energia che passa dal condensatore carico all'induttore percorso dalla corrente massima e ritorno, mentre il resistore ne trattiene a ogni passaggio una piccola parte.

## Fasori e impedenza {#fasori}

Per la risposta forzata conviene usare i numeri complessi. Se la tensione del generatore è $V_0\cos\omega t$, la si scrive come parte reale di $V_0e^{i\omega t}$, e si cerca una corrente della forma $\operatorname{Re}(\hat I e^{i\omega t})$, dove $\hat I$ è un numero complesso costante, il fasore della corrente: il suo modulo dà l'ampiezza, il suo argomento lo sfasamento. Derivare rispetto al tempo equivale a moltiplicare per $i\omega$, e ogni componente diventa una semplice moltiplicazione:
$$\hat V_R=R\hat I,\qquad \hat V_L=i\omega L\,\hat I,\qquad \hat V_C=\frac{\hat I}{i\omega C}.$$
Sommando si ottiene la legge di Ohm generalizzata $V_0=Z\hat I$, con l'impedenza
$$Z=R+i\left(\omega L-\frac1{\omega C}\right),\qquad |Z|=\sqrt{R^2+\left(\omega L-\frac1{\omega C}\right)^2},\qquad \tan\varphi=\frac{\omega L-1/(\omega C)}{R}.$$
La parte reale è la resistenza, la parte immaginaria si chiama reattanza. Sotto la frequenza naturale prevale il condensatore, la reattanza è negativa e la corrente anticipa la tensione; sopra prevale l'induttore e la corrente è in ritardo.

Giacinta registra alcuni valori con una tensione di picco di 2 volt.

| frequenza (kHz) | reattanza (ohm) | modulo di Z (ohm) | sfasamento (gradi) | corrente di picco (mA) |
|---|---|---|---|---|
| 240,0 | −149,9 | 152,0 | −80,5 | 13,2 |
| 248,0 | −46,2 | 52,5 | −61,6 | 38,1 |
| 250,0 | −20,8 | 32,5 | −39,7 | 61,6 |
| 251,6 | −0,6 | 25,0 | −1,3 | 80,0 |
| 255,0 | 41,9 | 48,8 | 59,2 | 41,0 |
| 260,0 | 103,3 | 106,3 | 76,4 | 18,8 |

Uno scarto di quattro chilohertz, meno del due per cento della frequenza, basta a dimezzare la corrente.

## La risonanza della corrente {#risonanza}

Con $R$, $L$, $C$ costanti e positivi il modulo dell'impedenza ha il minimo quando la reattanza si annulla, cioè proprio per $\omega=\omega_0$. Lì $|Z|=R$, la corrente è in fase con la tensione e ha ampiezza $V_0/R$: per il faro 80 milliampere. La corrente è l'analoga della velocità meccanica, e come la velocità della piattaforma ha il massimo esattamente nella pulsazione naturale.

Alla risonanza succede però qualcosa che sorprende la classe. La tensione ai capi del condensatore ha ampiezza $I_0/(\omega_0C)$, e quella ai capi dell'induttore $I_0\omega_0L$: le due sono uguali e opposte, si cancellano nella somma, e valgono ciascuna circa 126 volt. Con un generatore da 2 volt il condensatore deve sopportare una tensione sessantatré volte più grande. Giacinta ricorda che nei trasmettitori questo fattore decide la scelta dei componenti, perché un condensatore adatto ai volt del generatore può guastarsi alla risonanza.

## La larghezza del picco {#larghezza}

La potenza media dissipata è $\langle P\rangle=\tfrac12R|\hat I|^2$, e alla risonanza vale 80 milliwatt. Le pulsazioni di metà potenza sono quelle in cui $|\hat I|^2$ scende alla metà del massimo, cioè $|Z|^2=2R^2$, ovvero
$$\omega L-\frac1{\omega C}=\pm R.$$
Sono due equazioni di secondo grado, e le loro radici positive sono
$$\omega_\pm=\pm\frac R{2L}+\sqrt{\frac{R^2}{4L^2}+\frac1{LC}},\qquad \omega_+-\omega_-=\frac RL.$$
La differenza è la larghezza del picco, e il rapporto fra la pulsazione naturale e la larghezza definisce il fattore di qualità:
$$Q=\frac{\omega_0}{\omega_+-\omega_-}=\frac1R\sqrt{\frac LC}.$$
Per il faro le frequenze di metà potenza sono 249,7 e 253,6 chilohertz, la larghezza è di circa 4 chilohertz e $Q\approx63$. Lo stesso numero è il rapporto fra la tensione del condensatore alla risonanza e quella del generatore.

Il fattore di qualità ha anche una lettura energetica. Alla risonanza l'energia immagazzinata è $\tfrac12LI_0^2$, circa 3,2 microjoule, e in un periodo il resistore ne dissipa $\langle P\rangle\cdot2\pi/\omega_0$. Il rapporto fra la prima e la seconda, moltiplicato per $2\pi$, dà di nuovo 63. Un circuito con $Q$ grande conserva molta energia rispetto a quella che perde in ogni ciclo, e per questo risponde soltanto a un intervallo stretto di frequenze. A parità di induttanza e capacità, una resistenza minore rende il massimo più alto e più stretto.

::: figura calcolo-math-p12
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,280.0,552,280.0],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52.0,284,52.0,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,314.0],"s":"frequenza (kHz)","c":"ax","size":13,"a":"end"},{"t":"text","p":[61.0,22],"s":"corrente (mA)","c":"ax","size":13,"a":"start"},{"t":"line","p":[112.75,280.0,112.75,285.0],"c":"ax"},{"t":"text","p":[112.75,299.0],"s":"240","c":"muted","size":12,"a":"middle"},{"t":"line","p":[188.69,280.0,188.69,285.0],"c":"ax"},{"t":"text","p":[188.69,299.0],"s":"245","c":"muted","size":12,"a":"middle"},{"t":"line","p":[264.62,280.0,264.62,285.0],"c":"ax"},{"t":"text","p":[264.62,299.0],"s":"250","c":"muted","size":12,"a":"middle"},{"t":"line","p":[340.56,280.0,340.56,285.0],"c":"ax"},{"t":"text","p":[340.56,299.0],"s":"255","c":"muted","size":12,"a":"middle"},{"t":"line","p":[416.5,280.0,416.5,285.0],"c":"ax"},{"t":"text","p":[416.5,299.0],"s":"260","c":"muted","size":12,"a":"middle"},{"t":"line","p":[492.44,280.0,492.44,285.0],"c":"ax"},{"t":"text","p":[492.44,299.0],"s":"265","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47.0,226.38,52.0,226.38],"c":"ax"},{"t":"text","p":[43.0,230.38],"s":"20","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,172.77,52.0,172.77],"c":"ax"},{"t":"text","p":[43.0,176.77],"s":"40","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,119.15,52.0,119.15],"c":"ax"},{"t":"text","p":[43.0,123.15],"s":"60","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,65.53,52.0,65.53],"c":"ax"},{"t":"text","p":[43.0,69.53],"s":"80","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[52.0,253.8],[53.91,253.59],[55.83,253.37],[57.74,253.14],[59.65,252.91],[61.57,252.68],[63.48,252.45],[65.4,252.21],[67.31,251.97],[69.22,251.72],[71.14,251.47],[73.05,251.21],[74.96,250.95],[76.88,250.69],[78.79,250.42],[80.7,250.15],[82.62,249.87],[84.53,249.59],[86.45,249.3],[88.36,249.0],[90.27,248.7],[92.19,248.4],[94.1,248.09],[96.01,247.77],[97.93,247.45],[99.84,247.12],[101.75,246.78],[103.67,246.44],[105.58,246.09],[107.5,245.73],[109.41,245.37],[111.32,245.0],[113.24,244.62],[115.15,244.24],[117.06,243.84],[118.98,243.44],[120.89,243.02],[122.8,242.6],[124.72,242.17],[126.63,241.73],[128.54,241.28],[130.46,240.82],[132.37,240.35],[134.29,239.87],[136.2,239.38],[138.11,238.87],[140.03,238.36],[141.94,237.83],[143.85,237.28],[145.77,236.73],[147.68,236.16],[149.59,235.57],[151.51,234.97],[153.42,234.36],[155.34,233.72],[157.25,233.08],[159.16,232.41],[161.08,231.72],[162.99,231.02],[164.9,230.3],[166.82,229.55],[168.73,228.79],[170.64,228.0],[172.56,227.19],[174.47,226.35],[176.39,225.49],[178.3,224.6],[180.21,223.68],[182.13,222.74],[184.04,221.76],[185.95,220.75],[187.87,219.71],[189.78,218.63],[191.69,217.52],[193.61,216.37],[195.52,215.18],[197.44,213.94],[199.35,212.66],[201.26,211.34],[203.18,209.96],[205.09,208.53],[207.0,207.05],[208.92,205.51],[210.83,203.91],[212.74,202.24],[214.66,200.51],[216.57,198.71],[218.49,196.83],[220.4,194.87],[222.31,192.82],[224.23,190.69],[226.14,188.46],[228.05,186.14],[229.97,183.71],[231.88,181.16],[233.79,178.5],[235.71,175.72],[237.62,172.81],[239.54,169.76],[241.45,166.57],[243.36,163.23],[245.28,159.73],[247.19,156.07],[249.1,152.24],[251.02,148.24],[252.93,144.06],[254.84,139.72],[256.76,135.19],[258.67,130.5],[260.59,125.65],[262.5,120.66],[264.41,115.55],[266.33,110.36],[268.24,105.11],[270.15,99.86],[272.07,94.68],[273.98,89.63],[275.89,84.81],[277.81,80.31],[279.72,76.23],[281.64,72.67],[283.55,69.75],[285.46,67.54],[287.38,66.12],[289.29,65.55],[291.2,65.82],[293.12,66.95],[295.03,68.88],[296.94,71.55],[298.86,74.87],[300.77,78.75],[302.68,83.08],[304.6,87.76],[306.51,92.69],[308.43,97.78],[310.34,102.96],[312.25,108.16],[314.17,113.32],[316.08,118.4],[317.99,123.38],[319.91,128.22],[321.82,132.91],[323.73,137.44],[325.65,141.8],[327.56,145.99],[329.48,150.0],[331.39,153.84],[333.3,157.52],[335.22,161.04],[337.13,164.4],[339.04,167.61],[340.96,170.67],[342.87,173.6],[344.78,176.4],[346.7,179.08],[348.61,181.63],[350.53,184.08],[352.44,186.42],[354.35,188.66],[356.27,190.81],[358.18,192.86],[360.09,194.83],[362.01,196.73],[363.92,198.54],[365.83,200.28],[367.75,201.96],[369.66,203.57],[371.58,205.12],[373.49,206.61],[375.4,208.04],[377.32,209.43],[379.23,210.76],[381.14,212.05],[383.06,213.29],[384.97,214.49],[386.88,215.65],[388.8,216.76],[390.71,217.85],[392.63,218.89],[394.54,219.91],[396.45,220.89],[398.37,221.84],[400.28,222.76],[402.19,223.65],[404.11,224.52],[406.02,225.36],[407.93,226.17],[409.85,226.97],[411.76,227.73],[413.68,228.48],[415.59,229.21],[417.5,229.92],[419.42,230.6],[421.33,231.27],[423.24,231.93],[425.16,232.56],[427.07,233.18],[428.98,233.78],[430.9,234.37],[432.81,234.94],[434.72,235.5],[436.64,236.04],[438.55,236.58],[440.47,237.09],[442.38,237.6],[444.29,238.1],[446.21,238.58],[448.12,239.05],[450.03,239.51],[451.95,239.97],[453.86,240.41],[455.77,240.84],[457.69,241.26],[459.6,241.67],[461.52,242.08],[463.43,242.48],[465.34,242.86],[467.26,243.24],[469.17,243.62],[471.08,243.98],[473.0,244.34],[474.91,244.69],[476.82,245.03],[478.74,245.37],[480.65,245.7],[482.57,246.02],[484.48,246.34],[486.39,246.65],[488.31,246.96],[490.22,247.26],[492.13,247.55],[494.05,247.84],[495.96,248.13],[497.87,248.41],[499.79,248.68],[501.7,248.95],[503.62,249.22],[505.53,249.48],[507.44,249.73],[509.36,249.98],[511.27,250.23],[513.18,250.47],[515.1,250.71],[517.01,250.95],[518.92,251.18],[520.84,251.41],[522.75,251.63],[524.67,251.85],[526.58,252.07],[528.49,252.28],[530.41,252.49]],"c":"force2","w":2.4},{"t":"poly","pts":[[259.53,128.35],[319.96,128.35]],"c":"force","w":2.4},{"t":"poly","pts":[[259.53,280.0],[259.53,128.35]],"c":"force","w":1.6,"dash":1},{"t":"circle","p":[259.53,128.35,4.5],"c":"force"},{"t":"poly","pts":[[319.96,280.0],[319.96,128.35]],"c":"force","w":1.6,"dash":1},{"t":"circle","p":[319.96,128.35,4.5],"c":"force"},{"t":"text","p":[249.53,132.35],"s":"249,7","c":"force","size":13,"a":"end"},{"t":"text","p":[329.96,132.35],"s":"253,6","c":"force","size":13,"a":"start"},{"t":"text","p":[364.86,159.36],"s":"larghezza R/L","c":"force","size":13,"a":"start"}]}
---
L'ampiezza della corrente del faro in funzione della frequenza. Il massimo è di 80 milliampere; fra le due frequenze di metà potenza, 249,7 e 253,6 chilohertz, la corrente supera il massimo diviso per $\sqrt2$.
:::

## Quando il generatore si spegne {#spegnimento}

Giacinta collega un oscilloscopio ai capi del condensatore e spegne il generatore mentre il circuito è in risonanza. Sullo schermo la tensione continua a oscillare alla stessa frequenza, con un'ampiezza che cala lentamente: il circuito restituisce al resistore l'energia accumulata. L'ampiezza segue il fattore $e^{-Rt/(2L)}$, metà dell'esponente dell'energia, perché l'energia è proporzionale al quadrato dell'ampiezza. Per il faro il tempo caratteristico dell'ampiezza è di 80 microsecondi, e in quel tempo il circuito compie circa venti oscillazioni.

Il legame fra i due numeri è preciso. Il tempo $2L/R$ moltiplicato per la frequenza $\omega_0/(2\pi)$ dà $Q/\pi$, quindi il fattore di qualità si legge anche contando le oscillazioni libere: un sistema con $Q$ elevato suona a lungo dopo che la forza è cessata. Clementina mette in fila i valori incontrati finora. La piattaforma del porto ha un fattore di circa 4,5 e si ferma dopo pochi dondolii, il circuito del faro arriva a 63, e l'orologio al quarzo dell'osservatorio, che si incontrerà in un altro modulo, supera le decine di migliaia. La stessa grandezza descrive tre oggetti molto diversi, perché tutti e tre obbediscono alla stessa equazione.

Rosolino osserva sullo schermo un dettaglio: dopo lo spegnimento la frequenza dell'oscillazione resta quella naturale, qualunque fosse la frequenza del generatore un istante prima. La risposta forzata segue la sorgente, quella libera appartiene al circuito.

## Accordare il faro {#accordo}

Per spostare la risonanza a 300 chilohertz basta cambiare il condensatore. Da $C=1/(\omega^2L)$ si ricavano circa 281 picofarad. La larghezza in pulsazione, $R/L$, resta la stessa, quindi il picco rimane largo circa 4 chilohertz, mentre il fattore di qualità sale a circa 75 perché la stessa larghezza si confronta con una frequenza più alta. Rosolino Landolfi chiede a che cosa serva sapere tutto questo per un faro che trasmette e basta. Giacinta risponde che il ricevitore di una nave usa un circuito accordato identico: una stazione vicina, distante qualche chilohertz, arriva attenuata secondo la stessa curva della tabella, e la selettività dipende da $Q$.

Clementina chiude con un avvertimento. Il fattore di qualità è un parametro del modello lineare con componenti costanti, e smette di avere questo significato quando la resistenza dipende dalla corrente o quando le perdite cambiano con la frequenza; in quei casi la larghezza del picco va misurata invece che calcolata.

::: esercizio Un altro circuito [base]
Un circuito in serie ha $L=2{,}0$ millihenry, $C=500$ picofarad e $R=40$ ohm. Trova la frequenza naturale, il fattore di qualità e la larghezza del picco in frequenza.
>>> soluzione
$\omega_0=1/\sqrt{10^{-12}}=10^6$ radianti al secondo, $f_0\approx159$ chilohertz. $Q=\sqrt{4\cdot10^6}/40=50$. La larghezza è $R/L=2\cdot10^4$ radianti al secondo, cioè circa 3,2 chilohertz, e infatti $10^6/(2\cdot10^4)=50$.
:::

::: esercizio Sotto la risonanza [base]
Per il circuito del faro a 250 chilohertz la reattanza vale circa $-20{,}8$ ohm. Calcola il modulo dell'impedenza, lo sfasamento e la corrente di picco con 2 volt, e stabilisci se la corrente anticipa o ritarda.
>>> soluzione
$|Z|=\sqrt{625+432}\approx32{,}5$ ohm, $\varphi=\arctan(-20{,}8/25)\approx-39{,}7$ gradi, corrente di picco $2/32{,}5\approx61{,}5$ milliampere. La reattanza è negativa, prevale il condensatore e la corrente anticipa la tensione.
:::

::: esercizio La media geometrica [medio]
Mostra che le due pulsazioni di metà potenza soddisfano $\omega_+\omega_-=\omega_0^2$, e verificalo con i valori del faro.
>>> soluzione
Con $a=R/(2L)$ e $s=\sqrt{a^2+\omega_0^2}$ si ha $\omega_\pm=s\pm a$, quindi $\omega_+\omega_-=s^2-a^2=\omega_0^2$. Numericamente $1{,}5937\cdot10^6\cdot1{,}5687\cdot10^6\approx2{,}500\cdot10^{12}$, che è il quadrato di $1{,}581\cdot10^6$.
:::
