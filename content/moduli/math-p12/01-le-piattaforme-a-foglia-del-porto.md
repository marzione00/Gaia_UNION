---
id: m01
titolo: Le piattaforme a foglia del porto
sottotitolo: Capitolo introduttivo sulle oscillazioni, a partire dalle piattaforme galleggianti che dondolano nel porto della colonia; il minimo di un'energia potenziale approssimato da una parabola, l'oscillatore armonico e lo scambio fra energia cinetica e potenziale, lo smorzamento e i suoi regimi, la risposta a una forza periodica e le tre pulsazioni che conviene tenere distinte
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: approssimazione armonica di un minimo; oscillatore armonico ed energia; smorzamento e risposta libera; oscillazioni forzate e risonanza
fonti: Matematica di base, dispensa del corso, argomento avanzato P12 «Oscillazioni, molecole e quantizzazione», paragrafi «Dal potenziale alla legge di richiamo» e «Smorzamento e forza periodica»; le piattaforme del porto e le loro misure sono di fantasia, con una densità dell'acqua di mare assunta pari a 1025 chilogrammi al metro cubo
---
## Una piattaforma che dondola {#piattaforma}

Il porto della colonia {{colonia}} è un'insenatura riparata da due isole, e lungo la banchina galleggiano le piattaforme a foglia: larghe lamine cresciute dalla biomassa del pianeta, rinforzate da nervature, sulle quali si caricano le casse in arrivo dalle barche. Ogni volta che qualcuno vi sale sopra, la piattaforma affonda di qualche centimetro e poi comincia a dondolare su e giù, con un ritmo regolare che si spegne in pochi secondi. Filiberto Ferrigno, l'ingegnere del porto, ha misurato il ritmo con un cronometro: poco più di un secondo e un terzo per ogni andata e ritorno. Clementina Bertolini porta la classe sulla banchina e propone tre domande. Da che cosa dipende quel ritmo? Perché il moto si spegne? E che cosa accade quando le onde che entrano nel porto spingono la piattaforma con un ritmo vicino al suo?

Per rispondere bisogna capire perché un equilibrio stabile, quasi qualunque equilibrio stabile, produce oscillazioni dello stesso tipo. La risposta passa per l'energia potenziale e per il suo sviluppo di Taylor.

## Un minimo diventa una molla {#minimo}

Sia $x$ una coordinata misurata a partire da una posizione di equilibrio e sia $U(x)$ l'energia potenziale del sistema. All'equilibrio la forza $-U'(x)$ è nulla, quindi $U'(0)=0$. L'equilibrio è stabile se il punto è un minimo, e lo diciamo non degenere quando la derivata seconda è positiva, cioè $U''(0)=k>0$. Lo sviluppo di Taylor al secondo ordine dà allora
$$U(x)=U(0)+\tfrac12kx^2+O(x^3),\qquad F(x)=-U'(x)=-kx+O(x^2).$$
Vicino al minimo la forza è di richiamo e proporzionale allo spostamento, come quella di una molla ideale con costante elastica $k$. È l'approssimazione armonica: il grafico dell'energia, osservato da vicino, si confonde con la parabola che ha la stessa curvatura nel fondo.

Rosolino Landolfi osserva che il ragionamento usa due ipotesi. Lo spostamento deve essere piccolo, perché il termine di terzo grado diventi trascurabile rispetto a quello quadratico, e la derivata seconda deve essere diversa da zero. Se fosse $U''(0)=0$ con un minimo, come per $U=cx^4$, la parabola sparirebbe e il moto avrebbe un periodo che dipende dall'ampiezza. Clementina aggiunge un esempio familiare. Per un pendolo di lunghezza $\ell$ l'energia potenziale è $mg\ell(1-\cos\theta)$, e lo sviluppo dà $\tfrac12mg\ell\,\theta^2$; a 10 gradi l'energia vera è più piccola della parabola di circa due millesimi e mezzo, a 30 gradi di poco più del due per cento. L'approssimazione funziona bene finché le oscillazioni restano contenute, e smette di essere affidabile quando diventano ampie.

