---
id: m07
titolo: Tre dimostrazioni fra le stromatoliti di Ulton
sottotitolo: Tre risultati dimostrati con cura; l'energia di un oscillatore smorzato che non può crescere, l'ortogonalità dei modi normali rispetto alla matrice delle masse, e i livelli positivi e quantizzati di una particella in una scatola, con la normalizzazione delle sue funzioni d'onda
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:stromatoliti
concetti: smorzamento e risposta libera; problema generalizzato e matrice delle masse; particella in una scatola e livelli di energia; densità di probabilità e regola di Born
fonti: Matematica di base, dispensa del corso, argomento avanzato P12 «Oscillazioni, molecole e quantizzazione», paragrafi «Smorzamento e forza periodica», «La matrice delle masse e il problema generalizzato» e «La particella in una scatola infinita»
---
## Strato su strato {#scena}

Lungo una riva poco lontana dalla colonia {{colonia}} sorgono trentaquattro cupole di roccia stratificata, alcune mezze sommerse dalle onde. Rosolino Landolfi ha sentito che ogni strato poggia su quello sotto, e Clementina Bertolini sceglie proprio quel luogo per una lezione di dimostrazioni: anche un teorema si costruisce un passaggio alla volta, e ogni passaggio deve reggere il successivo. Nei moduli precedenti tre affermazioni sono state usate senza prova. L'energia di un oscillatore con attrito non cresce mai. I modi normali di masse diverse sono indipendenti se si usa il prodotto pesato dalle masse. Le energie di una particella in una scatola sono positive e assumono soltanto certi valori. Clementina le dimostra una dopo l'altra.

## L'energia di un oscillatore smorzato {#energia}

**Enunciato.** Siano $m>0$, $k>0$, $b\ge0$ e sia $x(t)$ una soluzione di $m\ddot x+b\dot x+kx=0$. Allora l'energia $E=\tfrac12m\dot x^2+\tfrac12kx^2$ è una funzione non crescente del tempo. Se inoltre $b>0$, ogni soluzione tende a zero per $t\to+\infty$.

**Dimostrazione.** Derivando e usando l'equazione del moto,
$$\frac{dE}{dt}=m\dot x\ddot x+kx\dot x=\dot x\,(m\ddot x+kx)=-b\dot x^2\le0,$$
quindi $E$ non cresce. Per la seconda parte si usano le soluzioni esplicite. Le radici dell'equazione caratteristica $m\lambda^2+b\lambda+k=0$ sono $\lambda=-\gamma\pm\sqrt{\gamma^2-\omega_0^2}$, con $\gamma=b/(2m)>0$ e $\omega_0^2=k/m$. Se $\gamma<\omega_0$ le radici sono complesse con parte reale $-\gamma<0$. Se $\gamma>\omega_0$ sono reali, e entrambe negative perché la radice quadrata è minore di $\gamma$. Se $\gamma=\omega_0$ la radice è doppia e vale $-\gamma$, e le soluzioni sono $(A+Bt)e^{-\gamma t}$. In ogni caso le soluzioni sono combinazioni di funzioni che tendono a zero, e anche $x$ vi tende. $\square$

Rosolino osserva che la prima parte vale anche con $b=0$, e allora dice che l'energia è costante. Clementina aggiunge che la derivata dell'energia si annulla negli istanti in cui la velocità è nulla: l'energia scende a gradini morbidi, rapida al passaggio per il centro e ferma agli estremi.

## L'ortogonalità dei modi {#ortogonalita}

**Enunciato.** Siano $K$ e $M$ matrici reali simmetriche $s\times s$, con $M$ definita positiva. Se $Kv_i=\lambda_iMv_i$ e $Kv_j=\lambda_jMv_j$ con vettori reali non nulli e $\lambda_i\neq\lambda_j$, allora $v_i^TMv_j=0$. Se inoltre $K$ è semidefinita positiva, ogni autovalore reale soddisfa $\lambda\ge0$.

