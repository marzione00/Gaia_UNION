---
id: m11
titolo: Il paracadute della Sonda Loel
sottotitolo: Un dialogo sulla discesa di una sonda appesa a un paracadute; due modelli di resistenza dell'aria e le loro equazioni differenziali, la velocità limite come limite per un tempo che cresce, la tolleranza che decide quando la si può considerare raggiunta, e un integrale per il tempo di discesa in un'aria che si fa più densa verso il suolo
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: equazioni differenziali del primo ordine; equazioni separabili, esistenza e unicità; convergenza e tolleranza; somme di Riemann e integrale; esponenziale e legge di composizione
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafi «Quando l'incognita è una funzione del tempo», «L'esponenziale determinata dalla composizione del tempo» e «Il teorema fondamentale e le primitive»; modelli di resistenza lineare e quadratica per un corpo che cade in un fluido; le misure della sonda sono di fantasia, e il dialogo è di fantasia
---
## La scena {#scena}

La Sonda Loel fu lanciata dalla colonia {{colonia}} per studiare l'atmosfera. Perse il contatto trent'anni fa e scese al suolo appesa al suo paracadute, misurando la pressione e la temperatura per tutta la discesa: al suolo registrò {{pBar|2}} bar e circa 86 gradi. L'archivio conserva le sue ultime trasmissioni, con l'altitudine ricavata dalla pressione. Nella sala comune Tarcisio Pignatelli, che deve progettare una nuova sonda, ne discute con Gilberta Mazzocchi, Olimpia Sbaraglia e Ninfa Bellagamba.

## Il dialogo {#dialogo}

**Tarcisio.** Negli ultimi minuti la sonda scendeva a circa 8 metri al secondo, quasi costanti. Il paracadute si era aperto a 5 chilometri di quota. Voglio capire quanto tempo ci mette una sonda ad arrivare al suolo e con quale velocità tocca terra.

**Ninfa.** Se cade, la gravità la accelera. Perché la velocità smette di crescere?

**Gilberta.** Perché l'aria la frena, e il freno cresce con la velocità. Prendiamo il modello più semplice, una resistenza proporzionale alla velocità. Per unità di massa l'equazione è $v'=g-v/\tau$, dove $\tau$ è un tempo che dipende dal paracadute.

**Olimpia.** Ed è un'equazione come quella del campione di basalto: la velocità si avvicina a un equilibrio.

**Gilberta.** Proprio così. L'equilibrio è il valore in cui la derivata si annulla, $v_T=g\,\tau$, la velocità limite. Con $v(0)=0$ la soluzione è $v(t)=v_T\,\bigl(1-e^{-t/\tau}\bigr)$. Con $g$ di circa 7,7 m/s² e $v_T=8$ m/s, si ricava $\tau\approx1{,}03$ secondi.

**Ninfa.** E quando la raggiunge, la velocità limite?

**Gilberta.** Mai, in un tempo finito: $e^{-t/\tau}$ resta sempre positivo. La velocità limite è il limite di $v(t)$ quando $t$ cresce senza fine. Per dire che la sonda l'ha raggiunta in pratica serve una tolleranza. Dopo cinque volte $\tau$, circa cinque secondi, la differenza è $e^{-5}$, meno dell'uno per cento.

**Tarcisio.** Il fisico che progettò il paracadute, però, scrisse che la resistenza era proporzionale al quadrato della velocità.

**Gilberta.** Per un paracadute è il modello più realistico. L'equazione diventa $v'=g-c\,v^2$. L'equilibrio è ancora il valore che annulla la derivata, $v_T=\sqrt{g/c}$. È un'equazione separabile, e con $v(0)=0$ la soluzione è $v(t)=v_T\tanh(g\,t/v_T)$.

**Ninfa.** Che cos'è la tangente iperbolica?

**Gilberta.** Una funzione che parte da zero, cresce, e si avvicina a 1 senza raggiungerlo. Puoi verificare la soluzione derivando: la derivata di $\tanh$ è $1-\tanh^2$, e ritrovi esattamente $g-g\,v^2/v_T^2$. Con $v_T=8$ m/s, dopo circa 3,1 secondi la velocità è al 99,5% di quella limite.

**Olimpia.** Quindi i due modelli danno quasi lo stesso risultato: pochi secondi per arrivare alla velocità limite, e poi una discesa a velocità costante.

**Tarcisio.** E allora la discesa da 5 chilometri dura $5000/8$, cioè 625 secondi, poco più di dieci minuti.

**Olimpia.** Non proprio. La velocità limite dipende dalla densità dell'aria: dove l'aria è più rada, la sonda scende più in fretta. Le misure di pressione della sonda dicono che, salendo, la densità diminuisce di un fattore $e$ ogni 14 chilometri circa.

**Gilberta.** Con la resistenza quadratica la velocità limite è inversamente proporzionale alla radice della densità. Se al suolo vale $v_0=8$ m/s, alla quota $z$ vale circa $v_0\,e^{z/(2H)}$, con $H=14$ km. A 5 chilometri sono circa 9,6 metri al secondo.

**Ninfa.** E il tempo di discesa diventa una somma di tanti pezzi, ciascuno percorso con la sua velocità.

