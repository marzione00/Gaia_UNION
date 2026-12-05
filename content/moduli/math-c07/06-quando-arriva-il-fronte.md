---
id: m06
titolo: Quando arriva il fronte
sottotitolo: Stima di Fermi alla stazione meteorologica, dove un fronte di tempesta registrato da due strumenti diventa una retta, la sua posizione un'ora dopo una retta parallela, e la distanza di un punto da una retta dice quando la tempesta raggiungerà la colonia
tipo: stima
livello: applica
minuti: 30
luogo: sito:stazione
concetti: retta per due punti; rette parallele e perpendicolari; distanza di un punto da una retta; equazione della retta; coordinate cartesiane
fonti: Matematica di base, dispensa del corso, capitolo «Geometria analitica», paragrafo «La retta e la scelta della forma», con i sottoparagrafi «Scegliere la forma dai dati» e «Distanza di un punto da una retta»; i dati del fronte sono di fantasia
---
## Un fronte dal mare {#fronte}

La Stazione meteorologica Isca registra una temperatura media al suolo di {{Tc|0}} gradi e una pressione di {{pBar|2}} bar; l'effetto serra dell'atmosfera, densa e ricca di anidride carbonica, alza la temperatura di 71 gradi rispetto a quella di equilibrio radiativo, circa $-61$. Le tempeste arrivano dal mare come fronti allungati, lunghi decine di chilometri, che avanzano quasi dritti. Quando un fronte si avvicina, la colonia ritira le piattaforme a foglia e chiude le serre a membrana.

Un pomeriggio Ercole Canossa e Fulvio Gherardesca sono alla stazione per la visita mensile, quando il barometro precipita. Alle 14 il fronte passa sopra la stazione e, nello stesso istante, sopra una boa meteorologica al largo. Ercole chiede a Fulvio di stimare quando la tempesta arriverà a {{colonia}}, usando soltanto la mappa e due misure.

## Le ipotesi {#ipotesi}

1. Il fronte, alla scala di qualche decina di chilometri, è una linea retta.
2. Il fronte avanza parallelamente a se stesso, cioè senza ruotare, a velocità costante.
3. Le posizioni della stazione e della boa sono note con un errore di qualche centinaio di metri, trascurabile rispetto alle distanze in gioco.

Sulla mappa di Ercole, con l'origine nella sala centrale della colonia e le coordinate in chilometri, la stazione sta in $S(12,3)$ e la boa in $B(4,15)$.

## La retta del fronte {#retta}

Alle 14 il fronte passa per $S$ e per $B$, quindi coincide con la retta per quei due punti. La pendenza è $(15-3)/(4-12)=-\tfrac32$, e la forma punto e pendenza dà $y-3=-\tfrac32(x-12)$. Moltiplicando per 2 e riordinando:
$$3x+2y-42=0.$$
Fulvio controlla con i due punti: $36+6-42=0$ e $12+30-42=0$.

La distanza della colonia, nell'origine, da questa retta è
$$d_{14}=\frac{|0+0-42|}{\sqrt{9+4}}=\frac{42}{\sqrt{13}}\approx11{,}6\ \text{km}.$$
La distanza di un punto da una retta è la lunghezza del segmento perpendicolare, ed è proprio la strada che il fronte deve fare per arrivare, se avanza perpendicolarmente a se stesso.

## La velocità del fronte {#velocita}

Alle 15 un pescatore di alghe della colonia, in barca, comunica di essere stato raggiunto dal fronte nel punto $Q(9,0)$, vicino alla costa. Per l'ipotesi 2, alle 15 il fronte è una retta parallela alla precedente, cioè con equazione $3x+2y+c=0$, e passa per $Q$: $27+0+c=0$, quindi $c=-27$. La retta delle 15 è
$$3x+2y-27=0.$$
La distanza fra due rette parallele si ottiene misurando la distanza di un punto dell'una dall'altra. Dalla colonia, la retta delle 15 dista $27/\sqrt{13}\approx7{,}5$ km. In un'ora il fronte ha percorso $11{,}6-7{,}5\approx4{,}2$ km verso la colonia: una velocità di circa 4,2 chilometri all'ora. Fulvio lo verifica in un altro modo: la distanza di $Q$ dalla retta delle 14 è $|27-42|/\sqrt{13}\approx4{,}2$ km.

Il segno dell'espressione $3x+2y-42$ dice da che parte della retta sta un punto. Nell'origine vale $-42$, negativo, e nella retta delle 15 il termine noto è passato da $-42$ a $-27$: il fronte si è avvicinato al lato in cui sta la colonia. Se il termine noto si fosse allontanato da zero, il fronte si starebbe allontanando.

## La stima dell'arrivo {#arrivo}

Alla velocità stimata, i 7,5 chilometri che separano la colonia dal fronte delle 15 si percorrono in circa $7{,}5/4{,}2\approx1{,}8$ ore, cioè un'ora e quarantotto minuti. La tempesta arriverebbe intorno alle 16 e 50.