**Dimostrazione.** Moltiplicando la prima uguaglianza a sinistra per $v_j^T$ e la seconda per $v_i^T$ si ottiene
$$v_j^TKv_i=\lambda_i\,v_j^TMv_i,\qquad v_i^TKv_j=\lambda_j\,v_i^TMv_j.$$
Per la simmetria di $K$ i due membri sinistri sono uguali, perché ciascuno è il trasposto dell'altro ed è un numero; per la simmetria di $M$ si ha anche $v_j^TMv_i=v_i^TMv_j$. Sottraendo le due uguaglianze resta $(\lambda_i-\lambda_j)\,v_i^TMv_j=0$, e poiché $\lambda_i\neq\lambda_j$ il prodotto pesato è nullo. Per la seconda parte, da $Kv=\lambda Mv$ segue $\lambda=v^TKv/(v^TMv)$, con numeratore non negativo e denominatore positivo. $\square$

Che gli autovalori siano reali, e che si possa scegliere una base completa di autovettori anche quando alcuni autovalori coincidono, segue dal teorema spettrale applicato alla matrice simmetrica $M^{-1/2}KM^{-1/2}$. Il caso di autovalori coincidenti è quello in cui l'ortogonalità va imposta con una scelta, come per i due piegamenti degeneri dell'anidride carbonica.

## Una conseguenza: l'energia si divide fra i modi {#conseguenza}

Dal teorema discende un fatto usato nel laboratorio delle molle. Se $v_i^TMv_j=0$ per modi distinti, anche $v_i^TKv_j=\lambda_j\,v_i^TMv_j$ è nullo. Scrivendo uno spostamento qualsiasi come combinazione $x=\sum_iq_iv_i$, le energie cinetica e potenziale diventano somme di termini separati, uno per modo, senza prodotti misti fra coordinate diverse:
$$E=\sum_i\left(\tfrac12\,v_i^TMv_i\,\dot q_i^2+\tfrac12\,v_i^TKv_i\,q_i^2\right).$$
Ogni modo è un oscillatore armonico indipendente, e nel modello lineare senza attrito conserva la propria energia per sempre. Rosolino ricorda i battimenti dei carrelli: l'energia passava da un carrello all'altro, e intanto quella di ciascun modo restava fissa. Il trasferimento era un effetto della sovrapposizione dei due modi, che cambiava la forma del moto senza spostare energia dall'uno all'altro.

La stessa decomposizione mostra perché conviene il prodotto pesato. Se si scomponesse lo spostamento con il prodotto ordinario, per masse diverse comparirebbero termini misti nell'energia cinetica, e i coefficienti non avrebbero più il significato di ampiezze di oscillatori indipendenti.

## I livelli della scatola {#scatola}

**Enunciato.** Sia $\psi$ una funzione reale di classe $C^2$ su $[0,L]$, diversa dalla funzione nulla, con $\psi(0)=\psi(L)=0$, che soddisfa $-\frac{\hbar^2}{2m}\psi''=E\psi$ per una costante reale $E$. Allora $E>0$, ed esiste un intero $n\ge1$ tale che
$$E=E_n=\frac{n^2\pi^2\hbar^2}{2mL^2},\qquad \psi(x)=A\sin\frac{n\pi x}L.$$

