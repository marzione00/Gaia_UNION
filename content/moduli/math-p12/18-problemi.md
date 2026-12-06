---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dalle tre pulsazioni di un oscillatore smorzato alla sovrapposizione di due livelli in una scatola, passando per un circuito accordato, un isotopo, il conteggio dei modi, i modi di due masse, una catena triatomica e una funzione dipolo
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: oscillatore armonico ed energia; smorzamento e risposta libera; oscillazioni forzate e risonanza; circuito RLC e bilancio di energia; larghezza del picco e fattore di qualità; modi normali di oscillatori accoppiati; problema generalizzato e matrice delle masse; massa ridotta ed effetto isotopico; conteggio dei modi vibrazionali; stiramenti simmetrico e antisimmetrico; attività infrarossa e derivata del dipolo; simmetria dei modi vibrazionali; particella in una scatola e livelli di energia; densità di probabilità e regola di Born; sovrapposizione di stati e fase temporale
fonti: Matematica di base, dispensa del corso, argomento avanzato P12 «Oscillazioni, molecole e quantizzazione», problemi da AV-P12.01 ad AV-P12.09, ripresi con dati nuovi; problemi originali scritti per questo pianeta
---
## I dati {#dati}

Alcuni problemi riprendono situazioni della colonia {{colonia}} e dei luoghi vicini: un circuito accordato come quello del faro, i carrelli del laboratorio, le molecole dell'aria e della sorgente calda. Gli altri sono astratti. Quando servono, si usino queste costanti: $h\approx4{,}136\cdot10^{-15}$ elettronvolt per secondo, $hc\approx1240$ elettronvolt per nanometro, $k_BT/(hc)\approx0{,}695$ onde per centimetro per ogni kelvin. Le masse atomiche sono in unità atomiche: idrogeno 1,008, deuterio 2,014, cloro 34,969. Il primo livello di un elettrone in una scatola lunga un nanometro vale 0,376 elettronvolt.

## Come verificare un risultato {#verifica}

Ogni pulsazione va confrontata con le altre dello stesso sistema: la libera smorzata e quella del massimo dello spostamento sono minori di quella naturale, e l'ordine non cambia mai. Un fattore di qualità si controlla in due modi indipendenti, dalla larghezza del picco e dal rapporto fra le grandezze del circuito. Un modo normale si verifica sostituendo il vettore nell'equazione del moto e un'ortogonalità calcolando il prodotto pesato. Per una densità di probabilità conviene controllare che l'integrale su tutta la scatola valga uno e che il risultato rispetti le simmetrie del problema.

I problemi del primo gruppo chiedono un passaggio solo, spesso una formula da usare con le unità giuste. Quelli del secondo combinano due idee, come una risonanza e un bilancio di energia. Quelli del terzo chiedono di ragionare sulla struttura di un modello, sulla simmetria o sull'interpretazione. Clementina Bertolini suggerisce di annotare accanto a ogni risultato il controllo usato.

## Livello base {#base}

::: esercizio Tre pulsazioni [base]
Per $m=2$ chilogrammi, $k=72$ newton al metro e $b=6$ chilogrammi al secondo, calcola la pulsazione naturale, quella libera smorzata e quella del massimo dello spostamento forzato. Di quanto si riduce l'inviluppo in 2 secondi?
>>> soluzione
$\omega_0=6$ e $\gamma=1{,}5$ al secondo; $\omega_d=\sqrt{33{,}75}\approx5{,}81$; $\Omega_r=\sqrt{31{,}5}\approx5{,}61$, che esiste perché $b^2=36<2mk=288$. L'inviluppo si riduce del fattore $e^{-3}\approx0{,}050$.
:::

::: esercizio Un circuito lento [base]
Un circuito in serie ha $L=0{,}25$ henry, $C=10$ microfarad e $R=50$ ohm. Trova la frequenza naturale, il fattore di qualità e la larghezza del picco in hertz.
>>> soluzione
$\omega_0=1/\sqrt{2{,}5\cdot10^{-6}}\approx632$ radianti al secondo, $f_0\approx101$ hertz. $Q=\sqrt{0{,}25/10^{-5}}/50\approx3{,}2$. Larghezza $R/L=200$ radianti al secondo, circa 32 hertz; controllo: $632/200\approx3{,}2$.
:::