Ercole chiede quanto fidarsi del risultato. Le ipotesi più fragili sono due: il fronte potrebbe accelerare o rallentare, e potrebbe incurvarsi. Un errore del 20% sulla velocità sposta l'arrivo di una ventina di minuti in un senso o nell'altro; un fronte che ruota di qualche grado cambia la distanza perpendicolare di qualche centinaio di metri. Fulvio scrive la stima come «fra le 16 e 30 e le 17 e 15», e Ercole la manda al consiglio: le piattaforme a foglia vanno ritirate entro le 16.

## Il controllo delle 16 {#controllo16}

Alle 16 arrivano due nuove segnalazioni. Un tecnico in $T(2,3)$ e una barca in $U(5;-1{,}5)$ comunicano di essere stati raggiunti dal fronte nello stesso momento. Fulvio le usa per mettere alla prova l'ipotesi 2. Se il fronte avanza senza ruotare, alle 16 deve essere una retta parallela alle precedenti, $3x+2y+c=0$, e passare per entrambi i punti. Per $T$ si ottiene $6+6+c=0$, cioè $c=-12$; per $U$ si ottiene $15-3+c=0$, di nuovo $c=-12$. Le due segnalazioni stanno sulla stessa retta parallela, $3x+2y-12=0$, e l'ipotesi regge.

La retta delle 16 dista dalla colonia $12/\sqrt{13}\approx3{,}3$ km. Fra le 15 e le 16 il fronte ha percorso $7{,}5-3{,}3\approx4{,}2$ km, la stessa distanza dell'ora precedente, e anche la velocità costante trova conferma. Il tempo residuo è $3{,}3/4{,}2\approx0{,}8$ ore, una cinquantina di minuti: la stima aggiornata indica le 16 e 48.

Ercole propone di immaginare il caso opposto. Se la barca avesse segnalato il fronte in $(4,-1)$, la retta per $T$ e per quel punto avrebbe pendenza $(-1-3)/(4-2)=-2$, diversa da $-\tfrac32$: il fronte avrebbe ruotato. L'angolo fra due rette di pendenze $m_1$ e $m_2$ ha tangente $\left|\dfrac{m_2-m_1}{1+m_1m_2}\right|$, qui $\left|\dfrac{-2+1{,}5}{1+3}\right|=0{,}125$, cioè circa 7 gradi. La nuova retta sarebbe $2x+y-7=0$, a $7/\sqrt5\approx3{,}1$ km dalla colonia, e l'arrivo si anticiperebbe di pochi minuti. Il controllo con due punti allo stesso istante serve proprio a distinguere i due casi.

## Che cosa resta {#bilancio}

Due punti di un fronte danno la sua retta; un terzo punto, un'ora dopo, dà la retta parallela; la distanza fra le due rette dà la velocità, e la distanza della colonia dalla seconda retta dà il tempo che resta. Il segno dell'espressione $ax+by+c$ in un punto dice da che parte della retta si trova, e il suo cambiamento dice se il fronte si avvicina. La stima vale quanto le ipotesi, e un buon risultato si scrive come un intervallo. Due segnalazioni raccolte nello stesso istante mettono alla prova l'ipotesi di un fronte che avanza senza ruotare. Quella sera il fronte raggiunge la colonia alle 16 e 55, dentro l'intervallo previsto.

## Domande di controllo {#controllo}

::: esercizio Un'altra boa [medio]
Una seconda boa si trova in $(10,6)$. Alle 14 il fronte passava anche sopra di essa? Controlla con l'equazione della retta delle 14.
>>> soluzione
Sostituendo: $30+12-42=0$. Il punto sta sulla retta, quindi alle 14 la seconda boa era sotto il fronte, in accordo con l'ipotesi che il fronte sia rettilineo.
:::

::: esercizio La distanza fra parallele [medio]
Calcola la distanza fra le rette $3x+2y-42=0$ e $3x+2y-27=0$ con la formula $|c_1-c_2|/\sqrt{a^2+b^2}$, e confrontala con il valore del testo.
>>> soluzione
$|-42+27|/\sqrt{13}=15/\sqrt{13}\approx4{,}16$ km, lo stesso valore ottenuto come differenza delle distanze dalla colonia. La formula vale perché le due rette hanno gli stessi coefficienti di $x$ e $y$.
:::

::: esercizio Un fronte più lento [medio]
Se il fronte delle 15 fosse passato per $(11,0)$ invece che per $(9,0)$, quale velocità e quale ora d'arrivo stimeresti?
>>> soluzione
La retta delle 15 sarebbe $3x+2y-33=0$, a $33/\sqrt{13}\approx9{,}2$ km dalla colonia. In un'ora il fronte avrebbe percorso circa $11{,}65-9{,}15=2{,}5$ km, e i 9,15 km restanti richiederebbero circa 3,7 ore: arrivo intorno alle 18 e 40.
:::

::: esercizio Il fronte delle 17 [medio]
Le rette del fronte delle 14, delle 15 e delle 16 hanno termini noti $-42$, $-27$ e $-12$. Se il fronte continua allo stesso modo, quale retta occupa alle 17? Da che parte sta la colonia?
>>> soluzione
Il termine noto cresce di 15 ogni ora, quindi alle 17 la retta è $3x+2y+3=0$. Nell'origine l'espressione vale $+3$, positiva, mentre alle ore precedenti era negativa: la colonia sta ormai dall'altra parte del fronte, che l'ha già oltrepassata.
:::