## La spinta dell'acqua come richiamo {#spinta}

Per la piattaforma la coordinata naturale è lo spostamento verticale $z$ rispetto alla posizione di galleggiamento. All'equilibrio la spinta dell'acqua bilancia il peso. Se la piattaforma scende di $z$, la parte immersa cresce del volume $Az$, dove $A$ è l'area della sezione al livello dell'acqua, e la spinta aumenta di $\rho_w g A z$, con $\rho_w$ densità dell'acqua di mare. La forza risultante è quindi
$$F=-\rho_w gA\,z,\qquad k=\rho_w gA.$$
Per una lamina con pareti verticali la relazione resta lineare finché la piattaforma rimane in parte immersa e l'acqua resta sotto il bordo, e in quel campo l'energia potenziale è esattamente una parabola. Per uno scafo con i fianchi inclinati, invece, l'area $A$ cambia con la profondità e compaiono termini di grado superiore. Anche in quel caso, per spostamenti piccoli, conta soltanto l'area al livello di galleggiamento, che è la derivata seconda dell'energia.

Filiberto fornisce i dati di una piattaforma carica: massa di 2000 chilogrammi e area di 4 metri quadrati. Con una gravità di circa 10,4 metri al secondo quadrato e una densità dell'acqua di 1025 chilogrammi al metro cubo, la costante elastica vale circa 42 500 newton al metro. Un visitatore di 80 chilogrammi che sale sulla piattaforma la fa affondare di $mg/k\approx2$ centimetri.

## L'oscillatore armonico e la sua energia {#energia}

Con la sola forza di richiamo la seconda legge di Newton dà
$$m\ddot x+kx=0,\qquad x(t)=X\cos(\omega_0t+\varphi_0),\qquad \omega_0=\sqrt{\frac km}.$$
L'ampiezza $X$ e la fase $\varphi_0$ dipendono dalle condizioni iniziali, mentre la pulsazione naturale $\omega_0$ dipende soltanto da massa e rigidità. Per la piattaforma $\omega_0\approx4{,}61$ radianti al secondo, cioè una frequenza di circa 0,73 oscillazioni al secondo e un periodo di 1,36 secondi, in accordo con il cronometro di Filiberto.

Il risultato nasconde una semplificazione elegante. La massa della piattaforma è uguale alla massa dell'acqua spostata, $m=\rho_wAd$, dove $d$ è la profondità di immersione. Sostituendo si ottiene $\omega_0=\sqrt{g/d}$: il periodo dipende soltanto da quanto la piattaforma pesca, come un pendolo lungo quanto la parte immersa. Qui $d$ vale circa 49 centimetri, e una piattaforma più grande caricata con la stessa immersione dondola con lo stesso ritmo.

Moltiplicando l'equazione del moto per la velocità si scopre una grandezza che resta costante:
$$E=\tfrac12m\dot x^2+\tfrac12kx^2,\qquad \frac{dE}{dt}=\dot x\,(m\ddot x+kx)=0.$$
L'energia passa dalla forma potenziale, massima agli estremi dove la velocità si annulla, a quella cinetica, massima al centro dove lo spostamento è nullo, e il totale vale $\tfrac12kX^2$. Se la piattaforma viene spinta in basso di 5 centimetri e lasciata, l'energia è di circa 53 joule e la velocità massima, $\omega_0X$, di circa 23 centimetri al secondo. Clementina insiste su questa lettura: in ogni oscillazione si deve sapere quali due forme di energia si scambiano, perché la stessa domanda guiderà lo studio dei circuiti e delle molecole.

## L'acqua frena {#smorzamento}