::: esercizio Cloro e deuterio [base]
Il cloruro di idrogeno con cloro 35 vibra a circa 2886 onde per centimetro. Stima il numero d'onda del cloruro di deuterio.
>>> soluzione
Le masse ridotte sono circa 0,980 e 1,904 unità; il fattore è $\sqrt{0{,}980/1{,}904}\approx0{,}717$, e il numero d'onda previsto circa 2070.
:::

::: esercizio Tre molecole [base]
Conta i modi vibrazionali dell'acetilene, lineare con quattro nuclei, del protossido di azoto, lineare con tre nuclei, e del diossido di zolfo, piegato con tre nuclei.
>>> soluzione
Acetilene $3\cdot4-5=7$, protossido di azoto $3\cdot3-5=4$, diossido di zolfo $3\cdot3-6=3$.
:::

::: esercizio Una scatola più stretta [base]
Un elettrone sta in una scatola ideale lunga 0,50 nanometri. Trova i primi due livelli e la lunghezza d'onda del fotone che corrisponde al salto fra di essi.
>>> soluzione
Dimezzando $L$ l'energia quadruplica: $E_1\approx1{,}50$ e $E_2\approx6{,}02$ elettronvolt. Il salto vale circa 4,51 elettronvolt e $\lambda\approx1240/4{,}51\approx275$ nanometri, nell'ultravioletto.
:::

## Livello medio {#medio}

::: esercizio Carica e corrente [medio]
Per il circuito del problema «Un circuito lento», trova la pulsazione delle oscillazioni libere e quella del massimo dell'ampiezza della carica forzata, e confrontale con la risonanza della corrente.
>>> soluzione
$\gamma=R/(2L)=100$ al secondo e $\omega_0^2=4\cdot10^5$. Quindi $\omega_d=\sqrt{3{,}9\cdot10^5}\approx624{,}5$ e $\Omega_q=\sqrt{3{,}8\cdot10^5}\approx616{,}4$, mentre la corrente ha il massimo in 632,5. Con un fattore di qualità basso le tre pulsazioni si separano di qualche per cento.
:::

::: esercizio Potenza alla risonanza [medio]
Un circuito in serie con $R=15$ ohm è alimentato alla risonanza da una tensione di picco di 3 volt. Calcola la corrente di picco, quella efficace, la potenza media e la corrente di picco ai punti di metà potenza.
>>> soluzione
$I_0=0{,}20$ ampere, $I_\text{eff}=I_0/\sqrt2\approx0{,}141$ ampere, potenza $RI_\text{eff}^2=0{,}30$ watt. A metà potenza $I_0^2$ si dimezza, e la corrente di picco vale circa 0,141 ampere: lo stesso numero della corrente efficace al massimo, per una grandezza diversa.
:::

::: esercizio Due spostamenti di partenza [medio]
Due masse uguali sono legate fra loro e alle pareti da tre molle uguali di costante $k$. Confronta i moti e le energie che seguono agli spostamenti iniziali $(a;\,a)$ e $(2a;\,0)$, con velocità nulle.
>>> soluzione
$(a;\,a)$ eccita soltanto il modo in fase, con pulsazione $\sqrt{k/m}$, ed energia $ka^2$ perché la molla centrale resta a riposo. $(2a;\,0)$ è la somma di $(a;\,a)$ e $(a;\,-a)$: contiene entrambi i modi, con energie $ka^2$ e $3ka^2$, e il totale $4ka^2$ coincide con il calcolo diretto delle tre molle.
:::

::: esercizio Il piegamento a due temperature [medio]
Il piegamento dell'anidride carbonica è a 667 onde per centimetro ed è doppiamente degenere. Stima la frazione relativa di molecole con un piegamento eccitato a 21 gradi e alla temperatura di equilibrio del pianeta senza effetto serra, circa $-29$ gradi.
>>> soluzione
A 294 kelvin $k_BT/(hc)\approx204$, e $2e^{-667/204}\approx0{,}077$. A 244 kelvin vale circa 170, e $2e^{-3{,}93}\approx0{,}039$: la frazione si dimezza circa.
:::