**Gilberta.** Un integrale. Il tempo per scendere di un tratto $dz$ è $dz/v_T(z)$, e in tutto
$$t=\int_0^{5000}\frac{dz}{v_0\,e^{z/(2H)}}=\frac{2H}{v_0}\Bigl(1-e^{-5000/(2H)}\Bigr)\approx572\ \text{s}.$$
Circa 53 secondi meno della stima a velocità costante.

**Tarcisio.** Per la nuova sonda conta: le batterie devono bastare per tutta la discesa, e preferisco sbagliare per eccesso. Userò 625 secondi come margine e 572 come stima.

**Ninfa.** Posso controllare le unità? Nell'equazione lineare $v/\tau$ deve essere un'accelerazione, quindi $\tau$ è un tempo. E nella quadratica?

**Gilberta.** Anche $c\,v^2$ deve essere un'accelerazione, metri al secondo quadrato. Con $v^2$ in metri quadrati al secondo quadrato, $c$ si misura in uno diviso metri. Con $v_T=8$ m/s vale $g/v_T^2$, circa 0,12 al metro.

**Tarcisio.** E quale dei due modelli è giusto per la nuova sonda?

**Olimpia.** Per un paracadute grande nell'aria il freno cresce come il quadrato della velocità; quello lineare vale per oggetti piccoli e lenti in un fluido viscoso, come un granello di cenere che scende nell'aria calma. Per le velocità di discesa i due modelli danno quasi gli stessi tempi, ma per progettare il paracadute conta quello quadratico, perché dice come cambia la velocità limite cambiando la superficie della tela.

**Ninfa.** Una domanda sull'equazione. Se la sonda partisse già più veloce della velocità limite, per esempio perché il paracadute si apre in ritardo?

**Gilberta.** La derivata sarebbe negativa, e la velocità scenderebbe verso $v_T$ dall'alto. L'equilibrio attira le soluzioni da entrambi i lati. E l'equazione ha una sola soluzione per ogni velocità iniziale: la legge $g-cv^2$ varia in modo regolare con $v$, e il teorema di esistenza e unicità si applica.

**Olimpia.** Quindi la curva che sale e quella che scende restano sempre separate.

**Gilberta.** Esatto. Due soluzioni che si incontrassero in un punto avrebbero da lì in poi lo stesso futuro, e quindi coinciderebbero.

**Tarcisio.** Resta la velocità all'impatto: 8 metri al secondo. È come cadere da più di tre metri sulla Terra. Per la nuova sonda servirà un paracadute più grande, o un ammortizzatore.

**Ninfa.** Tre metri?

**Tarcisio.** Sulla Terra, per arrivare a 8 metri al secondo partendo da fermi, bisogna cadere da $v^2/(2g)$, cioè circa 3,3 metri con la gravità terrestre; qui, con la gravità più debole, da circa 4,1 metri. Lo stesso urto, una caduta più alta.

## Che cosa resta {#bilancio}

La discesa di una sonda con il paracadute segue un'equazione differenziale in cui la gravità accelera e la resistenza dell'aria frena. Con resistenza lineare o quadratica la velocità tende a una velocità limite, il valore che annulla la derivata, senza raggiungerla in un tempo finito; una tolleranza decide quando la si può considerare raggiunta, e in pochi secondi la differenza scende sotto l'uno per cento. Se la densità dell'aria cambia con la quota, anche la velocità limite cambia, e il tempo di discesa è l'integrale dell'inverso della velocità lungo il percorso. L'unicità delle soluzioni garantisce che due discese con velocità iniziali diverse restino ordinate.

## Domande di controllo {#controllo}

::: esercizio Il tempo caratteristico [base]
Con resistenza lineare e velocità limite di 6 m/s, quanto vale $\tau$ con $g=7{,}7$ m/s²? Dopo quanto tempo la velocità è al 95% del limite?
>>> soluzione
$\tau=6/7{,}7\approx0{,}78$ s. Serve $e^{-t/\tau}=0{,}05$, cioè $t=\tau\ln20\approx2{,}3$ s.
:::

::: esercizio Verificare la tangente iperbolica [medio]
Verifica che $v(t)=v_T\tanh(gt/v_T)$ risolve $v'=g-cv^2$ con $c=g/v_T^2$ e $v(0)=0$.
>>> soluzione
$v(0)=0$. La derivata è $v_T\cdot\frac{g}{v_T}\bigl(1-\tanh^2\bigr)=g-g\frac{v^2}{v_T^2}=g-cv^2$.
:::

::: esercizio Un'apertura più bassa [medio]
Se il paracadute si apre a 2 km, quanto dura la discesa con la velocità limite che varia con la quota, e quanto con velocità costante di 8 m/s?
>>> soluzione
$\frac{2H}{v_0}\bigl(1-e^{-2000/28000}\bigr)=3500\,(1-e^{-0{,}0714})\approx241$ s, contro $2000/8=250$ s. Più bassa è la quota, minore è la differenza.
:::

::: esercizio La velocità limite e la superficie [avanzato]
Con la resistenza quadratica, il coefficiente $c$ è proporzionale alla superficie della tela. Se la superficie raddoppia, come cambia la velocità limite?
>>> soluzione
$v_T=\sqrt{g/c}$: raddoppiando $c$ la velocità limite si divide per $\sqrt2$, da 8 a circa 5,7 m/s.
:::