La piattaforma vera smette di dondolare. Muovendosi, genera piccole onde che si allontanano portando via energia, e l'acqua oppone una resistenza viscosa. Il modello più semplice aggiunge una forza proporzionale alla velocità, $-b\dot x$ con $b\ge0$:
$$m\ddot x+b\dot x+kx=0,\qquad \gamma=\frac b{2m}.$$
Cercando soluzioni esponenziali $e^{\lambda t}$ si ottiene l'equazione caratteristica $\lambda^2+2\gamma\lambda+\omega_0^2=0$, con radici $\lambda=-\gamma\pm\sqrt{\gamma^2-\omega_0^2}$. Il segno del discriminante separa tre regimi. Se $\gamma<\omega_0$ il moto è sottosmorzato: $x=e^{-\gamma t}(A\cos\omega_dt+B\sin\omega_dt)$, con pulsazione libera smorzata $\omega_d=\sqrt{\omega_0^2-\gamma^2}$, e l'oscillazione si spegne dentro un inviluppo esponenziale. Se $\gamma=\omega_0$ lo smorzamento è critico, e il sistema torna all'equilibrio nel tempo più breve senza oscillare. Se $\gamma>\omega_0$ è sovrasmorzato: due esponenziali decrescenti, e un ritorno lento.

Rosolino chiede quale regime convenga. Dipende dallo scopo. Una piattaforma su cui si caricano casse deve fermarsi in fretta, e un ingegnere vorrebbe avvicinarsi allo smorzamento critico; un oscillatore che deve segnare il tempo, invece, deve perdere meno energia possibile. Gli strumenti a lancetta, come i manometri e i voltmetri analogici, sono di solito costruiti con uno smorzamento vicino a quello critico, perché l'indice raggiunga il valore da leggere senza oscillargli attorno a lungo.

L'energia aiuta a capire che cosa succede. Con l'attrito la derivata diventa
$$\frac{dE}{dt}=-b\dot x^2\le0,$$
e l'energia cala in ogni istante in cui la piattaforma si muove. Filiberto ha osservato che l'ampiezza si dimezza circa a ogni oscillazione. Dalla condizione $e^{-\gamma T}=1/2$ con $T\approx1{,}36$ secondi si ricava $\gamma\approx0{,}51$ al secondo, quindi $b\approx2000$ chilogrammi al secondo. La pulsazione libera smorzata risulta circa 4,58 radianti al secondo, appena sei millesimi meno di quella naturale: anche uno smorzamento che spegne il moto in pochi cicli cambia di poco il ritmo.

## Le onde che spingono {#forzante}

Quando nel porto entrano onde corte, la piattaforma riceve una spinta che si ripete con la pulsazione $\Omega$ delle onde. Il modello diventa
$$m\ddot x+b\dot x+kx=F_0\cos\Omega t.$$
La soluzione generale è la somma di una risposta libera, che dipende dalle condizioni iniziali e si spegne con il fattore $e^{-\gamma t}$, e di una risposta forzata che oscilla con la pulsazione della forza. Dopo qualche secondo resta soltanto la seconda:
$$x(t)=X\cos(\Omega t-\varphi),\qquad X=\frac{F_0/m}{\sqrt{(\omega_0^2-\Omega^2)^2+4\gamma^2\Omega^2}},\qquad \tan\varphi=\frac{2\gamma\Omega}{\omega_0^2-\Omega^2}.$$
Per onde molto lente la piattaforma segue la forza in fase, con lo spostamento statico $F_0/k$. Per onde molto rapide l'ampiezza diventa piccola e il moto va in opposizione di fase. Nel mezzo c'è la zona critica: con $\Omega=\omega_0$ lo sfasamento è di un quarto di periodo e l'ampiezza vale $(F_0/k)\,\omega_0/(2\gamma)$. Per la piattaforma il fattore $\omega_0/(2\gamma)$ è circa 4,5, e un'onda che da sola la solleverebbe di un centimetro la fa oscillare di quattro centimetri e mezzo.

Il bilancio di energia spiega il massimo. La potenza ricevuta dalla forza è $F_0\dot x\cos\Omega t$, quella dissipata $b\dot x^2$. A regime, mediate su un periodo, le due potenze sono uguali; la forza cede energia con la massima efficienza quando la velocità è in fase con la spinta, ed è proprio ciò che accade per $\Omega=\omega_0$.

## Tre pulsazioni da distinguere {#tre}