::: esercizio Dieci oscillazioni [medio]
In un'oscillazione libera l'ampiezza scende da 20,0 a 12,0 millimetri in dieci periodi. Trova il decremento logaritmico, il rapporto di smorzamento e il fattore di qualità.
>>> soluzione
$\delta=\ln(20/12)/10\approx0{,}0511$, $\zeta\approx\delta/(2\pi)\approx0{,}0081$, $Q\approx1/(2\zeta)\approx62$.
:::

## Livello avanzato {#avanzato}

::: esercizio Una catena con il centro pesante [avanzato]
Nella catena di masse $m$, $M$, $m$ con due molle uguali poni $M=3m$. Calcola le pulsazioni dei due stiramenti e verifica l'ortogonalità pesata dei vettori $(1;\,0;\,-1)$ e $(1;\,-2/3;\,1)$ fra loro e con la traslazione.
>>> soluzione
$\omega_s=\sqrt{k/m}$ e $\omega_a=\sqrt{(k/m)(1+2/3)}\approx1{,}29\sqrt{k/m}$. I prodotti pesati valgono $m-m=0$, $m+3m\cdot(-2/3)+m=0$ e $m+0-m=0$.
:::

::: esercizio Una funzione dipolo [avanzato]
Un modello con centro di simmetria ha un modo $Q_s$ che conserva l'inversione e un modo $Q_a$ che la rompe, e il dipolo lungo l'asse vale $\mu_d=\beta Q_a+\eta Q_sQ_a+\kappa Q_a^3$ con $\beta\neq0$. Quali fondamentali sono attivi al primo ordine all'equilibrio? Perché non compaiono termini con la sola $Q_s$, e che ruolo ha il termine misto?
>>> soluzione
All'equilibrio $\partial\mu_d/\partial Q_a=\beta\neq0$ e $\partial\mu_d/\partial Q_s=\eta Q_a=0$: è attivo soltanto il modo antisimmetrico. Il dipolo cambia segno per inversione, come $Q_a$, mentre ogni funzione della sola $Q_s$ resta invariata, quindi non può contribuire. Il termine misto permette deboli bande di combinazione in cui si eccitano insieme i due modi.
:::

::: esercizio Un terzo della scatola [avanzato]
Per lo stato con numero quantico $n$ della scatola, calcola la probabilità di trovare la particella in $[0,L/3]$. Valuta il risultato per $n=1$ e $n=3$ e commentalo.
>>> soluzione
$P_n=\int_0^{L/3}\tfrac2L\sin^2(n\pi x/L)\,dx=\tfrac13-\tfrac{\sin(2n\pi/3)}{2n\pi}$. Per $n=1$ circa 0,196, meno di un terzo perché la densità è concentrata al centro; per $n=3$ esattamente un terzo, perché l'intervallo contiene un ventre intero dei tre.
:::

::: esercizio Raddoppiare il confinamento [avanzato]
Confronta gli autostati con lo stesso indice $n$ di due scatole ideali di lunghezze $L$ e $L/2$: come cambiano energia, ampiezza massima della funzione normalizzata e densità massima? Spiega perché il confronto non descrive un processo nel tempo.
>>> soluzione
L'energia si moltiplica per 4, l'ampiezza massima passa da $\sqrt{2/L}$ a $\sqrt{4/L}$, cioè per $\sqrt2$, la densità massima raddoppia. Il confronto riguarda due sistemi diversi; per descrivere che cosa accade se le pareti si muovono servirebbe un modello dinamico che il problema non specifica.
:::

::: esercizio Due livelli che interferiscono [avanzato]
Un elettrone in una scatola lunga un nanometro è nella sovrapposizione con pesi uguali dei primi due livelli. Trova il periodo con cui oscilla la densità e, sapendo che la posizione media vale $\tfrac L2-\tfrac{16L}{9\pi^2}\cos\frac{(E_2-E_1)t}\hbar$, i suoi valori estremi. Che probabilità hanno le due energie a ogni istante?
>>> soluzione
$E_2-E_1=3E_1\approx1{,}13$ elettronvolt e il periodo è $h/(E_2-E_1)\approx3{,}7$ femtosecondi. La posizione media oscilla fra circa $0{,}320L$ e $0{,}680L$. Le probabilità delle energie restano un mezzo ciascuna in ogni istante, perché i fattori di fase hanno modulo uno.
:::