**Dimostrazione.** Moltiplichiamo l'equazione per $\psi$ e integriamo su $[0,L]$. Integrando per parti, il termine al bordo $\psi\psi'$ si annulla per le condizioni imposte, e resta
$$E\int_0^L\psi^2\,dx=\frac{\hbar^2}{2m}\int_0^L(\psi')^2\,dx.$$
L'integrale a sinistra è positivo, quello a destra non negativo, quindi $E\ge0$. Se fosse $E=0$, l'integrale di $(\psi')^2$ sarebbe nullo, $\psi$ sarebbe costante e, annullandosi in $0$, identicamente nulla, contro l'ipotesi. Dunque $E>0$. Posto $\kappa=\sqrt{2mE}/\hbar>0$, l'equazione diventa $\psi''=-\kappa^2\psi$, con soluzione generale $\psi=A\sin\kappa x+B\cos\kappa x$. La condizione in $0$ dà $B=0$; quella in $L$ dà $A\sin\kappa L=0$, e poiché $A\neq0$ deve essere $\kappa L=n\pi$ con $n$ intero positivo. Sostituendo $\kappa$ si ottiene $E_n$. $\square$

La regola di Born richiede che $|\psi|^2$ sia una densità di probabilità, quindi che il suo integrale valga uno. Poiché $\sin^2\theta=(1-\cos2\theta)/2$, l'integrale di $\sin^2(n\pi x/L)$ su $[0,L]$ vale $L/2$, e la funzione normalizzata è $\psi_n=\sqrt{2/L}\,\sin(n\pi x/L)$, definita a meno di un fattore di fase di modulo uno, che non cambia la densità. Lo stesso argomento del teorema precedente, con due integrazioni per parti al posto della simmetria delle matrici, mostra che $\int_0^L\psi_n\psi_m\,dx=0$ per $n\neq m$: l'operatore $-d^2/dx^2$ con queste condizioni al bordo si comporta come una matrice simmetrica.

## Che cosa hanno in comune {#comune}

Le tre dimostrazioni usano la stessa idea con vesti diverse. In ciascuna si moltiplica l'equazione per la grandezza giusta, la velocità, un altro autovettore o la funzione stessa, e si ottiene un'identità fra forme quadratiche. Nel primo caso l'identità dice che l'energia non cresce, nel secondo che i modi sono indipendenti, nel terzo che l'energia è positiva. Clementina fa notare il ruolo delle condizioni al bordo nell'ultimo caso: sono loro a far sparire il termine dell'integrazione per parti, come la simmetria delle matrici faceva sparire la differenza fra i due prodotti nel secondo.

::: esercizio Il fattore di normalizzazione [base]
Calcola $\int_0^L\sin^2(2\pi x/L)\,dx$ e scrivi la funzione normalizzata del secondo livello.
>>> soluzione
Con $\sin^2\theta=(1-\cos2\theta)/2$ l'integrale è $L/2-\frac12\int_0^L\cos(4\pi x/L)\,dx=L/2$, perché il coseno compie due periodi interi. La funzione è $\psi_2=\sqrt{2/L}\sin(2\pi x/L)$.
:::

::: esercizio Perché autovalori distinti [medio]
Due carrelli uguali, ciascuno attaccato a una propria molla e privi di molla centrale, hanno $K=kI$ e $M=mI$. Mostra che $(1;\,0)$ e $(1;\,1)$ sono entrambi autovettori e spiega perché questo non contraddice il teorema sull'ortogonalità.
>>> soluzione
Ogni vettore soddisfa $Kv=(k/m)Mv$, quindi entrambi sono autovettori con lo stesso autovalore. Il loro prodotto pesato vale $m\neq0$. Il teorema richiede autovalori distinti; con autovalori uguali si può sempre scegliere una base ortogonale, come $(1;\,0)$ e $(0;\,1)$.
:::

::: esercizio Bordi di un altro tipo [avanzato]
Ripeti la prima parte della dimostrazione sui livelli con le condizioni $\psi'(0)=\psi'(L)=0$. Mostra che si ottiene ancora $E\ge0$ e che il valore $E=0$ diventa possibile, e collega il risultato all'acqua di una vasca chiusa.
>>> soluzione
Il termine al bordo $\psi\psi'$ si annulla di nuovo, e l'identità integrale dà $E\ge0$. Con $E=0$ si ha $\psi'=0$, cioè $\psi$ costante, e una costante non nulla soddisfa le nuove condizioni. Nella vasca questo caso corrisponde a un livello uniforme dell'acqua, mentre le forme oscillanti sono coseni con derivata nulla alle pareti.
:::