La parola risonanza va sempre accompagnata dalla grandezza di cui si cerca il massimo. L'ampiezza della velocità, $\Omega X$, ha il massimo esattamente in $\omega_0$. L'ampiezza dello spostamento, invece, ha il massimo in
$$\Omega_r=\sqrt{\omega_0^2-2\gamma^2},$$
che esiste soltanto se $b^2<2mk$; altrimenti lo spostamento decresce sempre al crescere di $\Omega$. Per la piattaforma $\Omega_r\approx4{,}55$, la pulsazione libera smorzata è 4,58 e quella naturale 4,61. Le tre pulsazioni sono vicine perché lo smorzamento è modesto, e si allontanano fra loro quando lo smorzamento cresce. Confonderle produce errori piccoli nei sistemi poco smorzati, e grandi in quelli fortemente smorzati.

## Che cosa resta da controllare {#controlli}

Rosolino chiede se il modello basti per progettare una piattaforma nuova. Filiberto elenca ciò che il modello trascura. L'acqua che si muove insieme alla piattaforma si comporta come una massa aggiunta e rende il periodo vero un poco più lungo. La resistenza dell'acqua dipende in parte dal quadrato della velocità, e allora lo smorzamento cambia con l'ampiezza. Le onde reali hanno molte frequenze insieme. Ognuna di queste correzioni si studia partendo dal modello lineare, che resta il riferimento con cui confrontare le misure. Per tenere le piattaforme lontane dalla risonanza con le onde del porto, Filiberto ha due strade: cambiare l'immersione, e quindi il periodo, oppure aggiungere alette che aumentino lo smorzamento.

::: esercizio Il periodo dall'immersione [base]
Una piattaforma con pareti verticali pesca 30 centimetri. Usa $\omega_0=\sqrt{g/d}$ con $g=10{,}4$ metri al secondo quadrato per trovare pulsazione e periodo. Spiega perché il risultato non richiede né la massa né l'area.
>>> soluzione
$\omega_0=\sqrt{10{,}4/0{,}30}\approx5{,}89$ radianti al secondo, periodo $2\pi/\omega_0\approx1{,}07$ secondi. Massa e area compaiono nel rapporto $k/m=\rho_wgA/(\rho_wAd)=g/d$, e si semplificano.
:::

::: esercizio Energia e velocità massima [base]
Un oscillatore con $k=800$ newton al metro e $m=2$ chilogrammi parte fermo da uno spostamento di 6 centimetri. Trova energia, pulsazione e velocità massima, e indica dove la velocità è massima.
>>> soluzione
$E=\tfrac12\cdot800\cdot0{,}06^2=1{,}44$ joule, $\omega_0=20$ radianti al secondo, $v_{\max}=\omega_0X=1{,}2$ metri al secondo, raggiunta nel passaggio per l'equilibrio, dove l'energia è tutta cinetica.
:::

::: esercizio Lo smorzamento da un'ampiezza [medio]
Nella piattaforma del modulo l'ampiezza si riduce all'80 per cento a ogni periodo di 1,36 secondi. Trova $\gamma$ e il fattore $\omega_0/(2\gamma)$, con $\omega_0=4{,}61$.
>>> soluzione
$\gamma=-\ln0{,}8/1{,}36\approx0{,}164$ al secondo e $\omega_0/(2\gamma)\approx14$. Con meno smorzamento l'amplificazione alla risonanza sarebbe circa tripla rispetto a quella del modulo.
:::

::: esercizio Quale massimo [medio]
Un oscillatore ha $m=1$ chilogrammo, $k=36$ newton al metro e $b=9$ chilogrammi al secondo. Stabilisci se l'ampiezza dello spostamento forzato ha un massimo e calcola le pulsazioni naturale e libera smorzata.
>>> soluzione
$b^2=81$ supera $2mk=72$, quindi lo spostamento decresce sempre con $\Omega$ e il massimo manca. Si ha $\omega_0=6$, $\gamma=4{,}5$ e $\omega_d=\sqrt{36-20{,}25}\approx3{,}97$ al secondo; la velocità ha comunque il massimo in $\omega_0$.
:::
